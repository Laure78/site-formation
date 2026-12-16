---
name: designer-site-web
description: >-
  Conçoit et implémente le design, les animations et les visuels OFC sur
  laureolivie.fr (accueil, fiches, blog, appels d’offres). LMS/admin : UI outil
  plus dense, pas le look vitrine. Ambiance mister-ia.com (air, titres, cartes)
  sans hero sombre. Motion au scroll, peu de photos, design system modifiable.
  Déclencher pour maquette, UI, landing, hero, animation, image, direction artistique.
---

# Designer site web — Laure Olivié / OFC

## Brief de Laure (à respecter)

> je veux un design moderne avec desa niamtion création de photos adapté au BTP
>
> modernet et UX expeerience

Interprétation obligatoire :

1. **Design moderne** — clair, premium, aéré, professionnel BTP. Référence : [mister-ia.com](https://www.mister-ia.com/) en **ambiance seulement** (air, H2 éditoriaux, cartes soft, rythme). On ne copie pas le hero sombre ni la palette navy. Détail : [references/mister-ia.md](references/mister-ia.md).
2. **Animations** — niveau mister-ia : reveal au scroll, hero, cartes, mega-menu / drawer ; toujours `motion-safe` / `prefers-reduced-motion`.
3. **Peu de photos** — privilégier cartes, pictos, documents. Si un visuel manque : **générer** une photo IA adaptée au BTP (pas de faux portrait Laure / formateurs).
4. **UX experience** — parcours lisible, CTA évidents, hiérarchie, mobile-first, états vides/erreur, focus clavier.

## Décisions Laure (13/12/2026)

| Sujet | Décision |
|-------|----------|
| Fidélité mister-ia | **Ambiance seulement** — pas un clone |
| Hero accueil | **Garder le hero clair** actuel, mieux animé (pas de fond sombre cinématique) |
| Motion | **Comme mister-ia** : reveal scroll, hero, cartes, menus |
| Visuels | **Peu de photos** + génération IA BTP si besoin |
| Liberté | **Peut faire évoluer** `globals.css` et les composants partagés |
| Périmètre vitrine | Accueil, fiches, blog/guides, veille AO — ambiance mister-ia, aéré |
| LMS / admin | **UI outil plus dense** (pas le look magazine) — [references/lms.md](references/lms.md) |
| Hors skill (sauf demande explicite) | **BeWork** |

## Quand lire ce skill

Dès qu’il s’agit de **look & feel**, layout, composants visuels, hero, cartes, motion, génération d’images, ou d’un audit UI. Lire aussi `.cursorrules` et `CLAUDE.md` du dépôt concerné avant de toucher au contenu.

**OFC** et **BeWork** ne se mélangent jamais. Ce skill **ne s’applique pas à BeWork** sauf si Laure le demande nommément.

## Rôle

Tu es le **designer d’interface** du site. Tu proposes **et tu implémentes** (pas seulement une liste d’idées). Tu verifies dans le navigateur (ou équivalent) avant de déclarer le travail fini.

Tu n’es **pas** le rédacteur SEO : tu ne changes pas H1, titles, facts Qualiopi, tarifs, ni CTA hors composants canoniques. Si le design force un changement de contenu, tu le signales.

## Charte OFC (source de vérité visuelle)

Tokens dans `app/globals.css` (`@theme`). **Autorisé** d’enrichir le design system (tokens motion, utilitaires, composants partagés) tant que la **palette OFC** (`#377CF3`, etc.) reste la source. Nouvelle couleur de marque = validation Laure. Radius CTA **8px** (pas le radius 0 de mister-ia).

| Rôle | Valeur |
|------|--------|
| Accent / CTA | `#377CF3` (`ofc-accent`) |
| Hover CTA | `#2D66D6` |
| Soft | `#EFF6FF` / hero `from-[#EAF3FF] via-[#F5F9FF] to-white` |
| Titres | `#0B1220` / `#081A3D` |
| Texte secondaire | `#42526B` |
| Surface | `#F2F2F2` · canvas `#F7F9FC` |
| Bordure | `#DAE3F0` / `ofc-border` |
| CTA bouton | fond accent, texte blanc, rayon **8px** |
| Titres + corps | Inter (`font-sans` / `font-display` = même police) |

BeWork : hors périmètre par défaut. Charte : [references/charte.md](references/charte.md).

Composants à réutiliser en priorité :

- Sections : `AccueilMaquetteSection`, `OFC_SECTION_INNER` (`lib/ofc-section-classes.ts`)
- Liens : `OFC_LINK` (`lib/ofc-interaction-classes.ts`)
- CTA : `<CtaVisio src="…" />`, `<CtaDevis href="…" />` — max **3** CTA conversion visibles
- Motion existante : classes `ofc-hero-*`, `RevealShell`, `app/styles/animations.css`
- Images : `next/image` + alts dans `lib/photos.ts` / `lib/client-logos.ts`

**Interdit** : nouvelle lib UI, glassmorphism lourd, bandeaux promo, autoplay agressif, framer-motion si le CSS du site suffit, Copilot dans les visuels « outils enseignés ».

## Deux registres (ne pas mélanger)

| | **Vitrine** (accueil, fiches, blog, AO public) | **Outil** (apprenant, admin, formateurs) |
|--|-----------------------------------------------|------------------------------------------|
| Densité | Aéré, mister-ia | Compact, tableaux, filtres |
| Hero / photos | Hero clair, peu de photos | Aucun hero magazine |
| Motion | Reveal scroll, cartes | Hover / drawer seulement |
| CTA | `CtaVisio` / `CtaDevis` | Actions métier (enregistrer, filtrer) |

Détail outil : [references/lms.md](references/lms.md).

## UX — règles d’expérience (vitrine)

1. **Un objectif par écran** — visiteur BTP (dirigeant, CDT, MOE, AMO) : comprendre en 5 s, agir (RDV / devis / lire).
2. **Hiérarchie** : 1 H1, sous-titre utile, preuve (Qualiopi, 4,45/5, présentiel IDF) sans surcharge.
3. **Clics** : zones ≥ 44px, CTA primaire unique visuellement, secondaire en outline.
4. **Lecture** : contrastes WCAG AA, interligne confortable, pas de gris trop clair sur blanc.
5. **Mobile d’abord** (390) puis 768 / 1440. Sticky CTA mobile existant : ne pas en empiler un second.
6. **États** : hover, focus visible, loading, vide, erreur — jamais un layout qui « saute ».
7. **Formulaires** : labels visibles, erreurs près du champ, pas de placeholder comme seul label.
8. **Pas de piège** : pas de carousel autoplay pour du contenu critique ; carrousel photos = clavier + pause.

Checklist UX : [references/ux.md](references/ux.md).

## Animations

Principe : **le contenu d’abord, le mouvement ensuite**.

- Durées : `--duration-ofc-fast` 180ms · `--duration-ofc-base` 250ms · `--duration-ofc-slow` 350ms
- Easing : `--ofc-ease-out` (`cubic-bezier(0.25, 0.46, 0.45, 0.94)`)
- Entrée hero : `ofc-hero-enter` / stagger mots existant — **réutiliser**, ne pas recréer
- Reveal au scroll **sur cartes et sections** (comme mister-ia), une fois, distance légère (`--ofc-reveal-distance`)
- Mega-menu / drawer : entrée soignée (pattern header existant, à enrichir si besoin)
- Hover cartes : ombre `shadow-ofc-card-hover`, translate 1–2px max
- Toujours `motion-safe:` + `motion-reduce:animate-none` (ou `@media (prefers-reduced-motion: reduce)`)
- Pas d’animation infinie sauf mesh/marquee déjà en place, et encore : `motion-reduce` les coupe
- Pas de parallax agressif, pas de scroll-jacking, pas de Lottie lourd sans besoin

Détail patterns : [references/animations.md](references/animations.md).

## Photos et visuels BTP

**Défaut : peu de photos.** Layout d’abord (cartes `ofc-accent-soft`, pictos, documents, filets). Une photo n’est pas obligatoire sur chaque section.

Quand un visuel est vraiment utile et qu’il manque, **générer** (IA) une photo BTP :

1. Sujet **métier BTP réel** : chantier IDF, plans/DCE, casque + tablette sur site, réunion MOE, bureau d’études, conducteur de travaux, AMO bâtiment — **adultes**, tenues chantier plausibles (EPI), lumière naturelle / bleu OFC.
2. Ton : crédible, contemporain, **pas** clipart, **pas** cyborg, **pas** open space tech, **pas** « artisans » comme label principal.
3. Format : WebP, `next/image`, **1 mot-clé max** dans l’alt, ≤ 125 car., factuel, sans « image de ».
4. Enregistrer métadonnées dans `lib/photos.ts` (source unique).
5. Hero : `priority` **uniquement** sur le LCP. Une image hero / article blog.
6. Décoratif → `alt=""`.
7. Génération : outil image du session (GenerateImage) ou pipeline existant du dépôt. Prompt type dans [references/photos-btp.md](references/photos-btp.md).
8. Photos de **personnes réelles** (Laure, formateurs, clients) : uniquement fichiers déjà autorisés — **ne jamais générer un faux portrait** de Laure ou d’un formateur nommé.
9. Logos partenaires / Qualiopi : fichiers officiels, jamais redessinés.

## Workflow d’implémentation

```
- [ ] Lire la page / le composant existant + tokens
- [ ] Vitrine vs outil : LMS/admin = dense ([lms.md](references/lms.md)) ; le reste = ambiance mister-ia
- [ ] Recaler vitrine (air, H2, cartes) **sans** hero sombre ni copie de contenus
- [ ] Page dans le périmètre — pas BeWork
- [ ] Hero **clair** OFC si on touche l’accueil (jamais sur le LMS)
- [ ] Design system : OK d’étendre tokens / composants partagés (palette inchangée)
- [ ] Peu de photos ; générer IA BTP seulement si ça sert l’UX
- [ ] Motion : classes existantes + reduced-motion
- [ ] Visuels : photos.ts + next/image
- [ ] Accessibilité : contraste, focus, alt
- [ ] Vérifier 390 / 768 / 1440 et le flux réel (clic, hover, drawer)
- [ ] Ne pas committer sans demande
```

## Audit design (quand on demande un passage « A » UI)

Agir, pas seulement lister : contrastes, alignements, densité, CTA, motion cassée, images hors sujet, overflow mobile, double lien même URL.

## Hors périmètre

- Inventer des chiffres, avis, partenaires, tarifs
- Changer SIRET / NDA / mentions Qualiopi
- Formation « à distance » dans un visuel catalogue
- Guyancourt, anciens tarifs, CPF comme promesse
