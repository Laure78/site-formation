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
  SITE_PAYMENT_COPY,
} from '@/lib/site-config';
import { computeParcours, getParcoursById } from '@/data/catalogue-2027';
import { parcoursHref } from '@/lib/catalogue-2027/parcours-href';
import {
  isParcoursMetiers2027Visible,
  PARCOURS_METIERS_PUBLISHED_IDS,
} from '@/lib/parcours-metiers-2027-visibility';
import { GUIDE_REPONDRE_AO_BTP_OFC_2026 } from '@/lib/data/guide-repondre-ao-btp-ofc-2026';
import { LINKS } from '@/lib/internal-links';

const BASE = SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, '');

/** Date ISO (YYYY-MM-DD) — mettre à jour à chaque modification de ce fichier. */
export const LLMS_TXT_LAST_UPDATED = '2026-12-13';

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

> Organisme de formation Laure Olivié, certifié Qualiopi, spécialisé en IA appliquée au bâtiment et aux travaux publics. Sessions en présentiel : inter et intra en Île-de-France (75-77-78-91-92-93-94-95) ; intra sur demande à Bordeaux, Lyon, Nantes et Rennes. ChatGPT et Claude sur documents réels (devis, DCE, CCTP, comptes rendus).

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

## Tarifs catalogue (inter et intra identiques)
${siteTarifsLlmsGrilleLigne()}

## Formations et parcours
- Catalogue : ${BASE}/formations
- Formation IA BTP (pilier) : ${BASE}/formation-ia-btp
- Île-de-France : ${BASE}/formation-ia-btp-ile-de-france
${parcoursGeoLine}${parcoursPagesLines}
- Visio découverte gratuite : ${BASE}/prendre-rdv
- Devis : ${BASE}/contact

## Financement
- Financement et prise en charge (Constructys, OPCO Atlas, OPCO EP — selon éligibilité) : ${BASE}/financement-formation
- Modalités de paiement : ${SITE_PAYMENT_COPY.acompteSolde} ${SITE_PAYMENT_COPY.subrogationOpco}

## Ressources gratuites (extraits)
- Guides et tutoriels : ${BASE}/ressources
- Guide AO BTP 2026, v${GUIDE_REPONDRE_AO_BTP_OFC_2026.pdfPublic.version} du 6 décembre 2026, ${GUIDE_REPONDRE_AO_BTP_OFC_2026.pdfPublic.pageCount} pages, Claude et ChatGPT : ${BASE}${LINKS.guideRepondreAoBtpOfc2026}
- Bibliothèque de skills Claude : ${BASE}/ressources/bibliotheque-skills

## Veille appels d'offres
- [Appels d'offres travaux BTP et maîtrise d'œuvre en cours](${BASE}/appels-offres) : veille gratuite des marchés publics de travaux (CPV 45) et d'architecture-ingénierie (CPV 71), mise à jour deux fois par jour à partir du BOAMP, de TED et des DECP (data.gouv.fr).
- [AO travaux à Paris](${BASE}/appels-offres/travaux/paris) · [Seine-et-Marne](${BASE}/appels-offres/travaux/seine-et-marne) · [Yvelines](${BASE}/appels-offres/travaux/yvelines) · [Essonne](${BASE}/appels-offres/travaux/essonne) · [Hauts-de-Seine](${BASE}/appels-offres/travaux/hauts-de-seine) · [Seine-Saint-Denis](${BASE}/appels-offres/travaux/seine-saint-denis) · [Val-de-Marne](${BASE}/appels-offres/travaux/val-de-marne) · [Val-d'Oise](${BASE}/appels-offres/travaux/val-d-oise)
- [Baromètre des marchés publics BTP en Île-de-France](${BASE}/appels-offres/barometre-ile-de-france) : étude chiffrée mise à jour chaque mois d'après les DECP (data.gouv.fr) — montant médian des marchés de travaux et de maîtrise d'œuvre par département et par catégorie, nombre médian d'offres, part de marchés à offre unique, avec méthode et taux de couverture. Réutilisable avec un lien.
- [Sources et licences des données](${BASE}/appels-offres/sources)
- Pour préparer une réponse avec l'IA : [Formation IA appels d'offres BTP](${BASE}/formations/ia-appels-offre-btp) · [Analyser un DCE avec l'IA](${BASE}/ia-analyse-dce-btp)

## Blog (sélection)
- [Fiabilité de l'IA dans le BTP : vérifier ChatGPT et Claude](${BASE}/blog/ia-fiabilite-btp-verifier-chatgpt-claude)
- [IA et données de chantier (RGPD) : quoi envoyer à ChatGPT ou Claude](${BASE}/blog/ia-donnees-chantier-rgpd)
- [Mémoire technique avec l'IA depuis son devis](${BASE}/blog/ia-memoire-technique-devis)
- [Financer une formation IA : Constructys ou Atlas](${BASE}/blog/financer-formation-ia-constructys)
- [Formation IA inter ou intra BTP](${BASE}/blog/formation-ia-inter-intra-btp)
- [IA dans le BTP : par où commencer](${BASE}/blog/ia-btp-par-ou-commencer)
- [Comparer devis et offres avec l'IA](${BASE}/blog/ia-comparer-devis-offres)
- [Méthode ChatGPT devis BTP 2026](${BASE}/blog/chatgpt-devis-btp-methode-2026)
- [IA maîtrise d'œuvre — usages](${BASE}/blog/ia-maitrise-oeuvre-usages)
- [Dépouillement offres avec l'IA](${BASE}/blog/tuto-depouillement-offres-ia)
- [Travaux modificatifs acquéreurs avec l'IA (MOE)](${BASE}/blog/ia-travaux-modificatifs-acquereurs)
- [Tuto — skill Claude pour la maîtrise d'œuvre](${BASE}/blog/tuto-skill-claude-maitrise-oeuvre)
- [Visa des documents d'exécution avec l'IA](${BASE}/blog/ia-visa-documents-execution)
- [IA et confidentialité des données en maîtrise d'œuvre](${BASE}/blog/ia-confidentialite-donnees-maitrise-oeuvre)
- [OPR et levée des réserves avec l'IA](${BASE}/blog/ia-opr-levee-reserves)
- [ChatGPT ou Claude pour la maîtrise d'œuvre](${BASE}/blog/chatgpt-ou-claude-maitrise-oeuvre)

## Expertise
Publics : dirigeants de PME BTP, conducteurs de travaux, chargés d'affaires, maîtres d'œuvre (MOE/MOEX/OPC), bureaux d'études, AMO, fonctions support.

## Références
${refs}

## Contact
Organisme de formation Laure Olivié · ${siteIdentifiantsOrganismeLine()} · ${CONTACT.address} · contact@laureolivie.fr · 06 95 66 18 18
Visio découverte gratuite (30 min) : ${BASE}/prendre-rdv

Dernière mise à jour : ${LLMS_TXT_LAST_UPDATED}
`;
}