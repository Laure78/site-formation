# Audit global de cohérence — laureolivie.fr

| Champ | Valeur |
| --- | --- |
| **Date de l’audit** | 7 décembre 2026 |
| **Périmètre** | Code source du dépôt `site-formation` + échantillon HTTP production `https://www.laureolivie.fr` |
| **Hors périmètre exécuté** | Build production local complet, Lighthouse prod, comparaison PDF programme ↔ HTML ligne à ligne, crawl HTTP de chaque URL du sitemap |
| **Modification autorisée** | Ce rapport uniquement (aucune correction site) |

---

## Synthèse exécutive

L’architecture « sources uniques » (`lib/site-config.ts`, `data/formations.ts`, `lib/service-areas.ts`, `lib/tarifs-catalogue-participant.ts`) est solide pour **l’identité juridique**, **la grille tarifaire catalogue (150 / 310 / 620 € HT / participant)** et **la satisfaction (4,45/5 — 20 répondants)**.

Les écarts les plus sensibles concernent surtout **le périmètre géographique commercial** : une partie du site (CGV, dizaines de fiches, encarts FAQ) affiche **« présentiel · Île-de-France uniquement »** sans exception, tandis que `lib/service-areas.ts`, `public/llms.txt`, la FAQ globale, les fiches formateurs et les landings Bordeaux/Lyon/Nantes/Rennes décrivent **intra sur demande hors IDF**. Ce conflit touche le **juridique (CGV)**, le **SEO local** et la **confiance GEO**.

Second axe : **gouvernance éditoriale** — `.cursorrules` (règle « IDF uniquement ») n’est plus aligné avec le code métier à jour ; **références partenaires** (CNAM Entreprise, CAPEB) citées sur de nombreuses pages mais absentes de `lib/references.ts` et de la liste E-E-A-T stricte des règles projet.

**Comptage pages :** 275 fichiers `app/**/page.tsx` recensés ; **212 URL** dans le sitemap généré (`scripts/audit-sitemap-routes.mjs`) ; inventaire détaillé en annexe JSON.

---

## Méthodologie

1. Arborescence `app/` (275 routes `page.tsx`).
2. Registres sitemap (`app/sitemap.ts`, `lib/sitemap-public-routes.ts`, audit sitemap 212 URLs).
3. Sources uniques : `lib/site-config.ts`, `data/formations.ts`, `lib/formation-catalogue-visibility.ts`, formateurs.
4. Recherches transverses : termes interdits (`scripts/check-interdits.ts`), zones géo, tarifs, parcours masqués.
5. Vérifications production (curl) sur un échantillon d’URL critiques.
6. Regroupement des écarts par cause racine ; distinction **constat vérifié** / **à confirmer métier**.

---

## Livrable n°1 — Inventaire des pages

### Statistiques

| Indicateur | Nombre |
| --- | ---: |
| Fichiers `page.tsx` recensés | **275** |
| Dont analysés (code + maillage) | **275** |
| Dont espace privé (admin, LMS, auth) — audit marketing limité | **81** |
| URLs sitemap (audit script, déc. 2026) | **212** |
| Vérifications HTTP production (échantillon) | **7** |
| Non contrôlées en HTTP (reste du sitemap) | **~205** |

**Inventaire machine lisible (275 lignes) :** [`docs/audits/_inventory-pages.json`](./_inventory-pages.json)  
Colonnes : `url`, `type`, `file`, `indexability`, `audit`.

### Échantillon — tableau inventaire

| URL | Type de page | Fichier source | Statut HTTP si vérifié | Indexabilité | Statut de l’audit |
| --- | --- | --- | --- | --- | --- |
| https://www.laureolivie.fr/ | Accueil | `app/page.tsx` | 200 | indexable | analysé |
| https://www.laureolivie.fr/formations | Catalogue | `app/formations/page.tsx` | non vérifié | indexable | analysé |
| https://www.laureolivie.fr/formateurs | Formateurs | `app/formateurs/page.tsx` | 200 | indexable | analysé |
| https://www.laureolivie.fr/formation-ia-btp-ile-de-france | Hub géo IDF | `app/formation-ia-btp-ile-de-france/page.tsx` | 200 | indexable | analysé |
| https://www.laureolivie.fr/formation-ia-btp-bordeaux | Landing métropole | `app/formation-ia-btp-bordeaux/page.tsx` | 200 | indexable | analysé |
| https://www.laureolivie.fr/cgv | Conformité | `app/cgv/page.tsx` | 200 | indexable (hors sitemap volontaire) | analysé |
| https://www.laureolivie.fr/formateur-ia-btp | Landing « formateur » | `app/formateur-ia-btp/page.tsx` | 200 | indexable (sitemap) | analysé |
| https://www.laureolivie.fr/formations/parcours/referent-ia-btp | Parcours masqué | — (301) | **308 → /formations** | redirigé | analysé |
| https://www.laureolivie.fr/admin/sessions | Admin | `app/admin/sessions/page.tsx` | non vérifié | noindex | hors périmètre marketing |

