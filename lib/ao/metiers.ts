/**
 * Référentiel métiers OFC pour filtrer la veille AO.
 * Association CPV / préfixes / mots-clés — **pas** une classification officielle acheteur.
 * Afficher clairement comme « catégorie estimée ».
 */

import type { AoFamille } from '@/lib/ao/constants';
import { foldAoSearchText } from '@/lib/ao/text-search';

export type AoMetierGroupe = 'batiment' | 'travaux_publics' | 'moe_ingenierie';

export type AoMetierDef = {
  id: string;
  label: string;
  groupe: AoMetierGroupe;
  /** Familles catalogue où le métier est proposé en UI. */
  familles: AoFamille[];
  /** Préfixes CPV (chiffres, sans contrôle). */
  cpvPrefixes: string[];
  keywords: string[];
  /** Mots qui excluent le match mot-clé (évite faux positifs). */
  exclusions?: string[];
};

export const AO_METIER_GROUPES: Record<
  AoMetierGroupe,
  { label: string }
> = {
  batiment: { label: 'Bâtiment' },
  travaux_publics: { label: 'Travaux publics' },
  moe_ingenierie: { label: 'Maîtrise d’œuvre et ingénierie' },
};

/**
 * Grille maintenable — élargir avec prudence (faux positifs métier).
 * Sources d’inspiration : divisions CPV 45 / 71 + vocabulaire BTP courant.
 */
