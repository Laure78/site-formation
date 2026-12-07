# Corrections appliquées — audit cohérence (07/12/2026)

Décisions source : [`decisions-coherence-2026-12-07.md`](./decisions-coherence-2026-12-07.md)

## Périmètre géographique (1B, 2B)

- **CGV** : art. 6 aligné sur `siteCgvModalitesRealisationCatalogue()` (`lib/service-areas.ts`).
- **Qualiopi / infos pratiques** : `MODALITE_PEDAGOGIQUE_CATALOGUE`, NIV-10 via `siteModalitesPedagogiquesGlobales()`.
- **Encarts** : `/avis-clients`, parcours MOE (lieu inter communiqué à l’inscription), fiches catalogue NIV-10/13/14, `/formateur-ia-btp`.
- **`.cursorrules`** : positionnement geo mis à jour (IDF + intra métropoles).
- **`llms.txt`** : regénéré (`npm run llms:sync`).

## Partenaires (4A)

- Retrait **CNAM Entreprise** et **CAPEB** des contenus publics (pages, bios, blog, partenaires, schema affiliations, études de cas).
- Sections `/partenaires` et registre `partenaires-references-config` : entrée CNAM supprimée.

## Bio Laure (5)

- Formulations « 10 ans / dix années » CNFPT → **2009-2019** (`lib/formateurs/laure-olivie/laure-olivie-content.ts`, profil timeline).

## Guyancourt (6B)

- Retiré des listes villes Yvelines (configs département, SEO geo, liens contextuels). ALIA : mention ville remplacée par Île-de-France.

## Technique

- Recrutement : liste parcours = `getConsultantParcoursMetiersOptions()` uniquement (parcours publiés).

## Tarifs / durées catalogue (lot TD-01 → TD-15, 07/12/2026)

- **NIV-02 / NIV-04 / NIV-09** : textes « 4 h » corrigés en **7 h** (FAQ, landings AO, JSON-LD description, `formation-catalogue-seo`, guides, blog).
- **FAQ catalogue** : comptage 10 fiches, grille 4 h / 7 h / 14 h (incl. agents NIV-13) ; branche NIV-03 masquée alignée.
- **Pages départements IDF** : `libelleGrilleDureesCatalogue()` ; FAQ « chaque module = 4 h » corrigée.
- **Hub IDF**, maillage parcours MOE/AMO, `parcours-seo-metadata` AMO.
- **Fiches retirées** NIV-06–08 / NIV-12 : SEO et geo-extended renvoient NIV-10 ou NIV-05.
- **Docs** : `UX-CHANGELOG-*`, `GEO-STRATEGIE.md`, matrice SEO.

## Reste à traiter (hors lot)

- Nombreuses pages landing métier contiennent encore la phrase « Île-de-France uniquement » (grep `Île-de-France uniquement`) — harmonisation progressive recommandée via imports `service-areas`.
- Constante `ALT_LOGO_CNAM_ENTREPRISES` conservée (asset / redirects images) — non affichée sur `/partenaires`.
- **Lint global** : erreurs préexistantes dans `scripts/` (non liées à ce lot).

## Vérifications suggérées avant déploiement

- `npm run validate:schema`
- Relecture `/partenaires`, `/cgv`, `/formateur-ia-btp`, hub IDF + une landing métropole
- Contrôle visuel logos partenaires (plus de carte CNAM)