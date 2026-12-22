import { requireExtranetTrainerAccess } from '@/lib/extranet-formateurs/access';
import { fetchMissionsForTrainer } from '@/lib/extranet-formateurs/queries-phase2';
import {
  fetchCompetencyEvaluationsForTrainer,
  fetchMissionFeedbacksForTrainer,
} from '@/lib/extranet-formateurs/queries-phase3';
import { QualiteTrainerView } from '@/components/espace-formateurs/QualiteTrainerView';

export default async function EspaceFormateursQualitePage() {
  const access = await requireExtranetTrainerAccess();
  if (!access.ok) return null;

  const [evaluations, missions, feedbacks] = await Promise.all([
    fetchCompetencyEvaluationsForTrainer(access.trainer.id),
    fetchMissionsForTrainer(access.trainer.id),
    fetchMissionFeedbacksForTrainer(access.trainer.id),
  ]);

  const submitted = new Set((feedbacks ?? []).map((f) => f.mission_id));
  const missionsForFeedback = missions.filter(
    (m) => ['completed', 'in_progress'].includes(m.status) && !submitted.has(m.id)
  );

  return <QualiteTrainerView evaluations={evaluations} missionsForFeedback={missionsForFeedback} />;
}
