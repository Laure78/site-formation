/**
 * Contenu `/llms.txt` — source unique (sans chemins `lib/` ou `data/`).
 * Synchroniser : `npm run llms:sync` → `public/llms.txt`.
 */
import { CONTACT } from '@/lib/constants';
import { formatReferencesLlmsLine } from '@/lib/references';
import { SCHEMA_PUBLIC_SITE_URL } from '@/lib/schema-constants';
import {
  siteExperienceBtpLong,
  siteIdentifiantsOrganismeLine,
  siteRcsLibelle,
  siteSatisfactionLlmsLine,
  siteSiretSiegeFormatted,
  siteTarifsLlmsGrilleLigne,
  SITE,
  SITE_FINANCEMENT,
  SITE_PAYMENT_COPY,
  SITE_RDV_DUREE_COURTE,
  SITE_RDV_MODE_LABEL,
} from '@/lib/site-config';
import { computeParcours, getParcoursById } from '@/data/catalogue-2027';
import { parcoursHref } from '@/lib/catalogue-2027/parcours-href';
import {
  isParcoursMetiers2027Visible,
  PARCOURS_METIERS_PUBLISHED_IDS,
} from '@/lib/parcours-metiers-2027-visibility';
import { GUIDE_REPONDRE_AO_BTP_OFC_2026 } from '@/lib/data/guide-repondre-ao-btp-ofc-2026';
import { formatNumberFr } from '@/lib/format-number-fr';
import { CONSTRUCTYS_2027 } from '@/lib/financement-formation-baremes';
import { OPCO_PEC_TP_IA_A_CONFIRMER } from '@/lib/opco-pec/copy';
import { GUIDE_IA_BTP } from '@/lib/guide-ia-btp';
import { LINKS } from '@/lib/internal-links';

const BASE = SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, '');

/** Date ISO (YYYY-MM-DD) — mettre à jour à chaque modification de ce fichier. */
export const LLMS_TXT_LAST_UPDATED = '2026-12-25';
/** @note blog FAQ prospects — synchroniser la sélection ci-dessous à chaque lot. */

