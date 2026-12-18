# GUIDE DE MAINTENANCE PRÉVENTIVE — laureolivie.fr

**Public :** Laure / prestataire technique  
**Périmètre :** site public + LMS + admin + extranet formateurs (dépôt `site-formation`)  
**Ne contient aucun secret.**

---

## 1. Avant chaque publication (checklist courte)

1. `git status` — pas de `.env*` ni fichiers `.private/`
2. `npm run test:auth-access`
3. `npm run test:invitation-secure`
4. `npm run lint` (ou périmètre touché)
5. `npm run build` (ou pipeline Railway)
6. Vérifier manuellement : `/`, `/formations`, `/auth/connexion`, `/admin` (redirect), une fiche formation
7. Pas de déploiement automatique depuis cet audit — **validation humaine**

---

## 2. Hebdomadaire

| Contrôle | Comment |
|----------|---------|
| Vulnérabilités deps | `npm audit --omit=dev` |
| Erreurs runtime | logs Railway + évent. Vercel cron failures |
| Accès admin | comptes staff encore nécessaires ? |
| Sauvegardes Supabase | console Supabase — rétention / PITR (paramètres à confirmer) |

---

## 3. Mensuel

| Contrôle | Comment |
|----------|---------|
| Revue dépendances majeures | Next, React, Supabase, Resend, Stripe |
| RLS / Storage | échantillon : apprenant A ≠ B (staging) |
| Certificats / domaines | www + apex redirect |
| Crons | satisfaction, reindex, rappels RDV — 401 sans secret OK |
| Performance | Search Console / CWV field data |

---

## 4. En cas d’incident sécurité

1. Ne pas committer de secrets dans le chat ou le dépôt.
2. Révoquer / tourner les clés concernées (Supabase service role, Resend, Stripe, OpenAI, CRON_SECRET) **après décision Laure**.
3. Vérifier sessions Auth (revoke) si compte staff compromis.
4. Consulter `AUDIT-TECHNIQUE.md` + journal `VALIDATION-TECHNIQUE.md`.

---

## 5. Environnements

| Env | Usage | Écriture données métier |
|-----|-------|-------------------------|
| Local (`.env.local`) | dev | projet Supabase de dev si configuré |
| Production (Railway + Supabase prod) | live | **interdiction** sans autorisation + plan de rollback |
| Vercel crons | déclencheurs HTTP | auth Bearer obligatoire |

Tests d’autorisation et migrations : **staging / projet Supabase dédié** — jamais sur la prod par défaut.

---

## 6. Contacts techniques (rôles, pas secrets)

- Hébergement app : Railway  
- Edge / DNS : Cloudflare  
- Auth / BDD / Storage : Supabase  
- Crons : Vercel  
- E-mail transactionnel : Resend  

---

## 7. Documents liés

- `AUDIT-TECHNIQUE.md` — cartographie et anomalies
- `PLAN-REMEDIATION.md` — lots
- `VALIDATION-TECHNIQUE.md` — preuves PASS/FAIL
- `docs/extranet-formateurs-mise-en-service.md`
- `docs/CONNEXION-ADMIN.md`
- `.cursorrules` / `CLAUDE.md`
