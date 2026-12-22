# Suivi — refonte plateforme OFC (V4)

Date : 21/12/2026. Branche de travail : `securite/2026-12-21` (modifications locales sécurité/MFA conservées).  
Aucun commit, aucun déploiement, aucune migration appliquée en production.

## Audit initial (synthèse)

Stack vérifiée : Next.js 16.5.3, React 19.2.4, Supabase, Resend. LMS : `courses` / `modules` / `lessons` (un type par leçon) / `lesson_resources`. Sessions : tables `training_*` (migration 063, absente du cache API production au 21/12).

| Fonctionnalité | État actuel (avant V4) | Défaut | Priorité |
|---|---|---|---|
| Upload PDF leçon | Cassé | `FileUploadButton` envoyait `folder=lessons` refusé par `/api/upload` | P0 |
| Éditeur pédagogique | Type unique vidéo/PDF/texte/lien/quiz | Pas de blocs, pas de YouTube dédié | P1 |
| Duplication formation | Bouton décoratif | Aucune copie réelle | P1 |
| Quiz apprenant | « à implémenter » | API existante non branchée | P1 |
| Liste apprenants | Liste brute | Pas de recherche, filtres, pagination | P1 |
| Suspension compte / inscription | Colonnes présentes | Aucune UI | P1 |
| Tableau de bord | Compteurs génériques + revenus | Pas les indicateurs V4, charge `session_logs` | P1 |
| Versionnement brouillon/publié | Absent | Toute sauvegarde était visible apprenant | P1 |
| Médiathèque / prompts | Absents | — | P2 |
| Entreprises | Création + liste | Erreur table → liste vide | P2 |
| Pagination sessions | Texte seul | Pas de liens page | P2 |

Les lots 0–2 et l’audit sécurité du 21/12 restent la référence accès / invitations (`docs/refonte/`).

## Architecture retenue

- Blocs pédagogiques stockés dans `lessons.content_text` au format JSON `__ofcLesson: 1` (brouillon, publié, versions). Compatible sans migration. Les leçons historiques restent lisibles.
- Publication explicite : l’apprenant ne voit que `publishedBlocks`, corrigés de quiz et d’exercices retirés côté serveur.
- Duplication : copie cours / modules / leçons / ressources / questions, **sans** inscriptions ni progressions.
- Migration additive `091_lms_assignment_submissions.sql` **non appliquée**. L’upload de dépôt fonctionne même si l’insert journal échoue.
- Dépôt de travail : le serveur vérifie que le bloc `assignment` est publié et accessible, puis refuse un dépôt hors périmètre.

## Fichiers principaux

Créés : `lib/lms/*`, éditeur `LessonBlockEditor` + `BlockSettingsPanel`, rendu `LessonBlocksView`, `/admin/mediatheque`, `/admin/prompts`, `/espace-apprenant/prompts`, actions leçon/duplication/copie de bloc, API dépôt, migration 091.

Modifiés : upload, lecteur apprenant, dashboard, menu admin, liste apprenants, duplication formation, quiz, accès inscription `cancelled`, navigation espace apprenant.

## Tests exécutés (21/12/2026)

- `npx tsx scripts/assert-lms-blocks.ts` : OK
- `NODE_OPTIONS=--max-old-space-size=4096 npx tsc --noEmit` : OK
- ESLint des fichiers LMS touchés dans cette passe : OK
- `EMAIL_MODE=simulate npm run test:auth-access` : OK
- `EMAIL_MODE=simulate npm run test:invitation-secure` : OK
- `EMAIL_MODE=simulate npm run test:lot1-permissions` : OK
- `EMAIL_MODE=simulate npm run test:lot2-invitations` : OK
- `npm run test:robots-txt` : OK
- `NODE_OPTIONS=--max-old-space-size=4096 npm run build` : OK (routes `/admin/mediatheque`, `/admin/prompts`, `/espace-apprenant/prompts` présentes)
- Contrôle HTTP local : `/` et `/formations` en 200 ; `/admin*` et `/espace-apprenant/prompts` → connexion ; `POST /api/lms/assignment` sans session → 401
- Recette authentifiée éditeur / duplication / publication / dépôt : **non exécutée** (pas de session admin dans le navigateur de recette)

## Restant

- Éditeur : favoris de blocs, modèles de leçon, barre d’outils visuelle riche type Word
- Version pédagogique figée par session
- Durée d’accès LMS (`access_until`)
- Éditeur des e-mails d’invitation
- Recherche / pagination serveur de la liste apprenants (filtre actuellement côté client)
- Isolation ressources par entreprise dans le LMS
- Médiathèque : dossiers, remplacement, dépendances
- Recette navigateur authentifiée 360–1920 px
- Journal des dépôts : appliquer 091 uniquement sur un staging

## Retour arrière

1. Restaurer les fichiers applicatifs depuis Git (sans toucher aux modifications sécurité déjà présentes avant cette passe, sauf fusion).
2. Les leçons déjà converties en JSON restent lisibles par l’éditeur ; un rollback code sans reconversion réafficherait le JSON brut côté ancien lecteur — ne pas revenir au lecteur historique sans reconvertir les leçons.
3. Migration 091 : `091_lms_assignment_submissions.rollback.sql`.

## Bloqué

- Staging Supabase absent : migrations 063/085/091 non appliquées.
- Recette authentifiée complète : pas de comptes de test hors production.
- `EMAIL_MODE` : aucun envoi réel pendant cette passe.
