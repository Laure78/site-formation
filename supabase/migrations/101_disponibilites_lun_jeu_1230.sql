-- Disponibilités rendez-vous découverte : lundi et jeudi, 10 h–12 h 30.
-- N'altère pas les rendez-vous déjà confirmés.

delete from public.availabilities;

insert into public.availabilities (jour, heure_debut, heure_fin) values
  (1, '10:00'::time, '12:30'::time),  -- Lundi
  (4, '10:00'::time, '12:30'::time);  -- Jeudi
