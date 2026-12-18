# PLAN DE REMÉDIATION — hardening plateforme OFC

**Aligné sur :** `AUDIT-TECHNIQUE.md` (LOT 0 — 18/12/2026)  
**Règle :** lots cohérents · corrections locales réversibles · **aucune écriture prod / migration / déploiement / commit** sans autorisation Laure.

---

## LOT 0 — Diagnostic ✓

- [x] Cartographie site / LMS / admin / extranet / API
- [x] Bilans de référence (auth tests, audit npm, sondes HTTP)
- [x] Classification P0–P3
- [x] Documents de suivi créés

**Prochain :** LOT 1

---

## LOT 1 — Cybersécurité critique (avancé — 18/12/2026)

Objectif : réduire la surface d’attaque sans casser Calendly / GA4 / Elfsight / iframes RDV.

| Priorité | Action | Statut |
|----------|--------|--------|
| P1-02 | `poweredByHeader: false` | **fait** (local) |
| P1-01 | CSP **Report-Only** (gtag, Calendly, Elfsight, Cloudflare, Supabase) | **fait** (local) — enforce = plus tard |
| P1-03 | `npm audit fix` sans `--force` | **fait** (22 → 5) |
| P1-03b | `next@16.5.3` / sharp via `--force` | **en attente autorisation** |
| P1-05 | Bucket `formations` public vs privé | **à faire** (LOT 3 / dashboard) |
| P2-04 | `/api/dev` déjà double garde (middleware + NODE_ENV) | OK |
| P1-06 | Rate-limit mémoire documenté | OK (pas d’Upstash sans décision) |

**Interdit en LOT 1 :** rotation secrets prod, changement RLS live, MFA forcée.

---

## LOT 2 — Authentification & autorisations (avancé)

- [x] Audit Route Handlers LMS (quiz, enroll, progress, chat)
- [x] Correctifs app : enroll-free, quiz, lesson-progress (service role après authz)
- [ ] Matrice formateur LMS vs admin org — **décision métier**
- [ ] Tests A≠B automatisés

---

## LOT 3 — Base de données & stockage (avancé)

- [x] Audit RLS migrations LMS → P0 enrollments / courses / lessons
- [x] Migration **`084_hardening_lms_rls.sql` préparée** — **pas d’apply prod**
- [ ] Apply staging + recette parcours apprenant
- [ ] Bucket `formations` : public → stratégie signée
- [ ] Vérifier policies manuelles `quiz_questions` en prod (SQL Editor)

---

## LOT 4 — Fiabilité plateforme formation

- Parcours inscription → enrollment → leçon → quiz → attestation
- Idempotence progression / doubles soumissions
- Webhook Stripe, invitations, satisfaction
- Pas de modification des seuils de réussite quiz sans validation métier (70 % actuel)

---

## LOT 5 — Qualité & architecture

- Stabiliser `tsc` (mémoire / scope)
- ESLint borné CI
- Réduire doublons accès auth
- Pas de refonte massive

---

## LOT 6 — Performance, SEO, a11y

- Préserver URLs, schema, CTA, charte
- CWV : lab vs field (Search Console / CrUX)
- Pas de noindex « sécurité »

---

## LOT 7 — Tests, maintenance, validation finale

- Matrice PASS/FAIL/NON TESTÉ
- `GUIDE-MAINTENANCE.md` opérationnel
- Décision GO / GO CONDITIONNEL / NO GO

---

## Ordre d’exécution immédiat

1. ~~LOT 1–2–4 code~~ ✓
2. ~~Next 16.5.3~~ ✓
3. **Bloqué :** apply `084` — pas de staging ; prod = NO GO sans ordre explicite
4. **À faire Laure :** déployer app → backup Supabase → autoriser `084` → recette LMS
5. Décision métier : formateur LMS vs admin ; bucket `formations`

Voir décision **GO CONDITIONNEL** dans `VALIDATION-TECHNIQUE.md`.
