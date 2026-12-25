/**
 * GEO — phrases autonomes en tête des sections H2 (fiches parcours).
 */
import type { ParcoursId } from '@/data/catalogue-2027';
import type { ParcoursComputed } from '@/data/catalogue-2027/parcours';
import { libelleDureeParcoursHeures } from '@/data/catalogue-2027/parcours';
import {
  libellePrixModuleInter,
  libellePrixParcoursCompletInter,
  PARCOURS_TARIF_INTER_CALCULE_MENTION,
} from '@/lib/catalogue-2027/parcours-affichage';
import { getModuleByCode } from '@/data/catalogue-2027';
import { PARCOURS_DISPONIBILITE_LIBELLE, PARCOURS_MODALITE_GEO } from '@/lib/catalogue-2027/parcours-commercial-copy';

export type ParcoursGeoSectionKey = 'apprendre' | 'programme' | 'prerequis' | 'financement';

const APPRENDRE: Record<ParcoursId, string> = {
  'dirigeant-pme-btp':
    'Ce parcours s’adresse aux dirigeants et associés de PME du bâtiment qui veulent utiliser l’IA pour le pilotage financier et le déploiement des outils. Vous travaillez sur marges, trésorerie, prix et règles d’usage — toujours avec validation humaine des chiffres et engagements.',
  'charge-affaires-btp':
    'Le parcours chargé d’affaires cible les professionnels du chiffrage et de la réponse aux marchés : devis structurés, analyse de DCE, mémoire technique et suivi d’avenants. L’IA accélère la synthèse documentaire ; vous conservez le contrôle des montants et des engagements.',
  'conducteur-de-travaux':
    'Conducteurs de travaux, aides-conducteurs et chefs de chantier en évolution : vous apprenez à préparer l’opération, tenir le planning, rédiger des comptes rendus et sécuriser la réception. Les modules s’appuient sur des documents chantier anonymisés.',
  'assistant-de-gestion-btp':
    'Assistants de gestion, comptables et fonctions support : ce parcours couvre facturation, relances, organisation des dossiers et tableaux de suivi avec l’IA. Les livrables sont réutilisables dans votre PME — sans automatiser les validations comptables ou fiscales.',
  'referent-ia-btp':
    'Référents IA, dirigeants et profils métier chargés du déploiement : vous structurez les usages, travaillez avec Claude et ChatGPT, et pouvez aller jusqu’à un prototype d’application métier. Le parcours inclut gouvernance et plan de déploiement sur 90 jours.',
  'maitre-oeuvre':
    'Maîtres d’œuvre, MOE et OPC : vous enchaînez usages IA documentaires, prototype d’agent et application métier pour structurer vos missions. Les exercices portent sur des dossiers anonymisés — validation humaine sur chaque acte.',
  'amo-btp':
    'AMO, MOA et chargés de mission : initiation IA, module assistance à maîtrise d’ouvrage puis analyse d’appels d’offres. L’IA accélère synthèses et structuration ; vous gardez le contrôle des engagements MOA.',
};

const PREREQUIS: Record<ParcoursId, string> = {
  'dirigeant-pme-btp':
    'Public : dirigeants, associés, repreneurs. Prérequis : responsabilité de direction ou projet de reprise en BTP. Tarif parcours complet et tarifs unitaires par module, selon la grille catalogue 2027.',
  'charge-affaires-btp':
    'Public : chargés d’affaires, économistes, commerciaux BTP. Prérequis : pratique du chiffrage ou de la consultation. Formation en présentiel — sessions collectives à Paris 12e, intra en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux — modules de 4 h à 14 h.',
  'conducteur-de-travaux':
    'Public : conducteurs, aides-conducteurs, chefs de chantier. Prérequis selon module (souvent les bases de l’IA ou niveau équivalent). Tarifs unitaires visibles sur chaque carte module.',
  'assistant-de-gestion-btp':
    'Public : assistants de gestion, comptables, support chantier. Prérequis : gestion courante d’une PME du bâtiment. Possibilité de ne suivre qu’un module administratif ou facturation.',
  'referent-ia-btp':
    'Public : référents IA, dirigeants, profils en charge du déploiement. Prérequis catalogue : bases de l’IA ou niveau équivalent pour aborder Claude et les usages avancés.',
  'maitre-oeuvre':
    'Public : MOE, bureaux d’études, économistes, OPC. Prérequis : outils numériques et exposition aux dossiers MOE. Trois modules (4 h + 7 h + 14 h) — parcours complet 1 080 € HT / participant, identique en intra.',
  'amo-btp':
    'Public : AMO, MOA, pilotage opération. Prérequis : exposition aux dossiers MOA. Trois modules (4 h + 7 h + 7 h) — parcours complet 770 € HT / participant (session collective).',
};

