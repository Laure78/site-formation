-- ============================================================
-- SEC-H5 : un compte Auth créé hors invitation n’est pas actif
--
-- ⚠️ NE PAS APPLIQUER EN PRODUCTION sans validation Laure.
-- Appliquer d’abord sur une base de staging.
-- Rollback : supabase/migrations/088_handle_new_user_invited.rollback.sql
--
-- Les profils existants ne sont pas modifiés.
-- Les invitations applicatives posent déjà account_status = invited
-- puis active à l’acceptation POST.
-- ============================================================

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'profiles'
      AND column_name = 'account_status'
  ) THEN
    ALTER TABLE public.profiles
      ALTER COLUMN account_status SET DEFAULT 'invited';
  END IF;
END $$;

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
  fname := coalesce(
    new.raw_user_meta_data->>'first_name',
    new.raw_user_meta_data->>'given_name',
    split_part(trim(ffull), ' ', 1)
  );
  lname := coalesce(
    new.raw_user_meta_data->>'last_name',
    new.raw_user_meta_data->>'family_name',
    CASE
      WHEN position(' ' IN trim(ffull)) > 0
      THEN nullif(trim(substring(trim(ffull) FROM position(' ' IN trim(ffull)) + 1)), '')
      ELSE null
    END
  );

  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'profiles'
      AND column_name = 'account_status'
  ) THEN
    INSERT INTO public.profiles (id, email, full_name, first_name, last_name, account_status)
    VALUES (
      new.id,
      new.email,
      nullif(trim(ffull), ''),
      nullif(trim(fname), ''),
      nullif(trim(lname), ''),
      'invited'
    );
  ELSE
    INSERT INTO public.profiles (id, email, full_name, first_name, last_name)
    VALUES (
      new.id,
      new.email,
      nullif(trim(ffull), ''),
      nullif(trim(fname), ''),
      nullif(trim(lname), '')
    );
  END IF;

  RETURN new;
END;
$$;