export const AO_METIERS: AoMetierDef[] = [
  // Bâtiment
  {
    id: 'gros-oeuvre',
    label: 'Gros œuvre et maçonnerie',
    groupe: 'batiment',
    familles: ['travaux'],
    cpvPrefixes: ['4521', '45262', '452623'],
    keywords: ['gros oeuvre', 'gros œuvre', 'maconnerie', 'maçonnerie', 'beton arme'],
  },
  {
    id: 'etancheite',
    label: 'Étanchéité',
    groupe: 'batiment',
    familles: ['travaux'],
    cpvPrefixes: ['45261'],
    keywords: ['etancheite', 'étanchéité', 'etanche'],
  },
  {
    id: 'couverture',
    label: 'Couverture',
    groupe: 'batiment',
    familles: ['travaux'],
    cpvPrefixes: ['45261'],
    keywords: ['couverture', 'toiture', 'zinguerie'],
    exclusions: ['etancheite'],
  },
  {
    id: 'charpente',
    label: 'Charpente',
    groupe: 'batiment',
    familles: ['travaux'],
    cpvPrefixes: ['45261', '45421'],
    keywords: ['charpente'],
  },
  {
    id: 'menuiserie',
    label: 'Menuiserie',
    groupe: 'batiment',
    familles: ['travaux'],
    cpvPrefixes: ['45421', '454211'],
    keywords: ['menuiserie', 'fenetre', 'fenêtre', 'huisserie'],
  },
  {
    id: 'metallerie',
    label: 'Métallerie et serrurerie',
    groupe: 'batiment',
    familles: ['travaux'],
    cpvPrefixes: ['45421', '443'],
    keywords: ['metallerie', 'métallerie', 'serrurerie', 'garde-corps'],
  },
  {
    id: 'electricite',
    label: 'Électricité',
    groupe: 'batiment',
    familles: ['travaux'],
    cpvPrefixes: ['4531', '45311'],
    keywords: ['electricite', 'électricité', 'courants faibles', 'cfi'],
  },
  {
    id: 'cvc-plomberie',
    label: 'CVC et plomberie',
    groupe: 'batiment',
    familles: ['travaux'],
    cpvPrefixes: ['4533', '45331', '45332'],
    keywords: ['cvc', 'plomberie', 'chauffage', 'ventilation', 'clim'],
  },
  {
    id: 'isolation',
    label: 'Isolation',
    groupe: 'batiment',
    familles: ['travaux'],
    cpvPrefixes: ['4532', '45321'],
    keywords: ['isolation', 'iti', 'ite'],
  },
  {
    id: 'facades',
    label: 'Façades et ravalement',
    groupe: 'batiment',
    familles: ['travaux'],
    cpvPrefixes: ['4544', '454421'],
    keywords: ['facade', 'façade', 'ravalement', 'enduit'],
  },
  {
    id: 'peinture',
    label: 'Peinture',
    groupe: 'batiment',
    familles: ['travaux'],
    cpvPrefixes: ['4544', '454421'],
    keywords: ['peinture', 'revêtement mural'],
  },
  {
    id: 'revetements',
    label: 'Revêtements',
    groupe: 'batiment',
    familles: ['travaux'],
    cpvPrefixes: ['4543', '45432'],
    keywords: ['carrelage', 'revetement', 'revêtement', 'sol souple'],
  },
  {
    id: 'renovation-energetique',
    label: 'Rénovation énergétique',
    groupe: 'batiment',
    familles: ['travaux'],
    cpvPrefixes: ['4521', '4532', '71314'],
    keywords: ['renovation energetique', 'rénovation énergétique', 're2020', 'bbc'],
  },
  {
    id: 'demolition',
    label: 'Démolition et désamiantage',
    groupe: 'batiment',
    familles: ['travaux'],
    cpvPrefixes: ['4511', '45111'],
    keywords: ['demolition', 'démolition', 'desamiantage', 'désamiantage', 'curage'],
  },
  // Travaux publics
  {
    id: 'terrassement',
    label: 'Terrassement',
    groupe: 'travaux_publics',
    familles: ['travaux'],
    cpvPrefixes: ['4511', '45112'],
    keywords: ['terrassement', 'deblai', 'remblai'],
  },
  {
    id: 'vrd',
    label: 'VRD',
    groupe: 'travaux_publics',
    familles: ['travaux'],
    cpvPrefixes: ['4523', '45233'],
    keywords: ['vrd', 'voirie reseaux'],
  },
  {
    id: 'voirie',
    label: 'Voirie',
    groupe: 'travaux_publics',
    familles: ['travaux'],
    cpvPrefixes: ['45233', '452331'],
    keywords: ['voirie', 'chaussee', 'chaussée', 'enrobe', 'enrobé'],
  },
  {
    id: 'assainissement',
    label: 'Assainissement',
    groupe: 'travaux_publics',
    familles: ['travaux'],
    cpvPrefixes: ['45232', '452324'],
    keywords: ['assainissement', 'egout', 'égout', 'eaux usees'],
  },
  {
    id: 'reseaux',
    label: 'Réseaux',
    groupe: 'travaux_publics',
    familles: ['travaux'],
    cpvPrefixes: ['4523', '4531'],
    keywords: ['reseaux', 'réseaux', 'enfouissement', 'distribution'],
  },
  {
    id: 'amenagement-urbain',
    label: 'Aménagement urbain',
    groupe: 'travaux_publics',
    familles: ['travaux'],
    cpvPrefixes: ['45233', '45112'],
    keywords: ['amenagement urbain', 'aménagement urbain', 'espace public', 'paysager'],
  },
  {
    id: 'ouvrages-art',
    label: 'Ouvrages d’art',
    groupe: 'travaux_publics',
    familles: ['travaux'],
    cpvPrefixes: ['45221', '452211'],
    keywords: ['ouvrage d art', "ouvrage d'art", 'pont', 'viaduc'],
  },
  {
    id: 'hydraulique',
    label: 'Travaux hydrauliques',
    groupe: 'travaux_publics',
    familles: ['travaux'],
    cpvPrefixes: ['4524', '45246'],
    keywords: ['hydraulique', 'barrage', 'digue', 'cours d eau'],
  },
  // MOE / ingénierie
  {
    id: 'architecture',
    label: 'Architecture',
    groupe: 'moe_ingenierie',
    familles: ['archi_inge'],
    cpvPrefixes: ['712', '7121', '7122'],
    keywords: ['architecture', 'architecte'],
  },
  {
    id: 'maitrise-oeuvre',
    label: 'Maîtrise d’œuvre',
    groupe: 'moe_ingenierie',
    familles: ['archi_inge'],
    cpvPrefixes: ['712', '713', '715'],
    keywords: ['maitrise d oeuvre', 'maîtrise d’œuvre', 'moe', 'maitre d oeuvre'],
  },
  {
    id: 'ingenierie',
    label: 'Ingénierie',
    groupe: 'moe_ingenierie',
    familles: ['archi_inge'],
    cpvPrefixes: ['713', '7131', '7132'],
    keywords: ['ingenierie', 'ingénierie', 'bureau d etudes', "bureau d'études"],
  },
  {
    id: 'amo',
    label: 'Assistance à maîtrise d’ouvrage',
    groupe: 'moe_ingenierie',
    familles: ['archi_inge'],
    cpvPrefixes: ['715', '794'],
    keywords: ['amo', 'assistance a maitrise', 'assistance à maîtrise'],
    exclusions: ['amoa informatique'],
  },
  {
    id: 'opc',
    label: 'OPC',
    groupe: 'moe_ingenierie',
    familles: ['archi_inge'],
    cpvPrefixes: ['715', '7152'],
    keywords: ['opc', 'ordonnancement', 'pilotage coordination'],
  },
  {
    id: 'economie-construction',
    label: 'Économie de la construction',
    groupe: 'moe_ingenierie',
    familles: ['archi_inge'],
    cpvPrefixes: ['7131', '71311'],
    keywords: ['economiste', 'économiste', 'quantitatif', 'dpgf', 'metrage'],
  },
  {
    id: 'etudes-techniques',
    label: 'Études techniques',
    groupe: 'moe_ingenierie',
    familles: ['archi_inge'],
    cpvPrefixes: ['713', '7132'],
    keywords: ['etude technique', 'étude technique', 'bet ', 'structure', 'fluides'],
  },
  {
    id: 'controle-technique',
    label: 'Contrôle technique',
    groupe: 'moe_ingenierie',
    familles: ['archi_inge'],
    cpvPrefixes: ['716', '7163'],
    keywords: ['controle technique', 'contrôle technique', 'bureau de controle'],
  },
];

