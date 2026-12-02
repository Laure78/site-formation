# Design system — Retours de formation

Référence visuelle obligatoire : **page ESTP** (`RetoursFormationsEstpLandingPage.tsx`) et guides `components/guides/GuideChatgptBtpLandingPage.tsx`.

## Classes et tokens récurrents (ESTP)

- Conteneur : `OFC_SECTION_INNER` — `lib/ofc-section-classes.ts`
- Liens : `OFC_LINK` — `lib/ofc-interaction-classes.ts`
- Wrapper page : `accueil-maquette min-h-screen bg-white`
- Hero : dégradé `from-[#EAF3FF] via-[#F5F9FF] to-white`
- Accent : `#377CF3` (CTA primaire), `#081A3D` (titres), `#DAE3F0` (bordures)
- Boutons primaire / secondaire : constantes `BTN_PRIMARY` / `BTN_SECONDARY` dans la landing ESTP (même pattern que guide ChatGPT BTP)
- Sections : `AccueilMaquetteSection` `tone="white" | "muted"`
- Badge hero : `rounded-full … text-[#377CF3]` uppercase tracking
- Stats : bandeau `bg-[#EAF3FF]`, icônes cercle blanc `#377CF3`
- Cartes : `rounded-2xl border border-[#DAE3F0] bg-white shadow-sm`
- Vigilance : `border-amber-200 bg-amber-50`

## Interdictions (.cursorrules + skill)

- Pas de nouvelle palette, glassmorphism, dégradés hors hero existant.
- Pas de modification `globals.css` pour une seule intervention.
- Pas de bibliothèque UI supplémentaire.
- Images : `next/image`, alt ≤ 125 car., `priority` uniquement LCP.
- CTA conversion : `CtaVisio` (libellé unique visio), `CtaDevis` (« Demander un devis »).
- Max 3 CTA conversion visibles par page commerciale.

## Responsive

Comparer à ESTP : **1440 / 768 / 390 px** — grilles `lg:grid-cols-3`, sommaire `sm:columns-2`, hero `lg:grid-cols-[…]`.

## Carrousel

Réutiliser `EdubimCarousel` ou en extraire une variante avec props :

- `SLIDE_BASE = /images/retours-formations/<slug>/carrousel`
- Navigation clavier, miniatures, lightbox, **pas d’autoplay**
- Bouton téléchargement PDF original

## Charte marque

- Laure Olivié — OFC, **présentiel Île-de-France uniquement**
- Outils enseignés : **ChatGPT et Claude** (pas Copilot en contenu nouveau)
- TVA / financement : sources `lib/site-config.ts` — « prise en charge OPCO/Constructys selon éligibilité »