# Suivi SEO — laureolivie.fr

Mise à jour procédure : **06/12/2026** (plan audit SEO + prompts A→F).

## Règle mensuelle (positions 5–15)

Chaque mois, dans Google Search Console (fenêtre **28 jours**), identifier les requêtes en **position 5 à 15** sur une page cible et retravailler :

1. **Title** (≤ 60 car. avant `| Laure Olivié`)
2. Bloc **« En bref »** sous le H1 (factuel, citables)
3. **FAQ** (≥ 3 questions)
4. **≥ 2 liens internes** contextuels (fiche catalogue, guide ou article sœur)

Cross-check conversions GA4 : `clic_visio`, `rdv_click`, `generate_lead` — dimensions `src`, `metier`, `page_path`.

## Mots-clés pilier (audit 06/12/2026)

| Requête | Page cible | Position GSC | Notes |
| --- | --- | --- | --- |
| formation ia btp | `/formation-ia-btp` | | Pilier |
| formation chatgpt btp | `/formation-ia-btp` | | |
| formation ia bâtiment | `/formation-ia-btp` | | |
| formation ia btp île-de-france | `/formation-ia-btp-ile-de-france` | | Hub local |
| formation ia paris btp | `/formation-ia-paris` | | |
| formation claude ai | `/formations/maitriser-claude-ai-btp` | | |
| ia mémoire technique | `/blog/ia-memoire-technique-appel-offres-guide-2026` | | |
| analyse dce ia | `/ia-analyse-dce-btp` | | |
| chatgpt devis btp | `/ia-devis-batiment` | | |
| compte rendu de chantier ia | `/ia-compte-rendu-chantier` | | |
| cctp ia / rédiger cctp chatgpt | `/ia-redaction-cctp` | | À créer si 404 |
| ia maîtrise d'œuvre | `/formations/ia-maitrise-oeuvre` | | |
| ia conducteur de travaux | `/formation-ia-conducteur-de-travaux` | | |
| formation ia qualiopi btp | `/formation-ia-btp` | | |

Compléter la colonne **Position GSC** après chaque export Search Console.

## Contrôles locaux (avant déploiement)

```bash
npm run lint
npm run validate:schema
npm run check:interdits
npm run audit:cta-labels
npm run llms:sync   # si faits site / tarifs / parcours modifiés
```

## Journal des lots SEO (dépôt)

| Date | Lot | Résumé |
| --- | --- | --- |
| 06/12/2026 | A5 | Fusion SQY → Yvelines 78 (301) |
| 06/12/2026 | B4 | FSE+ formulation canonique |
| 06/12/2026 | E1 | Tri modalité : correction `llms.txt` (« parcours … en ligne » → présentiel IDF) |
| 06/12/2026 | C1 | Libellé CTA visio unique + GA4 `rdv_click` ; hero applications métier |