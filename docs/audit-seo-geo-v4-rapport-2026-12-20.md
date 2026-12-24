# Audit SEO/GEO V4 — laureolivie.fr

Date : 2026-12-20  
Dépôt local : `site-formation` · Next.js **16.5.3** · App Router  
Production lue en lecture seule : https://www.laureolivie.fr/  
Serveur local de vérification : `http://127.0.0.1:3000`  
Pas de déploiement dans cette mission.

Inventaire : `docs/audit-seo-geo-v4-inventaire-2026-12-20.csv`  
Mesures HTML P1 : `tmp/seo-v4-2026-12-20/html-p1.json`

## Limites assumées

- Google Search Console et analytics **non accessibles** : aucun volume, CTR, position, devis ou RDV inventé.
- HTML production et local : **26 URL P1** (dont `/formation-ia-btp-paris` en 308). Pas de crawl HTTP des 436 URL de l’inventaire métas.
- Les 410 autres URL de l’inventaire 18/12 n’ont **pas** été recrawlées en HTML le 20/12.
- Images : 525 fichiers dans `public/` recensés par script ; vérification visuelle limitée aux visuels P1 inspectés (hero, portraits, affiches catalogue, heroes géo, logo IFRB).
- Images CSS / arrière-plans : non inventoriés fichier par fichier.
- Build production : exécuté plus tôt dans la session (succès, 474 pages statiques) ; non relancé après le dernier ajustement de la description contact (144 car.).
- Lint global du dépôt : non relancé le 20/12 au soir ; lint ciblé des 15 fichiers SEO : 0 erreur.

Ne pas confondre pages découvertes, auditées et corrigées.

## Synthèse

La passe du 18/12 avait déjà aligné une grande partie des titles et descriptions. Le 20/12 a corrigé les écarts encore démontrés entre le HTML de production et les faits du site :

- description d’accueil et de contact trop centrées sur l’intra hors Île-de-France ;
- description du pilier « présentiel en entreprise » sans zone ;
- titles métropoles avec double barre (`IA BTP Nantes (intra) | ChatGPT et Claude | Laure Olivié`) ;
- descriptions départementales clonées ;
- ALT Open Graph attribuant une session ou une ville au portrait générique de Laure ;
- ALT d’affiches et de heroes géo trop génériques ou inexacts après contrôle visuel.

Conservé : title et H1 d’accueil (marque) ; pilier `/formation-ia-btp` ; titles catalogue, AO, MOE, CDT et guide CDT ; H1 des pages P1 ; URL ; canonicals ; robots ; indexation.

## Tableau A — Pages

Ancien = HTML production du 20/12. Nouveau = HTML local du 20/12. H1 inchangés sur toutes les lignes ci-dessous.