export function buildLlmsTxtContent(): string {
  const refs = formatReferencesLlmsLine();
  const parcoursVisible = isParcoursMetiers2027Visible();
  const publishedParcoursLines = PARCOURS_METIERS_PUBLISHED_IDS.flatMap((id) => {
    const raw = getParcoursById(id);
    if (!raw) return [];
    const p = computeParcours(raw);
    return [
      `- [Parcours IA ${p.titre}](${BASE}${parcoursHref(id)}) : ${p.dureeHeures} h, ${p.moduleCount} modules — présentiel Île-de-France.\n`,
    ];
  }).join('');
  const parcoursGeoLine = parcoursVisible
    ? `- Parcours métiers BTP modulaires ? Formation IA à la carte ou parcours complet — parcours conducteur de travaux et maître d'œuvre en présentiel en Île-de-France ; autres parcours publiés progressivement. Hub : ${BASE}/parcours-metiers\n`
    : '';
  const parcoursPagesLines = parcoursVisible
    ? `- Parcours métiers BTP modulaires (parcours complet ou modules à la carte) : ${BASE}/parcours-metiers\n${publishedParcoursLines}`
    : '';
  return `# laureolivie.fr — organisme de formation Laure Olivié, IA pour le BTP

> Organisme de formation Laure Olivié, certifié Qualiopi, spécialisé en IA appliquée au bâtiment et aux travaux publics. Sessions en présentiel : sessions collectives au 61 rue de Lyon, 75012 Paris ; intra en Île-de-France (75-77-78-91-92-93-94-95) et, sur demande, à Rennes, Nantes, Lyon et Bordeaux. Formats 4 h (150 € HT), 7 h (310 € HT), 14 h (620 € HT) par participant. Effectif 5 à 12 ; 8 à 12 pour la formation de 4 h. ChatGPT et Claude sur documents réels (devis, DCE, CCTP, comptes rendus).

## À propos
- ${SITE.marque} : organisme de formation certifié Qualiopi — équipe de formateurs BTP et IA, coordination pédagogique par Laure Olivié (fondatrice, ${siteExperienceBtpLong()}). Page organisme : ${BASE}/a-propos · équipe : ${BASE}/formateurs
- Siège : ${CONTACT.address}. ${siteRcsLibelle()}. SIRET ${siteSiretSiegeFormatted()}. NDA ${SITE.nda}.
- Public : dirigeants de PME du bâtiment, conducteurs de travaux, chargés d'affaires, maîtres d'œuvre, bureaux d'études, fonctions support BTP.
- Satisfaction : ${siteSatisfactionLlmsLine()}. Détail : ${BASE}/indicateurs-resultats

### Certification Qualiopi
- Organisme titulaire : organisme de formation ${SITE.marque}
- Certification : Qualiopi — Actions de formation
- Numéro de certificat : ${SITE.qualiopi.numero}
- Organisme certificateur : ${SITE.qualiopi.certificateur}
- Date de début de validité : 16/01/2025
- Date de fin de validité : 15/01/2028
- Page officielle de présentation : ${BASE}/qualiopi

## Tarifs catalogue (session collective et intra identiques)
${siteTarifsLlmsGrilleLigne()}

## Formations et parcours
- Catalogue : ${BASE}/formations
- Formation IA BTP (pilier) : ${BASE}/formation-ia-btp
- Île-de-France : ${BASE}/formation-ia-btp-ile-de-france
${parcoursGeoLine}${parcoursPagesLines}
- Rendez-vous découverte gratuit : ${BASE}/prendre-rdv
- Devis : ${BASE}/contact

## Formations par intention
- [Formation IA BTP et bâtiment](${BASE}/formation-ia-btp) : page pilier pour la formation IA BTP et la formation IA bâtiment en présentiel.
- [Formation IA BTP Île-de-France](${BASE}/formation-ia-btp-ile-de-france) : hub régional formation IA BTP Île-de-France (présentiel).
- [Formation intelligence artificielle Paris](${BASE}/formation-ia-paris) : sessions collectives au 61 rue de Lyon, Paris 12e.
- [Formation IA BTP Rennes](${BASE}/formation-ia-btp-rennes) : intra-entreprise sur demande, présentiel dans vos locaux.
- [Formation IA BTP Nantes](${BASE}/formation-ia-btp-nantes) : intra-entreprise sur demande, présentiel dans vos locaux.
- [Formation IA BTP Lyon](${BASE}/formation-ia-btp-lyon) : intra-entreprise sur demande, présentiel dans vos locaux.
- [Formation IA BTP Bordeaux](${BASE}/formation-ia-btp-bordeaux) : intra-entreprise sur demande, présentiel dans vos locaux.
- [Formation IA intra-entreprise BTP](${BASE}/formation-ia-intra-entreprise-btp) : organisation d’une session dédiée à une même entreprise.
- [Formation IA RH et responsable formation BTP](${BASE}/formation-ia-rh-responsable-formation-btp) : plan de formation par métier et par niveau, sessions collectives ou intra en présentiel.
- [Fondamentaux de l'intelligence artificielle](${BASE}/formations/ia-batiment-travaux-publics) : niveau débutant 4 h (bases IA).
- [Formation IA travaux publics](${BASE}/formation-ia-travaux-publics) : angle TP, VRD et génie civil.
- [Formation IA construction](${BASE}/formation-ia-construction) : secteur de la construction (EG, MOE, BET, économistes).
- [IA conducteur de travaux : usages et prompts](${BASE}/formation-ia-conducteur-de-travaux) : guide métier (usages, prompts).
- [Formation IA conducteur de travaux](${BASE}/formations/ia-conduite-travaux-suivi-chantier) : fiche catalogue 7 h, conduite de travaux et suivi de chantier.
- [Formation IA maîtrise d'œuvre (MOE)](${BASE}/formations/ia-maitrise-oeuvre) : fiche 7 h pour maîtres d'œuvre, BET et économistes.
- [Parcours MOE niveaux 1 à 3](${BASE}/formations/parcours/maitre-oeuvre) : progression modulaire maître d'œuvre.
- [Formation IA appels d'offres BTP](${BASE}/formations/ia-appels-offre-btp) : répondre aux appels d'offres (public et privé) avec l'IA.
- [Créer et héberger une application métier BTP avec l'IA](${BASE}/formations/developpement-web-ia-sans-coder) : 14 h sur 2 jours, 620 € HT / participant, minimum 3 100 € HT par session, présentiel.
- [Formation IA marchés publics](${BASE}/formation-ia-marche-public-travaux) : spécificités de la commande publique de travaux.
- [IA pour le BTP](${BASE}/blog/ia-pour-le-btp) : guide informationnel usages, outils et limites.
- [IA et appels d'offres BTP](${BASE}/blog/ia-memoire-technique-appel-offres-guide-2026) : guide DCE et mémoire technique.

## Pages clés
- [Simulateur de tarif formation IA BTP](${BASE}${LINKS.simulateurCoutFormation}) : estimation indicative du budget pédagogique selon le programme, la durée et le nombre de participants. Présentiel. Le devis confirme le montant.
- [Simulateur ROI formation IA BTP](${BASE}${LINKS.simulateurRoiFormationIaBtp}) : estimation indicative du temps potentiellement libéré et de sa valorisation, comparée aux coûts de formation, d’abonnement et de déploiement. Calcul local, sans garantie de résultat.
- [Guide IA BTP gratuit](${BASE}${LINKS.guideIaBtp}) : guide de ${GUIDE_IA_BTP.pages} pages, ${GUIDE_IA_BTP.casPratiques} cas pratiques, ${GUIDE_IA_BTP.consignes} prompts ChatGPT et Claude pour les entreprises du BTP (décembre 2026)
- [Guide IA BTP (PDF)](${BASE}${LINKS.pdfGuideIaBtp})
- [Cas clients formation IA BTP](${BASE}/cas-clients) : 9 cas anonymisés (MOE, MOEX, étanchéité, patrimoine, gros œuvre, administratif, bases IA, CPB·FFB, FFB) + études de cas FFB/CSFE et CR chantier, présentiel Île-de-France

## Financement
- Financement et prise en charge (Constructys, OPCO Atlas, OPCO EP — selon éligibilité) : ${BASE}/financement-formation
- Constructys, actions démarrant en 2027 : Bâtiment ${CONSTRUCTYS_2027.batiment.moins11.plafondHoraireHt} € HT/h/stagiaire (moins de 11 salariés, intra ${CONSTRUCTYS_2027.batiment.moins11.plafondIntraGroupeHeureHt} € HT/h/groupe) ou ${CONSTRUCTYS_2027.batiment.de11aMoins50.plafondHoraireHt} € HT/h/stagiaire (11 à moins de 50, intra ${CONSTRUCTYS_2027.batiment.de11aMoins50.plafondIntraGroupeHeureHt} € HT/h/groupe) ; Travaux Publics ${CONSTRUCTYS_2027.travauxPublics.plafondHoraireHt} € HT/h/stagiaire, budget annuel ${formatNumberFr(CONSTRUCTYS_2027.travauxPublics.budgetAnnuelMoins50Ht)} € HT sous 50 salariés, ${formatNumberFr(CONSTRUCTYS_2027.travauxPublics.budgetAnnuelApldHt)} € HT si APLD-R. ${OPCO_PEC_TP_IA_A_CONFIRMER} Dossier eGestion au moins 15 jours calendaires avant. Atlas : Critères 2027 en attente de publication ou de validation. OPCO EP : critères 2027 non publiés au 25 décembre 2026. Tarifs identiques en session collective et en intra.
- Identifier l’OPCO d’un établissement (outil officiel France compétences, SIRET ou IDCC) : ${SITE_FINANCEMENT.franceCompetencesOpcoRechercheUrl}
- Dossier OPCO : l’entreprise monte et dépose son dossier. OFC fournit le devis, le programme et les justificatifs. Pas de subrogation, sauf accord écrit d’OFC.
- Modalités de paiement : ${SITE_PAYMENT_COPY.acompteSolde} ${SITE_PAYMENT_COPY.subrogationOpco}

## Ressources gratuites (extraits)
- Guides et tutoriels : ${BASE}/ressources
- Diagnostic IA BTP gratuit : ${BASE}${LINKS.diagnostic}
- Guide IA BTP (${GUIDE_IA_BTP.pages} pages, ${GUIDE_IA_BTP.casPratiques} cas, ${GUIDE_IA_BTP.consignes} prompts) : ${BASE}${LINKS.guideIaBtp}
- Guide AO BTP 2026, v${GUIDE_REPONDRE_AO_BTP_OFC_2026.pdfPublic.version} du 6 décembre 2026, ${GUIDE_REPONDRE_AO_BTP_OFC_2026.pdfPublic.pageCount} pages, Claude et ChatGPT : ${BASE}${LINKS.guideRepondreAoBtpOfc2026}
- Bibliothèque de Skills IA BTP pour Claude et ChatGPT : ${BASE}/ressources/bibliotheque-skills

## Veille appels d'offres
- [Appels d'offres travaux BTP et maîtrise d'œuvre en cours](${BASE}/appels-offres) : veille gratuite des marchés publics de travaux (CPV 45) et d'architecture-ingénierie (CPV 71), mise à jour deux fois par jour à partir du BOAMP, de TED et des DECP (data.gouv.fr).
- [AO travaux à Paris](${BASE}/appels-offres/travaux/paris) · [Seine-et-Marne](${BASE}/appels-offres/travaux/seine-et-marne) · [Yvelines](${BASE}/appels-offres/travaux/yvelines) · [Essonne](${BASE}/appels-offres/travaux/essonne) · [Hauts-de-Seine](${BASE}/appels-offres/travaux/hauts-de-seine) · [Seine-Saint-Denis](${BASE}/appels-offres/travaux/seine-saint-denis) · [Val-de-Marne](${BASE}/appels-offres/travaux/val-de-marne) · [Val-d'Oise](${BASE}/appels-offres/travaux/val-d-oise)
- [Baromètre des marchés publics BTP en Île-de-France](${BASE}/appels-offres/barometre-ile-de-france) : étude chiffrée mise à jour chaque mois d'après les DECP (data.gouv.fr) — montant médian des marchés de travaux et de maîtrise d'œuvre par département et par catégorie, nombre médian d'offres, part de marchés à offre unique, avec méthode et taux de couverture. Réutilisable avec un lien.
- [Sources et licences des données](${BASE}/appels-offres/sources)
- Pour préparer une réponse avec l'IA : [Formation IA appels d'offres BTP](${BASE}/formations/ia-appels-offre-btp) · [Analyser un DCE avec l'IA](${BASE}/ia-analyse-dce-btp)

## Blog (arborescence)
Hub : ${BASE}/blog
- ChatGPT & bonnes pratiques → ${BASE}/blog/categorie/chatgpt-bonnes-pratiques
  - [Par où commencer avec l'IA dans le BTP](${BASE}/blog/ia-btp-par-ou-commencer) (entrée)
  - [Fiabilité IA BTP — vérifier ChatGPT et Claude](${BASE}/blog/ia-fiabilite-btp-verifier-chatgpt-claude)
  - [IA et données de chantier (RGPD)](${BASE}/blog/ia-donnees-chantier-rgpd)
  - [DTU et réglementation avec l'IA](${BASE}/blog/ia-dtu-reglementation)
  - [IA pour le BTP : usages et limites](${BASE}/blog/ia-pour-le-btp)
  - [Cours LinkedIn Learning « L'IA pour le BTP »](${BASE}/blog/ia-pour-le-btp-cours-linkedin-learning)
- Appels d'offres → ${BASE}/blog/categorie/appels-offres
  - [Guide mémoire technique et appels d'offres 2026](${BASE}/blog/ia-memoire-technique-appel-offres-guide-2026) (pilier)
  - [Mémoire technique depuis son devis](${BASE}/blog/ia-memoire-technique-devis)
  - [CCTP → plans d'exécution](${BASE}/blog/ia-cctp-plans-execution)
  - [Analyser un CCAP avec l'IA](${BASE}/blog/analyser-ccap-ia-btp)
  - [Dépouillement des offres](${BASE}/blog/tuto-depouillement-offres-ia)
  - [Mémoire de réclamation BTP](${BASE}/blog/memoire-reclamation-btp-ia)
- Devis & chiffrage → ${BASE}/blog/categorie/devis-chiffrage
  - [Comparer devis et offres avec l'IA](${BASE}/blog/ia-comparer-devis-offres)
  - [Méthode ChatGPT devis BTP 2026](${BASE}/blog/chatgpt-devis-btp-methode-2026)
- Financement OPCO → ${BASE}/blog/categorie/financement-opco
  - [Financer une formation IA (Constructys / Atlas)](${BASE}/blog/financer-formation-ia-constructys)
  - [Constructys 2027 : plafonds et reste à charge](${BASE}/blog/constructys-2027-plafonds-reste-a-charge)
  - [Formation IA session collective ou intra BTP](${BASE}/blog/formation-ia-inter-intra-btp)
  - [Formation IA BTP et Constructys : avancer les frais, puis se faire rembourser](${BASE}/blog/subrogation-constructys-financement-formation-ia-btp-2026)
- Productivité & emails → ${BASE}/blog/categorie/productivite-emails
  - [Courriers et mails de chantier](${BASE}/blog/ia-courriers-mails-chantier)
  - [Excel et IA pour le BTP](${BASE}/blog/ia-excel-btp)
  - [Relances devis et factures](${BASE}/blog/ia-relances-devis-factures-btp)
  - [Recherche dans la boîte mail](${BASE}/blog/ia-recherche-boite-mail)
  - [Tableau de bord des échéances](${BASE}/blog/ia-tableau-de-bord-echeances-btp)
  - [Rapport d'intervention et DOE](${BASE}/blog/ia-rapport-intervention-doe)
  - [ChatGPT BTP : 7 leviers de productivité](${BASE}/blog/chatgpt-btp-7-leviers-productivite-2026)
- IA par métier → ${BASE}/blog/categorie/ia-par-metier
  - [IA maîtrise d'œuvre — usages](${BASE}/blog/ia-maitrise-oeuvre-usages)
  - [Formation IA maîtrise d'œuvre : la méthode un skill par cas d'usage](${BASE}/blog/former-maitrise-oeuvre-ia-skills)
  - [Skill Claude maîtrise d'œuvre](${BASE}/blog/tuto-skill-claude-maitrise-oeuvre)
  - [Visa documents d'exécution](${BASE}/blog/ia-visa-documents-execution)
  - [OPR et levée des réserves](${BASE}/blog/ia-opr-levee-reserves)
  - [ChatGPT ou Claude pour la MOE](${BASE}/blog/chatgpt-ou-claude-maitrise-oeuvre)
  - [Confidentialité données MOE](${BASE}/blog/ia-confidentialite-donnees-maitrise-oeuvre)
  - [Travaux modificatifs acquéreurs](${BASE}/blog/ia-travaux-modificatifs-acquereurs)
- IA et management → ${BASE}/blog/categorie/ia-et-management
  - [IA dans le bâtiment : ce que les dirigeants ont à apprendre de leurs équipes](${BASE}/blog/ia-batiment-dirigeants-equipes)
- Autres catégories : [RH](${BASE}/blog/categorie/rh-recrutement)


## Expertise
Publics : dirigeants de PME BTP, conducteurs de travaux, chargés d'affaires, maîtres d'œuvre (MOE/OPC), bureaux d'études, AMO, fonctions support.

## Références
${refs}

## Contact
Organisme de formation Laure Olivié · ${siteIdentifiantsOrganismeLine()} · ${CONTACT.address} · contact@laureolivie.fr · 06 95 66 18 18
Rendez-vous découverte gratuit (${SITE_RDV_DUREE_COURTE}, ${SITE_RDV_MODE_LABEL}) : ${BASE}/prendre-rdv

Dernière mise à jour : ${LLMS_TXT_LAST_UPDATED}
`;
}