*Pour les 267 autres entrées, voir le JSON d’inventaire.*

### Répartition par type (275 `page.tsx`)

| Type | Nombre |
| --- | ---: |
| Landing SEO géo / métier | 62 |
| Accueil & marketing divers | 104 |
| Admin / back-office | 64 |
| Catalogue `/formations` | 21 |
| LMS formateur | 13 |
| Blog (routes `page.tsx`) | 7 |
| LMS apprenant | 4 |

---

## Livrable n°2 — Registre des incohérences

Légende priorité : **P0** critique · **P1** important · **P2** modéré · **P3** mineur.

| ID | Catégorie | URL concernées | Fichiers et lignes | Information A | Information B | Risque | Priorité | Correction proposée | Validation requise |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INC-001 | Géographie / commercial | `/cgv`, `/formation-ia-btp-bordeaux`, hub IDF, FAQ | `app/cgv/page.tsx` L233-237 · `lib/service-areas.ts` L237-246 · `lib/faq.ts` L139-143 · `public/llms.txt` L3 | CGV : « **Présentiel en Île-de-France uniquement** » pour sessions catalogue OFC | `siteFormationModaliteDetail()` : intra **Bordeaux, Lyon, Nantes, Rennes sur demande** ; landings métropoles en 200 | Contradiction contractuelle vs marketing ; réponses IA incohérentes | **P0** | Aligner CGV + pages « IDF uniquement » sur le modèle `service-areas` **ou** retirer métropoles du site | **Oui** |
| INC-002 | Géographie / règles projet | Site entier | `.cursorrules` L77-78 · `lib/site-config.ts` L306-307 · `lib/service-areas.ts` | Règle Cursor : « Présentiel UNIQUEMENT · **Île-de-France UNIQUEMENT** » | Code : `SITE_INTRA_TARIF_IDENTIQUE_COPY` + `ACTIVE_SERVICE_AREAS` (5 zones) | Agents et contributeurs appliquent des règles opposées | **P1** | Mettre à jour `.cursorrules` **ou** restreindre le code aux seules formulations IDF | **Oui** |
| INC-003 | Géographie / UX | `/avis-clients` | `components/avis-clients/AvisClientsReassurance.tsx` L22-23 | « Sessions intra … **IDF uniquement** » | Métropoles + formateurs (zones lyon/nantes/…) | Prospect métropole mal informé | **P1** | Harmoniser encart sur `perimetreFormationsCommercialStandard()` | Non (si INC-001 tranché) |
| INC-004 | Géographie / SEO | Blog (slugs historiques) | `lib/gsc-redirects-2026.ts` L55-56 | Commentaire : « **pas de déplacement hors zone** » (301 blog → IDF) | Pages `/formation-ia-btp-lyon` etc. indexables | Signal interne contradictoire ; risque mauvaise redirection future | **P2** | Clarifier commentaire + politique redirects vs landings métropoles | **Oui** (avec INC-001) |
| INC-005 | Géographie / lieu inter | Parcours MOE | `components/formations/catalogue-2027/ParcoursMaitreOeuvreEnrichissement.tsx` L303 | Inter « **à Paris 12e (61 rue de Lyon)** » | `siteFormationModaliteDetail()` : inter IDF, **lieu communiqué pour chaque session** | Promesse de lieu fixe non généralisable | **P2** | Formulation siège vs lieu de session (aligner `SITE_INTER_LIEU`) | **Oui** |
| INC-006 | SEO / intention | `/formateur-ia-btp` vs `/a-propos` | `app/formateur-ia-btp/page.tsx` · `app/sitemap.ts` L98 · `.cursorrules` L95 | Règle : 301 ou différenciation nette ; éviter concurrence `/a-propos` | Page **200**, dans sitemap, titre « Formateur IA BTP » | Cannibalisation Person / WebPage | **P2** | 301 → `/a-propos` **ou** contenu strictement angle « formateur » + `noindex` / retrait sitemap | **Oui** |
| INC-007 | Parcours masqué | `/nous-rejoindre` | `components/career/NousRejoindreLandingSections.tsx` L75-80 · `lib/parcours-metiers-2027-visibility.ts` L16-20 | Parcours public publié : **`maitre-oeuvre` seul** | Liste recrutement inclut `referent-ia-btp`, `conducteur-de-travaux`, etc. | Mention de parcours non commercialisés | **P2** | Filtrer liste sur `isParcoursMetierPublished` | Non (technique) |
| INC-008 | Parcours masqué | `/formations/parcours/referent-ia-btp` | `next.config.ts` L415 · `data/catalogue-2027/parcours-data.ts` | Règle : parcours **masqué**, pas de liens | Données + composants + `LINKS.parcoursReferentIaBtp` persistent | Réapparition via lien interne oublié | **P2** | Garder 301 ; retirer liens résiduels dans maillage / recrutement | Non |
| INC-009 | E-E-A-T / références | `/a-propos`, `/formation-ia-btp`, blog | `lib/laure-olivie-profile.ts` L35-43 · `lib/a-propos-eeat-content.ts` L42 · `lib/references.ts` L16-40 | Citations **CNAM Entreprise**, **CAPEB** comme partenaires | `REFERENCES` officiel : FFB, CSFE, CPB, Le Moniteur — **sans** CNAM/CAPEB | Partenaire non validé (.cursorrules E-E-A-T) | **P2** | Retirer ou ajouter à `lib/references.ts` après validation Laure | **Oui** |
| INC-010 | Interdits éditoriaux | Plusieurs pages | `.cursorrules` L65 · `lib/partenaires-page-sections.tsx` | Interdit **CNAM** (marque agrégée) | « CNAM Entreprise » partenaire pédagogique | Ambiguïté CNAM / Mon Compte Formation | **P2** | Préciser règle : CNAM Entreprise autorisé ou non | **Oui** |
| INC-011 | Bio Laure | `/formateurs/laure-olivie`, `/a-propos` | `lib/formateurs/laure-olivie/laure-olivie-content.ts` L232-239 | « **dix années** au CNFPT » · encart « **10 ans** au CNFPT » | `.cursorrules` : « NE JAMAIS … **10 ans** » (contexte Laure) | Formulation interdite par règle interne | **P2** | Reformuler (« 2009-2019 au CNFPT ») | **Oui** (sémantique règle) |
| INC-012 | Catalogues / texte stale | — | `lib/parcours-metiers-public.ts` L1-3 | Commentaire : « **6 parcours publiés** » | `PARCOURS_METIERS_PUBLISHED_IDS` = **1** (`maitre-oeuvre`) | Maintenance / agents IA | **P3** | Corriger commentaire | Non |
| INC-013 | Sources dupliquées | — | `lib/data/formations.ts` L4-7 · `data/formations.ts` | TODO / doublon documenté | Source opérationnelle = `data/formations.ts` | Risque de retour à d’anciens tarifs | **P2** | Supprimer ou réexport strict sans duplication | Non |
| INC-014 | Archive / snippet | — | `docs/schema-org-homepage-laureolivie-snippet.html` L68 | Tarif **1 200 € HT / session** | `SITE_TARIFS` : 150 / 310 / 620 € / participant | Copier-coller erroné hors prod | **P3** | Marquer archive ou mettre à jour snippet | Non |
| INC-015 | Docs internes obsolètes | — | `UX-CHANGELOG-formateurs.md` L53 · `UX-CHANGELOG-formations.md` L104 | Tarifs **120 € / 170 €** | Grille actuelle 150 / 310 | Confusion équipe | **P3** | Bandeau « obsolète » sur archives | Non |
| INC-016 | Guyancourt | Yvelines, contenus ALIA | `lib/departement-pages/yvelines-78.ts` · `lib/laure-olivie-profile.ts` L103 | **Guyancourt** (ville IDF / ancien siège ALIA) | Règle : ne plus afficher **ancienne adresse OFC** Guyancourt | Seulement risque si confondu avec siège OFC | **P3** | Distinguer « ville d’intervention » vs « ancien siège OFC » | **Oui** si suppression ville souhaitée |
| INC-017 | Formateurs / zones | `/formateurs` | Meta : IDF + 4 métropoles (audit SEO déc. 2026) | Organisme : siège Paris, inter **IDF seulement** | Formateurs : zones **idf + lyon + nantes + rennes + bordeaux** | Cohérent si intra métropole ; incohérent si lecture « implantation » | **P1** | Libellés : « intervention formateur » vs « organisme » | **Oui** (avec INC-001) |
| INC-018 | Admin / training-ops | LMS interne | `lib/training-ops/types.ts` L3 | Modalité **`distanciel`** en type interne | Catalogue public : pas de distanciel | Pas de risque public si non exposé | **P3** | Documenter séparation LMS / catalogue | Non |

