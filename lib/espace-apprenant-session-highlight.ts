export type LearnerOperationalSession = {
  sessionId: string;
  name: string;
  startsOn: string | null;
  endsOn: string | null;
  scheduleText: string | null;
  location: string | null;
  trainerName: string | null;
  status: string;
};

const HIDDEN_HIGHLIGHT_STATUSES = new Set(['annulee', 'cloturee']);
const PAST_HIGHLIGHT_STATUSES = new Set(['terminee', 'cloturee', 'annulee']);

/** Date calendaire Europe/Paris (YYYY-MM-DD). */
export function parisCalendarToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(now);
}

function sessionEnd(session: LearnerOperationalSession): string {
  return session.endsOn ?? session.startsOn ?? '';
}

/**
 * Session à mettre en avant : d’abord celle en cours aujourd’hui,
 * sinon la prochaine date future. Jamais une session passée ou annulée.
 */
export function pickLearnerHighlightedSession(
  sessions: LearnerOperationalSession[],
  today: string = parisCalendarToday()
): LearnerOperationalSession | null {
  const visible = sessions.filter((s) => !HIDDEN_HIGHLIGHT_STATUSES.has(s.status));

  const inProgress = visible.find((s) => {
    if (s.status === 'terminee') return false;
    const start = s.startsOn ?? '';
    const end = sessionEnd(s);
    if (s.status === 'en_cours') {
      if (!start) return true;
      return end ? end >= today : start <= today;
    }
    return Boolean(start && end && start <= today && end >= today);
  });
  if (inProgress) return inProgress;

  return (
    visible.find(
      (s) => (s.startsOn ?? '') >= today && !PAST_HIGHLIGHT_STATUSES.has(s.status)
    ) ?? null
  );
}
