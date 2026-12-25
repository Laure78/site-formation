/**
 * Association ressource hub → formation catalogue.
 * Le nom affiché est le `titre` de `data/formations.ts` (source unique).
 */
import { formationHref, getFormationByCode } from '@/data/formations';
import {
  isFormationCataloguePublished,
  isFormationCatalogueRetired,
} from '@/lib/formation-catalogue-publish';
import type { RessourceGuideFonctionId } from '@/lib/ressources-guides';

export type RessourceFormationLink = {
  readonly code: string;
  readonly title: string;
  readonly href: string;
};

const DEFAULT_FORMATION_BY_METIER: Record<RessourceGuideFonctionId, string> = {
  direction: 'NIV-01',
  'charge-affaires': 'NIV-02',
  'conducteur-travaux': 'NIV-03',
  'chef-chantier': 'NIV-03',
  'assistant-travaux': 'NIV-03',
  'maitrise-oeuvre': 'NIV-05',
  'rh-admin': 'NIV-01',
  transversal: 'NIV-01',
};

/** Surcharges quand la ressource prépare un autre parcours catalogue. */
const FORMATION_CODE_BY_RESOURCE_ID: Partial<Record<string, string>> = {
  'guide-claude-btp-ofc': 'NIV-04',
  'skills-claude-btp': 'NIV-09',
  'skills-chatgpt-btp': 'NIV-09',
  'bibliotheque-skills': 'NIV-09',
  'tuto-dispatch-btp': 'NIV-14',
};

function resolvePublishedFormation(code: string): RessourceFormationLink {
  const formation = getFormationByCode(code);
  if (
    !formation ||
    isFormationCatalogueRetired(code) ||
    !isFormationCataloguePublished(code)
  ) {
    const fallback = getFormationByCode('NIV-01');
    if (!fallback) {
      throw new Error('Formation catalogue NIV-01 introuvable.');
    }
    return {
      code: fallback.code,
      title: fallback.titre,
      href: formationHref(fallback),
    };
  }
  return {
    code: formation.code,
    title: formation.titre,
    href: formationHref(formation),
  };
}

export function getRessourceFormationLink(
  resourceId: string,
  metierId: RessourceGuideFonctionId,
): RessourceFormationLink {
  const code =
    FORMATION_CODE_BY_RESOURCE_ID[resourceId] ?? DEFAULT_FORMATION_BY_METIER[metierId];
  return resolvePublishedFormation(code);
}

export function guideIdFromHref(href: string): string {
  return href
    .replace(/^\/ressources\//, '')
    .replace(/^\//, '')
    .replace(/\//g, '-');
}

const AUDIENCE_TO_METIER: Record<string, RessourceGuideFonctionId> = {
  dirigeant: 'direction',
  'charge-affaires': 'charge-affaires',
  'conducteur-travaux': 'conducteur-travaux',
  'chef-chantier': 'chef-chantier',
  'assistant-travaux': 'assistant-travaux',
  'maitrise-oeuvre': 'maitrise-oeuvre',
  'rh-admin': 'rh-admin',
};

const METIER_OVERRIDE_BY_ID: Partial<Record<string, RessourceGuideFonctionId>> = {
  'tuto-ppsps': 'chef-chantier',
  'tuto-skill-soged-ofc': 'chef-chantier',
  'tuto-duerp': 'rh-admin',
  'tuto-skill-livret-integration-ofc': 'rh-admin',
};

export function getRessourceMetierId(input: {
  id: string;
  audiences: readonly string[];
  needs: readonly string[];
  fonctionId?: RessourceGuideFonctionId;
}): RessourceGuideFonctionId {
  if (input.fonctionId) return input.fonctionId;
  const override = METIER_OVERRIDE_BY_ID[input.id];
  if (override) return override;
  const fromAudience = input.audiences
    .map((audience) => AUDIENCE_TO_METIER[audience])
    .find(Boolean);
  if (fromAudience) return fromAudience;
  if (input.needs.includes('appels-offres')) return 'charge-affaires';
  if (input.needs.includes('chantier')) return 'conducteur-travaux';
  if (input.needs.includes('rh-support') || input.needs.includes('prevention')) return 'rh-admin';
  return 'transversal';
}
