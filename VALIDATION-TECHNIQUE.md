# VALIDATION TECHNIQUE — journal des lots

**Projet :** site-formation / laureolivie.fr  
**Règle de statut :** PASS · FAIL · NON TESTÉ · NON APPLICABLE · BLOQUÉ  
**Clôture campagne hardening :** 18/12/2026

---

## LOT 0 — Diagnostic (18/12/2026)

### Anomalies traitées
- Aucune correction code (diagnostic uniquement).
- Création des documents de suivi.

### Fichiers créés
- `AUDIT-TECHNIQUE.md`
- `PLAN-REMEDIATION.md`
- `VALIDATION-TECHNIQUE.md`
- `GUIDE-MAINTENANCE.md`

### Tests réalisés

| Contrôle | Attendu | Observé | Statut |
|----------|---------|---------|--------|
| `npm run test:auth-access` | OK | OK | PASS |
| `npm run test:invitation-secure` | OK | OK | PASS |
| `npm audit --omit=dev` | 0 high/critical | 22 vulns (baseline) | FAIL (baseline) |
| Sondes `/api/dev/*` prod | 404 | 404 | PASS |
| Sondes `/admin`, `/espace-apprenant` non auth | redirect login | 307 | PASS |
| Cron sans Bearer | 401 | 401 | PASS |
| Headers HSTS / nosniff / frame | présents | présents | PASS |
| Header CSP | présent | absent (avant patch) | FAIL → corrigé Report-Only local |
| `npx tsc --noEmit` | exit 0 | crash / abort | BLOQUÉ |
| `npm run lint` complet | exit 0 | non abouti (durée) | NON TESTÉ |
| `npm run build` | exit 0 | — | NON TESTÉ |

---

## LOT 1 — Cybersécurité

| Date | Anomalie | Correction | Test | Statut |
|------|----------|------------|------|--------|
| 18/12/2026 | P1-02 X-Powered-By | `poweredByHeader: false` | config locale | PASS local — **NON TESTÉ** prod (non déployé ; prod affiche encore X-Powered-By) |
| 18/12/2026 | P1-01 CSP | CSP-Report-Only | config locale | PASS local — **NON TESTÉ** prod |
| 18/12/2026 | P1-03 deps | `npm audit fix` + Next **16.5.3** | audit 22 → **3** | PASS partiel |
| 18/12/2026 | Auth après patch | auth + invitation | OK | PASS |

Residual : sharp / @vercel/og (pas de `--force`).

---

## LOT 2–3 — AuthZ / RLS

### Code app (prêt déploiement app)
| Anomalie | Correction |
|----------|------------|
| Auto-enrollment client / enroll-free | service role + pas de reset progression |
| Quiz / lesson-progress | service role après contrôle d’accès ; dédup quiz |
| RLS durcie | `supabase/migrations/084_hardening_lms_rls.sql` **préparée** |

### Apply SQL
| Environnement | Statut |
|---------------|--------|
| Staging dédié | **NON APPLICABLE** — aucun projet staging dans `.env.local` (une seule URL Supabase = prod) |
| Production | **NO GO** — pas d’apply sans autorisation explicite + backup |

---

## LOT 4 — Fiabilité

| Anomalie | Correction | Statut |
|----------|------------|--------|
| Upsert remet progression à 0 | `lib/ensure-enrollment.ts` | PASS local |
| Stripe / invitations / auto-enroll | branchés sur `ensureEnrollment` | PASS local |
| `/achat/succes` IDOR session | vérif `metadata.userId` + paid | PASS local |
| Checkout cours non publié | refus | PASS local |

---

## LOT 5 — Qualité

| Contrôle | Statut |
|----------|--------|
| ESLint fichiers hardenés | PASS (exit 0) |
| `tsc --noEmit` (8 Go) | BLOQUÉ (job abort / instable) |
| Build Railway | NON TESTÉ |

---

## LOT 6 — Perf / SEO / a11y (échantillon)

| Contrôle | Statut |
|----------|--------|
| `test:robots-txt` | PASS |
| Headers prod (HSTS, nosniff, frame) | PASS |
| CSP / poweredBy en prod | FAIL tant que non déployé |
| CWV field | NON TESTÉ |

---

## LOT 7 — Décision

### Matrice synthétique

| Domaine | Statut |
|---------|--------|
| Auth admin / invitations | PASS |
| Durcissement headers (code) | PASS local |
| Deps Next critical | PASS (16.5.3) |
| Isolation RLS enrollments (prod live) | FAIL résiduel jusqu’à apply `084` |
| Bucket `formations` public | FAIL résiduel (P1) — décision métier |
| Formateur = admin LMS | FAIL résiduel — décision métier |
| TypeScript full project | BLOQUÉ |
| Build prod | NON TESTÉ |

### Décision technique

**GO CONDITIONNEL**

Critères satisfaits sur le périmètre **code + tests unitaires/scripts** exécutés.  
**Conditions avant prod « durcie » :**

1. Déployer l’app (headers, Next 16.5.3, routes LMS hardenées) — **validation Laure / pipeline**.
2. Appliquer `084` **uniquement après** backup Supabase + (idéalement) clone staging — **autorisation explicite**.
3. Recette manuelle : inscription gratuite, quiz, invitation, paiement test Stripe.
4. Trancher : droits formateur LMS ; bucket `formations`.

Ceci est une **recommandation technique**, pas une autorisation de déploiement.

### Fichiers hardening (principaux)
- `next.config.ts`, `package.json` / lock (Next 16.5.3)
- `app/api/enroll-free`, `quiz/*`, `lesson-progress`, `checkout`, `stripe/webhook`, `invitation/accept`
- `app/achat/succes/page.tsx`
- `lib/ensure-enrollment.ts`, `lib/lms-auto-enroll.ts`, `lib/invitation.ts`
- `supabase/migrations/084_hardening_lms_rls.sql`
- Docs : `AUDIT-TECHNIQUE.md`, `PLAN-REMEDIATION.md`, `VALIDATION-TECHNIQUE.md`, `GUIDE-MAINTENANCE.md`
