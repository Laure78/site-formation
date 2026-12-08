import { getFormationByCode } from '@/data/formations';
import {
  IA_CATALOGUE_FORMATION_CODES,
  type IaCatalogueFormationCode,
} from '@/lib/formateurs/ia-formateurs-config';

export type HubFormationFilterOption = {
  id: IaCatalogueFormationCode;
  label: string;
};

/** Libellés formations — filtre hub /formateurs (résolus côté serveur). */
export function getHubFormationFilterOptions(): readonly HubFormationFilterOption[] {
  return IA_CATALOGUE_FORMATION_CODES.map((code) => {
    const f = getFormationByCode(code);
    return { id: code, label: f?.titre ?? code };
  });
}