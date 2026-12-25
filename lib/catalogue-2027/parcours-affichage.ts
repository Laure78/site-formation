/**
 * Libellés d’affichage parcours métiers — tarif parcours (somme modules obligatoires) + tarifs unitaires.
 */
import {
  getModuleByCode,
  libellePrixParticipantInter,
  type CatalogueModule,
  type ModuleCode,
} from '@/data/catalogue-2027';
import { NIVEAU_LIBELLE } from '@/data/catalogue-2027/module-niveaux';
import type { ParcoursComputed } from '@/data/catalogue-2027/parcours';
import type { CatalogueParcours } from '@/data/catalogue-2027/types';
import { PARCOURS_DISPONIBILITE_LIBELLE } from '@/lib/catalogue-2027/parcours-commercial-copy';
import { SITE_TARIFS } from '@/lib/site-config';
import { TARIF_PARTICIPANT_NIV02_HT } from '@/lib/tarifs-catalogue-participant';

/** Mention légale sous le tarif parcours complet (grille hero / fiche). */
export const PARCOURS_TARIF_INTER_CALCULE_MENTION =
  'Tarif sessions collectives calculé à partir des modules du parcours.' as const;

/** Grille HT / participant — niveaux parcours métiers (source `SITE_TARIFS`). */
export function parcoursGrilleTarifsNiveauxLabel(): string {
  const { participant4hNiveau1, participant4hNiveau2, participant14hApprofondi } = SITE_TARIFS;
  return `${participant4hNiveau1} € (niveau 1 · 4 h), ${participant4hNiveau2} € (niveau 2 · 7 h), ${participant14hApprofondi} € (niveau 3 · 14 h)`;
}

/** FAQ / hub — calcul du tarif parcours (somme des modules). */
export function parcoursFaqCalculTarifPhrase(intraLibelleLower: string): string {
  return `Le tarif du parcours complet affiché en tête de fiche est la somme des modules obligatoires (${parcoursGrilleTarifsNiveauxLabel()} HT / participant selon le niveau de chaque module). Chaque carte module reprend son tarif unitaire. ${PARCOURS_TARIF_INTER_CALCULE_MENTION} Intra-entreprise : ${intraLibelleLower}.`;
}

/** FAQ parcours maître d’œuvre — 3 modules (4 h + 7 h + 14 h), sans grille « niveau 3 » générique. */
export function parcoursMoeFaqTarifPhrase(
  prixParcoursHt: number,
): string {
  const { participant4hNiveau1, participant4hNiveau2, participant14hApprofondi } = SITE_TARIFS;
  return `Sur ce parcours, le tarif affiché est la somme de trois modules (${participant4hNiveau1} € · 4 h, ${participant4hNiveau2} € · 7 h et ${participant14hApprofondi} € · 14 h HT / participant), soit ${prixParcoursHt} € HT le parcours complet en session collective. Tarif intra : identique à la session collective. ${PARCOURS_TARIF_INTER_CALCULE_MENTION}`;
}

/** FAQ conducteur — 6 modules niveau 2 à 310 € HT. */
export function parcoursConducteurFaqTarifPhrase(
  prixParcoursHt: number,
  intraLibelleLower: string,
): string {
  const unit = TARIF_PARTICIPANT_NIV02_HT;
  return `Sur le parcours conducteur de travaux, le tarif affiché est la somme de 6 modules obligatoires en niveau 2 (7 h) à ${unit} € HT / participant chacun, soit ${prixParcoursHt} € HT pour le parcours complet. Grille générale des parcours : ${parcoursGrilleTarifsNiveauxLabel()} HT / participant. ${PARCOURS_TARIF_INTER_CALCULE_MENTION} Intra-entreprise : ${intraLibelleLower}.`;
}

/** Rappel sur les cartes module : chaque module conserve son prix catalogue. */
export const PARCOURS_TARIFS_UNITAIRES_RAPPEL =
  'Chaque module affiche son tarif session collective HT / participant.' as const;