### Éléments vérifiés **sans** anomalie retenue

- **SIRET siège** `905 244 281 00028`, **NDA** `11788515078`, **Qualiopi** `520911-2` (2025-01-16 → 2028-01-15) : alignés dans `lib/site-config.ts` et `public/llms.txt`.
- **Grille tarifs catalogue** publiée : **10 fiches** (`getPublishedFormations()`), tarifs **150 / 310 / 620 € HT / participant** via `SITE_TARIFS` — cohérent avec `data/formations.ts`.
- **« Dix formations IA BTP »** (Manuel Gomez) : cohérent avec 10 fiches publiées.
- **Cumul « personnes formées »** : non trouvé dans le code pages indexables (helpers limités à la note de satisfaction).
- **SIRET 00010 / tarifs 120-170 € / 4,85** : absents des fichiers `app/` et `lib/` métier (hors archives `docs/`).
- **Parcours référent IA** : **308** vers `/formations` en production (constat curl).

### Preuves (extraits)

**CGV — IDF uniquement :**

```233:237:app/cgv/page.tsx
            <strong>Présentiel en Île-de-France uniquement :</strong> lieu indiqué dans la
            convention (intra (dans vos locaux) ou inter du Client en Île-de-France),
            horaires dans la convocation (7 jours avant), matériel fourni.{' '}
            <strong>Présentiel uniquement · Île-de-France uniquement</strong> pour les
            sessions catalogue OFC.
```

