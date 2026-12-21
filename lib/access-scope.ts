/** Contrôles de périmètre testables sans base (identités fictives). */

export function canTrainerSeeMission(
  trainerRecordId: string | null | undefined,
  missionTrainerId: string | null | undefined
): boolean {
  return Boolean(trainerRecordId && missionTrainerId && trainerRecordId === missionTrainerId);
}

export function canTrainerSeeTrainerDossier(
  viewerTrainerId: string | null | undefined,
  targetTrainerId: string | null | undefined,
  viewerIsOrgAdmin: boolean
): boolean {
  if (viewerIsOrgAdmin) return true;
  return Boolean(viewerTrainerId && targetTrainerId && viewerTrainerId === targetTrainerId);
}

export function canLearnerSeeOtherLearner(
  viewerUserId: string | null | undefined,
  targetUserId: string | null | undefined
): boolean {
  return Boolean(viewerUserId && targetUserId && viewerUserId === targetUserId);
}
