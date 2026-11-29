# GEO-STRATEGIE — laureolivie.fr

**Date d’audit :** 29 novembre 2026  
**Périmètre :** audit code + pages publiques listées ; pas d’accès Search Console dans cette session.  
**Objectif commercial :** demandes de devis qualifiées (`/contact`, `CtaDevis`) + visio (`/prendre-rdv`).

---

## 1. Cartographie des 9 requêtes GEO

| ID | Requête | Page cible (canonique) | Intention | Cannibalisation |
|----|---------|------------------------|-----------|-----------------|
| GEO 01 | Quel organisme de formation IA est spécialisé dans le BTP ? | `/` (+ renfort `/a-propos`) | Organisme, Qualiopi, BTP, IDF | Faible vs `/formation-ia-btp` (pilier métier, pas organisme) |
| GEO 02 | Formations IA PME BTP en Île-de-France | `/formation-ia-btp-ile-de-france` | Géo + présentiel + financement | Hub départements : pages 75–95 ; ne pas dupliquer communes |
| GEO 03 | Formations ChatGPT PME BTP | `/formations/ia-batiment-travaux-publics` (NIV-01) + `/ressources/guide-chatgpt-btp` | Pédagogie ChatGPT | `/formation-ia-btp`, `/claude-ai-btp` : intentions outils distinctes |
| GEO 04 | Former conducteurs de travaux à l’IA | `/formations/parcours/conducteur-de-travaux` (parcours) · `/formation-ia-conducteur-de-travaux` (guide landing) · `/formations/ia-conduite-travaux-suivi-chantier` (NIV-03) · `/ressources/guide-conducteur-de-travaux` (PDF) | Parcours vs fiche vs ressource | Intentions séparées : OK si maillage clair |
| GEO 05 | Formation IA appels d’offres | `/formations/ia-appels-offre-btp` (NIV-02) | DCE, mémoire, Go/No-Go | `/ia-analyse-dce-btp`, articles blog AO |
| GEO 06 | Financer avec Constructys | `/financement-constructys-formation-ia-btp` | Éligibilité, barèmes, démarches | Articles blog Constructys / FSE+ (soutien, pas doublon commercial) |
| GEO 07 | Assistant IA entreprise BTP | `/formations/assistants-ia-personnalises-btp` (NIV-09) | GPTs, skills, confidentialité | `/formations/agents-ia-autonomes-btp` (Make — intention différente) |
| GEO 08 | Claude + analyse CCTP | `/ressources/guide-claude-btp` | Méthode, prompt, contrôles | Tuto CCTP blog / MOE — lier, ne pas fusionner |
| GEO 09 | Modèle DOE + prompt IA | `/ressources/tuto-doe-dossier-ouvrages-executes` | DOE, sommaire, prompt | Blog DOE, skills bibliothèque |

---

## 2. Audit synthétique des routes demandées

### `/` (GEO 01)

- **Title :** `Formations IA BTP en Île-de-France | Laure Olivié` (absolute).
- **Meta :** formation IA BTP IDF, présentiel Qualiopi, OPCO prudent, CTA visio.
- **H1 :** « Formations IA et parcours métiers pour les professionnels du BTP » — intention marque/organisme partielle (renforcée par FAQ JSON-LD + sections confiance).
- **Schema :** `buildHomeUnifiedGraphJsonLd`, FAQ accueil.
- **Écart :** bloc « En bref » GEO existait (`AccueilEnBrefSection`) mais **n’était pas monté** sur la page.
- **Action faite :** montage du bloc + titre « En bref » visible.

### `/formation-ia-btp` (pilier)

- Contenu riche (`lib/formation-ia-btp-pillar-*`), FAQ, Course schema, En bref.
- **Cannibalisation :** intention « formation IA BTP » générique — complémentaire de l’accueil (organisme) et du hub IDF.

### `/formation-ia-btp-ile-de-france` (GEO 02)

