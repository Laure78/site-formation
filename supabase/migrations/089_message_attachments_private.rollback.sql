-- Retour arrière 089 : le bucket privé n’est pas supprimé s’il contient des fichiers.
-- On le laisse privé. Les pièces déjà envoyées via `msgatt:` restent inaccessibles
-- tant que le code applicatif H6 est déployé.
-- Pour rouvrir uniquement si le bucket est vide et qu’aucune pièce `msgatt:` n’existe :

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM storage.objects WHERE bucket_id = 'message-attachments'
  ) THEN
    DELETE FROM storage.buckets WHERE id = 'message-attachments';
  END IF;
END $$;
