# Cartographie sémantique SEO / GEO / AEO — laureolivie.fr

**Document interne — non publié**  
**Date d’audit** : 4 décembre 2026  
**Périmètre** : routes `app/**/page.tsx` (276 fichiers), contenus `lib/*`, `data/formations.ts`, blog, guides, tutors, sitemap (235 URL publiques), `robots.txt`, JSON-LD, `public/llms.txt`  
**Search Console** : pas d’export CSV/API dans le dépôt — classements « risque » = **potentiel** sauf mention contraire (cf. `suivi-gsc.md`, `docs/audit-seo-geo-2026-11-02.md`).

## Légende — colonne Risque

| Niveau | Signification |
|--------|----------------|
| Aucun | Fonctions distinctes, maillage cohérent |
| Faible | Même champ lexical, intentions différentes |
| Modéré | Concurrence plausible sans preuve GSC |
| Élevé | Deux URL pour une intention proche — surveiller GSC |
| Suspectée / documentée | Alternance d’URL sur une requête (nécessite GSC) |

## Intention A — Choisir une formation IA BTP

| Question | Variantes synonymes | Intention | URL de référence | Autres URL concernées | Risque | Action |
|----------|---------------------|-----------|------------------|----------------------|--------|--------|
| Quelle formation IA pour le BTP ? | formation IA bâtiment ; intelligence artificielle travaux publics ; formation ChatGPT PME BTP | Commerciale — choix d’offre | `/formation-ia-btp` | `/formations`, `/formation-chatgpt-btp`, `/formation-ia-construction`, `/formation-ia-travaux-publics` | Modéré | **Référence** pilier ; catalogue = liste programmes ; landings outil/métier = angles complémentaires |

## Intention B — Évaluer l’intérêt d’une formation IA

| Question | Variantes synonymes | Intention | URL de référence | Autres URL concernées | Risque | Action |
|----------|---------------------|-----------|------------------|----------------------|--------|--------|
| Une formation IA BTP, ça vaut le coup ? | bénéfices IA bâtiment ; rentabilité ChatGPT entreprise | Hybride preuve / conversion | `/formation-ia-btp` (FAQ + preuves) | `/indicateurs-resultats`, `/retours-formations`, `/ressources/ia-btp/10-cas-usage-concrets`, accueil (bénéfices) | Faible | **Enrichi** : FAQ pilier + liens indicateurs / retours / guide devis ; pas de gain chiffré inventé |

## Intention C — Devis BTP avec l’IA

| Question | Variantes synonymes | Intention | URL de référence | Autres URL concernées | Risque | Action |
|----------|---------------------|-----------|------------------|----------------------|--------|--------|
| Comment faire un devis BTP avec l’IA ? | devis ChatGPT ; Claude devis ; IA chiffrage | Informationnelle — méthode | `/ia-devis-batiment` | Blog `ia-devis-batiment-chiffrage-automatise`, `/formations/ia-batiment-travaux-publics` (NIV-01), `/formations/ia-etudes-prix-chiffrage-btp` | Modéré | **Mailleur** : tutoriel = référence ; fiche NIV-01 = compétences + lien guide ; chiffrage avancé = fiche études de prix |

## Intention D — Automatiser avec ChatGPT / workflows

| Question | Variantes synonymes | Intention | URL de référence | Autres URL concernées | Risque | Action |
|----------|---------------------|-----------|------------------|----------------------|--------|--------|
| Comment automatiser tâches administratives BTP ? | relances devis ; suivi actions chantier | Commerciale — automatisation | `/formations/automatiser-ses-taches-ia-btp` | `/formations/agents-ia-autonomes-btp`, `/blog/7-taches-administratives-ia-pme-btp` | Faible | **Enrichi** FAQ NIV-14 ; article = usages bureau ; agents = prototypes multi-agents |

## Intention E — Apprendre à utiliser ChatGPT

| Question | Variantes synonymes | Intention | URL de référence | Autres URL concernées | Risque | Action |
|----------|---------------------|-----------|------------------|----------------------|--------|--------|
| Comment utiliser ChatGPT dans le BTP ? | bon prompt ; documents chantier | Informationnelle | `/ressources/guide-chatgpt-btp`, `/formation-chatgpt-btp` | `/claude-ai-btp`, pilier `/formation-ia-btp` | Modéré | **Conserver** : guide = méthode ; landing ChatGPT = conversion outil ; pas de page « 2026 » supplémentaire |

