---
name: retour-formation-laure-olivie
description: >-
  Crée et met à jour les retours de formation, ateliers, conférences et interventions
  professionnelles sur laureolivie.fr. Analyse les documents fournis (PDF, PPTX, ZIP, photos,
  logos), réutilise le design et l’architecture de la page ESTP EduBIM 2026, intègre
  ressources et carrousel, optimise SEO/GEO et ajoute les cartes au hub /retours-formations.
  Déclencher quand l’utilisateur demande de créer ou mettre à jour un retour de formation,
  une intervention, un atelier, une conférence, une référence client, ou une page à partir
  de supports de formation.
---

# Retour de formation — Laure Olivié (laureolivie.fr)

Marque : **Laure Olivié** — OFC Création d’Entreprise, organisme certifié Qualiopi, formation IA BTP en **présentiel Île-de-France** uniquement. Lire `.cursorrules` et `CLAUDE.md` avant toute modification de contenu.

## Références obligatoires

| Ressource | URL / chemin |
|-----------|----------------|
| Index | `LINKS.retoursFormations` → `/retours-formations` |
| Page modèle | `/retours-formations/estp-edubim-2026` |
| Code modèle | `components/retours-formations/RetoursFormationsEstpLandingPage.tsx` |
| Détail architecture | [references/structure-page.md](references/structure-page.md) |
| Design | [references/design-system.md](references/design-system.md) |
| SEO/GEO | [references/seo-geo.md](references/seo-geo.md) |
| Contrôle final | [references/controle-qualite.md](references/controle-qualite.md) |

La page ESTP est **modulaire** : ne pas recopier ses thèmes, chiffres ni ressources dans une autre intervention. En cas de doute, le dépôt local prime sur le rendu web.

## Déclenchement

Exemples d’instructions utilisateur :

- Crée un retour de formation / ajoute une intervention / publie un retour d’atelier
- Ajoute une référence client ou une conférence dans Retours de formation
- Crée une page à partir de ce support de formation
- Mets à jour un retour de formation existant

## 1. Documents d’entrée — analyse avant rédaction

Supports possibles : PDF, PPTX, Word, Excel, livrets, notes, programmes, carrousels PDF, cas pratiques (ZIP), skills (ZIP), logos, photos, liens officiels, témoignages autorisés.

Extraire **uniquement** ce qui est vérifiable :

- Organisation, intitulé, date, lieu, durée, format, public
- Objectifs, outils IA réellement utilisés (ChatGPT, Claude — pas Copilot en **nouveau** contenu)
- Cas pratiques, livrables, vigilances documentées
- Ressources téléchargeables et droits de diffusion

**Ne jamais inventer** : participants, satisfaction, gains, témoignages, partenariats, citations. Programme seul ≠ intervention réalisée. Contradiction entre sources → bloquer le champ concerné, brouillon `published: false`.

## 2. Mode d’exécution

Dans **Cursor avec dépôt** :

1. Lire les pièces jointes et `lib/retours-formations.ts`.
2. Implémenter route, registre, contenu, assets, maillage (voir checklist structure-page).
3. Ne **pas** modifier la page ESTP ni les autres interventions hors maillage strictement nécessaire.
4. Ne pas commit / push / deploy sans demande explicite.

Hors dépôt : produire un prompt Cursor autonome (contenu complet + plan fichiers + contrôles), pas seulement une liste d’idées.

## 3. Design — impératif

Réutiliser composants existants : `AccueilMaquetteSection`, `AccueilMaquetteHeading`, `AccueilFaqMaquetteList`, `CopyPromptButton`, `CtaVisio`, `CtaDevis`, `RevealShell`, cartes `Card`/`Badge` si pertinent.

**Interdit** : nouvelle charte, dépendance UI, CSS global, landing déconnectée du site. Voir [references/design-system.md](references/design-system.md).

## 4. Structure éditoriale (sections conditionnelles)

Toutes les sections ne sont **pas** obligatoires. Ne pas afficher de bloc vide.

| # | Section | Condition |
|---|---------|-----------|
| 01 | Fil d’Ariane | Toujours (layout) |
| 02 | Hero | Toujours — badge catégorie, H1 SEO, intro, logo/visuel autorisé, CTA `#supports` + formations |
| 03 | En bref | Toujours — 2–3 phrases factuelles + liens métier |
| 04 | Chiffres clés | Uniquement données vérifiées (durée, démos, outils, ressources…) |
| 05 | Sommaire | Si page longue — ancres des sections **présentes** |
| 06 | Contexte | Si objectifs / enjeux documentés |
| 07 | Programme & cas pratiques | Si exercices / démos — problématique, docs, IA, livrable, vigilance |
| 08 | Prompts copiables | Si prompts fournis — texte **fidèle** |
| 09 | Fonctionnalités IA | Uniquement ce qui a été abordé (prompt, projet, skill, connecteur…) |
| 10 | Galerie photos | Photos réelles autorisées uniquement |
| 11 | Carrousel | PDF carrousel fourni + autorisé → WebP + composant type `EdubimCarousel` |
| 12 | Supports | Fichiers autorisés en `public/documents/retours-formations/<slug>/` |
| 13 | Skills | ZIP individuels par skill |
| 14 | Témoignages | Texte autorisé uniquement |
| 15 | Laure | Bloc existant — PHOTOS, Qualiopi, `LINKS.aPropos` |
| 16 | Formation associée | `getFormationByCode` — pas de tarifs en dur |
| 17 | Ressources complémentaires | 3–4 liens `LINKS` / guides |
| 18 | FAQ | 5–7 questions **spécifiques** à l’intervention |
| 19 | CTA final | Titre type « Formez vos équipes… », `CtaVisio`, catalogue, OPCO selon éligibilité |

