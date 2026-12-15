/**
 * Géographie France pour la veille AO.
 * NUTS 3 → département : table NUTS 2021 officielle Eurostat
 * (Publications Office NUTS_2021_OP_v1.0 / KS-GQ-22-010).
 * Les codes NUTS 1/2 (ex. FR10) ne résolvent pas un département unique.
 */

import { AO_IDF_DEPARTEMENTS } from '@/lib/ao/constants';

const IDF_SET = new Set<string>(AO_IDF_DEPARTEMENTS);

/**
 * NUTS 2021 level 3 (France métropolitaine, Corse, RUP) → code département.
 * Source : Eurostat NUTS 2021 (FR101–FR108 = Île-de-France, etc.).
 */
export const NUTS2021_TO_DEPT: Record<string, string> = {
  // Île-de-France (FR1 / FR10)
  FR101: '75', // Paris
  FR102: '77', // Seine-et-Marne
  FR103: '78', // Yvelines
  FR104: '91', // Essonne
  FR105: '92', // Hauts-de-Seine
  FR106: '93', // Seine-Saint-Denis
  FR107: '94', // Val-de-Marne
  FR108: '95', // Val-d’Oise
  // Centre — Val de Loire
  FRB01: '18', // Cher
  FRB02: '28', // Eure-et-Loir
  FRB03: '36', // Indre
  FRB04: '37', // Indre-et-Loire
  FRB05: '41', // Loir-et-Cher
  FRB06: '45', // Loiret
  // Bourgogne-Franche-Comté
  FRC11: '21', // Côte-d’Or
  FRC12: '58', // Nièvre
  FRC13: '71', // Saône-et-Loire
  FRC14: '89', // Yonne
  FRC21: '25', // Doubs
  FRC22: '39', // Jura
  FRC23: '70', // Haute-Saône
  FRC24: '90', // Territoire de Belfort
  // Normandie
  FRD11: '14', // Calvados
  FRD12: '50', // Manche
  FRD13: '61', // Orne
  FRD21: '27', // Eure
  FRD22: '76', // Seine-Maritime
  // Hauts-de-France
  FRE11: '59', // Nord
  FRE12: '62', // Pas-de-Calais
  FRE21: '02', // Aisne
  FRE22: '60', // Oise
  FRE23: '80', // Somme
  // Grand Est
  FRF11: '67', // Bas-Rhin
  FRF12: '68', // Haut-Rhin
  FRF21: '08', // Ardennes
  FRF22: '10', // Aube
  FRF23: '51', // Marne
  FRF24: '52', // Haute-Marne
  FRF31: '54', // Meurthe-et-Moselle
  FRF32: '55', // Meuse
  FRF33: '57', // Moselle
  FRF34: '88', // Vosges
  // Pays de la Loire
  FRG01: '44', // Loire-Atlantique
  FRG02: '49', // Maine-et-Loire
  FRG03: '53', // Mayenne
  FRG04: '72', // Sarthe
  FRG05: '85', // Vendée
  // Bretagne
  FRH01: '22', // Côtes-d’Armor
  FRH02: '29', // Finistère
  FRH03: '35', // Ille-et-Vilaine
  FRH04: '56', // Morbihan
  // Nouvelle-Aquitaine
  FRI11: '24', // Dordogne
  FRI12: '33', // Gironde
  FRI13: '40', // Landes
  FRI14: '47', // Lot-et-Garonne
  FRI15: '64', // Pyrénées-Atlantiques
  FRI21: '19', // Corrèze
  FRI22: '23', // Creuse
  FRI23: '87', // Haute-Vienne
  FRI31: '16', // Charente
  FRI32: '17', // Charente-Maritime
  FRI33: '79', // Deux-Sèvres
  FRI34: '86', // Vienne
  // Occitanie
  FRJ11: '11', // Aude
  FRJ12: '30', // Gard
  FRJ13: '34', // Hérault
  FRJ14: '48', // Lozère
  FRJ15: '66', // Pyrénées-Orientales
  FRJ21: '09', // Ariège
  FRJ22: '12', // Aveyron
  FRJ23: '31', // Haute-Garonne
  FRJ24: '32', // Gers
  FRJ25: '46', // Lot
  FRJ26: '65', // Hautes-Pyrénées
  FRJ27: '81', // Tarn
  FRJ28: '82', // Tarn-et-Garonne
  // Auvergne-Rhône-Alpes
  FRK11: '03', // Allier
  FRK12: '15', // Cantal
  FRK13: '43', // Haute-Loire
  FRK14: '63', // Puy-de-Dôme
  FRK21: '01', // Ain
  FRK22: '07', // Ardèche
  FRK23: '26', // Drôme
  FRK24: '38', // Isère
  FRK25: '42', // Loire
  FRK26: '69', // Rhône
  FRK27: '73', // Savoie
  FRK28: '74', // Haute-Savoie
  // Provence-Alpes-Côte d’Azur
  FRL01: '04', // Alpes-de-Haute-Provence
  FRL02: '05', // Hautes-Alpes
  FRL03: '06', // Alpes-Maritimes
  FRL04: '13', // Bouches-du-Rhône
  FRL05: '83', // Var
  FRL06: '84', // Vaucluse
  // Corse
  FRM01: '2A', // Corse-du-Sud
  FRM02: '2B', // Haute-Corse
  // Régions ultrapériphériques (NUTS 2021)
  FRY10: '971', // Guadeloupe
  FRY20: '972', // Martinique
  FRY30: '973', // Guyane
  FRY40: '974', // La Réunion
  FRY50: '976', // Mayotte
  /** Alias ponctuel vu dans d’anciens flux TED (Paris). */
  FR100: '75',
};