**Service areas — intra métropoles :**

```242:246:lib/service-areas.ts
export function siteFormationModaliteDetail(): string {
  return (
    'Les formations sont dispensées en présentiel : en Île-de-France, en inter-entreprises (lieu communiqué pour chaque session) ' +
    'ou en intra-entreprise dans les locaux de l’entreprise. À Bordeaux, Lyon, Nantes et Rennes, nous intervenons en intra-entreprise sur demande, dans vos locaux ou un lieu convenu avec vous — sans calendrier de sessions inter-entreprises annoncé dans ces métropoles.'
  );
}
```

---

## Livrable n°3 — Questionnaire de validation

Répondez par exemple : `1A, 2B, 3C`.

### Zones d’intervention

**Question n°1 — Périmètre géographique de référence (organisme OFC)**

Incohérences concernées : INC-001, INC-002, INC-003, INC-004, INC-017.

Constat : CGV et de nombreuses pages disent « Île-de-France uniquement » ; `lib/service-areas.ts`, FAQ, `llms.txt` et landings métropoles décrivent intra Bordeaux/Lyon/Nantes/Rennes.

Pages et fichiers concernés : `app/cgv/page.tsx`, `lib/service-areas.ts`, `lib/faq.ts`, `public/llms.txt`, `app/formation-ia-btp-{bordeaux,lyon,nantes,rennes}/`, `.cursorrules`.

A. **IDF seule** (inter + intra) : retirer ou noindex les landings métropoles ; aligner formateurs, FAQ, llms.

B. **IDF (inter + intra) + intra sur demande** dans les 4 métropoles (modèle actuel `service-areas`) : mettre à jour CGV et toutes les occurrences « IDF uniquement » sans exception.

C. Autre proposition (préciser villes, inter autorisé ou non, calendrier public).

D. Autre réponse à préciser.

**Recommandation : B** — le code et `llms.txt` sont déjà structurés ainsi ; l’écart CGV est le risque P0 le plus net.

**Impact :** CGV, `lib/infos-pratiques-catalogue.ts`, `lib/catalogue-formation-page-content.ts`, landings départements, composants reassurance, `.cursorrules`, `npm run llms:sync`.

---

**Question n°2 — Lieu des sessions inter-entreprises en IDF**

Incohérences concernées : INC-005.

Constat : parcours MOE mentionne un lieu fixe « 61 rue de Lyon » ; la source modalité indique « lieu communiqué pour chaque session ».

Pages et fichiers concernés : `components/formations/catalogue-2027/ParcoursMaitreOeuvreEnrichissement.tsx`, `lib/service-areas.ts`, `lib/site-config.ts` (siège).

