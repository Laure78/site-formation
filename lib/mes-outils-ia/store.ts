import { createAdminClient } from '@/lib/supabase/admin';
import {
  MES_OUTILS_IA_DEFAULTS,
  type MesOutilIa,
  type MesOutilIaIcon,
} from '@/lib/mes-outils-ia/catalog';
import { parseFeatures, parseSecondaryLinks } from '@/lib/mes-outils-ia/validate';

type MesOutilIaRow = {
  id: string;
  name: string;
  category: string;
  description: string;
  url: string;
  image_src: string;
  image_alt: string;
  icon: string;
  features: unknown;
  secondary_links: unknown;
  sort_order: number;
  is_active: boolean;
  cta_label: string;
};

function mapRow(row: MesOutilIaRow): MesOutilIa {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    description: row.description,
    url: row.url,
    imageSrc: row.image_src,
    imageAlt: row.image_alt,
    icon: (row.icon || 'layout-grid') as MesOutilIaIcon,
    features: parseFeatures(row.features),
    sortOrder: row.sort_order,
    isActive: row.is_active,
    ctaLabel: row.cta_label || 'Ouvrir',
    secondaryLinks: parseSecondaryLinks(row.secondary_links),
  };
}

function defaultsSorted(): MesOutilIa[] {
  return [...MES_OUTILS_IA_DEFAULTS].sort((a, b) => a.sortOrder - b.sortOrder);
}

/** Ajoute les fiches catalogue absentes de la base, sans réactiver un outil désactivé. */
function withMissingDefaults(outils: MesOutilIa[], knownIds: Iterable<string>): MesOutilIa[] {
  const ids = new Set(knownIds);
  const missing = defaultsSorted().filter((outil) => outil.isActive && !ids.has(outil.id));
  return [...outils, ...missing].sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name, 'fr'));
}

async function fetchRows(): Promise<MesOutilIaRow[] | null> {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY || !process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return null;
  }
  try {
    const admin = createAdminClient();
    const { data, error } = await admin
      .from('mes_outils_ia')
      .select(
        'id, name, category, description, url, image_src, image_alt, icon, features, secondary_links, sort_order, is_active, cta_label'
      )
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true });
    if (error) return null;
    return (data ?? []) as MesOutilIaRow[];
  } catch {
    return null;
  }
}

/** Catalogue affiché sur la page partageable (outils actifs uniquement). */
export async function listActiveMesOutilsIa(): Promise<MesOutilIa[]> {
  const rows = await fetchRows();
  if (!rows || rows.length === 0) {
    return defaultsSorted().filter((outil) => outil.isActive);
  }
  const mapped = rows.map(mapRow);
  return withMissingDefaults(
    mapped
      .filter((outil) => outil.isActive)
      .map((outil) => ({
        ...outil,
        secondaryLinks: outil.secondaryLinks.filter(
          (link) =>
            !link.href.includes('/acces-admin') &&
            !link.href.includes('/espace-formateurs/connexion')
        ),
      })),
    mapped.map((outil) => outil.id),
  );
}

/** Catalogue complet pour l’administration propriétaire. */
export async function listAllMesOutilsIa(): Promise<{
  outils: MesOutilIa[];
  source: 'database' | 'defaults';
}> {
  const rows = await fetchRows();
  if (!rows) {
    return { outils: defaultsSorted(), source: 'defaults' };
  }
  if (rows.length === 0) {
    return { outils: defaultsSorted(), source: 'defaults' };
  }
  const mapped = rows.map(mapRow);
  return {
    outils: withMissingDefaults(mapped, mapped.map((outil) => outil.id)),
    source: 'database',
  };
}

export async function isMesOutilsIaTableReady(): Promise<boolean> {
  const rows = await fetchRows();
  return rows !== null;
}

function toRow(outil: MesOutilIa): MesOutilIaRow {
  return {
    id: outil.id,
    name: outil.name,
    category: outil.category,
    description: outil.description,
    url: outil.url,
    image_src: outil.imageSrc,
    image_alt: outil.imageAlt,
    icon: outil.icon,
    features: outil.features,
    secondary_links: outil.secondaryLinks,
    sort_order: outil.sortOrder,
    is_active: outil.isActive,
    cta_label: outil.ctaLabel,
  };
}

export async function upsertMesOutilIa(outil: MesOutilIa): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const admin = createAdminClient();
    const { error } = await admin.from('mes_outils_ia').upsert(
      {
        ...toRow(outil),
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    );
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Enregistrement impossible.' };
  }
}

export async function setMesOutilIaActive(
  id: string,
  isActive: boolean
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const admin = createAdminClient();
    const { error } = await admin
      .from('mes_outils_ia')
      .update({ is_active: isActive, updated_at: new Date().toISOString() })
      .eq('id', id);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Mise à jour impossible.' };
  }
}

export async function reorderMesOutilsIa(
  orderedIds: string[]
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const admin = createAdminClient();
    for (let i = 0; i < orderedIds.length; i += 1) {
      const id = orderedIds[i];
      if (!id) continue;
      const { error } = await admin
        .from('mes_outils_ia')
        .update({ sort_order: (i + 1) * 10, updated_at: new Date().toISOString() })
        .eq('id', id);
      if (error) return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Réorganisation impossible.' };
  }
}

/** Copie les fiches par défaut si la table est vide — premier enregistrement admin. */
export async function seedMesOutilsIaDefaultsIfEmpty(): Promise<void> {
  const rows = await fetchRows();
  if (!rows || rows.length > 0) return;
  const admin = createAdminClient();
  await admin.from('mes_outils_ia').upsert(
    defaultsSorted().map((outil) => toRow(outil)),
    { onConflict: 'id' }
  );
}
