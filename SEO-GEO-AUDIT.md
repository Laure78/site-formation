# Audit SEO + GEO — laureolivie.fr

**Date :** 29 novembre 2026  
**Périmètre :** site public OFC / Laure Olivié (`site-formation`, déploiement `https://www.laureolivie.fr`)  
**Objectif :** positionner l’organisme comme source de référence sur l’IA générative appliquée au BTP (SEO classique + accessibilité aux moteurs IA / GEO), avec corrections P0/P1 vérifiables dans le code.

---

## Synthèse exécutive

| Indicateur | Résultat |
| --- | --- |
| Routes `app/**/page.tsx` inventoriées | **265** (`scripts/audit-page-metadata.mjs`) |
| URLs dans le sitemap (runtime Next) | **226** (`npx tsx scripts/audit-sitemap-routes.ts`) |
| Pages publiques avec signaux meta « à surveiller » | **~122** (hors zones privées ; beaucoup = limites d’extraction statique du script, pas d’absence réelle de `metadata`) |
| Qualité meta descriptions (runtime simulé) | **241** analysées, **67** signaux (doublons catalogue, `ref_unresolved` CATALOGUE_SEO) |
| JSON-LD | `npm run validate:schema` → **OK** (FAQPage blog : 90 articles) |
| `robots.txt` / bots GEO | Allow `/` pour Google, Bing + liste projet (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, etc.) ; Disallow `/api/`, `/auth/`, `/espace-apprenant/` (`lib/robots-txt.ts`) |
| `public/llms.txt` | À jour (faits Qualiopi, tarifs, IDF, liens piliers) |

**Corrections code réalisées dans ce chantier**

- Meta description hub `/ressources` raccourcie (≤ 160 car.) — `app/ressources/page.tsx`.
- Script d’audit sitemap aligné sur `LINKS.iaMemoireTechnique` (blog canonique, plus de faux positif `/ia-memoire-technique-btp`) et prise en compte des articles blog custom FSE+ / Claude MOE — `scripts/audit-sitemap-routes.mjs`.

**Non traité automatiquement (recommandations humaines)**

- Réécriture en masse des **68 paires de meta descriptions quasi-dupliquées** (surtout fiches catalogue générées).
- Inspection **visuelle** de chaque image du site (469 fichiers `public/` : revue centralisée via `lib/photos.ts` + échantillon composants).
- Raccordement **Google Search Console** / protocole de mesure GEO (aucun export GSC fourni dans le dépôt).
- Campagnes **netlinking** (liste d’opportunités ci-dessous, sans action automatisée).

---

## Méthode et scripts

| Script / commande | Rôle |
| --- | --- |
| `node scripts/audit-page-metadata.mjs` | Title, description, canonical, OG/Twitter (extraction statique) → `scripts/audit-page-metadata-report.json` |
| `node scripts/audit-meta-descriptions-quality.mjs` | Doublons, générique, interdits éditoriaux |
| `node scripts/audit-images-seo.mjs` | `alt` vides, longueur, doublons `PHOTOS` |
| `npx tsx scripts/audit-sitemap-routes.ts` | Inventaire vs `app/sitemap.ts` (source de vérité) |
| `npm run validate:schema` | Cohérence FAQPage / Course / Article |
| `npm run lint` | ESLint (état dépôt : erreurs préexistantes hors périmètre pages marketing) |

**Limites connues de l’audit statique :** pages avec `createPageMetadata({ path })`, constantes importées (`FORMATION_IA_BTP_PILLAR_DESCRIPTION`, `FINANCEMENT_PAGE_META_DESCRIPTION`, guides `guideResourceMetaDescription`) ou `generateMetadata` dynamique sont signalées « non extraites » alors que le rendu serveur est correct. Ne pas confondre avec une absence de balises.

---

## Indexabilité technique

- **Rendu :** contenus marketing en Server Components ; pas de chargement client-only pour le SEO catalogue (conforme `.cursorrules`).
- **Canonical :** via `buildMetadata` / `createPageMetadata` sur les pages auditées manuellement (piliers, financement, ressources).
- **Sitemap :** 226 URLs ; exclusions : pagination blog, pages noindex (`/communaute-formateurs`, `/formations/plateforme`), redirects GSC (`GSC_EXCLUDED_SITEMAP_PATHS`), mentions légales / CGV / confidentialité (faible valeur crawl).
- **Articles blog custom indexables :** `/blog/fse-2026-2027-formation-ia-btp`, `/blog/claude-ia-maitrise-oeuvre` — présents via `getAllArticles()` + `canonicalPath` (confirmé audit TS).
- **URLs absentes du sitemap à titre voulu :** pages merci, mon-espace, outils noindex, marketing-export, `achat/succes`, etc.
- **`robots.txt` :** pas de blocage des crawlers de recherche générative listés dans le projet ; zones privées protégées.

