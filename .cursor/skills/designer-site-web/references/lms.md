# LMS — UI outil (espace apprenant / admin)

Décision Laure : **pas** le look vitrine mister-ia. Produit de travail, **plus dense**.

Routes typiques : `/espace-apprenant`, `/admin`, `/espace-formateurs`, auth.

## Principes

- **Densité** : moins de padding de section (pas `--ofc-section-py-xl`), tableaux, listes, filtres, actions en barre.
- **Structure** : sidebar ou topbar métier, titre de page court, fil d’Ariane, actions primaires à droite.
- **Typo** : corps plus compact (proche 14–16 px utile), pas de H1 64 px ni d’eyebrows `/ SECTION`.
- **Couleur** : mêmes tokens OFC (`#377CF3`), fond canvas, cartes bordées — pas de hero dégradé, pas de photo chantier.
- **Motion** : minimale (hover, drawer, toasts). Pas de reveal au scroll sur chaque ligne.
- **SEO** : pages souvent `noindex` — loaders client OK ; tableaux paginés OK.
- **CTA marketing** (`CtaVisio` / « Prendre RDV ») : **absents** de l’outil.

## À faire

- États vides / erreur / chargement près des données
- Actions destructives confirmées
- Tableaux : en-têtes sticky, overflow horizontal géré, cellules lisibles
- Formulaires denses mais labels visibles

## À ne pas faire

- Recopier `AccueilMaquetteSection` / hero accueil
- Grandes photos IA BTP
- Max 3 CTA vitrine
- Whitespace « magazine »
