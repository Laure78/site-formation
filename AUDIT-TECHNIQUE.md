# AUDIT TECHNIQUE — laureolivie.fr / plateforme de formation

**Date LOT 0 :** 18/12/2026  
**Branche :** `main` (ahead 5 commits vs `origin/main` au moment du diagnostic)  
**Périmètre :** monorepo Next.js unique (site vitrine + LMS + admin + extranet formateurs)  
**Méthode :** lecture code, contrôles locaux, sondes HTTP non intrusives (GET/HEAD) sur production  
**Référentiels :** OWASP ASVS 5.0.0 · Next.js Data Security · Supabase RLS · RGPD art. 5/25/32  

> Aucun secret, token, ni donnée personnelle n’est consigné ici.  
> Statuts : **confirmé** = observé / testé · **à vérifier** = hypothèse non prouvée · **hors périmètre** = décision humaine requise.

---

## 1. Cartographie

### 1.1 Applications (même dépôt, mêmes déploiements)

| Surface | URL / chemin | Rôle |
|---------|--------------|------|
| Site public SEO/GEO | `https://www.laureolivie.fr/` | Vitrine, catalogue, blog, AO, conversion RDV |
| Espace apprenant (LMS) | `/espace-apprenant`, `/cours`, `/auth/*` | Progression, quiz, messages |
| Admin LMS / ops | `/admin`, `/api/admin/*` | Contenu, sessions, recrutement, satisfaction |
| Extranet formateurs | `/espace-formateurs/*` | Dossiers Qualiopi sous-traitants, documents, missions |
| API / crons | `/api/*`, crons Vercel | Chat, Stripe, invitations, indexation, e-mails |
| BeWork | `/bework/*` | Marque distincte (même stack) |

### 1.2 Stack confirmée

| Composant | Version / constat |
|-----------|-------------------|
| Next.js | **16.1.6** (App Router) |
| React | **19.2.3** |
| TypeScript | présent |
| Tailwind CSS | v4 (projet) |
| Supabase JS / SSR | `@supabase/supabase-js` 2.99.0 · `@supabase/ssr` 0.9.0 |
| PostgreSQL | via Supabase (migrations `supabase/migrations/` ≈ 80 fichiers) |
| Auth | Supabase Auth (cookies SSR) |
| Stockage | buckets `formations`, `extranet-formateurs` (+ autres à inventorier LOT 3) |
| E-mail | Resend |
| Paiement | Stripe (webhook) |
| Hébergement app | **Railway** (`railway.toml`, Cloudflare devant — en-têtes `cf-ray`, `server: cloudflare`) |
| Crons | **Vercel** (`vercel.json` → `/api/cron/*`) |
| Lockfile | `package-lock.json` (npm) |
| o2switch | **non confirmé** pour cette app Next (mention historique / autre site) |

### 1.3 Volumes routes

| Type | Ordre de grandeur |
|------|-------------------|
| Pages `app/**/page.tsx` | ~287 |
| Route Handlers `app/api/**/route.ts` | **51** |
| Migrations SQL | ~80 |
| Migrations avec RLS/POLICY (fichiers touchés) | ~17 (couverture RLS à auditer table par table — LOT 3) |

### 1.4 Rôles applicatifs (code)

Source : `lib/auth.ts`

| Rôle | Signification code |
|------|--------------------|
| `apprenant` | défaut |
| `formateur` | traité comme **staff admin LMS** (`isAdmin` = admin \|\| formateur) |
| `admin` | staff + **allowlist e-mail** (`ADMIN_ALLOWED_EMAILS` + secours fondatrice) |

Extranet formateurs : dossier `extranet_trainers` **indépendant** du rôle LMS (peut coexister).

### 1.5 Contrôles d’accès (défense en profondeur observée)

| Couche | Mécanisme | Statut |
|--------|-----------|--------|
| Middleware | `enforceAdminAccess` sur `/admin` et `/api/admin` · `blockDevApiInProduction` | confirmé |
| Layouts / actions | `requireAdminAccess`, `requireExtranetTrainerAccess` | confirmé |
| Cron | `assertCronAuthorized` (Bearer `CRON_SECRET`, fail-closed) | confirmé |
| Prod `/api/dev/*` | 404 JSON | confirmé (sondes HEAD) |
| Prod `/admin` non auth | 307 → `/auth/connexion` | confirmé |
| Prod `/espace-apprenant` non auth | 307 → connexion | confirmé |
| Prod cron sans secret | 401 | confirmé |

### 1.6 En-têtes HTTP production (accueil)