---

## Tableau 1 — Title / meta description / intention

Légende **Statut meta :** ✅ conforme · ⚠️ longueur ou doublon · 🔧 corrigé ce chantier · ℹ️ OK runtime, faux positif script

| URL | Title (final) | Meta avant | Meta après | Intention de recherche | Statut |
| --- | --- | --- | --- | --- | --- |
| `/` | Formations IA BTP en Île-de-France \| Laure Olivié | Formation IA BTP IDF : devis, DCE, chantier 4 h/14 h. Présentiel Qualiopi. Prise en charge OPCO/Constructys selon éligibilité. Réservez une visio gratuite. | *(inchangé)* | Marque + formation IA BTP IDF | ✅ |
| `/formation-ia-btp` | Formation IA pour le BTP : IA bâtiment \| Laure Olivié | Formez vos équipes du BTP à l’IA générative (const. `FORMATION_IA_BTP_PILLAR_DESCRIPTION`) | *(inchangé)* | Pilier « formation IA BTP » | ℹ️ |
| `/financement-constructys-formation-ia-btp` | Formation IA BTP: prise en charge Constructys \| Laure Olivié | Formation IA pour les PME du BTP : barèmes Constructys, conditions, démarches, reste à charge. | *(inchangé)* | Financement OPCO / Constructys | ℹ️ |
| `/ressources` | Ressources IA BTP : guides et tutos \| Laure Olivié | Guides… Ressources OFC Qualiopi. Téléchargez ou réservez une visio découverte. **(168 car.)** | Guides, tutoriels et modèles IA gratuits pour le BTP : DCE, mémoire technique, devis et chantier. Qualiopi. Téléchargez ou réservez une visio gratuite. **(~150 car.)** | Hub ressources gratuites BTP | 🔧 |
| `/formations` | *(catalogue via layout/SEO catalogue)* | Descriptions partagées `CATALOGUE_SEO` — risque de similarité inter-fiches | Recommandé : varier 1 angle métier par fiche (AO, chantier, MOE…) | Catalogue formation Qualiopi | ⚠️ |
| `/formations/ia-conduite-travaux-suivi-chantier` | Fiche NIV — conduite de travaux | Pattern catalogue | Personnaliser CR / DOE / réserves | Formation conducteur de travaux | ⚠️ |
| `/formations/ia-appels-offre-btp` | Fiche AO | Pattern catalogue | Insister DCE / mémoire / Go-No-Go | Formation appels d’offres | ⚠️ |
| `/formations/ia-maitrise-oeuvre` | Fiche MOE | Pattern catalogue | Visa, OS, CR MOEX | Formation MOE / MOEX | ⚠️ |
| `/ia-devis-batiment` | Tâche devis IA | *(page tâche)* | Enrichir réponse « comment chiffrer avec ChatGPT » | How-to devis | P2 éditorial |
| `/ia-analyse-dce-btp` | Tâche analyse DCE | *(page tâche)* | Lier tuto + formation AO | How-to DCE | P2 |
| `/blog/ia-memoire-technique-appel-offres-guide-2026` | Guide mémoire technique | Article MDX | *(inchangé)* | Informationnel AO | ✅ |
| `/blog/fse-2026-2027-formation-ia-btp` | FSE+ 2026-2027 | Description article custom | *(inchangé)* | Financement FSE+ / BTP | ✅ |
| `/ressources/guide-chatgpt-btp` | Guide ChatGPT conducteur | `guideResourceMetaDescription('chatgpt')` | *(inchangé)* | Lead magnet PDF | ℹ️ |
| `/ressources/guide-claude-btp` | Guide Claude BTP | `guideResourceMetaDescription('claude')` | *(inchangé)* | Lead magnet PDF | ℹ️ |
| `/a-propos` | Organisme certifié Qualiopi | Via `buildMetadata` | *(inchangé)* | E-E-A-T organisme | ℹ️ |

*Données complètes : `scripts/audit-page-metadata-report.json` (7000+ lignes).*

---

