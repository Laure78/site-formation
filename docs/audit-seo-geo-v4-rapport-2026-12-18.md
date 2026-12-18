# Audit SEO/GEO V4 — laureolivie.fr

Date : 2026-12-18  
Dépôt local : `site-formation` · Next.js **16.5.3** · App Router  
Production lue en lecture seule : https://www.laureolivie.fr/  
Pas de commit, push ni déploiement.

## Limites assumées

- Google Search Console et analytics **non accessibles** : aucun volume, CTR, position, devis ou RDV inventé.
- HTML production : échantillon P1 + robots.txt + sitemap (435 URL). Pas de crawl HTTP des 435 pages.
- HTML local : pages P1 listées ci-dessous, serveur `127.0.0.1:3000`.
- Le dépôt **ne correspond pas** à la production : plusieurs titles/H1 locaux (déjà commités ou issus des missions du jour) ne sont pas encore en ligne.
- Build production **non exécuté** dans cette passe (durée / mémoire). Lint ciblé des fichiers touchés : 0 erreur.

## Synthèse chiffrée

| Indicateur | Valeur |
|---|---|
| URL sitemap production | 435 |
| URL inventaire local (audit métas) | 436 |
| Sitemap local reconstruit (`audit:sitemap`) | 283 (hors fiches avis AO dynamiques) |
| Pages HTML P1 production vérifiées | 19 |
| Pages HTML P1 locales vérifiées | 9 |
| Pages inventoriées | 436 |
| Conservées (inventaire) | 416 |
| Corrigées, vérifiées HTML local | 8 |
| Corrigées, vérification partielle | 12 |
| Descriptions absentes (audit code) | 0 |
| Titles P1 manquants | 0 |
| H1 contact production | **absent** (corrigé en local) |
| GSC | non disponible |

Ne pas confondre pages découvertes, auditées et corrigées.

## Lot 1 — Inventaire

Sources : routes `app/`, catalogue, blog, tutos, cas clients, sitemap prod, `audit:sitemap`, `audit:metadescriptions-seo-geo`.

Distinction :

- **A. Indexables** : pages sitemap + fiches catalogue publiées + contenus publics.
- **B. Noindex volontaire** : archives / filtres AO, départements hors IDF.
- **C. Utilitaires** : PDF, `llms.txt`.
- **D. Privées** : `/auth`, `/espace-apprenant`, `/admin`, `/api` — hors mission.
- **E. Redirigées** : ex. `/formations/parcours/referent-ia-btp` → **308** `/formations` (production).
- **F. Mapping brief à corriger** : `/financement-formation` existe (hub) ; `/financement-constructys-formation-ia-btp` reste la page Constructys. `/formations/parcours/referent-ia-btp` n’est pas une page publiée.

Écart prod / local notable : l’accueil prod titre « Formations IA BTP en Île-de-France » ; le local (marque) titre « Laure Olivié | Organisme de formation IA BTP Qualiopi », H1 « Laure Olivié — formation IA spécialisée BTP ». Conservé : l’accueil porte la marque, le pilier `/formation-ia-btp` porte « Formation IA BTP ».

## Lot 2 — Technique

Constats production (échantillon) :

- 1 `<title>`, 1 meta description, canonical auto-référencé, `index, follow`.
- robots.txt : Allow `/`, Disallow `/api/`, `/auth/`, `/espace-apprenant/` ; bots IA autorisés.
- **`/contact` : 0 H1 dans le HTML initial** — le H1 vivait dans un Client Component derrière `Suspense fallback={null}` (`useSearchParams`).
- Title ChatGPT prod encore suffixé « IA bâtiment » (cannibalisation du pilier).
- `scripts/check-meta-lengths.mjs` imposait 150–160 car. et des chaînes obsolètes (dont durées 4 h) : contraire aux recommandations Google et au catalogue 7 h.

Corrections :

- H1 contact rendu côté serveur (`ContactPageIntroHeader`).
- Contrôle des longueurs assoupli (échec seulement si title > 65 ou description vide / > 180).
- Pas de modification robots / canonical / streaming Next.js.

## Lot 3 — Pages commerciales

Conservé (déjà pertinent en local) :

- Accueil : title/H1 marque, description ChatGPT/Claude + présentiel IDF.
- Pilier : title `Formation IA BTP et bâtiment | Laure Olivié`, H1 et description déjà alignés.
- Catalogue title/description conservés ; **H1** passé de « L’IA au service de vos métiers du BTP » à « Catalogue des formations IA pour les métiers du BTP ».
- MOE, AO, Claude, financement, cas clients : pas de réécriture systématique.