| URL | Intention | Ancien Title | Nouveau Title | Ancienne métadescription | Nouvelle métadescription | Justification | Statut |
|---|---|---|---|---|---|---|---|
| `/` | Marque + conversion | Laure Olivié \| Organisme de formation IA BTP Qualiopi | Laure Olivié \| Organisme de formation IA BTP Qualiopi | Formez vos équipes BTP à l’IA dans vos locaux à Paris, Rennes, Nantes, Lyon et Bordeaux. Formations intra-entreprise Qualiopi, ChatGPT et Claude. | Formez vos équipes BTP à ChatGPT et Claude en présentiel. Sessions collectives en Île-de-France, intra à Paris, Rennes, Nantes, Lyon et Bordeaux. | La description prod omettait les sessions collectives IDF. Title marque conservé. | Corrigée et testée |
| `/formation-ia-btp` | Pilier Formation IA BTP | Formation IA BTP et bâtiment \| Laure Olivié | Formation IA BTP et bâtiment \| Laure Olivié | Formation IA BTP : analyse de DCE, devis, CCTP et comptes rendus. Présentiel en entreprise, Qualiopi. ChatGPT et Claude pour PME du bâtiment et TP. | Formation IA BTP : analyse de DCE, devis, CCTP et comptes rendus. Présentiel Île-de-France, Qualiopi. ChatGPT et Claude pour PME du bâtiment et TP. | Zone d’intervention réelle. Title déjà pertinent. | Corrigée et testée |
| `/formations` | Catalogue | Catalogue des formations IA BTP \| Laure Olivié | Catalogue des formations IA BTP \| Laure Olivié | Catalogue IA BTP : devis, AO et chantier en présentiel. Intra dans vos locaux, sessions collectives en Île-de-France. Qualiopi. Visio découverte. | inchangée | Déjà alignée. | Conforme |
| `/formations/ia-appels-offre-btp` | Fiche AO 7 h | Formation IA appels d'offres BTP (7 h) \| Laure Olivié | inchangé | Formation IA appels d'offres BTP (7 h) : analyse DCE, CCTP, mémoire technique avec ChatGPT ou Claude. Présentiel IDF, Qualiopi, OPCO selon éligibilité. | inchangée | Title/description déjà propriétaires. ALT OG corrigé (tableau B). | Conforme (métas) |
| `/formations/ia-maitrise-oeuvre` | Fiche MOE 7 h | Formation IA maîtrise d’œuvre (MOE) \| Laure Olivié | inchangé | Formation IA maîtrise d’œuvre (7 h) : CCTP, DPGF, offres, CR et OS pour BET, économistes, MOE et OPC. Présentiel IDF, Qualiopi. Visio découverte. | inchangée | Idem. | Conforme (métas) |
| `/formations/ia-conduite-travaux-suivi-chantier` | Fiche CDT 7 h | Formation IA conducteur de travaux (7 h) \| Laure Olivié | inchangé | Formation IA conducteur de travaux (7 h) : CCTP, PPSPS, CR et DOE sur vos dossiers BTP. Présentiel Île-de-France, Qualiopi. OPCO selon éligibilité. | inchangée | Idem. | Conforme (métas) |
| `/formation-ia-conducteur-de-travaux` | Guide usages CDT | IA conducteur de travaux : usages et prompts \| Laure Olivié | inchangé | IA conducteur de travaux : usages et prompts pour CR, PPSPS, DOE et courriers. Guide métier, puis fiche 7 h en présentiel Île-de-France. Qualiopi. | inchangée | Intention distincte de la fiche. | Conforme |
| `/formation-ia-btp-ile-de-france` | Hub IDF | Formation IA BTP Île-de-France : présentiel \| Laure Olivié | inchangé | Formation IA pour le BTP en Île-de-France : devis, DCE et CR en présentiel. Qualiopi, financement OPCO possible selon éligibilité. Visio découverte 30 min. | inchangée | Title/description déjà spécifiques. ALT OG corrigé. | Conforme (métas) |
| `/formation-ia-paris` | Page Paris unique | Formation intelligence artificielle Paris \| Laure Olivié | inchangé | Formation IA Paris en présentiel (61 rue de Lyon, Paris 12e) : ChatGPT et Claude pour le BTP. Qualiopi. Visio découverte pour cadrer votre projet. | inchangée | Title/description déjà spécifiques. ALT OG corrigé. | Conforme (métas) |
| `/formation-ia-btp-paris` | Alias | 308 → `/formation-ia-paris` | 308 → `/formation-ia-paris` | — | — | Redirection déjà en place, confirmée en prod et en local. | Conforme |
| `/formation-ia-btp-seine-et-marne-77` | Département 77 | IA BTP Seine-et-Marne (77) — présentiel \| Laure Olivié | Sessions IA BTP en Seine-et-Marne \| Laure Olivié | IA BTP en Seine-et-Marne : devis, DCE et comptes rendus sur vos documents. Présentiel, intra ou en session collective, Qualiopi. Visio découverte de 30 min. | Sessions IA BTP en Seine-et-Marne : devis et dossiers pour des équipes parfois dispersées entre Melun, Meaux et Marne-la-Vallée. Présentiel IDF. | Title plus lisible ; description unique, plus le gabarit cloné. | Corrigée et testée |
| `/formation-ia-btp-yvelines-78` | Département 78 | IA BTP Yvelines (78) — présentiel \| Laure Olivié | Sessions IA BTP dans les Yvelines \| Laure Olivié | IA BTP dans les Yvelines : devis, DCE et comptes rendus sur vos documents. Présentiel, intra ou en session collective, Qualiopi. Visio découverte de 30 min. | Sessions IA BTP dans les Yvelines : devis, CCTP et comptes rendus pour les PME de Versailles, Saint-Quentin-en-Yvelines et Mantes. Présentiel IDF. | Idem. | Corrigée et testée |
| `/formation-ia-btp-essonne-91` | Département 91 | IA BTP Essonne (91) — présentiel \| Laure Olivié | Sessions IA BTP en Essonne \| Laure Olivié | IA BTP en Essonne : devis, DCE et comptes rendus sur vos documents. Présentiel, intra ou en session collective, Qualiopi. Visio découverte de 30 min. | Sessions IA BTP en Essonne : marchés publics, tertiaire et PME autour de Massy, Évry-Courcouronnes et Palaiseau. Intra ou session collective IDF. | Idem. | Corrigée et testée |
| `/formation-ia-btp-hauts-de-seine-92` | Département 92 | IA BTP Hauts-de-Seine (92) — présentiel \| Laure Olivié | Sessions IA BTP dans les Hauts-de-Seine \| Laure Olivié | Sessions IA BTP en présentiel dans le 92 : intra ou en session collective en Île-de-France. Qualiopi, prise en charge OPCO/Constructys selon éligibilité. | Sessions IA BTP dans les Hauts-de-Seine : écrits contractuels, mémoires et conduite de travaux pour le tertiaire, de Nanterre à Boulogne. Présentiel IDF. | Description trop générique. | Corrigée et testée |
| `/formation-ia-btp-seine-saint-denis-93` | Département 93 | IA BTP Seine-Saint-Denis (93) — présentiel \| Laure Olivié | Sessions IA BTP en Seine-Saint-Denis \| Laure Olivié | Sessions IA BTP en présentiel dans le 93 : intra ou en session collective en Île-de-France. Qualiopi, prise en charge OPCO/Constructys selon éligibilité. | Sessions IA BTP en Seine-Saint-Denis : réponse aux marchés, gros œuvre et documents de chantier à Saint-Denis, Montreuil et Bobigny. Présentiel IDF. | Description trop générique. | Corrigée et testée |
| `/formation-ia-btp-val-de-marne-94` | Département 94 | IA BTP Val-de-Marne (94) — présentiel \| Laure Olivié | Sessions IA BTP dans le Val-de-Marne \| Laure Olivié | IA BTP dans le Val-de-Marne : devis, DCE et comptes rendus sur vos documents. Présentiel, intra ou en session collective, Qualiopi. Visio découverte de 30 min. | Sessions IA BTP dans le Val-de-Marne : coordination, comptes rendus et réserves sur des opérations denses autour de Créteil, Vitry et Vincennes. | Gabarit cloné. | Corrigée et testée |
| `/formation-ia-btp-val-doise-95` | Département 95 | IA BTP Val-d'Oise (95) — présentiel \| Laure Olivié | Sessions IA BTP dans le Val-d'Oise \| Laure Olivié | IA BTP dans le Val-d'Oise : devis, DCE et comptes rendus sur vos documents. Présentiel, intra ou en session collective, Qualiopi. Visio découverte de 30 min. | Sessions IA BTP dans le Val-d’Oise : devis, relances et documents de chantier pour les PME entre Cergy-Pontoise et Argenteuil. Présentiel IDF. | Gabarit cloné. | Corrigée et testée |
| `/formation-ia-btp-bordeaux` | Intra Bordeaux sur demande | IA BTP Bordeaux (intra) \| ChatGPT et Claude \| Laure Olivié | Formation IA BTP à Bordeaux \| Laure Olivié | Formez vos équipes du BTP à ChatGPT et Claude à Bordeaux. Formation IA en présentiel, dans votre entreprise. Organisme certifié Qualiopi. | Formation IA BTP à Bordeaux, en présentiel dans votre entreprise : devis, comptes rendus et dossiers marchés avec ChatGPT et Claude. Intra sur demande. | Double barre dans le title ; intra hors IDF = sur demande, sans implantation. | Corrigée et testée |
| `/formation-ia-btp-lyon` | Intra Lyon sur demande | IA BTP Lyon (intra) \| ChatGPT et Claude \| Laure Olivié | Formation IA BTP à Lyon \| Laure Olivié | Formation IA à Lyon pour les PME du BTP, bureaux d’études et maîtres d’œuvre. ChatGPT, Claude et applications métiers en intra-entreprise. | Formation IA BTP à Lyon pour bureaux d’études et maîtrise d’œuvre : pièces de marché, quantitatifs et suivi de chantier, en intra-entreprise. | Idem. | Corrigée et testée |
| `/formation-ia-btp-nantes` | Intra Nantes sur demande | IA BTP Nantes (intra) \| ChatGPT et Claude \| Laure Olivié | Formation IA BTP à Nantes \| Laure Olivié | Formation IA BTP à Nantes : devis, appels d’offres, études de prix et gestion de chantier. Interventions en présentiel dans votre entreprise. | Formation IA BTP à Nantes, en intra-entreprise : devis, études de prix et dossiers de travaux publics sur vos documents. Présentiel dans vos locaux. | Idem. | Corrigée et testée |
| `/formation-ia-btp-rennes` | Intra Rennes sur demande | IA BTP Rennes (intra) \| ChatGPT et Claude \| Laure Olivié | Formation IA BTP à Rennes \| Laure Olivié | Développez les usages de l’IA dans votre PME du BTP à Rennes. ChatGPT, Claude et assistants métiers. Formation en intra-entreprise sur demande. | Formation IA BTP à Rennes pour les PME du bâtiment : gestion documentaire, échanges clients et assistants IA métiers. Intra-entreprise sur demande. | Idem. | Corrigée et testée |
| `/cas-clients` | Preuves | Cas clients IA BTP et maîtrise d'œuvre \| Laure Olivié | inchangé | Découvrez des cas clients de formations IA BTP et maîtrise d'œuvre : devis, appels d'offres, comptes rendus et chantier. Prendre RDV. | Cas clients de formations IA BTP et maîtrise d’œuvre : devis, appels d’offres, comptes rendus et documents de chantier. Présentiel en Île-de-France. | Description prod 132 car., sans modalité. | Corrigée et testée |
| `/contact` | Devis | Contact et devis formation IA BTP \| Laure Olivié | inchangé | Contactez Laure Olivié pour un devis : formations IA BTP en présentiel dans vos locaux à Paris, Rennes, Nantes, Lyon ou Bordeaux. Qualiopi, visio. | Demandez un devis de formation IA BTP en présentiel : sessions collectives en Île-de-France, intra à Rennes, Nantes, Lyon ou Bordeaux. Qualiopi. | Même écart géographique que l’accueil. | Corrigée et testée |
| `/a-propos` | Identité | Organisme formation IA BTP certifié Qualiopi \| Laure Olivié | inchangé | Laure Olivié, organisme de formation IA pour les PME du BTP certifié Qualiopi : fondatrice, équipe et méthode CRAFT. Sessions en présentiel en Île-de-France. | inchangée | Déjà spécifique. | Conforme |
| `/formateurs` | Équipe | Formateurs IA BTP — équipe, IDF \| Laure Olivié | inchangé | Formation IA par des professionnels du BTP : direction, conduite de travaux, ingénierie. Formateurs en Île-de-France, Lyon, Nantes, Rennes et Bordeaux. | inchangée | Métas conservées. ALT OG par défaut corrigé. | Conforme (métas) |
| `/blog` | Hub articles | Blog IA pour le BTP — guides et cas d'usage \| Laure Olivié | inchangé | Articles IA pour le BTP : devis, CCTP, DCE, appels d'offres, ChatGPT, Constructys. Guides pratiques Laure Olivié (OFC), Qualiopi, présentiel Île-de-France. | inchangée | 2 H1 dans le HTML (prod et local) : duplication de template Next au streaming, pas un double H1 visible. Non modifié. | Conforme / diagnostic |