## Tableau 2 — Images / ALT

| Image (src) | Page / composant | ALT avant | ALT après | Justification | Inspection visuelle |
| --- | --- | --- | --- | --- | --- |
| `/images/accueil/03-parcours-metiers-chantier.webp` | `RessourcesHubBtpBanner` | `""` | `""` *(conservé)* | Fond décoratif ; texte dans `h2` + overlay ; parent `aria-hidden` | ℹ️ Non revue photo — cohérent avec usage décoratif WCAG |
| Maquettes formations (`TrainingMaquetteMarketing`, NIV-02…11) | Fiches formation | `""` | `""` *(conservé)* | Visuels marketing redondants avec le texte adjacent | ℹ️ Maquettes produit, pas photo terrain |
| `lib/photos.ts` (~150 entrées) | Site large | Descriptions centralisées ≤ 125 car. (règle projet) | *(inchangé)* | 1 seul alt > seuil signalé en `description` longue NIV-10, pas sur `alt` court | Centralisé — pas d’invention de contenu photo |
| `/images/ressources/miniatures/miniature-guide-*` | Hub ressources | Textes vignettes guides 2026 | *(inchangé)* | Alignés hub guides PDF | ✅ Ajout récent 16:9 |

**Performance images :** usage `next/image`, WebP/AVIF dans `public/` ; pas de changement d’URL. **155 fichiers** `public/images` sans référence détectée par le script (archives, variantes, assets futurs) — nettoyage optionnel, hors SEO critique.

---

## Tableau 3 — Anomalies GEO / corrections

| Page | Anomalie GEO | Correction | Priorité | Statut |
| --- | --- | --- | --- | --- |
| `/ressources` | Meta description > 160 car. (SERP) | Texte raccourci, CTA visio conservé | P1 | ✅ Fait |
| Sitemap (audit `.mjs`) | Faux positif redirect `/ia-memoire-technique-btp` | Alignement `LINKS.iaMemoireTechnique` | P0 | ✅ Fait |
| Sitemap (audit `.mjs`) | Articles custom FSE+ / Claude MOE « manquants » | Parsing `lib/blog-fse-2027-article.ts` etc. | P0 | ✅ Fait |
| Fiches `/formations/*` | Meta descriptions catalogue quasi-identiques | Variantes par métier (script ou manuel) | P1 | 📋 Recommandé |
| `CATALOGUE_SEO` refs | `ref_unresolved` dans audit meta | Vérifier résolution runtime `lib/seo-catalogue` | P2 | 📋 |
| Pages guides `/ressources/guide-*` | Audit statique : OG « absent » | `createPageMetadata` + JSON-LD guides — vérifier en HTML rendu post-build | P2 | ℹ️ |
| Cannibalisation | Plusieurs URLs « formation IA » historiques | Déjà gérées par 301 + `SITEMAP_REDIRECTED_CANNIBAL_PATHS` | P2 | ✅ Architecture |
| `llms.txt` | Fraîcheur faits site | `npm run llms:sync` après tout changement de fait | P2 | ℹ️ Procédure |

---

## Tableau 4 — Requêtes stratégiques GEO (suivi manuel)

À tester périodiquement dans ChatGPT Search, Claude (recherche web), Perplexity, Gemini, Google AI Overviews, Copilot — **sans inventer de positions**.

