# Cahier des charges — refonte plateforme OFC

Texte enregistré tel quel depuis la demande de session.

### 1. Objectif
Une interface unique, simple et professionnelle pour gérer l'organisme : savoir immédiatement qui a reçu son invitation, qui a activé son compte, qui relancer, quels documents manquent, quelles sessions demandent une intervention. Chaque utilisateur dispose d'un espace personnel simple et sécurisé.

### 2. Fichiers à examiner en priorité
app/admin/page.tsx · app/admin/layout.tsx · app/admin/formateurs/page.tsx · app/admin/formateurs/actions.ts · app/admin/apprenants/page.tsx · app/admin/apprenants/RenvoyerInvitationButton.tsx · app/espace-apprenant/page.tsx · components/AdminSidebar.tsx · components/admin/formateurs/InviteTrainerForm.tsx · components/admin/apprenants/ · components/espace-apprenant/ · lib/admin-access.ts · lib/extranet-formateurs/ · lib/espace-apprenant-formations.ts · lib/lms-supports.ts · lib/lms-automation-settings.ts · lib/supabase/ · supabase/migrations/ · scripts/

### 3. Défauts déjà repérés (à confirmer avant correction)
3.1 Permissions — lib/admin-access.ts semble ouvrir l'administration générale au rôle formateur. Séparer droits administratifs et droits pédagogiques ; migration progressive des comptes multi-rôles.
3.2 Invitation formateur — inviteExtranetTrainerAction crée un dossier sans preuve d'envoi d'e-mail. Vérifier triggers, services, jobs. Envoi unique et traçable avec états distincts : dossier créé → invitation préparée → mise en file → acceptée par le prestataire → livrée (si preuve) → acceptée → compte activé. InviteTrainerForm : remplacer alert() par un message accessible ; capturer la référence du formulaire avant l'await (e.currentTarget n'est plus valide après).
3.3 Invitations apprenants — supprimer la limite des 100 dernières invitations (pagination serveur) ; distinguer expirée et valide ; identifier une invitation par son ID + destinataire + rôle + formation + session, jamais par l'e-mail seul ; une personne peut suivre plusieurs formations.
3.4 Performances — supprimer les requêtes en boucle par formateur (requêtes groupées, agrégations SQL, vues sécurisées) ; ne plus charger tout l'historique de connexion pour des statistiques ; vérifier le plafond de lignes renvoyées par l'API Supabase (1 000 par défaut, paramétrable : relever la valeur du projet) ; afficher « donnée indisponible » et non zéro quand une requête échoue.
3.5 Supports — le compteur et la liste doivent refléter les seules ressources autorisées pour l'utilisateur connecté.

### 4. Droits et accès (moindre privilège)
- Administration OFC : utilisateurs, formations, sessions, invitations, droits, documents, qualité, finances existantes, journaux, automatisations.
- Formateur : son dossier, ses missions, ses sessions, les apprenants de ses sessions (informations nécessaires uniquement), présences, évaluations, dépôt de supports autorisés, bilan. Rien d'autre par défaut (autres formateurs, autres entreprises, finances globales, paramètres, gestion des comptes).
- Apprenant : son profil, ses inscriptions, sessions, supports, questionnaires, résultats et documents. Rien sur les autres apprenants.
Principes : identité, rôles et affectations dans des structures séparées ; état du compte distinct de l'état d'inscription ; suspension du compte distincte de la révocation d'une mission ou d'une formation ; cumul de rôles uniquement sur autorisation explicite ; aucun droit déduit d'une valeur modifiable côté navigateur ; contrôle côté serveur ET en base (RLS) ; vérification à chaque téléchargement et export ; révocation des accès obsolètes.

### 5. Tableau de bord administrateur
En-tête « Bonjour Laure », date du jour, actions prioritaires.
Raccourcis : Inviter un formateur · Inviter des apprenants · Créer une session · Ajouter une entreprise · Dossiers qualité.
Indicateurs cliquables (chacun ouvre la liste filtrée) : formateurs actifs / à valider · apprenants actifs · invitations en attente / expirées · échecs d'envoi · sessions à venir / à clôturer · documents manquants · questionnaires à compléter · réclamations ouvertes · actions qualité en retard.
Blocs « Mes priorités » (invitations à relancer, dossiers formateurs incomplets, documents arrivant à échéance, sessions nécessitant une intervention, évaluations manquantes, attestations à valider) et « Mes prochaines sessions » (date, formation, entreprise, ville, formateur, inscrits, état de préparation, action principale).
Indicateurs financiers existants conservés dans une section dédiée réservée à l'administration.

