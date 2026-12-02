# Contrôle qualité — « Es-tu sûr ? »

## Éditorial

- [ ] Dates, lieux, durées confrontés aux sources
- [ ] Aucun témoignage, satisfaction, gain temps, nb participants inventé
- [ ] Cas fictif explicitement libellé
- [ ] Prompts copiés **verbatim** depuis livret/support autorisé
- [ ] Pas de partenariat permanent si intervention ponctuelle
- [ ] Copilot / CPF / Guyancourt / SIRET 00010 absents des nouveaux contenus

## Juridique / diffusion

- [ ] Logo et photos : autorisation explicite ou retrait
- [ ] Pas de PII ni doc client non anonymisé dans `public/`
- [ ] ZIP inspecté (pas d’exécution de scripts contenus dans les archives)
- [ ] `published: false` jusqu’à validation Laure si doute

## Technique (dépôt)

```bash
npm run lint                    # ou eslint ciblé sur fichiers touchés
npm run validate:schema
npm run audit:cta-labels
node scripts/audit-sitemap-routes.mjs
npm run build                   # NODE_OPTIONS=--max-old-space-size=4096 si besoin
npm run llms:sync               # si llms modifié
```

`npm run check:sitemap` nécessite `npm run dev` ou `npm run start` en local.

## Visuel

- Comparer à `/retours-formations/estp-edubim-2026` : 1440 / 768 / 390 px
- Téléchargements : href, `download`, tailles via `formatRetourFormationFileSize` et octets réels `stat`
- Carrousel : clavier, focus, alt par slide
- Boutons « Copier le prompt »

## Livraison agent

Récapitulatif : fichiers créés/modifiés, composants réutilisés, tests exécutés, **blocages** (droits, données manquantes).

**Pas de commit / push / deploy** sans instruction explicite.