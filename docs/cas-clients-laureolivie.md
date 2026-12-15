# Cas clients — laureolivie.fr (SEO + GEO)

Rédigés le 15/12/2026 à partir des supports de formation du dossier Drive « Case studies Anthropic – Supports de formation OFC ».
Section cible : `/cas-clients` (hub) + `/cas-clients/[slug]` (9 fiches).

---

## 0. Notes internes — à lire avant publication (ne pas publier)

**Règle appliquée** : aucune entreprise cliente n'est citée, ni dans les textes, ni dans les URLs, ni dans les métadonnées. Chaque cas est décrit par son métier et son département. Les seules organisations nommées sont la FFB et la CPB · FFB (fédérations déjà affichées comme partenaires sur le site).

**Ce que les textes n'affirment volontairement pas** (rien dans les supports ne le prouve) : gains de temps mesurés, citations de participants, notes de satisfaction par session, montants facturés. Les supports donnent des **objectifs** (ex. « CR en 10 minutes ») : ils ne sont pas présentés comme des résultats. Dès que tu as un retour réel (questionnaire à froid, avis Google, verbatim avec accord), ajoute-le dans la section « Résultats ».

**Corrigé par rapport aux supports sources** : les PDF contiennent des mentions désormais interdites (« 10+ ans », « ancienne conductrice de travaux », « 4,85/5 », « 1 500 formés », adresse Guyancourt, SIRET 00010, art. 293 B, Gemini/Copilot/UMB-FFB). Aucune n'a été reprise.

---

## 1. Page hub — `/cas-clients`

**Meta Title** : Cas clients formation IA BTP | Laure Olivié (43 car.)
**Meta Description** : Maçonnerie, maîtrise d'œuvre, étanchéité, menuiserie : découvrez comment des entreprises du BTP d'Île-de-France se forment à l'IA avec Laure Olivié. (148 car.)
**URL** : /cas-clients
**H1** : Cas clients : comment les entreprises du BTP d'Île-de-France se forment à l'IA

**En bref** : Laure Olivié et l'équipe d'OFC Création d'Entreprise, organisme de formation certifié Qualiopi, forment les PME du BTP à ChatGPT et Claude, en présentiel en Île-de-France. Chaque cas ci-dessous décrit un besoin réel, le programme construit et les livrables produits en séance sur les documents de l'entreprise.

### Les cas par métier

| Métier | Besoin principal | Format | Fiche |
|---|---|---|---|
| Maçonnerie / gros œuvre (91) | Assistants IA devis, CR, emails | Intra, 3 sessions de 4 h | /cas-clients/ia-entreprise-maconnerie-essonne |
| Maîtrise d'œuvre TCE agencement | CCTP, DPGF, CR, planning | Intra, 4 h | /cas-clients/ia-maitrise-oeuvre-tce-agencement |
| MOEX logements collectifs (92) | DCE, CR, OS, réserves, GPA | Intra, 4 h | /cas-clients/ia-moex-logements-collectifs |
| Entreprise BTP (91) | Administratif de chantier | Intra, 2 × 4 h | /cas-clients/ia-administratif-chantier-essonne |
| Étanchéité toitures-terrasses (77) | Fonctions support, AI Act | Intra, 7 h | /cas-clients/ia-fonctions-support-etancheite |
| Restauration patrimoine MH (92) | Appels d'offres, mémoire technique | Intra, 4 h | /cas-clients/ia-appels-offres-monument-historique |
| Entreprise BTP (95) | Bases de l'IA, 10 profils | Intra, 4 h | /cas-clients/ia-niveau-1-entreprise-val-d-oise |
| Menuiserie, charpente (CPB · FFB) | Devis DTU, DOE, communication | Inter, 2 sessions | /cas-clients/ia-menuiserie-charpente-cpb-ffb |
| Tous corps d'état (FFB) | Devis, administratif, visibilité | Inter, 4 h | /cas-clients/ia-entreprises-batiment-ffb |

### Ce que ces cas ont en commun
- **Des documents réels** : les ateliers s'appuient sur les devis, CR, DCE ou courriers des participants, complétés si besoin par des dossiers d'exercice.
- **Une règle d'or** : l'IA prépare, le professionnel vérifie et signe.
- **Une méthode de prompt unique** : CRAFT (Contexte – Rôle – Action – Format – Ton).
- **Un livrable par module** : prompts, gabarits ou assistant IA réutilisables dès le lendemain.

> **Votre entreprise a un besoin similaire ?** [Réservez votre visio découverte gratuite](/prendre-rdv?src=cas-clients-hub)

