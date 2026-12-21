-- ============================================================
-- SEC-M8 : likes communauté — lecture authentifiée, écriture propre
--
-- ⚠️ NE PAS APPLIQUER EN PRODUCTION sans validation Laure.
-- Appliquer d’abord sur une base de staging.
-- Rollback : supabase/migrations/095_community_likes_least_privilege.rollback.sql
-- ============================================================

DO $$
BEGIN
  IF to_regclass('public.community_likes') IS NULL THEN
    RETURN;
  END IF;

  DROP POLICY IF EXISTS "Likes: all" ON public.community_likes;
  DROP POLICY IF EXISTS "Likes: lecture auth" ON public.community_likes;
  DROP POLICY IF EXISTS "Likes: écriture propre" ON public.community_likes;
  DROP POLICY IF EXISTS "Likes: lecture authentifiée" ON public.community_likes;
  DROP POLICY IF EXISTS "Likes: insert propre" ON public.community_likes;
  DROP POLICY IF EXISTS "Likes: update propre" ON public.community_likes;
  DROP POLICY IF EXISTS "Likes: delete propre" ON public.community_likes;

  CREATE POLICY "Likes: lecture authentifiée"
    ON public.community_likes
    FOR SELECT
    TO authenticated
    USING (true);

  CREATE POLICY "Likes: insert propre"
    ON public.community_likes
    FOR INSERT
    TO authenticated
    WITH CHECK (user_id = (SELECT auth.uid()));

  CREATE POLICY "Likes: update propre"
    ON public.community_likes
    FOR UPDATE
    TO authenticated
    USING (user_id = (SELECT auth.uid()))
    WITH CHECK (user_id = (SELECT auth.uid()));

  CREATE POLICY "Likes: delete propre"
    ON public.community_likes
    FOR DELETE
    TO authenticated
    USING (user_id = (SELECT auth.uid()));

  REVOKE ALL ON TABLE public.community_likes FROM anon;
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.community_likes TO authenticated;
END $$;
