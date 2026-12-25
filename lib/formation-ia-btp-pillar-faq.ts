import type { FAQItem } from '@/lib/faq';
import { getCatalogueFormationsCount } from '@/lib/formations-catalogue-display';
import { isFormationCataloguePublished } from '@/lib/formation-catalogue-visibility';
import { LINKS } from '@/lib/internal-links';
import { MARQUE_COMMERCIALE } from '@/lib/marque-identite';
import { MENTIONS_TVA_REGIMES_COURT } from '@/lib/tarifs-sessions';
import {
  libelleTarifParticipantCatalogue,
  TARIF_PARTICIPANT_NIV01_HT,
  TARIF_PARTICIPANT_NIV02_HT,
  TARIF_PARTICIPANT_NIV10_14H_HT,
} from '@/lib/tarifs-catalogue-participant';
import { formatNoteSatisfactionAffichageComplet } from '@/lib/data/indicateurs-resultats';
import { ORGANISME_FORMATION_QUALIOPI } from '@/lib/marque-identite';

/** FAQ — page pilier /formation-ia-btp (alignée JSON-LD FAQPage) */
export function getFaqFormationIaBtpPillar(at: Date = new Date()): FAQItem[] {
  const count = getCatalogueFormationsCount(at);
  const includeNiv03 = isFormationCataloguePublished('NIV-03', at);

  const pillar: FAQItem[] = [
    {
      q: 'Quelle formation IA choisir pour le BTP, le bâtiment ou les travaux publics ?',
      a: `Pour une PME du BTP qui débute : niveau 1 (4 h) sur devis, emails et comptes rendus. Ensuite, selon votre métier : appels d’offres et mémoire technique (niveau avancé 7 h), conduite de travaux, maîtrise d’œuvre ou Claude AI. Toutes les formulations (« formation IA bâtiment », « formation ChatGPT BTP », « formation intelligence artificielle travaux publics ») renvoient au même catalogue spécialisé BTP — pas à un cours généraliste. Comparatif : <a href="${LINKS.formations}">catalogue des formations IA BTP</a>.`,
    },
    {
      q: 'Quel organisme de formation IA choisir pour une PME du BTP ?',
      a: `${ORGANISME_FORMATION_QUALIOPI} est spécialisé en intelligence artificielle pour le bâtiment et les travaux publics — pas un cours généraliste bureau. Sessions en présentiel en Île-de-France sur devis, appels d'offres et chantier. Présentation : <a href="${LINKS.aPropos}">qui est Laure Olivié</a> · <a href="${LINKS.formationIaDirigeantPmeBtp}">offre pour les PME du BTP</a> · <a href="${LINKS.formations}">catalogue</a>.`,
    },
    {
      q: 'Une formation IA dans le BTP, ça vaut le coup pour une entreprise ?',
      a: `Cela vaut le coup si vous ciblez des tâches documentaires répétitives (devis, CR, pièces d’appels d’offres) et si vous gardez une validation humaine sur les prix, engagements et consignes chantier. Les bénéfices varient selon l’organisation — aucun gain universel garanti. Preuves OFC : ${formatNoteSatisfactionAffichageComplet()} (<a href="${LINKS.indicateursResultats}">indicateurs de résultats Qualiopi</a>) et <a href="${LINKS.retoursFormations}">retours de formation</a>. Essai gratuit de méthode : <a href="${LINKS.iaDevis}">structurer un devis BTP avec l’IA</a>.`,
    },
    {
      q: 'Qu’est-ce qu’une formation IA pour le BTP ?',
      a:
        `Une session professionnelle en présentiel, certifiée Qualiopi, pour apprendre à utiliser Claude AI et ChatGPT sur vos documents BTP : devis, DCE, CCTP, comptes rendus, courriers. Travail sur vos cas réels, relecture humaine obligatoire. Voir le <a href="${LINKS.formations}">catalogue des ${count} formations</a>.`,
    },
    {
      q: 'Qu’est-ce qu’une formation IA bâtiment ?',
      a:
        'C’est la même intention : une formation en intelligence artificielle appliquée aux métiers du bâtiment (et des travaux publics). Chez OFC, « formation IA pour le BTP » et « formation IA bâtiment » désignent des sessions concrètes sur devis, chantiers et appels d’offres — pas un cours théorique sur l’IA en général.',
    },
    {
      q: 'Quelle différence entre une formation IA généraliste et une formation IA spécialisée pour le BTP ?',
      a:
        'Une formation IA généraliste parle souvent marketing, productivité bureau ou code. Une formation spécialisée pour le BTP part de vos pièces de marché (DCE, CCTP, CCAP), de vos devis, de vos CR chantier et de votre vocabulaire métier. Les exercices portent sur vos documents ; le jugement technique et la signature restent humains.',
    },
    {
      q: 'Comment utiliser l’intelligence artificielle dans une entreprise du bâtiment ?',
      a:
        'En ciblant d’abord les tâches répétitives à faible valeur : structurer un devis, synthétiser un CCTP, rédiger un CR à partir de notes, préparer un brouillon de mémoire technique, formuler un courrier MOA/MOE. L’IA accélère la rédaction ; le chiffrage, les métrés et la responsabilité chantier restent sous contrôle de l’équipe.',
    },
    {
      q: 'Quels métiers du BTP peuvent utiliser l’IA ?',
      a:
        'Dirigeants de TPE et PME du bâtiment, conducteurs de travaux, chargés d’affaires, métreurs, assistants administratifs et de gestion, responsables formation, équipes appels d’offres. Le prérequis est de savoir utiliser un ordinateur et le français écrit — pas d’être développeur.',
    },
    {
      q: 'Quelle formation IA pour un conducteur de travaux ?',
      a: includeNiv03
        ? `Priorité aux CR chantier, PPSPS, courriers de réserves et synthèse CCTP. Voir la page <a href="${LINKS.formationIaConducteurDeTravaux}">formation IA conducteur de travaux</a> et la fiche catalogue <a href="${LINKS.formationConduiteTravauxSuiviChantier}">IA conduite de travaux</a>.`
        : `Priorité aux CR chantier, PPSPS, courriers de réserves et synthèse CCTP. Voir la page <a href="${LINKS.formationIaConducteurDeTravaux}">formation IA conducteur de travaux</a> et le <a href="${LINKS.formations}">catalogue</a>.`,
    },
    {
      q: 'Comment utiliser l’IA pour analyser un DCE, un CCTP ou un CCAP ?',
      a:
        `Vous chargez (ou collez) les extraits pertinents, demandez une synthèse des exigences, délais, pénalités et clauses à risque, puis vous validez point par point. Méthode détaillée : <a href="${LINKS.iaAnalyseDce}">analyser un DCE avec l’IA</a> et <a href="${LINKS.formationIaAppelsOffresBtp}">formation IA appels d’offres BTP</a>.`,
    },
    {
      q: 'Comment utiliser l’IA pour préparer un mémoire technique ou un appel d’offres BTP ?',
      a:
        'L’IA aide à structurer les parties communes (présentation entreprise, moyens humains, QSE), à croiser le CCTP avec votre offre, et à produire un brouillon à retravailler. Le chiffrage et l’engagement contractuel restent sous relecture humaine. Voir aussi la fiche IA appels d’offres au catalogue.',
    },
    {
      q: 'Comment utiliser ChatGPT dans le bâtiment ?',
      a:
        `ChatGPT sert surtout à la rédaction et à la structuration : devis type, emails, CR, brouillons de mémoire. Formation dédiée : <a href="${LINKS.formationChatgptBtp}">formation ChatGPT pour le BTP</a>. Toujours anonymiser les données sensibles avant envoi.`,
    },
    {
      q: 'Comment utiliser Claude dans le BTP ?',
      a:
        `Claude (outil principal en session chez Laure Olivié) est adapté aux documents longs (DCE, CCTP) et aux Projects / Skills pour industrialiser des prompts métier. Guide : <a href="${LINKS.claudeAiBtp}">Claude AI pour le BTP</a> · formation catalogue : <a href="${LINKS.formationMaitriserClaudeAiBtp}">Maîtriser Claude pour le BTP</a>.`,
    },
    {
      q: 'Faut-il être bon en informatique pour suivre cette formation ?',
      a:
        'Non. Savoir naviguer sur internet et utiliser un ordinateur ou une tablette suffit. Les outils fonctionnent en français naturel — vous écrivez comme à un collègue. Aucun prérequis technique pour le niveau 1 du catalogue.',
    },
    {
      q: 'Où se déroulent les sessions ?',
      a:
        `Sessions intra dans vos locaux (Île-de-France, et sur demande à Rennes, Nantes, Lyon et Bordeaux) ou en session collective en Île-de-France. Détail francilien : <a href="${LINKS.formationIleDeFrance}">formation IA pour le BTP en Île-de-France</a>.`,
    },
    {
      q: 'Combien coûte une formation IA BTP en Île-de-France ?',
      a: `Chez ${MARQUE_COMMERCIALE}, les formations en intelligence artificielle appliquée au BTP démarrent à ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV01_HT)} en présentiel en Île-de-France. Le niveau débutant coûte ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV01_HT)} pour 4 heures, le niveau avancé ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV02_HT)} pour 7 heures (1 journée) et les approfondis (14 h sur 2 jours) — « Créer et héberger une application métier BTP avec l&apos;IA » et « Construire ses agents IA pour le BTP » — ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV10_14H_HT)} chacun (2 journées de 7 h). ${MENTIONS_TVA_REGIMES_COURT}<br /><br />Publics : dirigeants de PME du bâtiment et des travaux publics, conducteurs de travaux, chargés d&apos;affaires, maîtres d&apos;œuvre, assistants travaux et fonctions support. Les sessions portent sur des usages concrets : devis, analyse de DCE, mémoires techniques, comptes rendus de chantier, CCTP, DOE et outils métier.<br /><br />Les sessions intra-entreprise font l&apos;objet d&apos;un devis. Une prise en charge par un OPCO peut être étudiée selon l&apos;éligibilité et les conditions du financeur.<br /><br />Découvrir les formations IA BTP : <a href="${LINKS.formations}">catalogue /formations</a> · <a href="${LINKS.formations}#tarifs-formations-btp">grille tarifaire</a>.`,
    },
    {
      q: 'Comment financer avec Constructys ou mon OPCO ?',
      a:
        `Les formations Qualiopi OFC peuvent faire l’objet d’une prise en charge Constructys ou OPCO selon votre statut, branche et barèmes en vigueur — jamais garantie à 100 %. Guide : <a href="${LINKS.financement}">financement Constructys formation IA pour le BTP</a>.`,
    },
    {
      q: 'Quelle formation choisir : devis, appels d’offres ou chantier ?',
      a: includeNiv03
        ? `Les bases de l’IA pour débuter (devis, emails, CR) ; IA appels d’offres pour les appels d’offres et mémoires techniques ; IA conduite de travaux pour la conduite de travaux ; Maîtriser Claude AI pour Claude AI. Comparatif sur <a href="${LINKS.formations}">le catalogue formations</a>.`
        : `Les bases de l’IA pour débuter (devis, emails, CR) ; IA appels d’offres pour les appels d’offres et mémoires techniques ; Maîtriser Claude AI pour Claude AI ; IA maîtrise d’œuvre pour la maîtrise d’œuvre. Comparatif sur <a href="${LINKS.formations}">le catalogue formations</a>.`,
    },
    {
      q: 'L’IA va-t-elle remplacer les conducteurs de travaux ou les équipes terrain ?',
      a:
        'Non. L’IA accélère la rédaction et la mise en forme (CR, emails, brouillons de mémoire). Le jugement technique, la signature des documents et la responsabilité chantier restent humains.',
    },
  ];

  return pillar;
}

/** @deprecated Préférer getFaqFormationIaBtpPillar() */
export const FAQ_FORMATION_IA_BTP_PILLAR: FAQItem[] = getFaqFormationIaBtpPillar();
