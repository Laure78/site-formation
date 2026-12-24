# Agenda de réservation v2 — Google Agenda + Meet

## Activation

1. Appliquer `supabase/migrations/099_booking_v2.sql`  
   `node --env-file=.env.local scripts/apply-booking-v2-migration.mjs`  
   (nécessite `DATABASE_URL` ou `SUPABASE_DB_PASSWORD`).
2. Créer un client OAuth 2.0 Google (application Web).
3. URI de redirection : `https://www.laureolivie.fr/api/booking/google/callback`  
   (et `http://localhost:3000/api/booking/google/callback` en local).
4. Variables serveur : `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET`, `BOOKING_TOKEN_SECRET`.
5. Admin → Rendez-vous → Paramètres → Connecter Google Agenda.
6. Vérifier les horaires dans `/admin/disponibilites` (ne pas inventer de plages).

Tant que la migration **et** Google ne sont pas prêts, `/prendre-rdv` conserve l’agenda Calendly déjà en service. Les boutons « Prendre RDV » restent des liens HTML vers `/prendre-rdv`.

Aperçu local de l’interface (jamais en production) : `/prendre-rdv?widget=1`. Aucune réservation réelle n’est créée dans cet aperçu.

## Comportement

- Visio Google Meet uniquement, 30 minutes.
- Disponibilités calculées côté serveur (plages, FreeBusy, holds, tampons).
- Aucun titre d’événement Google n’est exposé.
- Pages `/merci-rdv` et `/rdv/[token]` : `noindex`.
- Rappels : veille 15 h Paris (`/api/cron/rdv-reminders`) ; H-1 optionnel via `/api/cron/booking-sync`.
- Admin : modification ou annulation d’un rendez-vous, blocage d’une période de dates, ouvertures exceptionnelles.

## Limite assumée

FreeBusy et la création d’événement sont deux opérations distinctes. Un événement externe peut apparaître entre les deux. Le système revérifie, détecte le conflit et n’invente pas de lien Meet.
