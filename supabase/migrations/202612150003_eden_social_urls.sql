update public.settings
set facebook = coalesce(nullif(facebook, ''), 'https://www.facebook.com/profile.php?id=61590764172663'),
    linkedin = coalesce(nullif(linkedin, ''), 'https://www.linkedin.com/in/eden-global-travels-92bab2386/'),
    x = coalesce(nullif(x, ''), 'https://x.com/TravelEdenNow')
where id = 1;
