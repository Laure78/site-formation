-- Retour arrière 090 : restaure les policies 009 / 057 (staff lit tout).
-- Moins restrictif : n’appliquer qu’après décision explicite.

DROP POLICY IF EXISTS "Conversations: lecture participant" ON public.conversations;
CREATE POLICY "Conversations: lecture participant" ON public.conversations FOR SELECT USING (
  (type = 'direct' AND public.is_conversation_participant(id, auth.uid()))
  OR (type = 'course' AND public.can_access_course_conversation(id, auth.uid()))
  OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role IN ('admin', 'formateur'))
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
      AND public.can_access_course_conversation(conversation_id, auth.uid())
    )
    OR public.is_staff(auth.uid())
  );

DROP POLICY IF EXISTS "Messages: lecture participant" ON public.messages;
CREATE POLICY "Messages: lecture participant" ON public.messages FOR SELECT USING (
  (EXISTS (SELECT 1 FROM public.conversations c WHERE c.id = conversation_id AND c.type = 'direct')
   AND public.is_conversation_participant(conversation_id, auth.uid()))
  OR (EXISTS (SELECT 1 FROM public.conversations c WHERE c.id = conversation_id AND c.type = 'course')
      AND public.can_access_course_conversation(conversation_id, auth.uid()))
  OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role IN ('admin', 'formateur'))
);

DROP POLICY IF EXISTS "Messages: update propre ou admin" ON public.messages;
CREATE POLICY "Messages: update propre ou admin" ON public.messages FOR UPDATE USING (
  auth.uid() = sender_id OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role IN ('admin', 'formateur'))
);

DROP POLICY IF EXISTS "Attachments: lecture si message visible" ON public.message_attachments;
CREATE POLICY "Attachments: lecture si message visible" ON public.message_attachments FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.messages m
    WHERE m.id = message_id AND (
      public.is_conversation_participant(m.conversation_id, auth.uid())
      OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role IN ('admin', 'formateur'))
    )
  )
);

DROP FUNCTION IF EXISTS public.is_message_admin(uuid);