Canonical P1 : auto-référencé, `index, follow`. Aucune URL modifiée.

## Tableau B — Images

Titres éditoriaux et légendes `lib/photos.ts` : inchangés, sauf mention contraire. Vérification visuelle = fichier inspecté.

| Page | Fichier ou URL | Fonction | Ancien ALT | Nouvel ALT | Titre éditorial | Légende ou description | Statut de vérification |
|---|---|---|---|---|---|---|---|
| `/` | `/images/accueil/01-hero-equipe-btp.webp` | Hero LCP | Équipe BTP en formation IA — collaboration autour d’un ordinateur portable | Trois professionnels du BTP examinent des plans et un ordinateur portable, chantier en arrière-plan | — | — | Vérifiée visuellement, corrigée et testée HTML |
| `/formations/ia-appels-offre-btp` | `/images/formation-appels-offres-btp-dce-memoire.webp` | Affiche fiche / OG | Formation appels d’offres BTP : analyse DCE et mémoire technique avec l’IA | Deux professionnels examinent un dossier DCE, affiche Appels d’offres BTP et mémoire technique | Appels d’offres BTP — DCE, analyse et mémoire technique | Affiche formation IA appels d’offres BTP : DCE, analyse et mémoire technique — collaboration bureau et terrain. Session présentiel Île-de-France, OFC Qualiopi. | Vérifiée visuellement, corrigée et testée HTML |
| `/formations/ia-conduite-travaux-suivi-chantier` | `/images/formation-conducteur-travaux-suivi-doe.webp` | Affiche fiche / OG | Formation conducteur de travaux : suivi chantier, compte rendu et DOE avec l’IA | Deux professionnels consultent une tablette, affiche Conducteur de travaux, suivi chantier et DOE | Conducteur de travaux — suivi chantier, CR et DOE | Affiche formation IA conducteur de travaux : suivi chantier, compte rendu et DOE sur tablette et plans. Méthode terrain en présentiel Île-de-France, OFC Qualiopi. | Vérifiée visuellement, corrigée et testée HTML |
| `/formations/ia-maitrise-oeuvre` | `/images/formation-maitrise-oeuvre-cr-reception.webp` | Affiche fiche / OG | Formation maîtrise d’œuvre BTP : CR, ordres de service et réception chantier | Deux professionnels examinent un dossier de réception chantier, affiche maîtrise d’œuvre | Maîtrise d’œuvre — CR, OS et réception chantier | Affiche formation IA maîtrise d’œuvre : comptes rendus, ordres de service et réception chantier. Du projet à la réception — présentiel Île-de-France, OFC Qualiopi. | Vérifiée visuellement, corrigée et testée HTML |
| Hub IDF / géo | `/images/cas-clients/cas-client-hub-hero.webp` | Hero géo IDF | Équipe BTP en atelier autour d’ordinateurs, casques et plans — formation IA | Équipe du bâtiment autour d’une table, ordinateurs affichant des maquettes, casques et plans | — | — | Vérifiée visuellement |
| Nantes | `/images/appels-offres/veille-ao-travaux-v2.webp` | Hero géo | Chantier de construction avec grue — formation IA BTP en intra-entreprise | Chantier de gros œuvre avec grue à tour et structure en béton | — | — | Vérifiée visuellement ; ALT ne prétend plus une session à Nantes |
| Rennes | `/images/accueil/02-formation-ia-ordinateur-plans.webp` | Hero géo | Ordinateur, casque et plans — formation IA pour PME du bâtiment | Ordinateur portable ouvert sur un document, casque jaune, plans et tablette près d’une baie de chantier | — | — | Vérifiée visuellement |
| Bordeaux | `/images/cas-clients/cas-client-moex-logements.webp` | Hero géo | Conducteur de travaux consulte une tablette sur un chantier de logements | Professionnel casqué consultant une tablette devant un immeuble de logements en construction | — | — | Vérifiée visuellement |
| Lyon | `/images/cas-clients/cas-client-moe-plans-bureau.webp` | Hero géo | Professionnels examinent des plans de bâtiment au bureau — maîtrise d’œuvre | Deux professionnels examinent des plans et un dossier dans un bureau donnant sur un chantier | — | — | Vérifiée visuellement |
| `/formation-ia-btp-ile-de-france` | `/images/formation-ia-btp-laure-olivie-ile-de-france.webp` | OG | Formation IA bâtiment et construction en Île-de-France — Laure Olivié, Qualiopi | Affiche Formation IA pour le BTP : portrait de Laure Olivié, devis, chantier et appels d’offres | — | — | Vérifiée visuellement, corrigée et testée HTML |
| Paris, départements, métropoles, défaut site | `/images/laure-olivie-formatrice-ia-btp-qualiopi.webp` | OG portrait | Session formation IA {département} — Laure Olivié — organisme certifié Qualiopi ; ou « formation IA à {ville} » | Portrait de Laure Olivié, formatrice en intelligence artificielle appliquée au BTP | — | — | Portrait vérifié ; l’ancien ALT inventait une session locale |
| Partenaires | `/images/partenaires/logo-ifrb-78-91-95-formation-batiment.webp` | Logo | Logo IFRB 77 — Institut de Formation Régional du Bâtiment, Seine-et-Marne | inchangé | — | caption « IFRB 77 » | À vérifier manuellement : le visuel indique 78, 91 et 95 |

