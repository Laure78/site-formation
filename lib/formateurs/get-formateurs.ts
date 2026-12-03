/**
 * Accès unique aux formateurs visibles.
 */
import { formationHref, getFormationByCode } from '@/data/formations';
import { getModuleByCode, getSousDomaineIaChantierById } from '@/data/catalogue-2027';
import type { DomaineId, MetierId } from '@/data/catalogue-2027';
import { libelleDisponibilite } from '@/lib/catalogue-2027/search-modules';
import { CATALOGUE_FORMATEURS } from '@/lib/formateurs/catalogue-formateurs-profiles';
import {
  CONFIRMED_FORMATEURS,
  FORMATEUR_LAURE_OLIVIE,
} from '@/lib/formateurs/confirmed-profiles';
import type {
  FormateurFormationLink,
  FormateurId,
  FormateurModuleLink,
  FormateurProfile,
  FormateurSousDomaineLink,
} from '@/lib/formateurs/types';
import { catalogueDemandeHref } from '@/lib/training-page-helpers';
import { getPublishedFormations } from '@/lib/formation-catalogue-visibility';
import { LINKS } from '@/lib/internal-links';
import { isParcoursMetiers2027Visible } from '@/lib/parcours-metiers-2027-visibility';
import {
  isFormateurPublie,
  isFormateurVisibleOnHubProduction,
} from '@/lib/formateurs/hub-display';
import {
  getFormateurAssignedFormationCodes,
  getFormateurZonesIntervention,
  IA_HUB_FORMATEUR_ORDER,
  isIaCatalogueFormationCode,
  isIaHubFormateurId,
  METIER_HUB_FORMATEUR_ORDER,
} from '@/lib/formateurs/ia-formateurs-config';
import type { FormateurZoneId } from '@/lib/formateurs/types';
import { libelleTarifParticipantCatalogue } from '@/lib/tarifs-catalogue-participant';

/** Métiers parcours → domaines catalogue (section sous-domaine). */
const METIER_TO_DOMAINES: Record<MetierId, readonly DomaineId[]> = {
  dirigeant: ['direction'],
  'charge-affaires': ['commercial'],
  'conducteur-travaux': ['travaux'],
  'chef-chantier': ['travaux', 'management'],
  'chef-equipe': ['management'],
  'assistant-gestion': ['administration'],
  'referent-ia': ['numerique-ia'],
  'maitre-oeuvre': ['technique-qualite-prevention'],
  'amo-btp': ['commercial'],
};

function isConfirmed(f: FormateurProfile): boolean {
  return f.status === 'confirmed';
}

/** Formateurs IA pouvant animer les fiches catalogue NIV. */
export function getIaFormateurs(): readonly FormateurProfile[] {
  return getFormateursHubIaProfiles();
}

/** Profils catalogue parcours métiers publiés (hub + pages domaine). */
export function getCatalogueFormateurs(): readonly FormateurProfile[] {
  return CATALOGUE_FORMATEURS.filter((f) => !f.hubOnly && isFormateurPublie(f));
}

function hubProfileById(id: FormateurId): FormateurProfile | undefined {
  if (id === 'laure-olivie') {
    return isFormateurVisibleOnHubProduction(FORMATEUR_LAURE_OLIVIE)
      ? FORMATEUR_LAURE_OLIVIE
      : undefined;
  }
  const fromCatalogue = CATALOGUE_FORMATEURS.find((f) => f.id === id);
  if (!fromCatalogue || !isFormateurVisibleOnHubProduction(fromCatalogue)) {
    return undefined;
  }
  return fromCatalogue;
}

/** Formateurs IA pouvant intervenir dans une zone géographique (pages métropoles). */
export function getFormateursForFormateurZone(
  zone: FormateurZoneId,
): readonly FormateurProfile[] {
  return getFormateursHubIaProfiles().filter((f) =>
    getFormateurZonesIntervention(f).includes(zone),
  );
}

/** Section « formateurs IA » — hub /formateurs. */
export function getFormateursHubIaProfiles(): readonly FormateurProfile[] {
  const out: FormateurProfile[] = [];
  for (const id of IA_HUB_FORMATEUR_ORDER) {
    const profile = hubProfileById(id);
    if (profile) out.push(profile);
  }
  return out;
}