export const AO_METIER_BY_ID: Record<string, AoMetierDef> = Object.fromEntries(
  AO_METIERS.map((m) => [m.id, m])
);

export function parseAoMetierIds(raw: string | null | undefined): string[] {
  if (!raw?.trim()) return [];
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter((id) => Boolean(AO_METIER_BY_ID[id]));
}

/** Match métier estimé (CPV OU mots-clés, hors exclusions). */
export function avisMatchesMetier(
  row: { titre?: string | null; resume?: string | null; cpv_principal?: string | null },
  metierId: string
): boolean {
  const def = AO_METIER_BY_ID[metierId];
  if (!def) return false;
  const cpv = (row.cpv_principal || '').replace(/\D/g, '');
  if (cpv && def.cpvPrefixes.some((p) => cpv.startsWith(p))) return true;

  const blob = foldAoSearchText(`${row.titre || ''} ${row.resume || ''}`);
  if (def.exclusions?.some((ex) => blob.includes(foldAoSearchText(ex)))) return false;
  return def.keywords.some((kw) => blob.includes(foldAoSearchText(kw)));
}

/** OU entre métiers sélectionnés. */
export function avisMatchesAnyMetier(
  row: { titre?: string | null; resume?: string | null; cpv_principal?: string | null },
  metierIds: string[]
): boolean {
  if (metierIds.length === 0) return true;
  return metierIds.some((id) => avisMatchesMetier(row, id));
}

export function metiersEstimésForAvis(row: {
  titre?: string | null;
  resume?: string | null;
  cpv_principal?: string | null;
  famille?: AoFamille | null;
}): AoMetierDef[] {
  return AO_METIERS.filter((m) => {
    if (row.famille && !m.familles.includes(row.famille)) return false;
    return avisMatchesMetier(row, m.id);
  });
}