**Schema** : `CollectionPage` + `ItemList` (9 `ListItem` pointant vers les fiches) + `BreadcrumbList`.

---

## 2. Gabarit commun des fiches (pour Cursor)

```
H1 · En bref · Le client et son besoin · Le programme construit · Livrables produits en séance
· Ce que l'équipe utilise depuis (si retour réel, sinon masqué) · FAQ (3 questions)
· Formation équivalente · ligne « Format » (présentiel Île-de-France) au catalogue (lien) · CTA /prendre-rdv?src=cas-[slug]
Byline : « Par Laure Olivié, fondatrice d'OFC Création d'Entreprise · Mis à jour le 15/12/2026 »
Schema : Article (author Person Laure Olivié, publisher EducationalOrganization) + FAQPage + BreadcrumbList
```

---

## 3. Fiches cas clients

### Fiche 1 — `/cas-clients/ia-entreprise-maconnerie-essonne`

**Meta Title** : Cas client : IA en maçonnerie (91) | Laure Olivié (49 car.)
**Meta Description** : Une entreprise de maçonnerie de l'Essonne a créé ses assistants IA Claude pour les devis, comptes rendus et emails. Formation intra en présentiel, Qualiopi. (156 car.)
**Mot-clé principal** : formation IA maçonnerie · secondaires : assistant IA devis BTP, Claude BTP, formation IA Essonne

# Formation IA en maçonnerie : des assistants Claude sur mesure pour une entreprise de l'Essonne

**En bref** : Une entreprise de maçonnerie de l'Essonne (91) a suivi en 2026 un parcours intra animé par Laure Olivié (OFC Création d'Entreprise, certifié Qualiopi). Après une première demi-journée sur les bases de l'IA, l'équipe a construit ses propres assistants Claude pour les devis, les comptes rendus de chantier et les emails, à partir de ses modèles de documents.

## Le client et son besoin
Une PME de maçonnerie et gros œuvre en Essonne. Participants : dirigeant, conducteurs de travaux, chargés d'affaires, assistantes et fonctions support. L'entreprise dispose d'une offre Claude Team et utilise Outlook. Le besoin : sortir de l'usage « au coup par coup » de l'IA et disposer d'outils communs à toute l'équipe.

## Le programme construit
- **Session 1 (juin 2026, 4 h)** — Fondamentaux : création et configuration des comptes, méthode de prompt CRAFT, cas bureau et chantier (emails, synthèse de CCTP, ordre du jour, réponses aux réclamations), traitement d'un cas réel de l'entreprise.
- **Session 2 (octobre 2026, 4 h)** — Assistants sur mesure, uniquement sur Claude : Projects alimentés avec les modèles de devis, procédures et charte de l'entreprise ; un assistant par poste.
- **Sessions suivantes** programmées avec les mêmes participants (décembre 2026, mars 2027).

## Livrables produits en séance
- Fiche mémo « Mes 10 prompts BTP essentiels » personnalisée.
- Assistants Claude : **Devis & chiffrage**, **Comptes rendus de chantier** (CR structuré depuis des notes brutes), **Emails & courriers** (réponses clients, relances, réclamations), **Administratif** (PPSPS, DOE, fiches qualité).
- Un modèle de **charte d'usage de l'IA** pour l'entreprise.

## FAQ
**Faut-il un abonnement payant pour créer des assistants IA ?** Pour partager des assistants entre collègues, une offre d'équipe (Claude Team, par exemple) est recommandée. Le Niveau 1 se suit avec les versions gratuites.
**Peut-on former toute une équipe de chantier et de bureau ensemble ?** Oui. Le programme mélange les profils, puis chacun crée l'assistant adapté à son poste.
**La formation est-elle finançable ?** Prise en charge OPCO selon éligibilité (Constructys pour les entreprises du BTP), sans subrogation : l'entreprise règle puis se fait rembourser.

