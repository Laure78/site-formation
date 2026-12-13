# Animations — patterns OFC

## Réutiliser

| Usage | Où |
|-------|-----|
| Entrée hero | `ofc-hero-enter`, `ofc-hero-word-enter` (`globals.css`) |
| Mesh hero | `AccueilHeroAnimatedMesh.tsx` — ne pas dupliquer |
| Drawer | `header-mobile-drawer-in` |
| FAQ | `accueil-faq-panel-in` |
| Marquee logos / avis | `animate-marquee-scroll` / `animate-marquee-reviews` |
| Reveal | `RevealShell` si déjà utilisé sur la page |

## Recette d’une nouvelle animation

1. Keyframes dans le fichier du composant (module) **ou** `app/styles/animations.css` si réutilisée ≥ 2 fois — pas un one-off dans `globals.css` énorme.
2. Classe `motion-safe:animate-[nom_durée_easing_both]`
3. `motion-reduce:animate-none` + état final visible sans JS
4. Durée ≤ 400ms hors hero (hero ≤ 550ms)
5. Pas d’`animation-iteration-count: infinite` sur du texte

## Niveau visé (Laure) — comme mister-ia.com

Reveal au scroll des blocs, entrée hero, hover cartes, ouverture mega-menu / drawer. Pas de parallaxe agressif, pas de « wow » cinématique.

## Exemples de mouvement « moderne BTP »

- Apparition fade + 8–10px translateY des cartes
- Soulignement / bordure accent au hover d’une card formation
- Icône bénéfice : pulse très léger déjà `ofc-benefit-icon-pulse`
- Compteur : uniquement si le chiffre est **réel** et sourcé

## À éviter

Scroll-linked opacity sur tout le main, bounce de boutons CTA, confettis, loaders plein écran, animations qui retardent le LCP.
