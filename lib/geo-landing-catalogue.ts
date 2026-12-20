/**
 * Cartes catalogue des pages géographiques — source unique `data/formations`.
 */
import { formationHref, type Formation, type FormationNiveau } from '@/data/formations';
import { getPublishedFormations } from '@/lib/formation-catalogue-visibility';
import { formationNiveauOfficielLabel } from '@/lib/formation-niveaux-officiels';
import { libelleTarifParticipantCatalogue } from '@/lib/tarifs-catalogue-participant';

export type GeoLandingCatalogueCard = {
  readonly code: string;
  readonly titre: string;
  readonly href: string;
  readonly niveau: FormationNiveau;
  readonly niveauLabel: string;
  readonly duree: string;
  readonly promesse: string;
  readonly tarifLabel: string | null;
};

function toCard(formation: Formation): GeoLandingCatalogueCard {
  const tarifHt = formation.tarifParticipantHt;
  return {
    code: formation.code,
    titre: formation.titre,
    href: formationHref(formation),
    niveau: formation.niveau,
    niveauLabel: formationNiveauOfficielLabel(formation.niveau),
    duree: formation.duree,
    promesse: formation.promesse,
    tarifLabel: tarifHt && tarifHt > 0 ? libelleTarifParticipantCatalogue(tarifHt) : null,
  };
}

export function getGeoLandingCatalogueCards(
  at: Date = new Date(),
): readonly GeoLandingCatalogueCard[] {
  return getPublishedFormations(at)
    .slice()
    .sort((a, b) => a.niveau - b.niveau || a.code.localeCompare(b.code, 'fr'))
    .map(toCard);
}