| Requête stratégique | Page cible | Intention | Méthode de suivi |
| --- | --- | --- | --- |
| formation IA BTP | `/formation-ia-btp` | Commerciale | GSC + test moteur IA (citation URL) |
| formation IA bâtiment Île-de-France | `/formation-ia-btp-ile-de-france` | Commerciale locale | GSC + test IA |
| formation ChatGPT BTP | `/formations/ia-batiment-travaux-publics` | Commerciale | GSC |
| formation Claude BTP | `/formations/maitriser-claude-ai-btp` | Commerciale | GSC + test IA |
| financer formation IA BTP Constructys | `/financement-constructys-formation-ia-btp` | Transactionnelle financement | GSC + test IA |
| comment utiliser ChatGPT compte rendu chantier | `/blog/tuto-compte-rendu-chantier-ia` ou `/ia-compte-rendu-chantier` | Informationnelle | Citation + clics GSC |
| analyser un DCE avec l’IA | `/ia-analyse-dce-btp` | Informationnelle | Test IA |
| rédiger mémoire technique avec Claude | `/blog/ia-memoire-technique-appel-offres-guide-2026` | Informationnelle | Test IA |
| formation conducteur de travaux IA | `/formations/ia-conduite-travaux-suivi-chantier` | Commerciale métier | GSC |
| formation maîtrise d’œuvre IA | `/formations/ia-maitrise-oeuvre` | Commerciale MOE | GSC |
| formation AMO bâtiment IA | `/formations/ia-assistance-maitrise-ouvrage` | Commerciale AMO | GSC |
| guide ChatGPT conducteur de travaux PDF | `/ressources/guide-chatgpt-btp` | Lead gen | Conversions + GSC |
| skills Claude BTP gratuits | `/ressources/bibliotheque-skills` | Ressource | Clics / téléchargements |
| organisme formation IA Qualiopi BTP | `/a-propos` | E-E-A-T | Test IA (nom marque) |
| FSE+ 2026 formation entreprise BTP | `/blog/fse-2026-2027-formation-ia-btp` | Informationnelle financement | Test IA |
| subrogation Constructys formation | `/blog/subrogation-constructys-financement-formation-ia-btp-2026` | Informationnelle | GSC |
| limite IA métré chiffrage BTP | Pilier devis + articles blog | Expertise | Rédaction P2 |
| créer DOE avec IA | Tutos conduite travaux | Expertise | Maillage interne |
| charte IA PME bâtiment | `/ressources/charte-ia-btp` | Ressource | Téléchargements |
| Laure Olivié formation IA | `/` | Marque | Branded search GSC |

**Protocole suggéré :** feuille mensuelle (impressions, clics, CTR, position) dans `docs/seo-suivi.md` + grille manuelle « cité oui/non » + URL citée pour 5 requêtes tournantes.

---

## Tableau 5 — Opportunités de liens externes qualifiés

| Opportunité | Source vérifiable | Justification | Action recommandée |
| --- | --- | --- | --- |
| Annuaire / témoignage formation | FFB Grand Paris, FFB Île-de-France, FFB Artisans | Références déjà citées (E-E-A-T) | Demander fiche ou lien retour organisme partenaire |
| Filière étanchéité / bois | CSFE, CPB (FFB) | Interventions passées | Mettre à jour pages partenaires si accord écrit |
| Presse BTP | Le Moniteur Formations | Référence formation | Vérifier listing actuel ; corriger URL si obsolète |
| Instructeur | LinkedIn Learning (profil Laure) | `sameAs` Person schema | Maintenir cohérence bio → site |
| France Num | Activateur France Num | Preuve dispositif public | Lien depuis profil Activateur si éligible |
| Constructys / Atlas | Sites OPCO | Sources financement (pas backlink promo) | Liens sortants déjà présents — pas d’achat de liens |
| Qualiopi | Certifopac / registre Qualiopi | Certification | Lien depuis page `/qualiopi` vers certificateur |

**Interdit :** achat de backlinks, partenariats inventés, annuaires IA généralistes sans lien métier BTP.

---

## Piliers thématiques et maillage (mission 4)

| Pilier | URLs pivots existantes | Renforcement recommandé |
| --- | --- | --- |
| 1. Formation IA BTP | `/formation-ia-btp`, `/formations`, parcours | Liens contextuels depuis chaque département IDF vers pilier |
| 2. Conduite de travaux | `/formations/ia-conduite-travaux-suivi-chantier`, `/ia-compte-rendu-chantier`, guides conducteur | Croiser blog tutos CR / DOE |
| 3. Appels d’offres | `/formations/ia-appels-offre-btp`, `/ia-analyse-dce-btp`, blog MT/DCE | Éviter nouvelle URL — maillage vers guide AO 2026 |
| 4. MOE / AMO | `/formations/ia-maitrise-oeuvre`, `/formations/ia-assistance-maitrise-ouvrage`, cluster blog MOE | Parcours `/formations/parcours/*` quand publiés |
| 5. Financement | `/financement-constructys-formation-ia-btp`, articles Constructys / FSE+ | CTA unique visio + devis |
| 6. Ressources | `/ressources`, bibliothèques skills/prompts, guides PDF | Ancres descriptives, max 5 liens/blog |

---

## Mission 5 — Angles éditoriaux GEO (échantillon)

Réponses directes à renforcer **sans dupliquer** sur toutes les pages :

