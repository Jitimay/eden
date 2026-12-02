create table settings (id integer primary key check(id=1), name text not null default 'Eden Travel Agency', instagram text default 'https://www.instagram.com/traveledennow/', whatsapp text, email text, phone text, business text, fr jsonb not null default '{}', en jsonb not null default '{}', gallery jsonb not null default '[]');
insert into settings(id) values(1);
create table destinations (slug text primary key check(slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'), published boolean not null default false, fr jsonb not null, en jsonb not null, photos jsonb not null default '[]');
create table experiences (slug text primary key check(slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'), destination text references destinations(slug), published boolean not null default false, demo boolean not null default false, category text not null, fr jsonb not null, en jsonb not null, photos jsonb not null default '[]');
create table departures (id uuid primary key default gen_random_uuid(), experience text not null references experiences(slug), starts_at timestamptz not null, price_bif integer not null check(price_bif >= 0), capacity integer not null check(capacity between 1 and 10000), published boolean not null default false, closed boolean not null default false, unique(experience,starts_at));
create table staff (user_id uuid primary key references auth.users(id) on delete cascade);
create table reservations (id uuid primary key default gen_random_uuid(), request_key uuid not null unique, departure uuid not null references departures(id), guests integer not null check(guests between 1 and 50), name text not null, contact text not null, locale text not null check(locale in ('fr','en')), status text not null default 'requested' check(status in ('requested','confirmed','declined','cancelled')), created_at timestamptz not null default now());
create index reservations_capacity on reservations(departure) where status = 'confirmed';
create table inquiries (id uuid primary key default gen_random_uuid(), kind text not null check(kind in ('private','contact')), details jsonb not null, created_at timestamptz not null default now());
alter table settings enable row level security;
alter table destinations enable row level security;
alter table experiences enable row level security;
alter table departures enable row level security;
alter table staff enable row level security;
alter table reservations enable row level security;
alter table inquiries enable row level security;
revoke all on settings,destinations,experiences,departures,staff,reservations,inquiries from anon,authenticated;
grant all on settings,destinations,experiences,departures,staff,reservations,inquiries to service_role;

create function upcoming_departures(include_demo boolean default false)
returns table(id uuid, experience text, starts_at timestamptz, price_bif integer, remaining integer, closed boolean)
language sql stable set search_path = public as $$
  select d.id,d.experience,d.starts_at,d.price_bif,greatest(0,d.capacity-coalesce(sum(r.guests),0))::integer,d.closed
  from departures d join experiences e on e.slug=d.experience
  left join reservations r on r.departure=d.id and r.status='confirmed'
  where d.published and e.published and (include_demo or not e.demo) and d.starts_at>now()
  group by d.id order by d.starts_at;
$$;

create function request_reservation(p_key uuid,p_departure uuid,p_guests integer,p_name text,p_contact text,p_locale text,p_demo boolean)
returns jsonb language plpgsql set search_path = public as $$
declare booking reservations; trip departures; seats bigint;
begin
  perform pg_advisory_xact_lock(hashtextextended(p_key::text,0));
  select * into booking from reservations where request_key=p_key;
  if found then
    if (booking.departure,booking.guests,booking.name,booking.contact,booking.locale) is distinct from (p_departure,p_guests,p_name,p_contact,p_locale) then
      raise exception 'key_conflict';
    end if;
    return jsonb_build_object('id',booking.id,'status',booking.status,'created',false);
  end if;
  select * into trip from departures where id=p_departure for update;
  if not found or trip.closed or not trip.published or trip.starts_at<=now() or not exists
    (select 1 from experiences where slug=trip.experience and published and (p_demo or not demo)) then
    raise exception 'unavailable';
  end if;
  select coalesce(sum(guests),0) into seats from reservations where departure=trip.id and status='confirmed';
  if seats+p_guests>trip.capacity then raise exception 'capacity'; end if;
  insert into reservations(request_key,departure,guests,name,contact,locale)
    values(p_key,p_departure,p_guests,p_name,p_contact,p_locale) returning * into booking;
  return jsonb_build_object('id',booking.id,'status',booking.status,'created',true);
end;
$$;

create function change_reservation(p_id uuid,p_status text)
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
    select coalesce(sum(guests),0) into seats from reservations where departure=trip.id and status='confirmed';
    if seats+booking.guests>trip.capacity then raise exception 'capacity'; end if;
  end if;
  update reservations set status=p_status where id=p_id returning * into booking;
  return to_jsonb(booking)||'{"changed":true}';
end;
$$;

create function guard_departure() returns trigger language plpgsql set search_path = public as $$
begin
  if new.experience<>old.experience and exists(select 1 from reservations where departure=old.id) then raise exception 'bookings_exist'; end if;
  if new.capacity < (select coalesce(sum(guests),0) from reservations where departure=old.id and status='confirmed') then raise exception 'capacity'; end if;
  return new;
end;
$$;
create trigger guard_departure before update on departures for each row execute function guard_departure();
revoke execute on function upcoming_departures(boolean),request_reservation(uuid,uuid,integer,text,text,text,boolean),change_reservation(uuid,text) from public,anon,authenticated;
grant execute on function upcoming_departures(boolean),request_reservation(uuid,uuid,integer,text,text,text,boolean),change_reservation(uuid,text) to service_role;

insert into destinations(slug,published,fr,en) values
('karera',true,'{"title":"Chutes de Karera","intro":"Découvrez les cascades de Karera, dans le sud-est du Burundi."}','{"title":"Karera Falls","intro":"Discover the Karera waterfalls in southeastern Burundi."}'),
('tanganyika',true,'{"title":"Lac Tanganyika","intro":"Explorez les rives burundaises du lac Tanganyika."}','{"title":"Lake Tanganyika","intro":"Explore the Burundian shores of Lake Tanganyika."}');
insert into experiences(slug,destination,published,category,fr,en) values
('adventure-brunch-karera','karera',true,'nature','{"title":"Adventure Brunch aux chutes de Karera","intro":"La sortie annoncée pour le 11 juillet 2026 est passée.","location":"Chutes de Karera"}','{"title":"Adventure Brunch at Karera Falls","intro":"The outing advertised for July 11, 2026 has passed.","location":"Karera Falls"}');