A. Siège **61 rue de Lyon** = lieu par défaut des inter (à afficher partout).

B. Siège = adresse administrative ; **lieu de formation communiqué à l’inscription** (formulation unique site + conventions).

C. Autre (ex. mixte selon fiche).

D. Autre réponse à préciser.

**Recommandation : B** — aligné sur `siteFormationModaliteDetail()` et pratique Qualiopi (convocation).

**Impact :** composants parcours, fiches dates/lieux, JSON-LD `CourseInstance` si adresse codée en dur.

---

### SEO / pages institutionnelles

**Question n°3 — URL `/formateur-ia-btp`**

Incohérences concernées : INC-006.

Constat : page indexée en 200 + sitemap ; règle projet = éviter concurrence avec `/a-propos`.

Pages et fichiers : `app/formateur-ia-btp/page.tsx`, `app/sitemap.ts`, maillage interne.

A. **301 permanent** vers `/a-propos` (avec paramètre `?src=` si besoin analytics).

B. **Conserver** l’URL avec contenu strictement orienté requête « formateur IA BTP » (sans bio longue) + canonical explicite si nécessaire.

C. Conserver mais **retirer du sitemap** / `noindex`.

D. Autre réponse à préciser.

**Recommandation : B ou C** selon valeur Search Console sur la requête « formateur » ; sinon A pour simplifier.

**Impact :** `next.config.ts`, `app/formateur-ia-btp/page.tsx`, `lib/internal-links.ts`, sitemap, JSON-LD Person.

---

### Références et E-E-A-T

**Question n°4 — Partenaires CNAM Entreprise et CAPEB**

Incohérences concernées : INC-009, INC-010.

Constat : cités sur `/a-propos`, bios, blog ; absents de `lib/references.ts` et de la liste courte E-E-A-T `.cursorrules`.

A. **Retirer** CNAM Entreprise et CAPEB de tous les contenus publics (garder FFB, CSFE, CPB, Le Moniteur).

B. **Valider et centraliser** dans `lib/references.ts` + page `/partenaires` (preuves d’intervention).

C. Mention **historique** uniquement sur `/a-propos` (parcours Laure), pas en « partenaire catalogue ».

D. Autre réponse à préciser.

**Recommandation : B** si accords écrits existent ; sinon A pour conformité règle « aucun autre partenaire sans validation ».

**Impact :** `lib/laure-olivie-profile.ts`, `lib/a-propos-narrative.ts`, articles blog, JSON-LD, `public/llms.txt`.

---

### Chiffres clés / bio Laure

**Question n°5 — Formulation « 10 ans » / « dix années » (CNFPT)**

Incohérences concernées : INC-011.

Constat : fiche Laure cite « 10 ans au CNFPT » ; `.cursorrules` interdit « 10 ans » pour Laure (sans préciser CNFPT vs BTP).

A. **Interdiction totale** du chiffre 10 — remplacer par dates **2009-2019**.

B. **Autoriser** « 10 ans au CNFPT » uniquement ; interdire « 10 ans BTP / conductrice ».

C. Autre règle rédactionnelle.

D. Autre réponse à préciser.

**Recommandation : A** — robuste pour SEO/GEO et aligné avec l’esprit de la règle.

**Impact :** `lib/formateurs/laure-olivie/laure-olivie-content.ts`, `.cursorrules` (clarification).

---

### Catalogue / Guyancourt

**Question n°6 — Mention « Guyancourt » hors siège OFC**

Incohérences concernées : INC-016.

Constat : Guyancourt apparaît comme ville IDF (Yvelines) et comme localisation ALIA BTP passée.

A. Conserver pour **SEO local Yvelines** et **historique ALIA** ; jamais comme adresse OFC.

B. Retirer Guyancourt de toutes les listes villes (Yvelines).

C. Autre.

D. Autre réponse à préciser.

**Recommandation : A** avec libellé explicite « ancienne implantation ALIA » vs siège OFC Paris 12e.

**Impact :** `lib/departement-pages/yvelines-78.ts`, `lib/seo-geo-keywords.ts`, contenus ALIA.

---

## Livrable n°4 — Source unique de vérité

### Architecture existante (à conserver)