### 6. Menu administrateur
Tableau de bord · Gestion (Formations, Sessions, Entreprises, Formateurs, Apprenants) · Accès et communications (Invitations, Historique des envois, Modèles d'e-mails, Automatisations) · Pédagogie (Supports, Bibliothèque de prompts, Questionnaires, Évaluations, Émargements) · Qualité (Tableau de bord Qualiopi, Dossiers de preuves, Satisfaction, Réclamations, Amélioration continue, Veilles) · Administration (Documents, Finances, Utilisateurs et permissions, Journal d'activité, Paramètres).
Réutiliser les routes actuelles, conserver les fonctions utiles absentes de la liste, éviter les doublons. Ajouter : menu rétractable, navigation mobile, fil d'Ariane, recherche globale filtrée par les droits, rubrique active visible, filtres conservés au retour sur une liste.

### 7. Centre des invitations
Onglets : Toutes · Formateurs · Apprenants · En attente · Acceptées · Expirées · Révoquées · Échecs d'envoi.
Colonnes : nom, e-mail, rôle, entreprise, formation, session, création, dernier envoi, nombre d'envois, expiration, état de l'invitation, état de livraison connu, actions.
Fonctions : recherche, filtres, tri, invitation individuelle ou groupée, import CSV, prévisualisation des destinataires, détection des doublons, correction d'adresse avant envoi, renvoi, révocation, relance des invitations valides non acceptées, historique, export autorisé.
Ne jamais confondre invitation, compte, inscription, autorisation d'accès et envoi d'e-mail.
Invitation le jour de la formation (« invitation express ») : depuis la fiche session, sur téléphone, en moins d'une minute par personne, pour un participant absent de la liste ou dont l'adresse était fausse. Saisie minimale : prénom, nom, e-mail, entreprise (préremplie en intra, choisie dans la liste des entreprises de la session en inter). Pas d'aperçu de l'e-mail, mais un seul écran de confirmation qui affiche l'adresse en grand pour repérer une faute de frappe, puis envoi immédiat via la fonction d'envoi centrale (EMAIL_MODE respecté). Rattachement automatique à la session du jour, renvoi ou correction d'adresse en un clic si le mail n'arrive pas. Le lien reste valable au moins jusqu'à la fin du dernier créneau (durée configurable, fuseau Europe/Paris). Ajout de plusieurs personnes possible, détection des doublons avec la liste existante, alerte si la capacité de la session est dépassée. Chaque invitation express est marquée comme telle dans l'historique et signalée sur le tableau de bord admin comme « à régulariser » : convention ou avenant, émargement, positionnement non réalisé, financement.
Import CSV : modèle téléchargeable, validation des colonnes, erreurs ligne par ligne, prévisualisation, aucun envoi automatique à l'import, reprise après échec partiel. Exports CSV protégés contre l'injection de formules (=, +, -, @ en début de cellule).

