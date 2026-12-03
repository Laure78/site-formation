/**
 * Catalogue publié groupé par niveau — pages métropoles.
 */
import { formationHref, type Formation } from '@/data/formations';
import { getPublishedFormations } from '@/lib/formation-catalogue-visibility';
import { libelleTarifParticipantCatalogue } from '@/lib/tarifs-catalogue-participant';

export type MetroCatalogueNiveauBlock = {
  readonly niveauLabel: string;
  readonly formations: readonly {
    code: string;
    titre: string;
    href: string;
    duree: string;
    tarif?: string;
    promesse: string;
  }[];
};

function toCard(f: Formation) {
  const tarifHt = f.tarifParticipantHt;
  return {
    code: f.code,
    titre: f.titre,
    href: formationHref(f),
    duree: f.duree,
    tarif:
      tarifHt && tarifHt > 0 ? libelleTarifParticipantCatalogue(tarifHt) : undefined,
    promesse: f.promesse,
  };
}

export function getMetroCatalogueParNiveau(
  at: Date = new Date(),
): readonly MetroCatalogueNiveauBlock[] {
  const published = getPublishedFormations(at);
  const niveau1 = published.filter((f) => f.niveau === 1).map(toCard);
  const niveau2 = published.filter((f) => f.niveau === 2).map(toCard);
  const niveau3 = published.filter((f) => f.niveau === 3).map(toCard);
  const blocks: MetroCatalogueNiveauBlock[] = [];
  if (niveau1.length > 0) {
    blocks.push({ niveauLabel: 'Niveau 1 — Débutant (4 h)', formations: niveau1 });
  }
  if (niveau2.length > 0) {
    blocks.push({ niveauLabel: 'Niveau 2 — Avancé (7 h)', formations: niveau2 });
  }
  if (niveau3.length > 0) {
    blocks.push({ niveauLabel: 'Niveau 3 — Approfondi (14 h)', formations: niveau3 });
  }
  return blocks;
}