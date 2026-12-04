alter table settings alter column name set default 'Eden Global Travels';
update settings set name = 'Eden Global Travels'
where id = 1 and name = 'Eden Travel Agency';

-- Refresh the starter campaign copy while preserving staff edits.
update experiences set fr = jsonb_set(fr, '{intro}', to_jsonb('Annoncée pour le 11 juillet 2026, cette édition proposait de découvrir les chutes de Karera autour d’un programme mêlant aventure, gastronomie, musique et culture.'::text))
where slug = 'adventure-brunch-karera' and fr->>'intro' = 'La sortie annoncée pour le 11 juillet 2026 est passée.';
update experiences set en = jsonb_set(en, '{intro}', to_jsonb('Advertised for July 11, 2026, this edition invited guests to discover Karera Falls through adventure, dining, music, and culture.'::text))
where slug = 'adventure-brunch-karera' and en->>'intro' = 'The outing advertised for July 11, 2026 has passed.';
