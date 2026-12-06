# Refonte `/avis-clients` — livraison technique

Date : 5 décembre 2026.

## Blocages Phase 2 (collecte avis)

| Étape | Statut | Détail |
| --- | --- | --- |
| `claude --chrome` | Non exécuté | Collecte tentée via navigateur Cursor |
| API Google Places (New) | Échec | `PERMISSION_DENIED` — activer Places API (New) + facturation |
| Places API (legacy) | Échec | `REQUEST_DENIED` — API legacy non activée |
| Google Maps (liste avis) | Partiel | Panneau recherche : **4,9/5 — 113 avis** (consultation 2026-12-05) ; extraits détaillés clients non extractibles sans session / API |
| Captures d'avis | Aucune | Dossier `.private/avis-clients-work/` prévu (gitignored) — aucune image publiée sans droits |

## Témoignages sélectionnés (tableau)

Import 2026-12-05 — citations Google reprises depuis l’agrégat public [centre.contact](https://centre.contact/f/formation-intelligence-artificielle-btp-i-laure-olivie-225279/) (8 avis `authorized` dans `data/googleReviews.ts`). Avis « création d’entreprise » exclus volontairement.

| Auteur | Note | Date | Thème |
| --- | --- | --- | --- |
| Doriane LALAMI | 5 | 23/09/2026 | Qualité pédagogique |
| Marc GADBY | 5 | 16/09/2026 | ChatGPT et Claude |
| Laurent Ideco | 5 | 16/10/2025 | Formation IA BTP |
| Pascal RACORDON | 5 | 22/01/2025 | Formation IA BTP |
| Francis (Midrange Group) | 5 | 07/01/2025 | Formation IA BTP |
| Arame B | 5 | 22/11/2024 | Qualité pédagogique |
| Annick Davignon | 5 | 29/10/2024 | Gain de temps |
| L H | 5 | 16/10/2024 | Formation IA BTP |

Champs à renseigner par avis : `publicationStatus: 'authorized'`, citation fidèle `text` **ou** `screenshotSrc` WebP, `theme`, `sourceReviewUrl`, `collectedAtIso`.

## Note agrégée affichée (hero)

- **Google** : 4,9/5 — 113 avis (consultation publique fiche, 2026-12-05) tant que l'API ne répond pas.
- **Qualiopi** : voir `PREUVES` / page indicateurs (distinct).

## Fichiers principaux

- `app/avis-clients/page.tsx` — structure 6 sections + FAQ + JSON-LD
- `data/googleReviews.ts` — catalogue local + statuts
- `lib/avis-clients-google-public.ts` — repli agrégat documenté
- `lib/schema-avis-clients-page.ts` — WebPage + Breadcrumb (sans Review)

## Prochaines actions (Laure / OFC)

1. **Checklist API** : suivre `docs/checklist-google-cloud-avis-clients.md` puis `npm run test:google-reviews`.
2. **Import manuel** : `docs/avis-clients-import-json.md` — fichier `.private/avis-clients-work/reviews-export.json` puis `npm run import:google-reviews`.
3. Exporter 6–12 avis formation IA BTP depuis [Google Business Profile](https://business.google.com/).
4. `publicationStatus: "authorized"` uniquement si republication OK ; captures dans `public/images/avis-clients/`.