import { createHash } from 'node:crypto';
import { createAdminClient } from '@/lib/supabase/admin';
import { OPCO_PEC_REGLES_SEED } from '@/lib/opco-pec/referentiel-seed';

export const OPCO_PEC_VEILLE_URLS = [
  'https://www.constructys.fr/decouvrez-les-modalites-de-participation-financiere-2027/',
  'https://www.constructys.fr/conditions-de-prise-en-charge-2/',
  'https://www.constructys.fr/wp-content/uploads/BATIMENT-Modalites-2027.zip',
  'https://www.constructys.fr/wp-content/uploads/TP-Modalites-2027.zip',
  'https://www.constructys.fr/wp-content/uploads/NEGOCE-Modalites-2027.zip',
  'https://www.opco-atlas.fr/criteres-financement',
  'https://www.opco-atlas.fr/criteres-financement/bureaux-detudes-techniques-ingenieurs-et-conseils',
  'https://www.opco-atlas.fr/criteres-financement/economistes-de-la-construction',
  'https://www.opco-atlas.fr/entreprise/beneficier-fse.html',
  'https://www.opco-atlas.fr/faq/fse.html',
] as const;

function hashBuffer(buffer: ArrayBuffer): string {
  return createHash('sha256').update(Buffer.from(buffer)).digest('hex');
}

export async function executerVeilleOpcoPec(): Promise<{
  readonly checked: number;
  readonly alertes: number;
}> {
  const supabase = createAdminClient();
  let alertes = 0;
  let checked = 0;

  for (const url of OPCO_PEC_VEILLE_URLS) {
    try {
      const response = await fetch(url, { redirect: 'follow' });
      const hash = hashBuffer(await response.arrayBuffer());
      const { data: previous } = await supabase
        .from('opco_pec_veille_snapshots')
        .select('content_hash')
        .eq('source_url', url)
        .order('checked_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      await supabase.from('opco_pec_veille_snapshots').insert({
        source_url: url,
        content_hash: hash,
      });
      checked += 1;

      if (previous?.content_hash && previous.content_hash !== hash) {
        const brouillonId = `veille-${Date.now()}-${alertes}`;
        const modele = OPCO_PEC_REGLES_SEED[0];
        await supabase.from('opco_pec_regles').upsert({
          id: brouillonId,
          statut: 'brouillon',
          payload: {
            ...modele,
            id: brouillonId,
            statut: 'brouillon',
            auteurValidation: null,
            notes: `Brouillon créé par la veille : modification détectée sur ${url}. Aucune activation automatique.`,
          },
          updated_by: 'veille-hebdomadaire',
        });
        await supabase.from('opco_pec_alertes').insert({
          source_url: url,
          message: `Modification détectée sur ${url}. Un brouillon a été créé, sans activation.`,
          brouillon_regle_id: brouillonId,
        });
        alertes += 1;
      }
    } catch (error) {
      console.error('Veille OPCO', url, error);
    }
  }

  return { checked, alertes };
}
