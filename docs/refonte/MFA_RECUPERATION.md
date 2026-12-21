# MFA administrateur — procédure de récupération

Date : 21/12/2026. La MFA n’est **pas obligatoire**. Elle ne s’applique qu’après enrôlement volontaire d’un facteur TOTP vérifié.

## Enrôlement

1. Activer MFA TOTP dans le tableau de bord Supabase Auth (projet staging d’abord).
2. Se connecter en admin, ouvrir `/admin/mfa`.
3. Scanner le QR avec une application d’authentification, saisir le code à 6 chiffres.
4. Vérifier une déconnexion / reconnexion : le code TOTP est demandé.

## Perte du téléphone / application

1. Un second administrateur (ou Laure) ouvre le projet Supabase → Authentication → l’utilisateur concerné.
2. Supprimer le facteur MFA de ce compte (action tableau de bord, hors application).
3. La personne se reconnecte avec e-mail + mot de passe uniquement.
4. Ré-enrôler un nouveau facteur sur `/admin/mfa`.
5. Journaliser l’incident (qui, quand, quel compte) hors dépôt public.

## Interdits

- Ne pas rendre la MFA obligatoire avant d’avoir testé cette récupération sur staging.
- Ne pas stocker de codes de secours dans le dépôt, un e-mail ou un chat.
- Ne pas désactiver MFA en production depuis une session applicative compromise : passer par le tableau de bord, après vérification d’identité.

## État

Pages `/admin/mfa` et `/auth/mfa` préparées. Aucune obligation. Projet Auth production non modifié depuis cette session.