**Formation équivalente** : [Maîtriser Claude AI pour le BTP](/formations/maitriser-claude-ai-btp) · [Les bases de l'IA](/formations/ia-batiment-travaux-publics)
**Format** : formation en présentiel en Île-de-France, en inter à Paris 12e ou en intra dans vos locaux, avec Laure Olivié et l'équipe d'OFC Création d'Entreprise (certifié Qualiopi).
> [Réservez votre visio découverte gratuite](/prendre-rdv?src=cas-maconnerie-91)

---

### Fiche 2 — `/cas-clients/ia-maitrise-oeuvre-tce-agencement`

**Meta Title** : Cas client : IA et maîtrise d'œuvre TCE | Laure Olivié (54 car.)
**Meta Description** : Un cabinet de maîtrise d'œuvre TCE a formé son équipe à Claude pour rédiger CCTP, DPGF, comptes rendus et plannings. Formation à Paris, Qualiopi, OPCO Atlas. (157 car.)
**Mot-clé principal** : IA maîtrise d'œuvre · secondaires : CCTP IA, DPGF IA, compte rendu de chantier IA, skills Claude MOE

# IA et maîtrise d'œuvre : un cabinet TCE outille son équipe pour les CCTP, DPGF, CR et plannings

**En bref** : En novembre 2026, un cabinet de maîtrise d'œuvre tous corps d'état spécialisé dans l'agencement de bureaux et de magasins a suivi une formation de 4 h à Paris avec Laure Olivié. L'équipe repart avec une base de 26 prompts et 6 skills Claude couvrant ses tâches récurrentes : CCTP, notice sécurité incendie, DPGF, comparatif des offres, CR de chantier et planning.

## Le client et son besoin
Un cabinet de MOE TCE travaillant pour un réseau d'agences et une enseigne de distribution, avec des chantiers d'agencement courts (1 à 2 mois). Besoins exprimés lors de la visio préalable : CCTP à partir d'un contrat cadre, descriptif et notice de sécurité incendie, DPGF en quantités, CR et rapport quotidien avec photos, planning de chantier court, emails récurrents.

## Le programme construit
- Configuration d'un **projet Claude par client** (instructions, contrat cadre, CCTP types, gabarits du cabinet).
- Prompts structurés en 6 blocs : Rôle, Contexte, Tâche, Format, Règles, Contrôle.
- Ateliers sur les pièces réelles du cabinet : CCTP d'un lot, contrôle de cohérence CCTP / DPGF / plans, comparatif des offres, CR depuis une dictée et des photos, planning avec chemin critique.
- Usage de **Claude dans Chrome** (veille BOAMP, vérification d'un texte sur Légifrance) et de **tâches planifiées** (point hebdomadaire, relances, rapport quotidien) — toujours en brouillon, jamais d'envoi automatique.

## Livrables produits en séance
- Base de **26 prompts** classés par tâche, avec une liste « À vérifier » sous chacun.
- **6 skills Claude** installables : CCTP, DPGF, CR de chantier, planning, emails, bibliothèque.
- Règles communes : citer la source de chaque exigence, ne jamais inventer une norme, une quantité ou un prix, finir par « Points à vérifier par le MOE ».

## FAQ
**L'IA peut-elle rédiger un CCTP ?** Elle prépare un premier jet à partir de vos documents de référence, en citant ses sources ; le maître d'œuvre vérifie les normes, les DTU et les limites entre lots avant diffusion.
**L'IA fait-elle le métré depuis les plans ?** Nous ne le recommandons pas comme méthode fiable : l'IA structure le DPGF et la numérotation, les quantités se recoupent avec la DAO.
**Quel financement pour un bureau d'études ou un cabinet de MOE ?** Prise en charge selon éligibilité par l'OPCO Atlas, sans subrogation.

**Formation équivalente** : [IA et maîtrise d'œuvre](/formations/ia-maitrise-oeuvre) · Guides : [Analyse de DCE avec l'IA](/ia-analyse-dce-btp) · [CR de chantier avec l'IA](/ia-compte-rendu-chantier)
**Format** : formation en présentiel en Île-de-France, en inter à Paris 12e ou en intra dans vos locaux, avec Laure Olivié et l'équipe d'OFC Création d'Entreprise (certifié Qualiopi).
> [Réservez votre visio découverte gratuite](/prendre-rdv?src=cas-moe-tce)

---

### Fiche 3 — `/cas-clients/ia-moex-logements-collectifs`

**Meta Title** : Cas client : IA pour MOEX logements | Laure Olivié (50 car.)
**Meta Description** : Gérant et MOEX d'un cabinet des Hauts-de-Seine formés à l'IA : analyse de DCE, CR de chantier, OS, réserves et suivi acquéreurs. Présentiel, Qualiopi. (150 car.)
**Mot-clé principal** : IA MOEX · secondaires : IA ordre de service, suivi des réserves IA, analyse DCE IA

# IA et maîtrise d'œuvre d'exécution : un cabinet MOEX en logements collectifs structure ses écrits de chantier

**En bref** : En juin 2026, le gérant et deux MOEX d'un cabinet de maîtrise d'œuvre d'exécution des Hauts-de-Seine (92) ont suivi 4 h de formation intra avec Laure Olivié. Les 4 modules ont été menés sur leurs propres DCE, comptes rendus, ordres de service et listes de réserves.

## Le client et son besoin
Une petite équipe (3 personnes) qui suit plusieurs opérations de logements collectifs. Le temps part dans l'écrit : CR hebdomadaires, OS, courriers aux entreprises, réserves, réponses aux acquéreurs.

## Le programme construit
1. **Analyse et conformité d'un DCE** — CCTP, CCAP, bordereaux ; alertes (délais, pénalités, garanties) ; incohérences CCTP / plans / DPGF.
2. **Comptes rendus de chantier** — trame MOEX par corps d'état, dictée sur smartphone, légendes de photos.
3. **Courriers, OS et actes** — OS de démarrage, arrêt, reprise ; mise en demeure, constat de carence ; contrôle des références CCAG.
4. **Réserves, réception et suivi acquéreurs** — fiche de réserve photo + dictée, pré-PV de réception, réponses TMA, tableau GPA.

## Livrables produits en séance
Fiche-type d'analyse DCE (30 points) · gabarit de CR MOEX et prompt de transcription vocale · pack de 15 modèles d'actes (OS, courriers, avenants) · modèle de suivi des réserves et tableau GPA · 8 prompts de réponses acquéreurs · plan d'action individuel.

## FAQ
**Peut-on dicter un CR sur chantier ?** Oui : la dictée transcrite est mise en forme par l'IA au gabarit du cabinet ; les informations absentes sont signalées « À confirmer ».
**Un OS rédigé par l'IA est-il valable ?** Le modèle accélère la rédaction ; le MOEX vérifie les références contractuelles et les délais de notification avant signature.
**Formation possible pour 3 personnes ?** Le minimum est désormais de 5 participants par session ; une petite équipe peut rejoindre une session inter à Paris 12e.

**Formation équivalente** : [IA et maîtrise d'œuvre](/formations/ia-maitrise-oeuvre) · Guide : [CR de chantier avec l'IA](/ia-compte-rendu-chantier)
**Format** : formation en présentiel en Île-de-France, en inter à Paris 12e ou en intra dans vos locaux, avec Laure Olivié et l'équipe d'OFC Création d'Entreprise (certifié Qualiopi).
> [Réservez votre visio découverte gratuite](/prendre-rdv?src=cas-moex-92)

---

### Fiche 4 — `/cas-clients/ia-administratif-chantier-essonne`

**Meta Title** : Cas client : IA et administratif BTP (91) | Laure Olivié (56 car.)
**Meta Description** : 7 collaborateurs d'une entreprise BTP de l'Essonne formés à l'IA : devis, CR, PV de réception, prompts par métier et assistant IA d'entreprise. (143 car.)
**Mot-clé principal** : IA administratif BTP · secondaires : PV de réception IA, assistant IA entreprise BTP, formation IA Essonne

# IA et administratif de chantier : 7 collaborateurs d'une entreprise de l'Essonne passent à la pratique

**En bref** : En juin 2026, une entreprise du BTP de l'Essonne (91) a suivi 8 heures de formation intra en deux demi-journées avec Laure Olivié. Direction, conducteur de travaux, chef de chantier, bureau d'études et géomètre ont travaillé sur leurs documents réels, avec un travail intersession entre les deux dates.

## Le client et son besoin
Un groupe de 7 profils très différents, du terrain à la direction. L'enjeu : un socle commun, puis des usages propres à chaque métier.

## Le programme construit
- **Session 1** — fondamentaux et méthode de prompt ; administratif de chantier (devis depuis un descriptif, relance d'impayé, planning de phases, CR depuis des notes, PV de réception, levée de réserves, courrier de DGD) ; atelier en binômes.
- **Intersession** — chaque participant teste 2 prompts sur son poste et partage ses retours.
- **Session 2** — prompts avancés par profil (point hebdo chantier, OS sous-traitant, analyse de CCTP, note de comparaison de variantes, tableau de bord de direction) ; création d'un **assistant IA de l'entreprise** ; plan d'action à 30 jours.

## Livrables produits en séance
3 documents réels réécrits par participant (CR, courrier client, PV de réception) · top 5 des prompts de l'entreprise · guide de 10 prompts par profil · un assistant IA configuré avec les modèles de l'entreprise · plan d'action individuel.

## FAQ
**Pourquoi deux demi-journées plutôt qu'une journée ?** L'intersession permet de tester sur le terrain et de revenir avec de vraies questions.
**Le géomètre ou le bureau d'études y trouvent-ils leur compte ?** Oui, la session 2 consacre un temps dédié à chaque profil.
**Combien de participants ?** De 5 à 12 par session.

**Formation équivalente** : [IA et conduite de travaux](/formations/ia-conduite-travaux-suivi-chantier) · Guide : [CR de chantier avec l'IA](/ia-compte-rendu-chantier)
**Format** : formation en présentiel en Île-de-France, en inter à Paris 12e ou en intra dans vos locaux, avec Laure Olivié et l'équipe d'OFC Création d'Entreprise (certifié Qualiopi).
> [Réservez votre visio découverte gratuite](/prendre-rdv?src=cas-administratif-91)

---

### Fiche 5 — `/cas-clients/ia-fonctions-support-etancheite`

**Meta Title** : Cas client : IA et étanchéité (77) | Laure Olivié (49 car.)
**Meta Description** : Une entreprise d'étanchéité de Seine-et-Marne a formé ses fonctions support : littératie IA (AI Act), ChatGPT, Claude et assistant par poste. 7 h, présentiel. (158 car.)
**Mot-clé principal** : formation IA assistante travaux · secondaires : littératie IA AI Act BTP, IA étanchéité, assistant IA métier

# Fonctions support du BTP : une entreprise d'étanchéité forme ses équipes à l'IA et à l'AI Act

**En bref** : En octobre 2026, 6 collaboratrices des fonctions support d'une entreprise familiale d'étanchéité de toitures-terrasses (77) ont suivi une journée de 7 h animée par Laure Olivié. Au programme : littératie IA au sens de l'article 4 de l'AI Act, fonctionnalités clés de ChatGPT et de Claude, méthode de prompt et création d'un assistant IA par poste.

## Le client et son besoin
Assistantes travaux, assistante polyvalente, comptable, direction administrative et financière. Priorités relevées dans les questionnaires préalables : courriers, mails, CR, relances et suivi administratif. Freins exprimés : **confidentialité des données** et **fiabilité des réponses**.

## Le programme construit
1. **Littératie IA et AI Act** — fonctionnement (tokens, probabilités, hallucinations), données à protéger, obligation de littératie IA depuis le 2 février 2025.
2. **Fonctionnalités clés** — Projects, assistants, création de fichiers Word/Excel/PDF, une même tâche testée sur les deux outils.
3. **Bien prompter** — d'une demande floue à un prompt fiable, relecture par l'IA, vérification des faits.
4. **Créer son assistant** — un assistant par poste, avec le vocabulaire de l'étanchéité et les modèles de l'entreprise.

## Livrables produits en séance
Repères d'usage responsable · 3 à 5 prompts validés par participante · un assistant métier configuré et testé sur une tâche réelle (courrier, relance ou CR).

## FAQ
**L'AI Act concerne-t-il une PME du BTP ?** Oui : toute entreprise qui utilise l'IA doit assurer un niveau suffisant de littératie IA à son personnel (article 4).
**Comment rassurer sur la confidentialité ?** La formation pose des règles claires : ce qu'on peut confier à l'IA, ce qu'on anonymise, ce qu'on ne dépose jamais.
**Une formation adaptée aux non-techniciennes ?** Oui, 80 % de pratique sur les tâches réelles d'assistanat.

**Formation équivalente** : [Les bases de l'IA](/formations/ia-batiment-travaux-publics) · [Maîtriser Claude AI pour le BTP](/formations/maitriser-claude-ai-btp)
**Format** : formation en présentiel en Île-de-France, en inter à Paris 12e ou en intra dans vos locaux, avec Laure Olivié et l'équipe d'OFC Création d'Entreprise (certifié Qualiopi).
> [Réservez votre visio découverte gratuite](/prendre-rdv?src=cas-etancheite-77)

---

### Fiche 6 — `/cas-clients/ia-appels-offres-monument-historique`

**Meta Title** : Cas client : IA et appels d'offres MH | Laure Olivié (52 car.)
**Meta Description** : 12 professionnels d'un groupe de restauration du patrimoine formés à Claude : analyse de DCE, Go/No Go et mémoire technique. Intra, Hauts-de-Seine. (147 car.)
**Mot-clé principal** : IA appel d'offres BTP · secondaires : IA mémoire technique, analyse DCE IA, Go No Go appel d'offres

# Appels d'offres patrimoniaux : un groupe de restauration Monument Historique crée ses assistants IA

**En bref** : En mai 2026, 12 participants de deux entités d'un groupe de restauration du patrimoine (couverture-plomberie d'art, maçonnerie-pierre) ont suivi 4 h de formation intra dans les Hauts-de-Seine (92). Avec Laure Olivié, ils ont appliqué Claude à toute la chaîne de réponse : analyse du DCE, décision Go/No Go et rédaction du mémoire technique.

## Le client et son besoin
Chargés d'affaires, conducteurs de travaux, responsables études de prix et dirigeants intervenant sur des marchés Monument Historique. Enjeu : répondre mieux, et surtout ne plus perdre de temps sur des consultations non rentables.

## Le programme construit
1. **Analyser un DCE MH** — skill d'analyse, travail en sous-groupes par entité sur un DCE d'exercice, auto-évaluation de la production par l'IA jouant l'évaluateur public.
2. **Go/No Go et rentabilité** — grille collective à 9 critères pondérés sur 100 points ; top 5 des clauses du CCAP qui pèsent sur la marge et leviers associés.
3. **Mémoire technique** — 3 variantes de plan, rédaction de la section méthodologie, paragraphe commun aux entités du groupe.
4. **Ancrage** — bibliothèque de prompts, règles de confidentialité, application à une consultation réelle en cours.

Évaluation par quiz d'entrée et de sortie identiques (mesure du différentiel d'acquis).

## Livrables produits en séance
Fiche d'analyse DCE (18 informations critiques) · grille Go/No Go à 9 critères · section méthodologie rédigée · bibliothèque de prompts personnelle · plan d'action à 30 jours.

## FAQ
**L'IA peut-elle rédiger un mémoire technique entier ?** Elle structure et rédige des sections à partir de vos références réelles ; le contenu technique et les engagements restent validés par l'entreprise.
**Pourquoi une grille Go/No Go ?** Pour décider avant de chiffrer et réserver l'effort d'études aux consultations qui comptent.
**Faut-il un compte payant ?** Oui pour ce niveau : un compte Claude payant est requis pour utiliser les skills.

**Formation équivalente** : [IA et appels d'offres BTP](/formations/ia-appels-offre-btp) · Guide : [Analyse de DCE avec l'IA](/ia-analyse-dce-btp)
**Format** : formation en présentiel en Île-de-France, en inter à Paris 12e ou en intra dans vos locaux, avec Laure Olivié et l'équipe d'OFC Création d'Entreprise (certifié Qualiopi).
> [Réservez votre visio découverte gratuite](/prendre-rdv?src=cas-ao-mh)

---

### Fiche 7 — `/cas-clients/ia-niveau-1-entreprise-val-d-oise`

**Meta Title** : Cas client : bases de l'IA BTP (95) | Laure Olivié (50 car.)
**Meta Description** : Directeur, responsables de pôle, métreur, assistantes et commerciaux d'une entreprise du Val-d'Oise formés aux bases de l'IA. 4 h en présentiel, Qualiopi. (154 car.)
**Mot-clé principal** : formation IA Val-d'Oise · secondaires : formation ChatGPT entreprise BTP, bases de l'IA BTP

# Bases de l'IA : une entreprise du BTP du Val-d'Oise embarque tous ses services

**En bref** : En décembre 2026, une entreprise du BTP du Val-d'Oise (95), équipée d'une licence ChatGPT entreprise, a organisé une session intra de 4 h avec Laure Olivié pour poser un socle commun : direction, pôles travaux, études et services, métreur, assistantes et commerciaux.

## Le client et son besoin
L'outil était déjà déployé ; il manquait la méthode. Objectif : que chaque service sache quoi demander à l'IA, comment vérifier la réponse et ce qu'il ne faut pas lui confier.

## Le programme construit
Niveau 1 « Les bases de l'IA » : fonctionnement et limites, confidentialité, méthode CRAFT, cas d'usage par service (emails, synthèses, devis, comptes rendus), plan d'action individuel.

## Livrables produits en séance
Premiers prompts métier par service · repères de vérification et de confidentialité · plan d'action individuel · attestation de fin de formation.

## FAQ
**Notre licence ChatGPT entreprise suffit-elle ?** Oui, la formation s'appuie sur l'outil déjà en place.
**Tous les services peuvent-ils suivre la même session ?** Oui, c'est le principe du Niveau 1 ; les niveaux suivants se spécialisent par métier.
**Combien de participants ?** De 8 à 12 pour le Niveau 1.

**Formation équivalente** : [Les bases de l'IA](/formations/ia-batiment-travaux-publics) · [Formation IA BTP Île-de-France](/formation-ia-btp-ile-de-france)
**Format** : formation en présentiel en Île-de-France, en inter à Paris 12e ou en intra dans vos locaux, avec Laure Olivié et l'équipe d'OFC Création d'Entreprise (certifié Qualiopi).
> [Réservez votre visio découverte gratuite](/prendre-rdv?src=cas-niveau1-95)

---

### Fiche 8 — `/cas-clients/ia-menuiserie-charpente-cpb-ffb`

**Meta Title** : Cas client : IA menuiserie, CPB · FFB | Laure Olivié (52 car.)
**Meta Description** : Avec la Chambre des Professionnels du Bois (FFB), des entreprises de menuiserie et charpente se forment à l'IA : devis DTU, DOE, PV, communication. Paris. (154 car.)
**Mot-clé principal** : formation IA menuiserie · secondaires : IA charpente, devis menuiserie IA, formation IA FFB

# Métiers du bois : la Chambre des Professionnels du Bois (FFB) forme ses adhérents à l'IA

**En bref** : En septembre 2026, la CPB · FFB a organisé deux sessions inter-entreprises de 4 h à Paris 17e avec Laure Olivié. Dirigeants d'entreprises de menuiserie, charpente, agencement et parquets, chargés d'affaires et fonctions support ont appliqué l'IA à leurs devis, documents de chantier et communication.

## Le client et son besoin
Une chambre syndicale qui veut donner à ses adhérents un premier niveau opérationnel, centré sur les métiers du bois.

## Le programme construit
1. **Fondamentaux** — outils, structure d'un prompt, RGPD, cas propres aux entreprises du bois (dont la traduction de consignes pour les compagnons non francophones).
2. **Devis et chiffrage** — description technique depuis une ligne de bordereau, références DTU à vérifier, checklist des postes oubliés, lecture d'un CCTP avant chiffrage.
3. **Documents de chantier** — DOE, PV de réception, levée de réserves, CR depuis une note vocale, offres d'emploi.
4. **Communication** — publications avant/après, calendrier éditorial d'un mois.

## Livrables produits en séance
Fiche-mémo de méthode · kits de prompts devis, gestion de chantier et communication · trames DOE, PV de réception et CR · calendrier éditorial type.

## FAQ
**L'IA connaît-elle les DTU ?** Elle peut citer les DTU applicables, mais chaque référence doit être vérifiée dans la version en vigueur avant d'être portée sur un devis.
**Faut-il un compte payant ?** Non, les versions gratuites suffisent pour ce niveau.
**Une chambre syndicale peut-elle organiser une session pour ses adhérents ?** Oui, c'est le format proposé avec les chambres de la FFB.

**Formation équivalente** : [Les bases de l'IA](/formations/ia-batiment-travaux-publics) · [Partenaires](/partenaires)
**Format** : formation en présentiel en Île-de-France, en inter à Paris 12e ou en intra dans vos locaux, avec Laure Olivié et l'équipe d'OFC Création d'Entreprise (certifié Qualiopi).
> [Réservez votre visio découverte gratuite](/prendre-rdv?src=cas-cpb-ffb)

---

### Fiche 9 — `/cas-clients/ia-entreprises-batiment-ffb`

**Meta Title** : Cas client : IA bâtiment avec la FFB | Laure Olivié (51 car.)
**Meta Description** : Sessions inter FFB en Île-de-France : chefs d'entreprise, chefs de chantier et assistantes formés à l'IA pour devis, DOE, planning et réseaux sociaux. (150 car.)
**Mot-clé principal** : formation IA bâtiment · secondaires : formation IA FFB, ChatGPT devis BTP, formation IA chef d'entreprise BTP

# Entreprises du bâtiment : des sessions inter avec la FFB pour démarrer avec l'IA

**En bref** : Avec la FFB, Laure Olivié anime en Île-de-France des sessions inter-entreprises de 4 h pour les entreprises du bâtiment de tous corps d'état. Chefs d'entreprise, chefs de chantier, conducteurs de travaux et assistantes y travaillent sur leurs propres devis et documents.

## Le client et son besoin
Des TPE et PME du bâtiment qui n'ont pas la taille pour une session intra, mais qui ont les mêmes besoins : gagner du temps sur l'administratif et le commercial.

## Le programme construit
1. **Fondamentaux** — outils, méthode de prompt, vérification d'une réponse, RGPD.
2. **Devis et chiffrage** — devis par postes, grille tarifaire (déboursé + frais + marge), postes sous-évalués.
3. **Gestion de chantier** — rapport de fin de chantier, sommaire de DOE, planning et replanification après un aléa.
4. **Visibilité** — idées de contenus, calendrier éditorial, plan d'action à 30 jours.

## Livrables produits en séance
Kits de prompts BTP, devis et chiffrage, gestion de chantier, réseaux sociaux · trame de grille tarifaire · plan d'action individuel.

## FAQ
**Une entreprise peut-elle inscrire une seule personne ?** Oui, via les sessions inter organisées avec la FFB.
**Faut-il être à l'aise en informatique ?** Non : savoir utiliser un ordinateur suffit, les versions gratuites des outils sont utilisées.
**Comment financer ?** Prise en charge OPCO/Constructys selon éligibilité, sans subrogation ; formation non éligible au CPF.

**Formation équivalente** : [Les bases de l'IA](/formations/ia-batiment-travaux-publics) · Guide : [Devis bâtiment avec l'IA](/ia-devis-batiment)
**Format** : formation en présentiel en Île-de-France, en inter à Paris 12e ou en intra dans vos locaux, avec Laure Olivié et l'équipe d'OFC Création d'Entreprise (certifié Qualiopi).
> [Réservez votre visio découverte gratuite](/prendre-rdv?src=cas-ffb)

---

## 4. Prompt Cursor — intégration

```
## Créer la section Cas clients
**Fichiers** : lib/cas-clients.ts · app/cas-clients/page.tsx · app/cas-clients/[slug]/page.tsx · app/sitemap.ts
**Objectif SEO** : 1 hub + 9 fiches indexables, rendues côté serveur, maillées vers les fiches formation.

### Prompt Cursor :
Lis d'abord lib/site-config.ts, le composant CTA unique et un exemple de page /formations/[slug].
Puis :
1. Crée lib/cas-clients.ts : tableau typé (slug, metaTitle, metaDescription, h1, enBref, sections[], livrables[], faq[], formationsLiees[], ctaSrc, dateModified) rempli avec le contenu du fichier cas-clients-laureolivie.md (sections 1 et 3 uniquement, jamais les sections 0 et 5).
2. Crée app/cas-clients/page.tsx (Server Component) : H1, En bref, tableau des 9 cas, liens vers chaque fiche, CTA unique vers /prendre-rdv?src=cas-clients-hub.
3. Crée app/cas-clients/[slug]/page.tsx avec generateStaticParams + generateMetadata (title, description, canonical, Open Graph). Byline « Par Laure Olivié » + dateModified réelle.
4. JSON-LD : hub = CollectionPage + ItemList + BreadcrumbList ; fiche = Article (author Person « Laure Olivié », publisher EducationalOrganization depuis site-config) + FAQPage + BreadcrumbList.
5. Ajoute les 10 URLs au sitemap ; ajoute un lien « Cas clients » dans le Footer et un bloc « Voir le cas client » sur les fiches formation liées.
6. Aucun chiffre, adresse ou note en dur : tout vient de site-config.
7. Les meta titles fournis incluent déjà « | Laure Olivié » : désactive le template de titre sur ces pages (title.absolute) pour éviter le doublon.
8. Vérifie que chaque lien interne existe ; sinon, liste-le-moi au lieu de créer la page.
Montre-moi la liste des fichiers créés/modifiés et le plan avant d'écrire.
```

Ajouter dans `public/llms.txt`, section « Pages clés » :
`- [Cas clients formation IA BTP](https://www.laureolivie.fr/cas-clients) : 9 cas réels (maçonnerie, MOE, MOEX, étanchéité, menuiserie, appels d'offres MH), formations en présentiel en Île-de-France`

---

## 5. Contrôle « Es-tu sûr ? »

- Interdits vérifiés absents des textes publiables : 10 ans, conductrice de travaux, 4,85, 1 500 / 1 592, Guyancourt, 00010, 293 B, GERESO, Lefebvre Dalloz, UMB-FFB, Copilot, Gemini, CPF (hors « non éligible »), distanciel, 100 % finançable.
- Titles ≤ 60 caractères et descriptions 140–160 caractères (recomptés automatiquement).
- **À vérifier par toi** :
  1. Fiche 1 : la session 2 s'est bien tenue le 9/10/2026 (aucun support de la session de décembre dans le dossier).
  2. Fiche 5 : date réelle = 12/10/2026 (le programme porte 08/09/2026, date erronée) ; formation réalisée en sous-traitance — vérifier que tu peux la présenter comme ton cas client.
  3. Fiche 6 : le dossier Drive est nommé « CSFE » mais son contenu correspond à une session intra d'un groupe de restauration du patrimoine ; je l'ai traitée comme telle.
  4. Fiche 7 : contenu tiré de tes notes (le support de cette session n'a pas été relu en détail).
  5. Fiche 9 : aucune date de session FFB dans les supports ; à préciser si tu veux.
  6. Ajouter un vrai résultat (verbatim, retour à froid) à chaque fiche dès que tu en as un.
