# Procédure de retour arrière — plateforme OFC V4

Branche : `securite/2026-12-21`. Aucun déploiement n’a été effectué.

## Code applicatif

1. Conserver les fichiers hors mission : `components/landing/accueil/*`, `lib/accueil-exercice-cr-chantier.ts`.
2. Pour annuler uniquement les changements de la plateforme, restaurer les fichiers listés dans `docs/SUIVI-INTERVENTION.md` depuis Git, sans `reset --hard` global.
3. Ne pas réécrire `.env.local` : il pointe vers la production.

## Migrations locales

| Migration | Retour arrière |
|---|---|
| `097_attendance_unset_status.sql` | `097_attendance_unset_status.rollback.sql` — les lignes `a_renseigner` passent à `absent` (aucune présence inventée). |
| `098_trainer_availabilities_session_docs.sql` | `098_trainer_availabilities_session_docs.rollback.sql` — table disponibilités retirée ; statuts `transmis` ramenés à `brouillon`. Le bucket `session-documents` n’est pas vidé automatiquement. |

N’appliquer ces scripts **que** sur `127.0.0.1` / `localhost`.

## Environnement de recette

- Arrêter la stack : `npx supabase stop`.
- Les données fictives (`@example.test`) ne doivent pas être copiées en production.

## Production

Aucune migration de cette intervention n’a été appliquée en production. Aucun e-mail réel n’a été envoyé.
