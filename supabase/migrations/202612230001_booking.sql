-- Older bookings retain null quotes because the original offer cannot be reconstructed.
alter table reservations
  add column unit_price_bif integer check (unit_price_bif >= 0),
  add column quoted_start timestamptz,
  add column total_bif bigint generated always as (guests::bigint * unit_price_bif) stored;

-- Keep the existing locking order. Check the displayed quote only on first submission.
drop function request_reservation(uuid,uuid,integer,text,text,text,boolean);
create function request_reservation(p_key uuid,p_departure uuid,p_guests integer,p_name text,p_contact text,p_locale text,p_demo boolean,p_price integer,p_start timestamptz)
returns jsonb language plpgsql set search_path = public as $$
declare booking reservations; trip departures; seats bigint;
begin
  perform pg_advisory_xact_lock(hashtextextended(p_key::text,0));
  select * into booking from reservations where request_key=p_key;
  if found then
    if (booking.departure,booking.guests,booking.name,booking.contact,booking.locale,booking.unit_price_bif,booking.quoted_start) is distinct from (p_departure,p_guests,p_name,p_contact,p_locale,p_price,p_start) then
      raise exception 'key_conflict';
    end if;
    return jsonb_build_object('id',booking.id,'status',booking.status,'created',false);
  end if;
  select * into trip from departures where id=p_departure for update;
  if not found or trip.closed or not trip.published or trip.starts_at<=now() or not exists
    (select 1 from experiences where slug=trip.experience and published and (p_demo or not demo)) then
    raise exception 'unavailable';
  end if;
  if trip.price_bif is distinct from p_price or trip.starts_at is distinct from p_start then
    raise exception 'quote_changed';
  end if;
  select coalesce(sum(guests),0) into seats from reservations where departure=trip.id and status='confirmed';
  if seats+p_guests>trip.capacity then raise exception 'capacity'; end if;
  insert into reservations(request_key,departure,guests,name,contact,locale,unit_price_bif,quoted_start)
    values(p_key,p_departure,p_guests,p_name,p_contact,p_locale,trip.price_bif,trip.starts_at) returning * into booking;
  return jsonb_build_object('id',booking.id,'status',booking.status,'created',true);
end;
$$;

create or replace function change_reservation(p_id uuid,p_status text)
returns jsonb language plpgsql set search_path = public as $$
declare booking reservations; trip departures; seats bigint;
begin
  select * into booking from reservations where id=p_id;
  if not found then raise exception 'missing'; end if;
  select * into trip from departures where id=booking.departure for update;
  select * into booking from reservations where id=p_id for update;
  if booking.status=p_status then return to_jsonb(booking)||'{"changed":false}'; end if;
  if not ((booking.status='requested' and p_status in ('confirmed','declined','cancelled')) or (booking.status='confirmed' and p_status='cancelled')) then
    raise exception 'invalid_transition';
  end if;
  if p_status='confirmed' then
    if trip.closed or not trip.published or trip.starts_at<=clock_timestamp() or not exists
      (select 1 from experiences where slug=trip.experience and published) then
      raise exception 'unavailable';
    end if;
    if trip.starts_at is distinct from booking.quoted_start or trip.price_bif is distinct from booking.unit_price_bif then
      raise exception 'quote_changed';
    end if;
    select coalesce(sum(guests),0) into seats from reservations where departure=trip.id and status='confirmed';
    if seats+booking.guests>trip.capacity then raise exception 'capacity'; end if;
  end if;
  update reservations set status=p_status where id=p_id returning * into booking;
  return to_jsonb(booking)||'{"changed":true}';
end;
$$;

revoke execute on function request_reservation(uuid,uuid,integer,text,text,text,boolean,integer,timestamptz) from public,anon,authenticated;
grant execute on function request_reservation(uuid,uuid,integer,text,text,text,boolean,integer,timestamptz) to service_role;

-- Shared across serverless instances. Only opaque keyed hashes are stored.
create table submission_limits (
  bucket text primary key,
  expires_at timestamptz not null,
  hits integer not null
);
create index submission_limits_expiry on submission_limits(expires_at);
alter table submission_limits enable row level security;
revoke all on submission_limits from public,anon,authenticated;
grant select,insert,update,delete on submission_limits to service_role;

create function allow_submission(p_bucket text,p_limit integer)
returns boolean language plpgsql set search_path=public as $$
declare used integer;
begin
  delete from submission_limits where expires_at <= now();
  insert into submission_limits values (p_bucket,now()+interval '10 minutes',1)
  on conflict(bucket) do update set hits=submission_limits.hits+1
  returning hits into used;
  return used<=p_limit;
end;
$$;
revoke execute on function allow_submission(text,integer) from public,anon,authenticated;
grant execute on function allow_submission(text,integer) to service_role;