const FINANCEMENT: Record<ParcoursId, string> = {
  'dirigeant-pme-btp':
    'Le parcours peut être financé module par module selon l’éligibilité OPCO ; en intra, le tarif HT / participant est identique à la session collective. organisme de formation Laure Olivié, organisme certifié Qualiopi, dispense les sessions en présentiel.',
  'charge-affaires-btp':
    'session collective ou intra en Île-de-France : calendrier confirmé après étude de votre demande. Une prise en charge Constructys peut être étudiée selon vos critères — sans garantie de remboursement.',
  'conducteur-de-travaux':
    'Parcours complet ou modules à la carte : tarifs HT / participant sur chaque carte. Adaptation intra possible (ordre des modules, documents d’entreprise, effectif) — tarif intra identique à la session collective.',
  'assistant-de-gestion-btp':
    'Formation non certifiante : attestation de fin de formation et certificat de réalisation. Tarif parcours (somme des modules) et prix unitaires ; pas de session datée affichée sans confirmation écrite.',
  'referent-ia-btp':
    'Le module application métier (14 h) suit les règles tarifaires du niveau 3 du catalogue. Déploiement IA et gouvernance peuvent être regroupés en intra au même tarif HT / participant.',
  'maitre-oeuvre':
    'Modules initiation, maîtrise d’œuvre et application métier : prise en charge Constructys ou Atlas selon éligibilité ; tarif intra identique à la session collective.',
  'amo-btp':
    'Modules AMO bâtiment et appels d’offres à la carte ou parcours complet ; prise en charge Constructys possible selon éligibilité, sans garantie.',
};

export function getParcoursGeoIntro(
  parcoursId: ParcoursId,
  section: ParcoursGeoSectionKey,
  computed?: ParcoursComputed,
): string {
  if (section === 'apprendre') return APPRENDRE[parcoursId];
  if (section === 'prerequis') return PREREQUIS[parcoursId];
  if (section === 'financement') return FINANCEMENT[parcoursId];
  if (section === 'programme' && computed) {
    const duree = libelleDureeParcoursHeures(computed.dureeHeures);
    const sample = computed.etapes
      .slice(0, 2)
      .map((e) => {
        const m = getModuleByCode(e.moduleCode);
        return m ? `${m.titre} (${libellePrixModuleInter(m)})` : e.competence;
      })
      .join(', ');
    const tarif = libellePrixParcoursCompletInter(computed);
    return `${PARCOURS_DISPONIBILITE_LIBELLE}. ${computed.moduleCount} modules, ${duree}, parcours complet ${tarif} — ${PARCOURS_MODALITE_GEO}. ${PARCOURS_TARIF_INTER_CALCULE_MENTION} Exemples de modules : ${sample}${computed.moduleCount > 2 ? ', etc' : ''}. Chaque module peut être choisi indépendamment, sous réserve des prérequis.`;
  }
  return APPRENDRE[parcoursId];
}

export const PARCOURS_METIERS_HUB_GEO = {
  modularite:
    'Les parcours regroupent des modules du catalogue : durée totale, tarif session collective du parcours complet (somme des modules obligatoires) et prix unitaire par module. Vous pouvez suivre le parcours complet, un module seul ou un programme personnalisé, sous réserve des prérequis. Sessions collectives à Paris 12e, intra en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux ; ouverture commerciale des parcours en 2027, modules unitaires programmables selon calendrier.',
  grid:
    'Sept parcours métiers couvrent la direction, l’affaires, la conduite de travaux, la maîtrise d’œuvre, l’AMO, la gestion et le référent IA. Chaque fiche affiche la durée totale, le tarif session collective du parcours complet (somme des modules obligatoires) et le prix unitaire de chaque module.',
  casUsage:
    'Les exercices s’appuient sur des documents BTP courants : DCE, devis, comptes rendus, DOE. L’IA aide à structurer et synthétiser ; la validation métier reste humaine.',
  modalites:
    'Formations en présentiel : sessions collectives à Paris 12e, intra en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux. Ouverture commerciale des parcours et modules en 2027 ; inscription après devis ou prise de contact.',
} as const;
