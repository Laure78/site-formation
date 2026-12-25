import { OpcoPecAdminClient } from '@/app/admin/pec-opco/OpcoPecAdminClient';
import { listerAdminOpcoPec } from '@/lib/opco-pec/admin-ops';
import { OPCO_PEC_REGLAGE_DEFAUT, OPCO_PEC_REGLES_SEED } from '@/lib/opco-pec/referentiel-seed';

export default async function AdminPecOpcoPage() {
  let data;
  try {
    data = await listerAdminOpcoPec();
  } catch {
    data = {
      regles: OPCO_PEC_REGLES_SEED,
      reglage: OPCO_PEC_REGLAGE_DEFAUT,
      historique: [],
      alertes: [],
    };
  }

  return (
    <div className="p-4 md:p-8">
      <h1 className="font-display text-2xl font-bold text-slate-900">PEC OPCO</h1>
      <p className="mt-2 max-w-3xl text-sm text-slate-600">
        Référentiel de prise en charge. Une règle n’est publique qu’après validation. La veille
        crée une alerte et un brouillon, jamais une activation automatique. Les montants FSE+
        restent réservés à cet espace tant que la subrogation OFC n’est pas validée.
      </p>
      <div className="mt-6">
        <OpcoPecAdminClient
          regles={data.regles}
          reglage={data.reglage}
          historique={data.historique}
          alertes={data.alertes}
        />
      </div>
    </div>
  );
}