function regionForDept(dept: string): string | null {
  if (IDF_SET.has(dept)) return 'Île-de-France';
  return null;
}

function nutsRegionLabel(code: string): string | null {
  if (code === 'FR1' || code === 'FR10' || code.startsWith('FR10')) {
    return 'Île-de-France';
  }
  return null;
}

/** NUTS FR → département (NUTS3) ou région (NUTS1/2 sans dept unique). */
export function departementFromNuts(codes: string[] | null | undefined): {
  departement: string | null;
  region: string | null;
} {
  if (!codes?.length) return { departement: null, region: null };
  for (const raw of codes) {
    const code = String(raw || '')
      .trim()
      .toUpperCase();
    if (!code) continue;
    const nuts3 = NUTS2021_TO_DEPT[code];
    if (nuts3) return { departement: nuts3, region: regionForDept(nuts3) };
  }
  for (const raw of codes) {
    const code = String(raw || '')
      .trim()
      .toUpperCase();
    if (code === 'FR' || code === 'FRA') continue;
    if (code.startsWith('FR')) {
      return { departement: null, region: nutsRegionLabel(code) };
    }
  }
  return { departement: null, region: null };
}

/**
 * Département depuis un code postal français.
 * DOM/COM en 97x/98x (3 chiffres) ; Corse 200/201 → 2A, 202/206 → 2B.
 */
export function departementFromPostalCode(
  postal: string | null | undefined
): string | null {
  if (!postal) return null;
  const digits = String(postal).replace(/\D/g, '');
  if (digits.length < 2) return null;

  if (digits.startsWith('97') || digits.startsWith('98')) {
    if (digits.length < 3) return null;
    return digits.slice(0, 3);
  }

  if (digits.startsWith('20')) {
    const prefix3 = digits.slice(0, 3);
    if (prefix3 === '200' || prefix3 === '201') return '2A';
    if (prefix3 === '202' || prefix3 === '206') return '2B';
    return null;
  }

  return digits.slice(0, 2);
}

/**
 * NUTS + CP de lieu d’exécution d’abord.
 * Le CP acheteur ne sert qu’en secours pour `departement_acheteur`, jamais pour inventer le lieu des travaux.
 */
export function resolveTedGeo(input: {
  nutsCodes?: string[] | null;
  /** Codes postaux / villes du lieu d’exécution uniquement. */
  performancePostalCodes?: Array<string | null | undefined> | null;
  /** @deprecated Utiliser performancePostalCodes + buyerPostalCodes. */
  postalCodes?: Array<string | null | undefined> | null;
  buyerPostalCodes?: Array<string | null | undefined> | null;
}): {
  departement: string | null;
  region: string | null;
  departement_acheteur: string | null;
} {
  const fromNuts = departementFromNuts(input.nutsCodes);
  const perf =
    input.performancePostalCodes ?? input.postalCodes ?? [];
  let departement: string | null = fromNuts.departement;
  if (!departement) {
    for (const raw of perf) {
      const dept = departementFromPostalCode(raw);
      if (dept) {
        departement = dept;
        break;
      }
    }
  }

  let departement_acheteur: string | null = null;
  for (const raw of input.buyerPostalCodes ?? []) {
    const dept = departementFromPostalCode(raw);
    if (dept) {
      departement_acheteur = dept;
      break;
    }
  }

  return {
    departement,
    region: departement ? regionForDept(departement) : fromNuts.region,
    departement_acheteur,
  };
}

export function flattenPostalFields(
  ...fields: Array<string | string[] | null | undefined>
): string[] {
  const out: string[] = [];
  for (const field of fields) {
    if (field == null) continue;
    if (Array.isArray(field)) {
      for (const v of field) {
        const t = String(v || '').trim();
        if (t) out.push(t);
      }
    } else {
      const t = String(field).trim();
      if (t) out.push(t);
    }
  }
  return out;
}