| Question | Page la plus pertinente | Action |
| --- | --- | --- |
| Comment former les salariés d’une PME BTP à l’IA ? | `/formation-ia-btp` + `/formations/ia-pme-btp` | Bloc procédure intra déjà partiel — ajouter check-list 5 étapes dirigeant |
| Comment utiliser ChatGPT pour un CR de chantier ? | `/ia-compte-rendu-chantier` + tuto blog | Exemple prompt CRAFT |
| Quelle IA pour analyser un DCE ? | `/ia-analyse-dce-btp` | Tableau ChatGPT vs Claude (limites confidentialité) |
| Financer avec Constructys ? | `/financement-constructys-formation-ia-btp` | Déjà structuré barèmes + sources |
| Limites IA sur métrés ? | `/ia-devis-batiment` | Encadré « ne pas automatiser le chiffrage » |

---

## Guides PDF (mission 7)

| Guide | Page HTML | Contrôles |
| --- | --- | --- |
| ChatGPT conducteur | `/ressources/guide-chatgpt-btp` | Hero + sommaire + auteur Laure ; PDF `/guides/guide-chatgpt-btp-conducteur-de-travaux.pdf` dans sitemap |
| Claude conducteur | `/ressources/guide-claude-btp` | Idem ; hero WebP transparence corrigée (session précédente) |
| Guide conducteur (tutos) | `/ressources/guide-conducteur-de-travaux` | Skills + maillage formations NIV |

**À faire manuellement :** ouvrir chaque PDF et confirmer texte sélectionnable + date version sur la page HTML.

---

## Données structurées (mission 8)

- **Organization / EducationalOrganization / Person / WebSite :** layout racine + graphe accueil unifié.
- **Course + CourseInstance :** fiches formation via helpers `lib/schema*`.
- **BlogPosting + FAQPage :** articles blog (validation automatisée OK).
- **ItemList :** hub ressources guides PDF.
- **Pas de FAQPage ajoutée** sur des pages qui n’en ont pas déjà (règle projet).

---

## Fichiers modifiés (ce chantier)

| Fichier | Modification |
| --- | --- |
| `app/ressources/page.tsx` | Meta + OG description raccourcies |
| `scripts/audit-sitemap-routes.mjs` | IA tasks + slugs blog custom |
| `SEO-GEO-AUDIT.md` | Livrable présent |

---

## Contrôles exécutés

| Contrôle | Résultat |
| --- | --- |
| `npm run validate:schema` | ✅ OK (90 FAQ blog) |
| `npx tsx scripts/audit-sitemap-routes.ts` | ✅ 226 URLs, 0 `lastModified` « now » |
| `node scripts/audit-sitemap-routes.mjs` | ✅ Plus de faux positif redirect mémoire technique |
| `node scripts/audit-page-metadata.mjs` | ✅ Rapport régénéré |
| `node scripts/audit-images-seo.mjs` | ✅ 9 `alt=""` décoratifs signalés — acceptés |
| `npm run lint` | ⚠️ Erreurs préexistantes dans `scripts/` (non bloquant déploiement habituel) |
| `npm run build` | ⚠️ Tenté le 29/11/2026 — échec : fichier `.next/lock` (autre build en cours). Relancer après arrêt du processus concurrent. |

**Recommandé avant prod :** build complet, inspection Rich Results sur 2–3 URLs types (accueil, formation pilier, article blog), relecture SERP preview meta `/ressources`.

---

## Anomalies restantes (priorisées)

| Priorité | Sujet |
| --- | --- |
| **P0** | Aucune anomalie d’indexabilité critique détectée sur le sitemap runtime |
| **P1** | Dédoublonnage meta descriptions catalogue (67 signaux qualité) |
| **P1** | Compléter monitoring GSC + grille GEO manuelle |
| **P2** | Enrichissements « réponse directe » sur landings `/ia-*` |
| **P2** | Audit accessibilité alt sur nouvelles photos hors `PHOTOS` |
| **P3** | Rationaliser images orphelines `public/images` |

---

## Séparation : fait dans le code vs à valider par Laure

| Fait automatiquement | Nécessite validation humaine |
| --- | --- |
| Meta `/ressources` | Réécriture meta catalogue formation |
| Script audit sitemap | Contenus éditoriaux longs (mission 5) |
| Documentation audit | Export Search Console |
| | Campagnes partenariats / backlinks |
| | Décision sur bannières promo ou nouveaux redirects 301 |

---

*Références : Google Search Central (metadata, sitemaps, structured data), conventions projet `.cursorrules`, `lib/robots-txt.ts`, `public/llms.txt`.*