**Présents :** HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN`, `Permissions-Policy` (camera/mic/geo).  
**Absents / à traiter :** `Content-Security-Policy` (aucune CSP observée).  
**Fuite info :** `X-Powered-By: Next.js` (à désactiver — LOT 1).

### 1.7 Intégrations externes (inventaire partiel)

Calendly (RDV) · Elfsight (avis Google) · OpenAI (agent / embeddings) · Resend · Stripe · APIs AO (BOAMP/TED/DECP) · Google OAuth (auth) · Cloudflare (edge).

### 1.8 Séparation environnements

- `.env*` gitignoré (sauf `.env.example` / `.env.local.example`) — confirmé `git check-ignore`.
- `SUPABASE_SERVICE_ROLE_KEY` réservé serveur (`lib/supabase/admin.ts`, crons, middleware admin role lookup).
- **Attention :** middleware admin utilise la service role pour lire `profiles.role` (défense OK si clé reste serveur) — documenter / revoir LOT 2.

### 1.9 État Git au diagnostic

- Branche `main`, **5 commits locaux non poussés** (design accueil / header).
- Non suivi : `scripts/provision-christophe-delgery.mjs`, captures `.tmp-*.png`.
- **Aucun commit / push** effectué dans le cadre de cet audit.

---

## 2. Bilans de référence (contrôles exécutés)

| Contrôle | Résultat | Preuve |
|----------|----------|--------|
| `npm run test:auth-access` | **PASS** | `assert-admin-access : OK` |
| `npm run test:invitation-secure` | **PASS** | `OK — assert-invitation-no-temp-password` |
| `npm audit --omit=dev` | **FAIL / dette** | 22 vulns (2 critical, 8 high, 12 moderate) |
| `npx tsc --noEmit` | **BLOQUÉ / instable** | crash Node (stack dump) — à reproduire avec mémoire accrue |
| `npm run lint` (complet) | **NON TESTÉ** | exécution trop longue / interrompue ; eslint ciblé fichiers auth OK (0 erreur) |
| `npm run build` | **NON TESTÉ** | volontairement non lancé en LOT 0 (coût / CI) |
| Sondes HTTP prod (auth gates, cron, /api/dev) | **PASS** (comportement attendu) | HEAD/GET sans credentials |

---

## 3. Anomalies classées

### P0 — critique (compromission / fuite)

| ID | Anomalie | Preuve | Statut |
|----|----------|--------|--------|
| P0-01 | RLS `enrollments` : apprenant peut s’inscrire à **tout** cours (y compris payant) via client anon | migrations `001`/`003` — policy FOR ALL `user_id = uid` | **Confirmé** — correctif app + migration `084` **préparée** (non appliquée prod) |
| P0-02 | RLS `courses` : tout user connecté peut créer un cours (`creator_id = soi`) | migration `054` | **Confirmé** — migration `084` préparée |
| P0-03 | Leçons publiées lisibles (contenu) sans inscription | migration `055` SELECT publié | **Confirmé** — mitigation progressive (phase 2 vue publique) |

> Next.js : advisory critical traité par maj **16.5.3** (18/12/2026).

### P1 — majeur (sécurité / fonctionnement essentiel)

| ID | Anomalie | Preuve | Lot |
|----|----------|--------|-----|
| P1-01 | Absence de **Content-Security-Policy** | Headers prod | 1 |
| P1-02 | En-tête **X-Powered-By: Next.js** exposé | Headers prod | 1 |
| P1-03 | Dépendances vulnérables (22) — sharp/libvips, ws, source-map-js, resend/svix/uuid, cross-spawn… | `npm audit` | 1 / 5 |
| P1-04 | Rôle `formateur` = accès **admin LMS complet** (`isAdmin`) — surface d’attaque large si compte formateur compromis | `lib/auth.ts`, `canAccessAdmin` | 2 |
| P1-05 | Upload LMS → `getPublicUrl` bucket `formations` — si bucket public, fichiers staff potentiellement listables/URL prédictibles | `app/api/upload/route.ts` | 1 / 3 |
| P1-06 | Rate-limit **en mémoire process** (inefficace multi-instance Railway) | `lib/rate-limit.ts` | 1 / 4 |
| P1-07 | Couverture RLS : peu de migrations POLICY vs volume tables — **isolement données à prouver** | inventaire migrations | 3 |
| P1-08 | `npx tsc --noEmit` instable (crash) — risque de régressions typées non détectées | exécution locale | 5 / 7 |

### P2 — dette / performance / maintenabilité

| ID | Anomalie | Lot |
|----|----------|-----|
| P2-01 | Pas de CSP Report-Only / monitoring XSS | 1 |
| P2-02 | Crons sur Vercel + app sur Railway — dual hébergeur (secret cron, latence, docs) | 7 |
| P2-03 | Suite lint complète non bornée (durée) | 5 |
| P2-04 | Scripts `/api/dev/*` présents en codebase (bloqués en prod — OK) | 1 (réduire surface) |
| P2-05 | Documentation sécurité dispersée / absente — ce dossier de suivi | 0 ✓ |

### P3 — secondaire

| ID | Anomalie | Lot |
|----|----------|-----|
| P3-01 | Permissions-Policy limitée (pas de `payment`, `usb`, etc.) | 1 |
| P3-02 | Guide maintenance préventive à formaliser | 7 |

---

## 4. Points déjà solides (ne pas casser)

- Blocage `/api/dev` en production.
- Cron fail-closed sans `CRON_SECRET`.
- Admin : rôle + allowlist e-mail pour `admin`.
- Quiz questions : **sans** `correct_index` côté client (`app/api/quiz/questions`).
- Scoring quiz côté serveur (`/api/quiz/submit`).
- Upload : auth staff, MIME/ext, taille, rate-limit, dossiers whitelist.
- Extranet : bucket privé + URLs signées (doc mise en service).
- HSTS + nosniff + frame options + referrer sur le site.

---

## 5. Décisions / autorisations requises (humain)

1. Restreindre les droits LMS des comptes `formateur` (séparer admin org vs formateur contenu) — **impact métier**.
2. Rotation secrets si suspicion (non détectée ici) — **autorisation prod**.
3. Appliquer migrations RLS en production — **jamais sans validation**.
4. MFA admin — **choix organisationnel**.
5. Objectifs RPO/RTO sauvegardes Supabase — **à définir avec la responsable**.

---

## 6. Prochaines étapes

→ Voir `PLAN-REMEDIATION.md` (LOT 1 prioritaire).  
→ Journal des corrections : `VALIDATION-TECHNIQUE.md`.  
→ Routine : `GUIDE-MAINTENANCE.md`.