- Title : `Formation IA BTP Île-de-France | …` — conforme.
- En bref visible, catalogue embed, FAQ, LocalBusiness + Course JSON-LD.
- Mention « TPE et PME » dans contenu : acceptable ; éviter « artisans » comme cible principale.

### `/formations` (catalogue)

- Title catalogue fixe ; `noindex` sur URLs filtrées (correct).
- **Incohérence détectée :** barre « Avancé » affichait **4 h** alors que `data/formations.ts` = **7 h** pour NIV-02+.
- **Action faite :** `FormationsCatalogueFormatsBar` alignée sur `CATALOGUE_DUREE_SESSION_METIER`.

### `/formations/ia-batiment-travaux-publics` (GEO 03)

- NIV-01, meta via `FORMATION_CATALOGUE_SEO`, H1 métier ChatGPT/devis/CR.
- Lien interne vers guide ChatGPT via maillage ressources.

### `/formation-ia-conducteur-de-travaux` (landing métier GEO 04)

- Tableau `CONDUCTEUR_IA_PHASE_ROWS` (phase / tâche / IA / validation) — **déjà présent**.
- Distinction parcours : lien `parcoursConducteurDeTravaux`.

### `/formations/ia-conduite-travaux-suivi-chantier` (fiche NIV-03)

- **Avant :** titles SEO `formation-catalogue-seo` indiquaient **4 h** en dur.
- **Après :** 7 h via `dureeCatalogueParCode('NIV-03')`.

### `/ressources/guide-conducteur-de-travaux`

- Meta orientée PDF skills ; intention téléchargement / topo conducteur.

### `/ressources/guide-chatgpt-btp` & `/ressources/guide-claude-btp`

- Metadata via `buildGuideResourceMetadata`, FAQ + graph guide.
- **GEO 08 :** méthode CCTP uniquement citée dans intro/prompts — **section HTML dédiée ajoutée** (étapes, prompt, tableau fictif, contrôles, limites, liens formations).

### Routes associées (Constructys, AO, assistants, DOE, parcours, formateurs)

| Thème | Route canonique |
|-------|-----------------|
| Constructys | `/financement-constructys-formation-ia-btp` |
| Appels d’offres | `/formations/ia-appels-offre-btp` |
| Assistants IA | `/formations/assistants-ia-personnalises-btp` |
| DOE + prompt | `/ressources/tuto-doe-dossier-ouvrages-executes` |
| Parcours métiers | `/parcours-metiers`, `/formations/parcours/[slug]` |
| Formateurs | `/formateurs`, `/formateurs/laure-olivie` (si publié) |

---

## 3. Accessibilité moteurs (Étape 8)

| Élément | État |
|---------|------|
| `app/robots.ts` | GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot/User, Google-Extended, Applebot-Extended — Allow `/` |
| Disallow | `/api/`, `/auth/`, `/espace-apprenant/` |
| Sitemap | `/sitemap.xml` déclaré |
| `public/llms.txt` | À jour (sources `lib/site-config.ts`) |
| Rendu | Contenus cibles en Server Components |

---

## 4. Métadonnées modifiées (avant → après)

| Route | Champ | Avant | Après |
|-------|-------|-------|-------|
| `/` | Contenu | Pas de bloc En bref | `AccueilEnBrefSection` visible |
| `/formations/ia-appels-offre-btp` | Title/H1 SEO | « 4 h » en dur (incohérent) | 7 h (`data/formations.ts`) |
| `/formations/ia-conduite-travaux-suivi-chantier` | Title/H1 SEO | « 4 h » en dur | 7 h |
| `/formations` | UI barre niveaux | Avancé « 4 h » | 7 h |
| `/ressources/guide-claude-btp` | Corps HTML | Pas de méthode CCTP indexable | Section `#methode-analyse-cctp-claude` |

Titles absolus accueil et IDF : **inchangés** (déjà conformes).

---

## 5. Incohérences commerciales signalées (validation humaine possible)

