# Référence externe — mister-ia.com

**URL :** https://www.mister-ia.com/  
**Rôle :** gold standard *d’ambiance et d’UX* (cabinet formation IA, 2025–2026, studio 40/60, Webflow).  
**Pas une copie :** ni textes, ni chiffres, ni logo, ni palette navy, ni positionnement (CPF, Copilot, e-learning, France entière). Laure = OFC, BTP, présentiel IDF, ChatGPT + Claude.

Relire cette page (accueil + une fiche formation) avant une refonte hero / landing.

## Ce qu’on reprend (structure & sensation)

### Hero cinématique

- Plein viewport, **dégradé sombre → bleu**, typo blanche très grande (poids 400, éditorial).
- Nav **transparente** sur le hero (logo + liens clairs), qui passe **navy sur fond blanc** au scroll.
- Accroche courte + paragraphe + **un** CTA fort (« Prendre rendez-vous » chez eux → chez nous : `CtaVisio` « Prendre RDV »).
- **Décision Laure (13/12/2026) :** le hero OFC reste **clair** (dégradé `#EAF3FF` → blanc). On reprend l’air et la typo, **pas** le fond sombre cinématique. Animer mieux le hero existant.

### Chiffres + confiance

- Bandeau stats : **grands nombres**, filets verticaux fins, libellés discrets (uppercase / tracking).
- **Uniquement des chiffres OFC sourcés** (ex. 4,45/5, 20 répondants) — jamais inventer un « 1 400 entreprises ».
- Grille / marquee logos **autorisés** (FFB, etc. déjà dans `lib/client-logos.ts`), séparateurs fins, beaucoup d’air.

### Titres de section

- Petit **eyebrow** type `/ CABINET DE CONSEIL` (slash + petites caps, gris).
- H2 **éditorial**, 2–4 lignes, tracking négatif (~ −1px), navy `#0B1220`, largeur contrainte (pas un titre qui barre tout l’écran).
- Beaucoup de **whitespace** : un bloc = une idée.

### Cartes offre

- Fond **lavande très pâle** (chez nous : `ofc-accent-soft` `#EFF6FF`, pas un violet copié).
- Icône simple en tête, titre + 2 lignes, filet, lien `Découvrir →`.
- Grille 2–3 colonnes, cartes **hauteur égale**, coins légèrement arrondis (OFC : `rounded-ofc-card`, pas radius 0).

### CTA de rupture

- Section **plein largeur sombre** (image ou dégradé navy→bleu), H2 blanc, un bouton clair.
- Une seule action. Pas de formulaire dans ce bandeau.

### Preuves

- Études de cas en **grandes cartes photo** + titre métier (chez nous : retours formation / guides, photos BTP).
- Citations avec nom + fonction, layout magazine (pas un widget 5 étoiles tout seul).
- Processus numéroté `01 · 02 · 03 · 04`.

### Motion

- Apparitions au scroll (fade + léger translate), mega-menu, hover cartes.
- Rythme **calme**, pas de bounce. Respecter `prefers-reduced-motion`.
- Implémenter avec le CSS OFC existant (`ofc-hero-*`, `RevealShell`), pas Webflow / pas Framer.

## Typo & UI relevés (à traduire, pas à coller)

| Eux | Nous |
|-----|------|
| Figtree 16 px corps | Inter + Outfit |
| H1 ~ 64 px / weight 400 / blanc | `font-display`, garder lisibilité mobile |
| H2 ~ 45 px / weight 500 / `rgb(26,32,61)` | `#0B1220` / `#081A3D` |
| Bouton radius **0**, navy, weight 600 | CTA OFC radius **8px**, `#377CF3` |
| Body blanc, beaucoup d’air | canvas `#F7F9FC` / blanc, mêmes marges généreuses |

## Photos

Eux : fond CTA photographique, portraits clients, logos.  
Nous : **création / sélection de photos BTP** (voir [photos-btp.md](photos-btp.md)) + portraits réels Laure / formateurs. Même *sensation* magazine, sujets chantier / MOE / CDT.

## Interdit de copier

- Textes, FAQ, tarifs, avis, noms de clients Mister IA
- « Éligible CPF », formation à distance / e-learning, Copilot, licences IA
- Cumuls type « 50 000 formés »
- Logo, Favicon, assets CDN Webflow
- Glass / widgets cookie comme modèle UX (le nôtre reste sobre)

## Check avant livrable

- [ ] Est-ce que ça *respire* comme mister-ia (air, H2 court, une idée / section) ?
- [ ] Est-ce que c’est encore **OFC BTP** (bleu 377CF3, présentiel, métier) ?
- [ ] Aucun élément copié-collé depuis leur HTML/CSS ?