### 8. Processus d'invitation
Parcours : rôle → destinataire → droits → aperçu de l'e-mail → confirmation → lien sécurisé → vérification d'identité → activation ou connexion au compte existant → arrivée dans le bon espace → statut mis à jour côté admin. S'appuyer sur Supabase Auth quand c'est adapté.
Cas à traiter : nouveau compte · compte existant · compte déjà inscrit ailleurs · multi-rôles autorisés · adresse erronée · invitation expirée · révoquée · lien déjà utilisé · panne temporaire du prestataire · double clic · acceptation sur téléphone · utilisateur connecté avec une autre adresse · invitation envoyée le jour même, pendant la formation (activation en quelques minutes, sans attente d'un traitement planifié).
Sécurité : aucun mot de passe transmis ; lien temporaire à usage unique, durée configurable et documentée ; anciens liens invalidés au renouvellement ; destinataire et périmètre vérifiés côté serveur ; validations concurrentes impossibles ; jetons stockés hachés et jamais journalisés ; invitation consommée par une action explicite (POST), pas à l'ouverture du lien, car les scanners de messagerie suivent les liens ; limitation des envois ; aucune révélation publique de l'existence d'un compte ; redirections limitées à une liste blanche.
E-mails : identifier le prestataire actuel ; vérifier domaine, expéditeur, SPF, DKIM, DMARC en lecture seule (pas de modification DNS) ; envoi idempotent avec reprises ; signature des webhooks vérifiée ; « livré » affiché seulement sur preuve du prestataire ; pas de suivi d'ouverture par défaut.

### 9. Modèles d'e-mails
HTML responsive + version texte, charte Laure Olivié. Modèles : invitation formateur · invitation apprenant · confirmation d'activation · affectation à une mission · convocation · modification de session · rappel avant formation · questionnaire de positionnement · questionnaire de satisfaction · document disponible · relance dossier incomplet · renouvellement d'accès · annulation de session.
Exemple formateur — Objet : Votre accès à l'espace formateur Laure Olivié. « Bonjour [Prénom], votre espace formateur OFC Création d'Entreprise est prêt. Vous pourrez consulter vos prochaines interventions, compléter votre dossier, accéder aux supports pédagogiques et suivre vos sessions. » Bouton : Activer mon espace formateur. « Ce lien personnel est valable jusqu'au [date et heure]. Pour toute difficulté : contact@laureolivie.fr — Laure Olivié, OFC Création d'Entreprise. »
Exemple apprenant — Objet : Votre accès à la formation [Intitulé]. « Bonjour [Prénom], votre espace personnel est disponible. Formation, date, horaires, lieu. Vous y retrouverez votre programme, vos informations pratiques et vos ressources pédagogiques. » Bouton : Accéder à ma formation. Même pied de message.
Pied de chaque e-mail : raison sociale, mention Qualiopi, adresse, SIRET et NDA lus dans un paramétrage unique de l'organisme (jamais codés en dur dans les modèles, l'adresse ayant déjà changé).
Données issues de la base uniquement ; champ vide = ligne masquée ; aucune variable non remplacée ne doit pouvoir partir (test bloquant) ; aperçu et envoi de test vers une adresse autorisée.

### 10. Espace formateur
Accueil « Bonjour [Prénom] » : prochaine intervention et actions prioritaires.
Menu : Mon tableau de bord · Mes missions · Mon calendrier · Mes sessions · Mes supports · Mes évaluations · Mes documents · Mon profil · Assistance.
Tableau de bord : prochaine formation, sessions du mois, missions à confirmer, documents à compléter, évaluations à renseigner, sessions à clôturer, messages administratifs.
Dossier formateur (existant conservé et amélioré) : identité, coordonnées, statut, spécialités, compétences, CV, expériences, justificatifs, NDA si applicable, RC Pro si demandée, documents de vigilance si applicables, contrats de sous-traitance, charte formateur et version acceptée, actualisation des compétences, formations suivies, échéances.
Statuts documentaires : À fournir · Déposé · En attente de vérification · Validé · À corriger (motif obligatoire) · Expiré · Non applicable. Pièces exigées selon la situation de l'intervenant.
Mission : intitulé, entreprise, adresse, date, horaires, contact, participants, programme, objectifs, prérequis, supports, consignes, référent pédagogique.
Avant : positionnement autorisé, besoins, adaptations, supports, confirmation de préparation. Pendant : liste des participants, invitation express d'un participant présent mais non inscrit (uniquement si l'administratrice a accordé ce droit pour la session, seulement pendant les dates de la session, et l'administratrice est notifiée de chaque ajout), présences par créneau, absence ou retard, exercices, évaluations, signalement. Après : bilan formateur, objectifs atteints, documents, difficultés, amélioration, transmission pour clôture.
Le formateur ne peut jamais signer à la place d'un participant.

