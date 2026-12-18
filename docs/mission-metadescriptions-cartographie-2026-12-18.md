# Cartographie des requêtes SEO — métadescriptions

Date : 2026-12-18  
Site : https://www.laureolivie.fr  
Périmètre : pages HTML publiques indexables (sitemap + sources de contenu), hors espaces auth/admin/API.

**Légende données** : hypothèses éditoriales confirmées par le contenu du dépôt. Search Console non interrogée dans cette mission (pas d’accès automatisé autorisé).

| Groupe de mots-clés | Priorité | Intention | URL cible | Pages complémentaires | Conflits potentiels | Opportunités non couvertes | Actions recommandées | Données |
|---|---|---|---|---|---|---|---|---|
| Formation IA BTP | P1 | Commerciale | `/formation-ia-btp` | Accueil `/`, catalogue `/formations` | Accueil vs pilier (intentions distinctes : marque vs offre) | — | Conserver la requête pilier uniquement sur `/formation-ia-btp` | Vérifié (code) |
| Formation intelligence artificielle bâtiment | P1 | Commerciale | `/formation-ia-btp` | `/formation-ia-btp-ile-de-france` | Hub IDF si formulation trop générique | — | Hub IDF = variante géo explicite | Vérifié |
| Catalogue formations IA BTP | P1 | Navigationnelle / commerciale | `/formations` | Fiches `/formations/*` | Fiches vs catalogue | — | Catalogue = choix ; fiches = compétence | Vérifié |
| Formation IA maîtrise d’œuvre | P1 | Commerciale | `/formations/ia-maitrise-oeuvre` | `/ressources/guide-maitrise-oeuvre-ia`, blog MOE | Guide usages vs fiche | — | Meta fiche = compétence ; guide = méthode | Vérifié |
| Formation ChatGPT BTP | P1 | Commerciale | landing ChatGPT BTP | Pilier, catalogue | Claude / ChatGPT | — | Différencier outil dans la meta | Vérifié |
| Formation Claude AI BTP | P1 | Commerciale | landing Claude BTP | Skills Claude, tutos | ChatGPT | — | Idem | Vérifié |
| Formation IA appels d’offres BTP | P1 | Commerciale | `/formations/ia-appels-offre-btp` | `/ia-analyse-dce-btp`, veille `/appels-offres` | Veille AO ≠ formation | — | Veille : meta informative, pas « formation » | Vérifié |
| Formation IA conducteur de travaux | P1 | Commerciale | `/formations/ia-conduite-travaux-suivi-chantier` | `/formation-ia-conducteur-de-travaux`, prompts CDT | Guide métier vs fiche | — | Guide = usages ; fiche = programme | Vérifié |
| Formation IA PME / intra BTP | P1 | Commerciale | pages PME / intra | Dirigeants, CODIR | Dirigeants vs PME | — | Meta dirigée public + format | Vérifié |
| Formation IA bureau d’études | P1 | Commerciale | `/formation-ia-bureau-etudes-btp` | Métreur / économiste | Chevauchement BE / économiste | Renforcer différenciation contenu si signaux GSC | Surveiller GSC | Hypothèse |
| Formation IA dirigeants BTP | P1 | Commerciale | `/formation-ia-dirigeant-btp` | PME, CODIR | PME vs dirigeants | — | Meta : pilotage / déploiement | Vérifié |
| Assistants IA / fonctions support BTP | P1 | Commerciale | landings dédiées | Cas clients support | — | — | Conserver spécificité métier | Vérifié |
| Financement Constructys / OPCO / Atlas | P7 | Transactionnelle | `/financement-constructys-formation-ia-btp` | FAQ financement | « 100 % finançable » interdit | — | Meta : selon éligibilité | Vérifié |
| Formation IA BTP Île-de-France / Paris / départements | P8 | Locale | `/formation-ia-btp-ile-de-france`, `/formation-ia-paris`, pages dép. | — | Cannibalisation geo si même meta | Guyancourt (ancien) — ne pas cibler | Zone réelle IDF + intra métropoles | Vérifié |
| IA DCE / CCTP / mémoire / CR chantier | Clusters 3–4 | Informationnelle | satellites `/ia-*`, blog, tutos | Fiches liées | Article vs satellite | — | Meta = question + méthode, sans phrase pilier | Vérifié |
| Cas clients IA BTP | Complément | Preuve / commerciale soft | `/cas-clients` + fiches | Études de cas FFB/CSFE | — | — | Meta = secteur + usages documentés | Vérifié |
| Veille appels d’offres | Complément | Informationnelle / locale | `/appels-offres` | Travaux, archi/ingé, dép. IDF | Ne pas présenter comme formation | — | Helper `buildAoListeMetaDescription` | Vérifié |
| Formation référent IA BTP | Signalé | — | Parcours masqué (301) | — | — | Ne pas créer de page | Hors publication | Vérifié (règles) |
| Formation IA Lyon / Bordeaux / Nantes / Rennes | Signalé | Locale | Intra sur demande (pas d’inter publiée) | — | Ne pas inventer d’implantation | Pages locales hors IDF si demande Laure | Ne pas forcer en meta | Hypothèse métier |

## Règle anti-cannibalisation appliquée aux métas

- Requête exacte **« Formation IA pour le BTP »** : propriétaire `/formation-ia-btp` (variante géo OK sur hub IDF).
- Satellites, institutionnel, conversion, métiers : formulations **« Formation IA [métier/outil] »** ou **« formations IA BTP »** (pluriel / générique).
- Contrôle automatisé : anomalie `pilier « Formation IA pour le BTP » hors URL propriétaire` dans `npm run audit:metadescriptions-seo-geo`.
