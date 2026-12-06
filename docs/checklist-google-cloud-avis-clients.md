# Checklist Google Cloud — avis sur `/avis-clients`

Objectif : faire passer `npm run test:google-reviews` pour alimenter automatiquement la page (jusqu’à ~5 avis renvoyés par l’API) + note agrégée à jour.

Délai habituel : 15–30 minutes si le compte Google a les droits sur le projet Cloud.

## 0. Vérifier l’état actuel

```bash
cd /Users/laure/Documents/site-formation
npm run test:google-reviews
```

| Message | Signification |
| --- | --- |
| `PERMISSION_DENIED` (New) | API non activée, facturation absente, ou clé sans accès Places API (New) |
| `REQUEST_DENIED` (legacy) | Places API (ancienne) non activée — **normal** si seule la New est requise |
| `✅ Places API (New) OK` | C’est bon — redéployer les variables d’env en prod |

Place ID attendu (`.env.local`) : commence par `ChIJc0Km…` (fiche OFC / Laure Olivié).

---

## 1. Projet et facturation

1. [Google Cloud Console](https://console.cloud.google.com/) — compte Google lié à la fiche **Business Profile** (recommandé).
2. Sélectionner le projet qui porte la clé `GOOGLE_PLACES_API_KEY` (ou en créer un : « Site laureolivie.fr »).
3. **Facturation** → lier un compte de facturation au projet (obligatoire pour Places ; quota gratuit mensuel, pas de débit tant qu’on reste dans le quota).

---

## 2. Activer Places API (New)

1. **API et services** → **Bibliothèque**.
2. Rechercher **Places API (New)** (pas seulement « Places API » legacy).
3. **Activer**.

Optionnel (repli) : activer aussi **Places API** (legacy) si vous gardez l’ancien client — le site tente New en priorité (`lib/google-places-reviews-service.ts`).

---

## 3. Clé API

1. **API et services** → **Identifiants** → clé utilisée dans `GOOGLE_PLACES_API_KEY`.
2. **Restrictions d’API** → cocher au minimum **Places API (New)**.
3. **Restrictions d’application** (selon hébergement) :
   - **Railway / Vercel (serveur)** : souvent **aucune restriction IP** sur la clé serveur, **ou** restriction par IP des sorties Railway si documentée — les appels Places partent du **serveur Next.js**, pas du navigateur.
   - Ne pas restreindre la clé uniquement à `laureolivie.fr` en « HTTP referrer » si la clé sert **uniquement** côté serveur (`GOOGLE_PLACES_API_KEY` sans `NEXT_PUBLIC_`).

4. Enregistrer — attendre 1–5 minutes de propagation.

---

## 4. Variables d’environnement

**Local** (`.env.local`, non commité) :

```bash
GOOGLE_PLACE_ID="ChIJ…"
GOOGLE_PLACES_API_KEY="AIza…"
```

**Production** (Railway et/ou Vercel) : mêmes noms, mêmes valeurs — redéployer après modification.

Référence : `.env.local.example`, `GUIDE_GOOGLE_REVIEWS.md`, `SETUP_AVIS_GOOGLE.md`.

---

## 5. Validation

```bash
npm run test:google-reviews
npm run dev
# Ouvrir http://localhost:3000/avis-clients
```

Succès attendu : carte(s) avis si l’API renvoie des `reviews`, note hero synchronisée (`places_api`).

---

## 6. Si l’API reste bloquée — import manuel

1. Exporter ou recopier 6–12 avis depuis [Google Business Profile](https://business.google.com/) (texte intégral, date, note).
2. Remplir `.private/avis-clients-work/reviews-export.json` (voir `data/googleReviews.import.example.json`).
3. `npm run import:google-reviews` puis `npm run validate:google-reviews-catalog`.
4. Vérifier `publicationStatus: "authorized"` uniquement pour les avis dont la republication est OK.

Guide détaillé import : `docs/avis-clients-import-json.md`.

---

## 7. Dépannage rapide

- **403 PERMISSION_DENIED** : facturation + Places API (New) + bon projet pour la clé.
- **Clé dans un autre projet** : créer une nouvelle clé dans le bon projet ou déplacer l’activation API.
- **Place ID incorrect** : `node scripts/find-place-id.js` (avec clé dans le script) ou fiche Maps → URL / outil Place ID Finder Google.
- **Avis API < 6** : l’API ne renvoie qu’un échantillon ; compléter avec le catalogue `data/googleReviews.ts` (import JSON).
- **Note Google ≠ Qualiopi** : normal — hero Google vs section indicateurs questionnaires OFC.