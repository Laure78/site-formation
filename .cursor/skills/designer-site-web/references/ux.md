# UX — checklist

## Deux contextes

- **Vitrine** : checklist ci-dessous + mister-ia (air, 1 CTA).
- **LMS / admin** : [lms.md](lms.md) — densité, tableaux, pas de hero.

## Parcours

- [ ] L’utilisateur sait où il est (fil d’Ariane, H1)
- [ ] L’action principale est visible sans scroller sur desktop ; sticky OK sur mobile s’il existe déjà
- [ ] Les preuves (Qualiopi, note, présentiel IDF) sont proches de la décision, pas d’un mur de logos
- [ ] Liens internes descriptifs, pas « cliquez ici »
- [ ] Pas deux liens vers la même URL sur la page

## Interaction

- [ ] Focus `:focus-visible` net (anneau accent)
- [ ] Drawer mobile : overlay, Escape, piège de focus raisonnable (pattern header existant)
- [ ] Hover n’est pas la seule indication d’un lien
- [ ] Temps de réponse perçue : skeleton `animate-pulse` uniquement pendant chargement **non SEO**

## Contenu indexable

Le catalogue, FAQ, avis, grilles formateurs restent en **Server Components**. Interdit : « Chargement… » client-only sur du contenu SEO.

## Responsive

Tester 390, 768, 1440. Chasse overflow horizontal (`overflow-x: clip` déjà sur `html`). Images `max-w-full`. Grilles qui passent 1 col → 2 → 3.

## Performance visuelle

- LCP = hero image ou titre, pas un mesh animé
- `will-change` seulement sur éléments déjà animés (marquee)
- Pas de vidéo autoplay en hero