/** Section « experts métiers » — hub /formateurs (parcours 2027). */
export function getFormateursHubMetierProfiles(): readonly FormateurProfile[] {
  const out: FormateurProfile[] = [];
  for (const id of METIER_HUB_FORMATEUR_ORDER) {
    const profile = hubProfileById(id);
    if (profile) out.push(profile);
  }
  return out;
}

/** Page /formateurs — IA puis experts métiers. */
export function getFormateursHubProfiles(): readonly FormateurProfile[] {
  return [...getFormateursHubIaProfiles(), ...getFormateursHubMetierProfiles()];
}

/** Profil affiché sur le hub `/formateurs` (équipe publique). */
export function getHubFormateurProfileBySlug(slug: string): FormateurProfile | undefined {
  return getFormateursHubProfiles().find((f) => f.slug === slug);
}

/** Slugs des fiches dédiées `/formateurs/[slug]`. */
export function getFormateurProfileStaticSlugs(): readonly string[] {
  return getFormateursHubProfiles()
    .filter((f) => f.profilePage !== false && !f.profileHref)
    .map((f) => f.slug);
}

/** Intervenants catalogue publiés (hors Laure). */
export function getPublishedCatalogueFormateurs(): readonly FormateurProfile[] {
  return getCatalogueFormateurs();
}

/**
 * Formateurs à afficher sur les pages parcours / domaine catalogue.
 * Laure (IA) + intervenants métier 2027.
 */
export function getVisibleFormateurs(): readonly FormateurProfile[] {
  return [...CONFIRMED_FORMATEURS, ...getCatalogueFormateurs()];
}

export function getConfirmedFormateurs(): readonly FormateurProfile[] {
  return getVisibleFormateurs().filter(isConfirmed);
}

export function getFormateurById(id: FormateurId): FormateurProfile | undefined {
  return getVisibleFormateurs().find((f) => f.id === id);
}

export function getFormateurBySlug(slug: string): FormateurProfile | undefined {
  return getVisibleFormateurs().find((f) => f.slug === slug);
}

/** Formateurs rattachés à un domaine catalogue — section masquée si liste vide. */
export function getFormateursForDomaine(
  domaineId: DomaineId,
): readonly FormateurProfile[] {
  return getVisibleFormateurs().filter((f) => f.domaineIds.includes(domaineId));
}

/** Formateurs pour un parcours métier (via domaines associés). */
export function getFormateursForMetier(
  metierId: MetierId,
): readonly FormateurProfile[] {
  const domaines = METIER_TO_DOMAINES[metierId] ?? [];
  if (domaines.length === 0) return [];
  const seen = new Set<FormateurId>();
  const out: FormateurProfile[] = [];
  for (const domaineId of domaines) {
    for (const f of getFormateursForDomaine(domaineId)) {
      if (f.animatesAllPublished && metierId !== 'referent-ia') continue;
      if (seen.has(f.id)) continue;
      seen.add(f.id);
      out.push(f);
    }
  }
  return out;
}

/** Formateurs pouvant animer une fiche catalogue (code NIV). */
export function getFormateursForFormationCode(
  code: string,
  at: Date = new Date(),
): readonly FormateurProfile[] {
  const published = new Set(getPublishedFormations(at).map((f) => f.code));
  if (!published.has(code)) {
    return [];
  }
  if (isIaCatalogueFormationCode(code)) {
    return getFormateursHubIaProfiles().filter((f) =>
      getFormateurAssignedFormationCodes(f).includes(code),
    );
  }
  return getVisibleFormateurs().filter((f) => {
    if (!isConfirmed(f) || isIaHubFormateurId(f.id)) return false;
    return getFormateurAssignedFormationCodes(f).includes(code);
  });
}

/** Liens formations catalogue IA (codes NIV publiés uniquement). */
export function getFormateurFormationLinks(
  formateur: FormateurProfile,
  at: Date = new Date(),
  opts?: { hub?: boolean },
): readonly FormateurFormationLink[] {
  const published = getPublishedFormations(at);
  const assigned = getFormateurAssignedFormationCodes(formateur);
  const hubCodes = formateur.formationCodesHub;
  const codes =
    opts?.hub && hubCodes && hubCodes.length > 0
      ? hubCodes
      : assigned.length > 0
        ? assigned
        : formateur.formationCodes;

  const links: FormateurFormationLink[] = [];
  const seen = new Set<string>();
  for (const code of codes) {
    if (seen.has(code)) continue;
    const formation = getFormationByCode(code);
    if (!formation) continue;
    if (!published.some((f) => f.code === code)) continue;
    seen.add(code);
    const tarifHt = formation.tarifParticipantHt;
    links.push({
      code: formation.code,
      titre: formation.titre,
      href: formationHref(formation),
      duree: formation.duree,
      disponibilite: 'disponible',
      tarifLabel:
        tarifHt && tarifHt > 0 ? libelleTarifParticipantCatalogue(tarifHt) : undefined,
    });
  }
  return links;
}

