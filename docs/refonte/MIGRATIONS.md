# Migrations refonte

Aucune migration n’est appliquée en production depuis cette session, sauf mention contraire après exécution réelle.

Le 22/12/2026, Laure a autorisé l’application en production de `085`, `090` et `094`. `096` complète le même périmètre (ressources de leçon et lecture des cours non publiés). Ordre : `085`, puis `094`, puis `090`, puis `096`.

Le 21/12/2026, Laure a autorisé l’application de `063` puis `085` **sur staging**. Aucun projet staging n’est configuré : `.env.local` pointe vers le projet Supabase de production. Ces migrations n’ont donc **pas** été exécutées.

## 063 — sessions opérationnelles

| Fichier | Rôle |
|---|---|
| `supabase/migrations/063_training_ops.sql` | Créer `training_*` (prérequis de certaines policies `085`) |

À appliquer sur staging **avant** `085`. Absente du cache API de production au 21/12/2026 (`training_sessions` → 404).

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

## 087 — durcissement sécurité (audit 21/12/2026)

| Fichier | Rôle |
|---|---|
| `supabase/migrations/087_security_hardening.sql` | `search_path` helpers messagerie, revoke quiz client, journal extranet sans UPDATE/DELETE, revoke RPC jeton clair |
| `supabase/migrations/087_security_hardening.rollback.sql` | Retour arrière des GRANT |

À appliquer sur staging **après** `084` et `085`. **Non appliquée.** Production interdite.

## 088 — nouveaux comptes Auth en `invited` (SEC-H5)

| Fichier | Rôle |
|---|---|
| `supabase/migrations/088_handle_new_user_invited.sql` | `handle_new_user` + défaut `account_status = invited` |
| `supabase/migrations/088_handle_new_user_invited.rollback.sql` | Restaure le défaut `active` et la fonction 006 |

Les profils existants ne sont pas modifiés. **Non appliquée.** Production interdite.

## 089 — pièces jointes messages privées (SEC-H6)

| Fichier | Rôle |
|---|---|
| `supabase/migrations/089_message_attachments_private.sql` | Bucket privé `message-attachments` |
| `supabase/migrations/089_message_attachments_private.rollback.sql` | Suppression seulement si le bucket est vide |

Le code H6 refuse l’upload public. Sans 089, l’upload de pièce jointe répond 503. Les médias de cours restent dans `formations`. **Non appliquée.**

## 090 — messages : moindre privilège formateur (SEC-H7)

| Fichier | Rôle |
|---|---|
| `supabase/migrations/090_messages_least_privilege.sql` | Un formateur ne lit plus les DM dont il n’est pas participant |
| `supabase/migrations/090_messages_least_privilege.rollback.sql` | Restaure les policies 009 / 057 |

Impact : conversations privées. Discussions de cours : inscrit, admin, ou formateur d’une session confiée. Admin : lecture de modération. Dépend de `trainer_can_read_course` (`094`). **Non appliquée.**

## 093 — hash des jetons satisfaction (SEC-M5)

| Fichier | Rôle |
|---|---|
| `supabase/migrations/093_satisfaction_token_hash.sql` | Colonnes `access_token_hash` et `access_token_expires_at` |
| `supabase/migrations/093_satisfaction_token_hash.rollback.sql` | Retrait des colonnes |

Le code cherche le hash puis le jeton en clair. **Non appliquée.** Production interdite.

## 094 — lecture des leçons réservée (SEC-M11)

| Fichier | Rôle |
|---|---|
| `supabase/migrations/094_lessons_enrollment_read.sql` | SELECT leçons : inscrit, admin, ou formateur d’une session confiée ; vue catalogue `lessons_catalogue` |
| `supabase/migrations/094_lessons_enrollment_read.rollback.sql` | Restaure la lecture « cours publié » |

Le programme public `/cours/[slug]` lit la vue si elle existe, sinon l’ancien embed. Un formateur sans mission confiée ne lit aucune leçon. **Non appliquée** tant que l’exécution SQL n’a pas abouti.

## 096 — ressources de leçon et cours non publiés

| Fichier | Rôle |
|---|---|
| `supabase/migrations/096_lesson_resources_assigned_read.sql` | SELECT ressources : inscrit, admin, ou session confiée ; cours non publiés fermés au formateur hors session |
| `supabase/migrations/096_lesson_resources_assigned_read.rollback.sql` | Restaure les policies 055 / 085 |

À appliquer après `094`. **Non appliquée.**

## 095 — likes communauté (SEC-M8)

| Fichier | Rôle |
|---|---|
| `supabase/migrations/095_community_likes_least_privilege.sql` | SELECT authentifié ; INSERT/UPDATE/DELETE du seul auteur |
| `supabase/migrations/095_community_likes_least_privilege.rollback.sql` | Restaure les policies 084 |

**Non appliquée.** Production interdite.

## 086 — traçabilité d’envoi (lot 2)

| Fichier | Rôle |
|---|---|
| `supabase/migrations/086_invitations_envoi_trace.sql` | Colonnes de suivi + journal `org_email_sends` |
| `supabase/migrations/086_invitations_envoi_trace.rollback.sql` | Retour arrière |

Le code lot 2 **n’exige pas** `086` : invitations formateur et centre des invitations s’appuient sur les tables déjà présentes (`invitations`, `extranet_trainer_invitations`). Ne pas appliquer en production.