Corrigé :

- ChatGPT : title `Formation ChatGPT BTP | Laure Olivié` (sans « IA bâtiment »).
- CDT : voir lot 4.
- Pilier : public « TPE » retiré du bloc « Pour qui » et du JSON-LD audience (cible principale = PME).

Propositions du brief **non appliquées** lorsqu’elles recopiaient un title/H1 déjà distinct ou auraient cannibalisé le pilier (ex. H1 accueil « Formations en intelligence artificielle pour le BTP »).

## Lot 4 — Fiches, parcours, métiers

Règle projet : « formation IA conducteur de travaux » → fiche `/formations/ia-conduite-travaux-suivi-chantier` ; usages/prompts → guide `/formation-ia-conducteur-de-travaux`.

- Fiche NIV-03 : title `Formation IA conducteur de travaux (7 h)`, H1 et description alignés.
- Guide : title `IA conducteur de travaux : usages et prompts`.
- Footer / méga-menu : ancre propriétaire CDT → fiche ; guide en lien complémentaire.
- Fiches AO / CDT : le template commun affichait déjà `seo.h1` en local (prod encore sur le titre catalogue court).

Parcours référent IA : reste masqué (redirection).

## Lot 5 — Articles, cas, ressources, maillage

- Métadescriptions satellites : travail de la mission précédente conservé (0 absente, 0 doublon strict, 0 pilier hors URL propriétaire).
- Cas clients : descriptions déjà spécifiques dans `lib/cas-clients.ts`.
- `llms.txt` resynchronisé sur le mapping CDT.
- Pas de nouvelle page, pas de série d’articles, pas de bloc « En bref » réactivé (`<EnBref />` reste un stub).

## Lot 6 — Tests exécutés

| Commande | Résultat |
|---|---|
| `npm run llms:sync` | OK |
| `npm run test:seo-titles` | OK |
| `npm run test:robots-txt` | OK |
| `node scripts/check-meta-lengths.mjs` | OK (0 avertissement sur le jeu de pages clés) |
| `npm run audit:metadescriptions-seo-geo` | 436/436, 0 absente, 0 rouge |
| `npm run audit:sitemap` | 283 URL, 0 manquante / en trop |
| ESLint fichiers V4 | 0 erreur |
| HTML local P1 | titles, H1, canonical vérifiés |
| `npm run audit:cta-labels` | exécuté (écarts préexistants FAQ / interpolations, hors régression V4) |
| `npm run audit:seo` | OK — 283 URL, pages stratégiques présentes, aucun lien 404/redirect-source, robots OK (`tmp/audit-seo-v4.json`) |
| `npm run build` | non exécuté |
| Search Console | inaccessible |

## Fichiers V4 principaux

- `app/contact/page.tsx`, `components/contact/ContactPageIntro.tsx`, `components/contact/ContactPageIntroHeader.tsx`
- `lib/formation-catalogue-seo.ts`, `lib/formation-ia-conducteur-de-travaux-landing.ts`, `lib/formation-chatgpt-btp-landing.ts`
- `lib/formation-ia-btp-pillar-content.ts`, `app/formation-ia-btp/page.tsx`
- `components/formations/catalogue-2027/FormationsCatalogueMaquetteHero.tsx`
- `lib/nav-footer-columns.ts`, `lib/header-nav-formations-mega.ts`
- `lib/schema-catalogue-course-jsonld.ts`, `lib/llms-txt-content.ts`, `public/llms.txt`
- `scripts/check-meta-lengths.mjs`
- Inventaire : `docs/audit-seo-geo-v4-inventaire-2026-12-18.csv`

## Suivi après mise en production autorisée

J+28 / J+56 / J+84 : impressions, clics, CTR, position, indexation, devis confirmés, RDV confirmés.  
Requêtes : formation IA BTP, formation IA maîtrise d’œuvre, formation ChatGPT BTP, formation IA conducteur de travaux, formation IA appels d’offres BTP, formation IA BTP Île-de-France.

Ne pas attribuer une variation de trafic aux seuls titles ou descriptions.

## Reste à traiter

- Déployer le local pour aligner la production (hors mission).
- Export GSC 90 jours.
- Build production.
- Recette formulaire contact sans envoi réel.
- Harmoniser les libellés internes encore « Programme IA suivi de chantier » dans des landings non touchées.
- Fiches AO HTML : H1 production encore égal au titre catalogue court jusqu’au déploiement.
