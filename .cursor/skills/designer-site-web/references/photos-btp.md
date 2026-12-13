# Création de photos adaptées au BTP

## Règle par défaut (Laure)

**Peu de photos.** Construire d’abord avec cartes, pictos, documents, whitespace (comme mister-ia sur les grilles licence). Générer une photo IA **seulement** si la section en a vraiment besoin (hero secondaire, étude de cas, article blog = 1 visuel).

## Brief visuel

Photographie éditoriale contemporaine, lumière du jour, couleurs proches de la charte (bleu OFC, béton, bois chantier, documents techniques). Cadre France / Île-de-France. Adultes professionnels du bâtiment (CDT, MOE, AMO, économiste, chargé d’affaires) — **pas** le stéréotype « artisan seul au garage ».

## Prompts type (génération)

Garder : photorealistic, natural light, Île-de-France construction site or design office, safety helmet and vest when on site, tablet or printed DCE/CCTP, no logos of competitors, no readable personal data on documents, no celebrity likeness, 16:9 or 4:3.

Exemples de sujets :

- Conducteur de travaux relisant un compte-rendu sur tablette au pied d’un immeuble en construction
- Maître d’œuvre annotant un CCTP / DPGF sur une grande table, plans papier + écran
- AMO bâtiment en réunion de chantier, casques, façade contemporaine
- Gros plan documents DCE (flous sur les noms) + casque posé
- Skyline chantier Paris / périphérie, grue, ciel clair — **sans** texte overlay

Négatif : cartoon, neon, robot, brain, hologram, Silicon Valley, stock handshake, enfant, arme, logo Qualiopi généré.

## Intégration code

```ts
// lib/photos.ts — ajouter une entrée
export const PHOTOS = {
  // ...
  heroMoeExemple: {
    src: '/images/...webp',
    alt: 'Maître d’œuvre annotant un CCTP en réunion de chantier — formation IA BTP',
    width: 1600,
    height: 900,
  },
};
```

`alt` : factuel + au plus un mot-clé (formation IA BTP, ChatGPT BTP, etc.).

## Photos déjà au catalogue

Réutiliser `PHOTOS` / portraits Laure (`profileBlue`, `siteAvatar`) et photos formateurs **réelles**. Ne jamais inventer le visage de Laure.
