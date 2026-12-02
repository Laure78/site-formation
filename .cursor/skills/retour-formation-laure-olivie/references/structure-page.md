# Structure technique — Rubrique Retours de formation

## Routes

| URL | Fichier |
|-----|---------|
| `/retours-formations` | `app/retours-formations/page.tsx` |
| `/retours-formations/[slug]` | `app/retours-formations/[slug]/page.tsx` |
| Layout (revalidate 3600) | `app/retours-formations/layout.tsx` |

## Données et contenu

| Rôle | Fichier |
|------|---------|
| Registre des interventions (hub + métadonnées carte) | `lib/retours-formations.ts` |
| Contenu éditorial ESTP (modèle de découpage) | `lib/retours-formations-edubim-content.ts` |
| JSON-LD hub + détail | `lib/retours-formations-schema.ts` |
| Liens canoniques | `lib/internal-links.ts` → `LINKS.retoursFormations`, `LINKS.retoursFormationsEstpEdubim2026` |
| Fil d'Ariane | `lib/breadcrumb-trail.ts` → `RETOURS_FORMATIONS_TITLES`, `retoursFormationsTrail()` |
| Sitemap | `app/sitemap.ts` (bloc `getAdditionalMarketingRoutes`) |
| llms.txt | `lib/llms-txt-content.ts` puis `npm run llms:sync` |

## Composants

| Composant | Fichier |
|-----------|---------|
| Hub | `components/retours-formations/RetoursFormationsHubPageContent.tsx` |
| Carte index | `components/retours-formations/RetoursFormationsInterventionCard.tsx` |
| Page détail ESTP (référence visuelle) | `components/retours-formations/RetoursFormationsEstpLandingPage.tsx` |
| Carrousel PDF (chemins passés en props ou dupliquer pour nouveau slug) | `components/retours-formations/EdubimCarousel.tsx` |

## Composants site réutilisés (ne pas recréer)

- `AccueilMaquetteSection`, `AccueilMaquetteHeading` — `components/landing/accueil/AccueilMaquetteSection.tsx`
- `AccueilFaqMaquetteList` — `components/landing/accueil/AccueilFaqMaquetteList.tsx`
- `CopyPromptButton` — `components/CopyPromptButton.tsx`
- `CtaVisio`, `CtaDevis` — libellés canoniques projet (`.cursorrules`)
- `JsonLd` — `components/JsonLd.tsx`
- `QualiopiBadge` — `components/QualiopiLogo.tsx`
- Formation associée — `getFormationByCode`, `formationHref` depuis `data/formations.ts`

## Assets publics (convention ESTP)

```
public/documents/retours-formations/<slug>/
public/images/retours-formations/<slug>/
```

## Ajouter une **nouvelle** intervention (checklist dépôt)

1. **Assets** : copier PDF/ZIP/images dans `public/…/<slug>/` ; carrousel → WebP `carrousel/slide-NN.webp` (PyMuMuPDF/Pillow, qualité ~85) ; OG 1200×630 charte `#377CF3`.
2. **Registre** : nouvelle entrée `published: false` tant que droits non validés → `RETOURS_FORMATIONS_REGISTRY` dans `lib/retours-formations.ts` (métadonnées via `createPageMetadata`).
3. **Contenu** : `lib/retours-formations-<slug>-content.ts` (sections, FAQ, prompts — pas de texte inventé).
4. **Vue** : composant `RetoursFormations…LandingPage.tsx` en **clonant la structure modulaire** de `RetoursFormationsEstpLandingPage.tsx` ; omettre les sections sans source.
5. **Route** : brancher le slug dans `app/retours-formations/[slug]/page.tsx` (`generateStaticParams` lit déjà le registre) + JSON-LD dédié dans `lib/retours-formations-schema.ts` ou généraliser `buildRetoursFormationsPageJsonLd(slug)`.
6. **Breadcrumb** : ajouter le titre dans `RETOURS_FORMATIONS_TITLES`.
7. **LINKS** : ajouter `retoursFormations<SlugCamel>` dans `lib/internal-links.ts` si maillage fréquent.
8. **SEO** : `app/sitemap.ts`, `llms-txt-content.ts`, `npm run llms:sync`.

**Évolution recommandée** (≥ 2 interventions) : extraire un `RetoursFormationLandingPage` générique alimenté par config + sections conditionnelles ; paramétrer le carrousel (`slideBasePath`, `pdfHref`).

## État actuel (déc. 2026)

- Seul le slug `estp-edubim-2026` a une page dédiée dans `[slug]/page.tsx`.
- Les autres slugs du registre non branchés → `notFound()` jusqu’à implémentation du composant.

## Sections modulaires (ordre type ESTP)

Fil d’Ariane (layout) → Hero → En bref → Stats → Sommaire → Contexte → Cas pratique → Démonstrations → Prompts → Méthode → Concepts IA → Carrousel → Vigilance → Supports → Docs unitaires → Skills → Laure → Formation associée → Ressources → FAQ → CTA.

Ne pas afficher une section sans contenu vérifié.