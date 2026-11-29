import { CopyPromptButton } from '@/components/CopyPromptButton';
import { GUIDE_CDT_SKILL_SKELETON } from '@/lib/guide-conducteur-travaux-landing-content';

type Props = {
  className?: string;
};

/** Bloc squelette skill — rendu serveur + bouton copier client. */
export function GuideConducteurSkillSkeletonPanel({ className = '' }: Props) {
  return (
    <div className={`rounded-xl border border-[#DAE3F0] bg-[#F8FAFC] p-4 md:p-5 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-sm font-bold text-[#081A3D]">Squelette universel (bonus p. 56)</p>
        <CopyPromptButton text={GUIDE_CDT_SKILL_SKELETON} label="Copier le squelette" />
      </div>
      <pre className="mt-3 max-h-[min(24rem,60vh)] overflow-auto rounded-lg border border-slate-200 bg-[#0F172A] p-4 text-xs leading-relaxed text-slate-100 md:text-sm">
        {GUIDE_CDT_SKILL_SKELETON}
      </pre>
    </div>
  );
}