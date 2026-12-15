alter table public.settings
  add column facebook text,
  add column linkedin text,
  add column x text,
  add column tiktok text;

update public.settings
set tiktok = 'https://www.tiktok.com/@edenglobaltravels'
where id = 1;