### 11. Espace apprenant
Interface très simple : l'apprenant comprend en un coup d'œil ce qu'il doit faire.
Accueil « Bonjour [Prénom] » : prochaine formation, date et horaires, adresse, formateur, prochaine action.
Menu : Accueil · Mes formations · Mes supports · Mes exercices · Mes questionnaires · Mes documents · Mon profil · Besoin d'aide.
Chaque formation en 3 étapes. Avant : programme, convocation, infos pratiques, positionnement, prérequis matériels, besoin d'adaptation via un canal confidentiel. Pendant : supports, exercices, ressources, prompts autorisés, émargement si disponible, évaluations. Après : téléchargement des supports, guides, résultats, satisfaction, attestation une fois validée, ressources complémentaires, réclamation.
Ressources IA BTP classées par usage : devis et chiffrage, appels d'offres, analyse DCE, CCTP et CCAP, mémoire technique, CR de chantier, planning, PPSPS, DOE, maîtrise d'œuvre, fonctions administratives, agents IA, bibliothèque de prompts. Recherche, filtres, aperçu, téléchargement, favoris si pertinent, reprise de la dernière consultation. Contenus autorisés uniquement.
Progression pédagogique, actions administratives et présences restent séparées : une connexion ou une consultation ne prouve ni la présence ni l'acquisition.

### 12. Sessions
Création depuis une formation : formation, entreprise ou partenaire, intra/inter, dates et créneaux, durée réelle, lieu, formateur principal, co-intervenants, référent pédagogique, capacité, participants, documents, supports, questionnaires.
Fiche session à onglets : Synthèse · Participants · Formateurs · Invitations · Documents · Émargements · Évaluations · Satisfaction · Qualiopi · Historique.
Actions groupées : importer les participants, affecter le formateur, inviter, inviter le jour même (invitation express, bouton visible en tête de fiche pendant les dates de la session), convoquer, relancer, ouvrir les supports, préparer les attestations, vérifier le dossier, clôturer.
Gérer reports, annulations, remplacements et changements d'horaires, avec historique.