ALT volontairement vides : présents sur les pages P1 (92 occurrences HTML sur l’échantillon local, 0 `alt` manquant). `assert-images-seo` liste 12 emplacements `empty-alt` préexistants (logos décoratifs, bandeaux). Non introduits ici ; non vidés davantage.

## Tableau C — Indicateurs

| Indicateur | Valeur |
|---|---|
| Pages recensées (inventaire métas) | 436 |
| URL sitemap production (lecture 20/12) | 454 |
| Pages HTML P1 auditées (prod + local) | 26 |
| Titles corrigés | 11 (4 métropoles + 7 départements) |
| Métadescriptions corrigées | 15 (accueil, pilier, contact, cas clients, 4 métropoles, 7 départements) |
| Images recensées (`public/`) | 525 |
| ALT dans `lib/photos.ts` | 173 |
| Images visuellement vérifiées | 12 familles P1 (hero accueil, portrait, 3 affiches fiches, affiche IDF, 5 heroes géo, logo IFRB) |
| ALT `photos.ts` corrigés | 9 |
| ALT Open Graph corrigés | défaut site + pages IDF, Paris, 7 départements, 4 métropoles, fiches AO/MOE/CDT, cas clients, contact, formateurs |
| ALT volontairement vides (échantillon HTML P1 local) | 92 |
| Images non vérifiables une à une | 176 fichiers sans référence détectée ; images CSS non inventoriées |
| Problèmes résiduels | voir section suivante |
| Descriptions absentes (audit code) | 0 |
| Descriptions rouge | 0 |
| Descriptions orange | 220 |
| Doublon de description | 1 groupe, 2 PDF guides (pas de meta HTML) |

