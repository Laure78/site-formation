import { aoUrgenceLimite } from '@/lib/ao/display';

/** Badge J-3 (rouge) / J-7 (orange) près de la date limite. */
export function AoUrgenceBadge({
  dateLimite,
}: {
  dateLimite: string | null | undefined;
}) {
  const urgence = aoUrgenceLimite(dateLimite);
  if (!urgence) return null;

  if (urgence === 'j3') {
    return (
      <span className="inline-flex rounded-full bg-[#FEE2E2] px-2.5 py-0.5 text-xs font-semibold text-[#B91C1C] ring-1 ring-inset ring-[#FECACA]">
        J-3
      </span>
    );
  }

  return (
    <span className="inline-flex rounded-full bg-[#FFEDD5] px-2.5 py-0.5 text-xs font-semibold text-[#C2410C] ring-1 ring-inset ring-[#FED7AA]">
      J-7
    </span>
  );
}
