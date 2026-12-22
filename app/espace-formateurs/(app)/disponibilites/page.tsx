import { requireExtranetTrainerAccess } from '@/lib/extranet-formateurs/access';
import { createAdminClient } from '@/lib/supabase/admin';
import { TrainerAvailabilitiesClient } from '@/components/espace-formateurs/TrainerAvailabilitiesClient';

const JOURS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];

export default async function EspaceFormateursDisponibilitesPage() {
  const access = await requireExtranetTrainerAccess();
  if (!access.ok) return null;
  const admin = createAdminClient();
  const { data, error } = await admin
    .from('extranet_trainer_availabilities')
    .select('id, weekday, start_time, end_time, notes')
    .eq('trainer_id', access.trainer.id)
    .order('weekday')
    .order('start_time');

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-2xl font-bold text-slate-900">Mes disponibilités</h1>
        <p className="mt-1 text-sm text-slate-600">
          Indiquez les créneaux où vous pouvez intervenir en présentiel. Ces informations aident le
          pilotage ; elles ne confirment pas une affectation.
        </p>
      </header>
      {error ? (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          Les disponibilités ne sont pas encore disponibles sur cet environnement.
        </p>
      ) : (
        <TrainerAvailabilitiesClient rows={data ?? []} jours={JOURS} />
      )}
    </div>
  );
}