### Fichiers modifiés

- `app/page.tsx`
- `app/formation-ia-paris/page.tsx`
- `app/formation-ia-btp-ile-de-france/page.tsx`
- `lib/formation-ia-btp-pillar-content.ts`
- `lib/contact-page-config.ts`
- `lib/cas-clients.ts`
- `lib/service-areas.ts`
- `lib/seo-geo-keywords.ts`
- `lib/departement-pages/hauts-de-seine-92.ts`
- `lib/departement-pages/seine-saint-denis-93.ts`
- `lib/photos.ts`
- `utils/metadata.ts`
- `components/formation-ia-btp/DepartementPage.tsx`
- `components/formation-ia-btp/FormationIaBtpDepartementLanding.tsx`
- `scripts/check-meta-lengths.mjs`
- `docs/audit-seo-geo-v4-rapport-2026-12-20.md`
- `docs/audit-seo-geo-v4-inventaire-2026-12-20.csv`
- `docs/audit-metadescriptions-seo-geo.md` / `.csv` / `.html` (régénérés par l’audit)

Hors de ce lot, le working tree contient d’autres modifications locales (recherche, heroes, etc.), non incluses ici.

### Tests techniques exécutés

| Commande / contrôle | Résultat |
|---|---|
| HTML P1 production + local (title, description, H1, canonical, robots, og:image:alt) | 26 URL ; corrections visibles en local ; production encore sur l’ancien texte |
| `curl -I /formation-ia-btp-paris` prod et local | 308 → `/formation-ia-paris` |
| `npm run test:seo-titles` | OK |
| `npm run test:robots-txt` | OK |
| `node scripts/check-meta-lengths.mjs` | OK, 0 avertissement |
| `npm run audit:images-seo` | 525 images, 0 ALT > 125, 1 doublon ALT Claude (entrée dépréciée + entrée courante, même fichier) |
| `npm run audit:metadescriptions-seo-geo` | 436/436, 0 absente, 0 rouge, 220 orange, 1 doublon PDF |
| ESLint des 15 fichiers SEO | 0 erreur, 5 warnings préexistants (`Calendar`, paramètres `_`) |
| Contrôle visuel navigateur | accueil, Nantes, fiche CDT, Yvelines (viewport étroit) |
| `npm run assert:images-seo` | exit 1 — `empty-alt` préexistants, non introduits ici |
| `npm run validate:schema` | exit 1 — `global-site-graph/Organization: name incorrect (OFC attendu)` — diagnostic, hors correction simple de cette passe |
| Search Console | inaccessible |
| `npm run lint` global | non relancé dans cette clôture |