| Domaine | Source actuelle | Commentaire |
| --- | --- | --- |
| Identité juridique, Qualiopi, satisfaction, tarifs `SITE_TARIFS` | `lib/site-config.ts` | Déjà central ; imports `service-areas` pour modalités lieu |
| Zones commerciales & SEO métropoles | `lib/service-areas.ts` | **Référence fonctionnelle** pour intra hors IDF — à aligner sur décision Q1 |
| Catalogue formations (NIV) | `data/formations.ts` + `lib/formation-catalogue-visibility.ts` | Tarifs via `lib/tarifs-catalogue-participant.ts` |
| Parcours métiers 2027 | `data/catalogue-2027/*` + `lib/parcours-metiers-2027-visibility.ts` | Visibilité = liste blanche |
| Formateurs | `lib/formateurs/catalogue-formateurs-profiles.ts` + contenus par slug | Zones = `FormateurZoneId` |
| Liens internes | `lib/internal-links.ts` | Éviter URL en dur |
| Références institutionnelles | `lib/references.ts` + `lib/partenaires-references-config.ts` | **Étendre** après Q4 |
| Modalités paiement / financement | `SITE_PAYMENT_COPY`, `SITE_FUNDING_COPY` | CGV doit importer les mêmes phrases |
| GEO llms | `lib/llms-txt-content.ts` → `public/llms.txt` | `npm run llms:sync` après tout changement geo/tarifs |

### Recommandations sans duplication supplémentaire

1. **Phrase géographique unique** exportée depuis `lib/service-areas.ts` :
   - `perimetreFormationsCommercialStandard()` pour CGV, FAQ, reassurance, fiches Qualiopi.
2. **CGV** : remplacer paragraphes statiques par imports `SITE_PAYMENT_COPY` + modalité geo unique (post Q1).
3. **Supprimer ou réduire** `lib/data/formations.ts` au réexport documenté (INC-013).
4. **Registre partenaires** : une seule liste `REFERENCES` consommée par bios, blog templates, schema.
5. **Visibilité parcours / formations** : toute UI liste (recrutement, accueil) doit filtrer via `isParcoursMetierPublished` / `getPublishedFormations()` — pas de listes en dur.

---

## Livrable n°5 — Plan de correction (après validation)

| Phase | Actions | Prérequis |
| --- | --- | --- |
| 0 | Enregistrer vos réponses Q1–Q6 | Ce questionnaire |
| 1 | Mettre à jour **sources uniques** (`site-config` si besoin, `service-areas`, `references.ts`, `.cursorrules`) | Q1, Q4, Q5 |
| 2 | **CGV + pages légales** + `lib/infos-pratiques-catalogue.ts` | Q1 |
| 3 | Propagation **grep-driven** : « IDF uniquement », adresse inter, partenaires | Q1, Q2, Q4 |
| 4 | SEO : sitemap, redirects (`formateur-ia-btp`), JSON-LD | Q3 |
| 5 | `npm run lint`, `npm run validate:schema`, `npm run audit:cta-labels`, `npm run llms:sync`, `npm run build` | — |
| 6 | Ré-audit ciblé + tableau avant/après | — |

Corrections **sans validation métier** (proposées dans le plan technique) :
- Filtrer `PARCOURS_RECRUTEMENT_ORDER` sur parcours publiés (INC-007).
- Corriger commentaire `lib/parcours-metiers-public.ts` (INC-012).
- Marquer snippets/docs archives obsolètes (INC-014, INC-015).

---

## Limites de l’audit

- Pas de crawl HTTP exhaustif des **212** URLs sitemap (échantillon 7 URLs).
- PDF programmes (`/formations/pdf/…`) : existence non vérifiée fichier par fichier.
- Comparaison **production déployée ↔ branche locale** non mesurée (hypothèse : prod = dépôt récent).
- **Accessibilité WCAG** et **Core Web Vitals** : non mesurés (baselines `docs/perf/` existantes mais hors périmètre).
- **Obligations légales** (Légifrance, France Compétences, CNIL) : rappel — TVA formation et CGV lues dans le code ; **pas** d’audit juridique externe. TVA site : art. **261-4-4°-a CGI** (`SITE_TVA_FORMATION`, consulté via URLs Legifrance/impots.gouv.fr référencées dans le code, **déc. 2026**).

---

## Contrôle qualité (« Es-tu sûr ? »)

- Chiffres tarifs/durées : croisés `SITE_TARIFS`, `data/formations.ts`, `getPublishedFormations()` le 07/12/2026.
- HTTP : `/formations/parcours/referent-ia-btp` → **308** vérifié curl.
- Incohérences P0/P1 : toutes revues avec extraits fichiers cités ; aucune anomalie inventée sur tarifs 120 € en production code.

---

*Fin du rapport — en attente de vos réponses au questionnaire (livraison n°3).*