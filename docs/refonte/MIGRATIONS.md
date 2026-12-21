# Migrations refonte

Aucune migration n’est appliquée en production depuis cette session.

## 085 — moindre privilège (lot 1)

| Fichier | Rôle |
|---|---|
| `supabase/migrations/085_org_admin_least_privilege.sql` | Appliquer (staging d’abord) |
| `supabase/migrations/085_org_admin_least_privilege.rollback.sql` | Retour arrière |

### Effet
- `is_org_admin` : rôle `admin` **et** compte actif.
- `is_staff` : admin / formateur / moderator **et** compte actif (pédagogie LMS).
- Un formateur ne lit plus tous les `profiles`, ni les dossiers / documents des autres formateurs.
- Invitations, CRM, recrutement, écriture catalogue LMS : `is_org_admin`.
- Un formateur peut lire les `training_people` de **ses** sessions, uniquement si les tables `063` existent. Sinon ces blocs sont ignorés.

### Application (hors production)
1. Sauvegarde / snapshot de la base de staging.
2. Vérifier que `084_hardening_lms_rls.sql` est déjà appliquée **ou** non : `085` est écrite pour les deux cas (`DROP POLICY IF EXISTS`).
3. Exécuter `085_org_admin_least_privilege.sql` dans l’éditeur SQL Supabase **staging**.
4. Contrôler : un compte `formateur` ne liste plus `extranet_trainers` des autres ; un `admin` allowlist conserve l’accès.

### Retour arrière
1. Exécuter `085_org_admin_least_privilege.rollback.sql` sur la même base.
2. Revenir au commit applicatif précédent si le code lot 1 a déjà été déployé.

### Production
Ne pas appliquer. Attendre validation écrite de Laure, puis staging, puis production.