Le fichier généré `docs/audit-metadescriptions-seo-geo.md` affiche une colonne « Après / vert = 65 » incohérente avec la console (`Vert: 214`). Les compteurs retenus ici sont ceux de la console et du CSV.

## Anomalies résiduelles

| Anomalie | Classement |
|---|---|
| Production encore sur les anciens titles/descriptions/ALT | Corrigée en local, en attente de publication |
| Logo fichier `logo-ifrb-78-91-95-…` vs libellé « IFRB 77 » | À vérifier manuellement |
| Accueil visible encore très orienté intra (« dans vos locaux ») alors que les sessions collectives IDF existent | Hors réécriture de page ; métadescription corrigée |
| Note Google 4,9/5 · 113 avis (`lib/avis-clients-google-public.ts`, consultation 18/12) vs satisfaction Qualiopi 4,45/5 (20 répondants) | À vérifier manuellement — deux indicateurs distincts, ne pas les fusionner |
| Descriptions listes AO du type « 0 AO … » (audit code local) | À vérifier manuellement — chiffres issus de la base, non réécrits |
| 220 descriptions orange (surtout AO courtes / hors 140–160) | Hors réécriture massive |
| Schema Organization name vs attendu OFC | Hors périmètre (diagnostic schema) |
| Doublon ALT Claude dans `photos.ts` (entrée `@deprecated`) | Hors correction ; même fichier image |
| 176 images sans référence détectée | Non vérifiable / hors renommage de masse |
| Blog HTML : 2 H1 dans la source | Diagnostic Next streaming ; non modifié |
| `/formations/parcours/referent-ia-btp` | Reste masqué / redirigé — non lié |
| Search Console | Non vérifiable |

## Suivi après publication

Si Search Console est disponible : J+30 / J+60 / J+90 — impressions, clics, CTR, position, indexation.  
Requêtes : formation IA BTP, formation IA maîtrise d’œuvre, formation ChatGPT BTP, formation IA conducteur de travaux, formation IA appels d’offres BTP, formation IA BTP Île-de-France, sessions IA BTP + département, formation IA BTP + Nantes/Rennes/Lyon/Bordeaux.

Suivre aussi les devis et RDV confirmés, sans attribuer une variation de trafic aux seuls titles ou descriptions.

Aucun gain de trafic, de position ou de score SEO n’est avancé ici.
