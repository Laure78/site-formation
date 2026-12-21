-- Retour arrière 095 : rétablit la policy 084 si présente, sinon 004.

DO $$
BEGIN
  IF to_regclass('public.community_likes') IS NULL THEN
    RETURN;
  END IF;

  DROP POLICY IF EXISTS "Likes: lecture authentifiée" ON public.community_likes;
  DROP POLICY IF EXISTS "Likes: insert propre" ON public.community_likes;
  DROP POLICY IF EXISTS "Likes: update propre" ON public.community_likes;
  DROP POLICY IF EXISTS "Likes: delete propre" ON public.community_likes;
  DROP POLICY IF EXISTS "Likes: lecture auth" ON public.community_likes;
  DROP POLICY IF EXISTS "Likes: écriture propre" ON public.community_likes;
  DROP POLICY IF EXISTS "Likes: all" ON public.community_likes;

  CREATE POLICY "Likes: lecture auth"
    ON public.community_likes
    FOR SELECT
    TO authenticated
    USING (true);

  CREATE POLICY "Likes: écriture propre"
    ON public.community_likes
    FOR ALL
    TO authenticated
    USING (user_id = (SELECT auth.uid()))
    WITH CHECK (user_id = (SELECT auth.uid()));
END $$;