type FormateurModuleLinksOptions = {
  /** Inclure les modules « ouverture 2027 » — ex. affectations hub /formateurs. */
  includeOuverture2027?: boolean;
};

/** Liens modules catalogue 2027 — titres et statuts depuis `data/catalogue-2027`. */
export function getFormateurModuleLinks(
  formateur: FormateurProfile,
  opts?: FormateurModuleLinksOptions,
): readonly FormateurModuleLink[] {
  const codes = formateur.moduleCodes ?? [];
  const links: FormateurModuleLink[] = [];
  for (const code of codes) {
    const mod = getModuleByCode(code);
    if (!mod) continue;
    if (
      !opts?.includeOuverture2027 &&
      !isParcoursMetiers2027Visible() &&
      mod.disponibilite === 'ouverture-2027'
    ) {
      continue;
    }
    const formationHint = `${mod.code} — ${mod.titre}`;
    const ouverture2027 = mod.disponibilite === 'ouverture-2027';
    const href = ouverture2027
      ? catalogueDemandeHref({
          formationOuParcours: `${formationHint} — alerte ouverture`,
          nature: 'choix-formation',
        })
      : (mod.href ??
        catalogueDemandeHref({
          formationOuParcours: formationHint,
          nature: 'choix-formation',
        }));
    links.push({
      code: mod.code,
      titre: mod.titre,
      href,
      disponibilite: mod.disponibilite,
      ctaLabel: ouverture2027
        ? 'Être prévenu de l\'ouverture'
        : mod.href
          ? 'Voir le programme'
          : 'Demander le programme',
      disponibiliteLabel: libelleDisponibilite(mod.disponibilite),
      dureeLabel: `${mod.dureeHeures} h`,
    });
  }
  return links;
}

/** Liens sous-domaines IA chantier — ancre sur le catalogue /formations. */
export function getFormateurSousDomaineLinks(
  formateur: FormateurProfile,
): readonly FormateurSousDomaineLink[] {
  const refs = formateur.hubSousDomaines ?? [];
  const links: FormateurSousDomaineLink[] = [];
  for (const ref of refs) {
    const sd = getSousDomaineIaChantierById(ref.id);
    if (!sd) continue;
    links.push({
      id: ref.id,
      titre: sd.titre,
      href: `${LINKS.formations}#${sd.slug}`,
      note: ref.note,
    });
  }
  return links;
}

export function hasVisibleFormateurs(): boolean {
  return getVisibleFormateurs().length > 0;
}

/** Lien programme affiché sur le bandeau d’introduction /formateurs (NIV ou modules 2027). */
export type FormateurHubProgrammeLink = {
  key: string;
  titre: string;
  href: string;
  /** Disponibilité, durée — affiché sous le titre si présent. */
  meta?: string;
};

/**
 * Programmes animés pour le hub — modules parcours 2027 en priorité, sinon fiches catalogue NIV.
 * Exclut les sous-domaines catalogue (pas de programme dédié).
 */
export function getFormateurHubProgrammeLinks(
  formateur: FormateurProfile,
  at: Date = new Date(),
): readonly FormateurHubProgrammeLink[] {
  const modules = getFormateurModuleLinks(formateur);
  if (modules.length > 0) {
    return modules.map((m) => ({
      key: m.code,
      titre: m.titre,
      href: m.href,
      meta: `${m.disponibiliteLabel} · ${m.dureeLabel}`,
    }));
  }

  const formations = getFormateurFormationLinks(formateur, at, { hub: true });
  return formations.map((f) => ({
    key: f.code,
    titre: f.titre,
    href: f.href,
    meta: f.duree,
  }));
}

/** Spécialité courte — intitulé métier affiché sous le nom. */
export function formateurPrimarySpecialty(formateur: FormateurProfile): string {
  return formateur.intitule;
}

/** @deprecated Plus de profils démo — conservé pour compatibilité des imports. */
export function isFormateursDemoActive(): boolean {
  return false;
}
