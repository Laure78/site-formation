-- Durée du rendez-vous découverte : 15 minutes (source site-config).
-- N'altère pas les rendez-vous déjà confirmés.

alter table public.booking_settings
  alter column duration_minutes set default 15;

alter table public.booking_settings
  alter column slot_interval_minutes set default 15;

update public.booking_settings
set duration_minutes = 15,
    slot_interval_minutes = case
      when slot_interval_minutes = 30 then 15
      else slot_interval_minutes
    end,
    updated_at = now()
where id = 'default'
  and (duration_minutes = 30 or slot_interval_minutes = 30);