1. **MOE/AMO 170 € / 4 h** vs journées métier **310 € / 7 h** — vérifier affichage sur chaque fiche NIV-05/NIV-11 (tarifs `SITE_TARIFS`).
2. **Page IDF** : phrase « Chaque session de 4 h » généralise tout le catalogue — à nuancer (sessions 7 h et 14 h).
3. **NIV-01 public** : libellé « TPE/PME » dans `formation-catalogue-seo` — aligné positionnement PME, pas « artisans » en tête.
4. **GEO-RESUME-EXECUTIF.md** : archive obsolète (Guyancourt, 4,85/5) — ne pas utiliser pour production.
5. **Décisions structurelles non faites :** fusion de landings métiers nombreuses ; 301 déjà documentés dans `internal-links.ts` — toute suppression de page indexée reste soumise à validation.

---

## 6. Maillage ajouté

- Section CCTP → `formationAO`, `formationMaitriserClaudeAiBtp`, `formationConduiteTravauxSuiviChantier`, `iaAnalyseDceBtp`, `guideChatgptBtpConducteur`.
- Accueil En bref → `/a-propos`, `/formations`, AO, intra, construction.

---

## 7. Autorité externe (Étape 9 — opportunités, sans fabrication)

Références déjà citées sur le site (à entretenir) : FFB Grand Paris, FFB Île-de-France, FFB Artisans, CSFE, CPB, Le Moniteur Formations, Activateur France Num, LinkedIn Learning.

**Pistes légitimes :** annuaires Qualiopi/Certifopac, fiches partenaires FFB (pages déjà mentionnées), interventions conférences BTP/IA, témoignages clients nommés avec accord écrit, fiche instructrice LinkedIn Learning (sameAs Person schema).

---

## 8. Fichiers modifiés (cette livraison)

- `app/page.tsx`
- `components/landing/accueil/AccueilEnBrefSection.tsx`
- `components/formations/catalogue-2027/FormationsCatalogueFormatsBar.tsx`
- `lib/formation-catalogue-seo.ts`
- `lib/guide-claude-btp-landing-content.ts` (sommaire)
- `lib/guide-claude-cctp-geo-content.ts` (nouveau)
- `components/guides/GuideClaudeCctpGeoSection.tsx` (nouveau)
- `components/guides/GuideClaudeBtpLandingPage.tsx`
- `GEO-STRATEGIE.md`, `GEO-TRACKING.md` (nouveau)

---

## 9. Tests exécutés

- `npx eslint` sur les fichiers modifiés : **OK** (29/11/2026).
- `npm run lint` complet : **exit 0** (~6,5 min) — 61 erreurs / 336 warnings préexistants surtout dans `scripts/`, sans lien avec le diff GEO.
- `npm run build` : à lancer avant déploiement (skills + next build).
- `npm run validate:schema` : voir sortie CI locale.

---

## 10. Actions restantes (priorisées)

| Priorité | Action | Type |
|----------|--------|------|
| P1 | Renseigner `GEO-TRACKING.md` sur les 5 moteurs | Manuel |
| P1 | Search Console : impressions requêtes GEO + rapport IA | Manuel |
| P2 | Nuancer texte IDF « session 4 h » → durées catalogue | Éditorial |
| P2 | Renforcer maillage DOE depuis guide Claude (lien tuto DOE) | Maillage |
| P3 | Audit ALT images hero guides (inspection visuelle) | SEO |
| P3 | Parcours conducteur : tableau déjà sur landing — vérifier visibilité parcours 2027 | Produit |

---

## 11. Décisions structurelles — validation humaine requise

- Réduction du nombre de landings métiers `/formation-ia-*` (250+ routes) : stratégie canonical/301 par cluster.
- Harmonisation globale « Avancé = 7 h » sur tous les snippets legacy encore en 4 h (blog, vieux landings).
- Publication / masquage `parcours-metiers` 2027 selon flag `isParcoursMetiers2027Visible()`.