# Importer des avis Google dans `data/googleReviews.ts`

Pour publier 6–12 témoignages sans attendre l’API Places.

## 1. Préparer le fichier (privé, hors Git)

Créer :

`.private/avis-clients-work/reviews-export.json`

Modèle : copier `data/googleReviews.import.example.json`.

## 2. Règles éditoriales

- Citation **mot pour mot** depuis Google (ou accord écrit de l’auteur).
- `publicationStatus` : `"authorized"` seulement si republication OK.
- `theme` : une valeur parmi celles de `AvisClientTheme` dans `data/googleReviews.ts`.
- Avec `screenshotSrc` : **pas** de `text` dupliqué (la carte affiche l’image ou le texte).
- Maximum **12** entrées importées en une fois (la page en affiche au plus 12).

## 3. Commandes

```bash
npm run import:google-reviews
npm run validate:google-reviews-catalog
npm run dev
```

`import:google-reviews` réécrit le bloc entre `// BEGIN_GOOGLE_REVIEWS_CATALOG` et `// END_GOOGLE_REVIEWS_CATALOG` dans `data/googleReviews.ts`.

Chemin alternatif :

```bash
node scripts/import-google-reviews-from-json.mjs chemin/vers/export.json
```

## 4. Coller un export dans le chat (Cursor)

Tu peux coller directement un tableau JSON (ou un export CSV transformé) : mêmes champs que l’exemple. L’agent pourra lancer l’import après validation des droits.

## 5. Captures WebP (optionnel)

1. Recadrer, masquer données perso superflues.
2. Déposer dans `public/images/avis-clients/nom-fichier.webp`.
3. Dans le JSON : `"screenshotSrc": "/images/avis-clients/nom-fichier.webp"` et `"screenshotAlt": "…"` (≤ 125 car.).