### 13. Qualiopi — référentiel en vigueur
Textes à lire sur Légifrance avant de coder quoi que ce soit : Code du travail L. 6316-1 et R. 6316-1 · décret n° 2019-565 du 6 juin 2019 · décret n° 2026-728 du 1er août 2026 (JO du 4 août 2026, applicable au 1er novembre 2026) · arrêté du 6 juin 2019 consolidé · arrêté du 28 octobre 2026 (modalités d'audit) · guide de lecture du ministère du Travail, version de novembre 2026 ou plus récente.
https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054608509
https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055041105
https://travail-emploi.gouv.fr/

Cadre : 7 critères, 33 indicateurs. L'indicateur 33 concerne les CFA : non applicable aux actions de formation continue d'OFC (justification à enregistrer).
Référentiel stocké en base et versionné (pas codé en dur). Pour chaque indicateur : numéro, critère, libellé officiel copié du texte, version, date d'application, applicabilité, justification de non-applicabilité, responsable, preuves, documents, date de vérification, échéance, commentaire, action corrective, historique.
Statuts de préparation : À examiner · Non applicable · Preuve manquante · Preuve disponible · À actualiser · Vérifié en interne · Action corrective en cours. Aucun statut de conformité définitive attribué automatiquement.
Priorités : 1-2 (information, résultats) · 4-8 (besoins, objectifs, adaptation, positionnement) · 9-12 (accueil, accompagnement, évaluation, engagement) · 17-19 (moyens, coordination, ressources) · 21-22 (compétences) · 23-26 (veilles, handicap) · 27 (sous-traitance) · 30-32 (appréciations, réclamations, amélioration). Ces numéros sont à recontrôler dans le décret de 2026 : s'ils diffèrent, le texte officiel prime.
Référent pédagogique : permettre d'en désigner un par formation et de tracer la coordination. Le numéro de l'indicateur concerné et tout seuil qui le déclenche sont à relever dans le décret et l'arrêté du 28 octobre 2026 ; sans source vérifiée, aucun seuil automatique.
Sous-traitants (indicateur 27) : missions, contrat et version, engagements qualité, compétences vérifiées, justificatifs, contrôles, évaluations des prestations, écarts et actions correctives, dernière vérification. Distinguer preuves de l'organisme, du formateur et de la session.

### 14. Dossier qualité par session
Avant : analyse du besoin, programme et version, objectifs, prérequis, positionnement, convention, convocation, affectation formateur, adaptations, ressources. Pendant : présences par créneau, émargements, exercices, évaluations, adaptations réalisées, incidents. Après : évaluation des acquis, bilan formateur, satisfaction, autres parties prenantes, attestations, réclamations, actions d'amélioration.
Par pièce : origine, auteur, date, version, statut, validateur, périmètre d'accès.
Export d'audit sécurisé et structuré, avec index. Jamais de preuve fictive, d'antidatage, de document vide compté comme preuve ; la présence d'un fichier ne vaut pas qualité du contenu.

### 15. Automatisations
Inventorier l'existant avant d'en créer. Paramétrage centralisé.
Déclencheurs : création de session, affectation formateur, invitation apprenant, invitation non acceptée, document manquant ou proche de l'échéance, approche de la formation, fin du dernier créneau, questionnaire non complété, évaluation manquante, session à clôturer.
Calendrier par défaut (modifiable, choix d'organisation et non obligation Qualiopi) : J-7 infos pratiques · J-3 relance positionnement · J-1 rappel · Jour J ressources · J+1 satisfaction · J+7 relance · J+30 évaluation à froid si activée.
Activation/désactivation, aperçu, historique, mode simulation, plafond de relances, déduplication, fuseau Europe/Paris, annulation des envois devenus obsolètes, recalcul en cas de report, aucun rattrapage des étapes déjà passées pour un participant ajouté tardivement (une invitation express le jour J ne déclenche ni le J-7 ni le J-3, mais reçoit les étapes à venir), arrêt dès réponse, reprise contrôlée après erreur.

### 16. UX/UI
Cohérent avec laureolivie.fr : fond blanc, bleu électrique et bleu marine existants, gris clair, bordures discrètes, ombres légères, icônes Lucide, typographie et variables existantes. Pas de dégradés inutiles, d'animations envahissantes ni de surcharge de cartes.
Composants partagés : en-tête de page, carte statistique, tableau filtrable, recherche, badge de statut, formulaire d'invitation, sélecteurs de session et de formation, confirmation, succès, erreur, état vide, chargement, checklist, historique chronologique.
Principes : une action principale par écran, champs préremplis, formulaires courts, erreurs au niveau du champ, saisie conservée après erreur, retour clair après chaque action, annulation possible, confirmation des actions sensibles, libellés simples, aucun terme technique Supabase.
Largeurs testées : 360, 390, 768, 1024, 1280, 1440, 1920 px ; tableaux en cartes sur mobile.
Accessibilité WCAG 2.2 AA : clavier, focus visible, contrastes, libellés associés, messages lus par les lecteurs d'écran, couleur jamais seule porteuse d'information, prefers-reduced-motion, focus piégé dans les modales.

### 17. Sécurité et RGPD
Authentification : contrôle serveur des identités et droits, sessions vérifiées, déconnexion, révocation des comptes suspendus, MFA administrateur préparée (avec procédure de récupération avant obligation), protection anti-abus des formulaires sensibles, cookies sécurisés, redirections post-connexion contrôlées.
Supabase : RLS sur toutes les tables exposées, vérifiée séparément en lecture, création, modification, suppression ; fonctions SQL (SECURITY DEFINER, search_path) et vues contrôlées ; stockage vérifié ; clé service_role jamais côté navigateur ; chaque createAdminClient précédé d'un contrôle d'autorisation métier ; isolation des personnes, entreprises, sessions et documents ; tests de permissions avec identités fictives.
Documents : stockage privé, URL signées à courte durée, validation serveur du format et de la taille, noms de fichiers générés, droits vérifiés à chaque téléchargement, aucune indexation publique.
Next.js : Server Actions et Route Handlers audités, contrôle des droits au plus près de l'accès aux données (pas seulement middleware ou layout), aucun cache partagé de contenu personnalisé, données minimales transmises aux composants clients, validation des entrées, en-têtes de sécurité, CSP d'abord en Report-Only puis durcie, aucun secret dans les messages d'erreur.
RGPD (art. 5, 6, 9, 13, 15 à 22, 25, 28, 30, 32 selon applicabilité) : minimisation, information, finalités documentées, durées de conservation paramétrables et justifiées, gestion des demandes de droits, archivage et suppression contrôlés, traçabilité, revue des habilitations, sous-traitants techniques et lieux d'hébergement identifiés. Aucun diagnostic médical dans les formulaires ordinaires : canal confidentiel pour les adaptations. Aucune suppression automatique de pièces soumises à conservation obligatoire.
Journal d'activité : invitations, changements de rôle, affectations, suspensions, réactivations, validations documentaires, modifications sensibles, exports, clôtures. Données personnelles minimales ; jamais de mot de passe, de jeton ou de document complet.

### 18. Performances et code
Server Components quand c'est pertinent, JavaScript client limité, pagination serveur, colonnes sélectionnées, index justifiés par des requêtes réelles (EXPLAIN hors production), modules lourds chargés à la demande, types et statuts métier centralisés, TypeScript strict, pas de any sans raison, erreurs toujours gérées et jamais masquées par des données fictives, choix d'architecture documentés. Mesure avant/après obligatoire pour annoncer un gain.

### 19. Recette
Jeu de données fictif : 1 administratrice, 2 formateurs indépendants, 2 entreprises, 2 sessions, plusieurs apprenants dont 1 inscrit à deux formations, 1 compte suspendu, 1 invitation expirée, 1 révoquée, 1 dossier incomplet, plus de 100 invitations pour le test de pagination.
Scénarios :
01 L'administratrice garde son accès · 02 elle invite un formateur · 03 un seul e-mail préparé · 04 le formateur active son espace · 05 il complète son dossier · 06 il ne voit que ses missions · 07 il n'a aucun droit administratif général · 08 il ne voit pas le dossier d'un autre formateur · 09 création de session · 10 affectation du formateur · 11 import de plusieurs apprenants · 12 aperçu des invitations · 13 envoi simulé confirmé · 14 un accès par apprenant · 15 un compte existant garde ses formations · 16 invitation expirée traitée · 17 invitation révoquée inutilisable · 18 double clic sans doublon · 19 échec d'envoi visible et récupérable · 20 ressources conformes aux habilitations · 21 suspension effective · 22 exports réservés aux personnes autorisées · 23 émargement rattaché au bon créneau · 24 relances arrêtées après réponse · 25 session reportée sans ancien rappel · 26 preuves Qualiopi bien rattachées · 27 compteurs exacts · 28 listes fonctionnelles au-delà de 100 invitations · 29 usage confortable sur téléphone · 30 pages publiques intactes · 31 le jour de la formation, l'administratrice invite depuis son téléphone un participant non prévu, qui active son accès et voit la session du jour ; côté application (hors délai de livraison du prestataire d'e-mail, non mesurable en simulation), le parcours se fait en moins de 5 minutes · 32 un formateur sans droit accordé ne voit pas le bouton d'invitation express, et l'action est refusée côté serveur, y compris hors des dates de la session · 33 l'invitation express apparaît dans l'historique et dans les priorités « à régulariser ».
Réutiliser test:auth-access, test:invitation-secure, test:lms-automation après lecture de leur contenu ; les adapter sans retirer aucune protection existante.

### 20. Lots
0 Audit · 1 Accès et permissions · 2 Invitations et e-mails · 3 Administration (tableau de bord, menu, utilisateurs, entreprises, sessions, actions groupées) · 4 Espace formateur · 5 Espace apprenant · 6 Qualiopi (référentiel versionné, preuves, sous-traitants, réclamations, amélioration continue, exports) · 7 Automatisations, performances, accessibilité, tests complets, documentation.

### 21. Livrable final (fin du lot 7)
Dans docs/refonte/ : synthèse de l'audit · défauts confirmés · corrections réalisées · fichiers modifiés · organisation des espaces · matrice rôles × permissions · fonctionnement des invitations · automatisations · migrations et procédure de retour arrière · procédure de sauvegarde · couverture Qualiopi par indicateur · points réglementaires à vérifier · mesures de sécurité · résultats réels des tests · tests non exécutés et raisons · configuration externe restante · mise en production progressive · guides administratrice, formateur et apprenant.
Statuts : Terminé et testé / Terminé, vérification externe nécessaire / Partiel / Non réalisé / Bloqué (justification).
Le rapport ne déclare jamais la plateforme « conforme Qualiopi », « conforme RGPD » ou « entièrement sécurisée » : ce sont des constats qui dépendent aussi de l'organisation, pas seulement du logiciel.
