-- Local test fixture. Production reads exclude demo experiences unless explicitly enabled.
insert into experiences(slug,destination,published,demo,category,fr,en) values
('demo-karera','karera',true,true,'nature',
'{"title":"DÉMO — Sortie à Karera","intro":"Données de test uniquement.","location":"Karera","duration":"4 heures","included":"Guide de démonstration","itinerary":"08:00 — Départ fictif\n12:00 — Retour fictif"}',
'{"title":"DEMO — Karera outing","intro":"Test data only.","location":"Karera","duration":"4 hours","included":"Demo guide","itinerary":"08:00 — Mock departure\n12:00 — Mock return"}');
insert into departures(experience,starts_at,price_bif,capacity,published)
values ('demo-karera',now()+interval '30 days',20000,2,true),('demo-karera',now()+interval '45 days',20000,2,true);
