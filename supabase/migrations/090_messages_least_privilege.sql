-- ============================================================
-- SEC-H7 : un formateur ne lit plus toutes les conversations
--
-- ⚠️ NE PAS APPLIQUER EN PRODUCTION sans validation Laure.
-- Appliquer d’abord sur une base de staging.
-- Rollback : supabase/migrations/090_messages_least_privilege.rollback.sql
--
-- Impact : un compte `formateur` ne voit plus les messages privés
-- dont il n’est pas participant. Les discussions de cours sont
-- lisibles par l’admin, les inscrits, ou le formateur d’une session
-- confiée (`trainer_can_read_course`, migration 094). Un `admin`
-- conserve la lecture de modération.
-- Appliquer après 085 et 094.
-- ============================================================

CREATE OR REPLACE FUNCTION public.is_message_admin(uid uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles p
    WHERE p.id = uid
      AND p.role = 'admin'
  );
$$;

REVOKE ALL ON FUNCTION public.is_message_admin(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_message_admin(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_message_admin(uuid) TO service_role;

DROP POLICY IF EXISTS "Conversations: lecture participant" ON public.conversations;
CREATE POLICY "Conversations: lecture participant" ON public.conversations
  FOR SELECT
  USING (
    (type = 'direct' AND public.is_conversation_participant(id, auth.uid()))
    OR (
      type = 'course'
      AND (
        public.can_access_course_conversation(id, auth.uid())
        OR public.is_message_admin(auth.uid())
        OR EXISTS (
          SELECT 1 FROM public.conversations conv
          WHERE conv.id = conversations.id
            AND conv.course_id IS NOT NULL
            AND public.trainer_can_read_course(auth.uid(), conv.course_id)
        )
      )
    )
    OR public.is_message_admin(auth.uid())
  );

DROP POLICY IF EXISTS "Participants: lecture si conv visible" ON public.conversation_participants;
CREATE POLICY "Participants: lecture si conv visible" ON public.conversation_participants
  FOR SELECT
  USING (
    (
      EXISTS (
        SELECT 1 FROM public.conversations c
        WHERE c.id = conversation_participants.conversation_id
          AND c.type = 'direct'
      )
      AND public.is_conversation_participant(conversation_id, auth.uid())
    )
    OR (
      EXISTS (
        SELECT 1 FROM public.conversations c
        WHERE c.id = conversation_participants.conversation_id
          AND c.type = 'course'
      )
      AND (
        public.can_access_course_conversation(conversation_id, auth.uid())
        OR public.is_message_admin(auth.uid())
        OR EXISTS (
          SELECT 1 FROM public.conversations conv
          WHERE conv.id = conversation_participants.conversation_id
            AND conv.course_id IS NOT NULL
            AND public.trainer_can_read_course(auth.uid(), conv.course_id)
        )
      )
    )
    OR public.is_message_admin(auth.uid())
  );

DROP POLICY IF EXISTS "Messages: lecture participant" ON public.messages;
CREATE POLICY "Messages: lecture participant" ON public.messages
  FOR SELECT
  USING (
    (
      EXISTS (
        SELECT 1 FROM public.conversations c
        WHERE c.id = conversation_id AND c.type = 'direct'
      )
      AND public.is_conversation_participant(conversation_id, auth.uid())
    )
    OR (
      EXISTS (
        SELECT 1 FROM public.conversations c
        WHERE c.id = conversation_id AND c.type = 'course'
      )
      AND (
        public.can_access_course_conversation(conversation_id, auth.uid())
        OR public.is_message_admin(auth.uid())
        OR EXISTS (
          SELECT 1 FROM public.conversations conv
          WHERE conv.id = messages.conversation_id
            AND conv.course_id IS NOT NULL
            AND public.trainer_can_read_course(auth.uid(), conv.course_id)
        )
      )
    )
    OR public.is_message_admin(auth.uid())
  );

DROP POLICY IF EXISTS "Messages: update propre ou admin" ON public.messages;
CREATE POLICY "Messages: update propre ou admin" ON public.messages
  FOR UPDATE
  USING (
    auth.uid() = sender_id
    OR public.is_message_admin(auth.uid())
  );

DROP POLICY IF EXISTS "Attachments: lecture si message visible" ON public.message_attachments;
CREATE POLICY "Attachments: lecture si message visible" ON public.message_attachments
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.messages m
      WHERE m.id = message_id
        AND (
          public.is_conversation_participant(m.conversation_id, auth.uid())
          OR (
            EXISTS (
              SELECT 1 FROM public.conversations c
              WHERE c.id = m.conversation_id AND c.type = 'course'
            )
            AND (
              public.can_access_course_conversation(m.conversation_id, auth.uid())
              OR public.is_message_admin(auth.uid())
              OR EXISTS (
                SELECT 1 FROM public.conversations conv
                WHERE conv.id = m.conversation_id
                  AND conv.course_id IS NOT NULL
                  AND public.trainer_can_read_course(auth.uid(), conv.course_id)
              )
            )
          )
          OR public.is_message_admin(auth.uid())
        )
    )
  );
