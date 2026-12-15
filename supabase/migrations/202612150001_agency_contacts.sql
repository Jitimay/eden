alter table public.settings add column alternate_phone text;

update public.settings
set phone = coalesce(nullif(phone, ''), '+257 66 93 08 08'),
    alternate_phone = '+257 62 44 96 93',
    email = coalesce(nullif(email, ''), 'edenglobaltravels@gmail.com'),
    business = coalesce(nullif(business, ''), 'Rohero I, Avenue du 18 Septembre – Bujumbura')
where id = 1;
