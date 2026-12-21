-- Retour arrière 088_handle_new_user_invited.sql
-- Restaure le défaut 033 (active) et la fonction 006 (sans account_status).
-- Ne réactive pas les comptes déjà créés en invited par 088.

ALTER TABLE public.profiles
  ALTER COLUMN account_status SET DEFAULT 'active';

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  fname text;
  lname text;
  ffull text;
BEGIN
  ffull := coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', '');
  fname := coalesce(new.raw_user_meta_data->>'first_name', new.raw_user_meta_data->>'given_name', split_part(trim(ffull), ' ', 1));
  lname := coalesce(new.raw_user_meta_data->>'last_name', new.raw_user_meta_data->>'family_name',
    CASE WHEN position(' ' IN trim(ffull)) > 0 THEN nullif(trim(substring(trim(ffull) FROM position(' ' IN trim(ffull)) + 1)), '') ELSE null END);
  INSERT INTO public.profiles (id, email, full_name, first_name, last_name)
  VALUES (new.id, new.email, nullif(trim(ffull), ''), nullif(trim(fname), ''), nullif(trim(lname), ''));
  RETURN new;
END;
$$;