/** @deprecated Préférer libelleTarificationParcoursHero — conservé pour hub explorateur. */
export const PARCOURS_TARIFS_PAR_MODULE = PARCOURS_TARIFS_UNITAIRES_RAPPEL;

export const PARCOURS_MODULARITE_LIBELLE =
  'Parcours complet ou modules à la carte' as const;

/** @deprecated Préférer PARCOURS_DISPONIBILITE_LIBELLE — alias historique. */
export const PARCOURS_OUVERTURE_2027 = PARCOURS_DISPONIBILITE_LIBELLE;

export { PARCOURS_DISPONIBILITE_LIBELLE } from '@/lib/catalogue-2027/parcours-commercial-copy';

/** Libellé tarif HT / participant — montants depuis SITE_TARIFS. */
export function libellePrixModuleInter(mod: Pick<CatalogueModule, 'prixInterHt'>): string {
  return libellePrixParticipantInter(mod.prixInterHt);
}

/** tarif session collective du parcours complet (somme des modules obligatoires du référentiel). */
export function libellePrixParcoursCompletInter(
  parcours: Pick<ParcoursComputed, 'prixInterHt'>,
): string {
  return libellePrixParticipantInter(parcours.prixInterHt);
}

/** Libellé court pour grilles (modules + durée + tarif calculé). */
export function libelleTarificationParcoursHero(
  parcours: Pick<ParcoursComputed, 'prixInterHt'>,
): string {
  return libellePrixParcoursCompletInter(parcours);
}

export function moduleEstRetirableApresPositionnement(
  parcours: Pick<CatalogueParcours, 'varianteOptionnelle'>,
  code: ModuleCode,
): boolean {
  const retraits = parcours.varianteOptionnelle?.modulesRetires ?? [];
  return retraits.includes(code);
}

export function libelleNiveauModule(mod: Pick<CatalogueModule, 'niveau'>): string {
  return NIVEAU_LIBELLE[mod.niveau];
}

export function libelleDureeModuleHeures(mod: Pick<CatalogueModule, 'dureeHeures'>): string {
  return `${mod.dureeHeures} h`;
}

export function texteVarianteSansPrix(parcours: ParcoursComputed): string | null {
  if (parcours.varianteOptionnelle) {
    const v = parcours.varianteOptionnelle;
    const titres = v.modulesRetires
      .map((code) => getModuleByCode(code)?.titre ?? code)
      .join(', ');
    const prixBase = libellePrixParcoursCompletInter(parcours);
    const prixSans =
      v.prixInterHt != null ? libellePrixParticipantInter(v.prixInterHt) : null;
    const detailPrix =
      prixSans != null
        ? ` Tarif parcours avec ces modules : ${prixBase}. Après retrait : ${prixSans} (hors modules retirés).`
        : '';
    return `Après positionnement, le ou les modules suivants peuvent être retirés du parcours : ${titres}.${detailPrix} Chaque module conservé reste facturé à son tarif session collective unitaire.`;
  }
  return null;
}

export function texteInitiationSansPrix(parcours: ParcoursComputed): string | null {
  if (parcours.initiationComplementaire) {
    const i = parcours.initiationComplementaire;
    const titre = getModuleByCode(i.moduleAjoute)?.titre ?? 'initiation IA';
    const prixBase = libellePrixParcoursCompletInter(parcours);
    const prixAvec =
      i.prixInterHt != null ? libellePrixParticipantInter(i.prixInterHt) : null;
    const detailPrix =
      prixAvec != null
        ? ` Tarif parcours de base : ${prixBase}. Avec ${titre} en complément : ${prixAvec}.`
        : '';
    return `Initiation complémentaire éventuelle : ${titre} (optionnel, non inclus dans le tarif de base).${detailPrix} Facturé au tarif unitaire du module si retenu.`;
  }
  return null;
}