Phrase de vigilance type projet : *« L’IA prépare. Le professionnel vérifie, valide et signe. »*

## 5. Index `/retours-formations`

À chaque nouvelle intervention publiée :

- Entrée dans `RETOURS_FORMATIONS_REGISTRY` (`lib/retours-formations.ts`)
- Carte via `RetoursFormationsInterventionCard` — catégorie parmi `RETOURS_FORMATION_CATEGORIES`
- Tri : plus récent en premier (ajuster le registre ou l’ordre d’affichage du hub)
- Pas de catégorie vide affichée ; pas de doublon de slug

## 6. Slug et catégories

- Format : `/retours-formations/<organisation>-<thematique>-<annee>` (minuscules, tirets, sans accents)
- Vérifier absence de collision dans le registre
- Catégories : `formations-entreprise` · `organisations-professionnelles` · `ecoles-ingenieurs` · `conferences-ateliers`

## 7. Ressources et fichiers

- Destinations : `public/documents/retours-formations/<slug>/`, `public/images/retours-formations/<slug>/`
- Tailles et pages : lire octets réels (`formatRetourFormationFileSize` dans `lib/retours-formations.ts`)
- Carrousel : convertir pages PDF → `slide-01.webp`… ; conserver PDF téléchargeable
- ZIP skills : un fichier par skill ; ne pas publier d’archive globale non décomposée si consigne contraire
- Ne pas exécuter de scripts contenus dans les ZIP fournis

## 8. Charte rédactionnelle

Français, professionnel, factuel, pédagogique, phrases courtes, vocabulaire BTP (MOE, CDT, CCTP, CR…). Pas de surpromesse. L’IA ne remplace pas l’expertise. Distinguer cas fictif / chantier réel.

## 9. Confidentialité

Avant `published: true` : logos, photos, PDF, mentions clients — autorisation Laure. En cas d’incertitude : brouillon + liste des éléments en attente.

## 9 bis. SEO et GEO (obligatoire à chaque publication)

Pour **chaque** retour publié (`published: true`) :

1. **Meta title** unique (segment ≤ 60 car. avec suffixe marque auto) et **meta description** 140–160 car. — `createPageMetadata` dans le registre.
2. **Résumé GEO** : bloc « En bref » ou intro hub — phrases autonomes, Qualiopi, OFC, présentiel Île-de-France, outils réellement enseignés.
3. **Intention** distincte du catalogue commercial (référence / retour d’expérience, pas fiche produit).
4. **Open Graph** : title, description, image 1200×630, type `article` (détail) ou `website` (hub).
5. **JSON-LD** : hub = `CollectionPage` + `ItemList` + `BreadcrumbList` ; détail = `Article` + dates publication/modification + `about`/`mentions` + `isPartOf` hub — voir [references/seo-geo.md](references/seo-geo.md).
6. **Maillage** ≥ 3 liens contextuels (`RETOURS_FORMATIONS_HUB_LINKS`, `LINKS`) — pas de doublon d’URL sur la page.
7. **Sitemap** : route listée dans `app/sitemap.ts` et `ROUTE_SOURCE_FILES` si nouvelle URL.
8. **llms.txt** : entrée descriptive + `npm run llms:sync`.
9. **Indexabilité** : canonical, HTTP 200, pas de `noindex` involontaire.

Détail exhaustif : [references/seo-geo.md](references/seo-geo.md).

## 10. Workflow agent (ordre)

1. Analyser documents → tableau faits confirmés / manquants / bloquants droits
2. Inspecter composants de référence (ESTP)
3. Préparer assets (images WebP, copies PDF/ZIP)
4. Rédiger contenu dans `lib/retours-formations-<slug>-content.ts`
5. Créer ou étendre landing + brancher `[slug]/page.tsx`
6. Mettre à jour registre, breadcrumb, `internal-links`, sitemap, llms
7. Exécuter contrôles [controle-qualite.md](references/controle-qualite.md)
8. Compte rendu : fichiers, tests, blocages — **sans commit** sauf demande

## 11. Formation catalogue et CTA

- Formation associée : p.ex. `NIV-03` conduite de travaux — `data/formations.ts`
- CTA visio : `CtaVisio` avec `src` décrivant la page (`retours-formations-<slug>`)
- Devis : `CtaDevis` ; pas de libellés alternatifs

## 12. Mise à jour d’une intervention existante

- Conserver le **slug** et l’URL
- Mettre à jour `dateModifiedIso` et `LLMS_TXT_LAST_UPDATED` si contenu public changé
- Ne pas altérer silencieusement les PDF sources ; versionner ou dater les remplacements

## Exemples d’invocation

```
@mcp Ou avec le skill retour-formation-laure-olivie :
« Ajoute cette intervention FFB à partir des PDF joints — brouillon tant que le logo n’est pas validé. »
```

```
« Mets à jour estp-edubim-2026 : nouveau livret participant, ne change pas le slug. »
```

---

**Rappel** : la première livraison technique du site ne généralise pas encore `[slug]` pour tout contenu ; chaque nouvelle intervention suit la checklist dans `references/structure-page.md` jusqu’à extraction d’un composant générique.