## Intention F — Créer un assistant IA

| Question | Variantes synonymes | Intention | URL de référence | Autres URL concernées | Risque | Action |
|----------|---------------------|-----------|------------------|----------------------|--------|--------|
| Comment créer un assistant IA BTP ? | assistant ChatGPT personnalisé ; assistant métier | Commerciale | `/formations/assistants-ia-personnalises-btp` | `/ressources/creer-skill-chatgpt-claude-btp`, blog skills | Faible | **Enrichi** : FAQ différenciation assistant vs agent |

## Intention G — Créer un agent IA

| Question | Variantes synonymes | Intention | URL de référence | Autres URL concernées | Risque | Action |
|----------|---------------------|-----------|------------------|----------------------|--------|--------|
| Comment créer un agent IA autonome ? | différence assistant / agent | Commerciale | `/formations/agents-ia-autonomes-btp` | NIV-14, NIV-09 | Faible | **Enrichi** : FAQ croisée assistants / automatisation |

## Intention H — Recherche de marque

| Question | Variantes synonymes | Intention | URL de référence | Autres URL concernées | Risque | Action |
|----------|---------------------|-----------|------------------|----------------------|--------|--------|
| Qui est Laure Olivié ? | expertise BTP ; formateurs ; avis | Institutionnelle / marque | `/a-propos` | `/formateurs`, `/formateur-ia-btp`, `/avis-clients`, `/indicateurs-resultats` | Modéré (`/formateur-ia-btp`) | **Conserver** : personne = `/a-propos` ; équipe = `/formateurs` ; ne pas fusionner sans 301 validée |

## Intention I — Financement

| Question | Variantes synonymes | Intention | URL de référence | Autres URL concernées | Risque | Action |
|----------|---------------------|-----------|------------------|----------------------|--------|--------|
| Comment financer une formation IA BTP ? | OPCO ; prise en charge | Institutionnelle | `/financement-formation` | `/financement-constructys-formation-ia-btp` | Faible | Hub général ; Constructys = détail BTP ; Atlas / OPCO EP sur hub — pas recopier sur chaque fiche |
| Constructys finance-t-il l’IA ? | eGestion, délais | Spécifique BTP | `/financement-constructys-formation-ia-btp` | FAQ globales `lib/faq.ts` | Faible | **Conserver** ; liens depuis fiches via formulation prudente |
| Atlas finance-t-il l’IA ? | MOE, bureaux d’études | Spécifique MOE/BET | `/financement-formation` (encart Atlas) | Fiches NIV-05, NIV-11 | Faible | **Conserver** ; FSE+ au conditionnel ; pas de subrogation garantie |

## Clusters métier à ne pas fusionner (architecture projet)

| Paire | Rôle A | Rôle B | Risque | Action |
|-------|--------|--------|--------|--------|
| `/formation-ia-conducteur-de-travaux` | Landing métier / usages | `/formations/ia-conduite-travaux-suivi-chantier` fiche Qualiopi | Élevé (potentiel) | Conserver — maillage `catalogueHref` |
| `/formation-ia-paris` | Canon Paris | `/formation-ia-btp-ile-de-france` hub IDF | Élevé (potentiel) | Conserver — géo hiérarchique |
| `/formations` | Catalogue | `/formation-ia-btp` pilier choix | Modéré | H1/title catalogue ≠ pilier (déjà repositionné) |
| `/claude-ai-btp` | Guide informationnel | `/formations/maitriser-claude-ai-btp` | Modéré | Conserver |

## Sources de vérité éditoriale

- Identité, tarifs, satisfaction : `lib/site-config.ts`
- Liens internes : `lib/internal-links.ts`
- Cartographie historique : `docs/seo-geo-map.md` (2026-04-05) — complétée par ce document

## Modifications abandonnées (anti-doublon)

- Pas de nouvelle FAQ « financement » sur le pilier (déjà présente + hub dédié).
- Pas d’enrichissement de `/formation-ia-construction` pour l’intention A (risque modéré avec pilier).
- Pas de duplication du tutoriel devis dans le programme NIV-01 (lien guide uniquement).