import Link from 'next/link';
import { GUIDE_IA_BTP_PATH } from '@/lib/guide-ia-btp';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';

export type GuideIaBtpEncartAnchorVariant =
  | 'guide-ia-btp-gratuit'
  | '31-prompts'
  | 'guide-pratique';

const ANCHORS: Record<
  GuideIaBtpEncartAnchorVariant,
  { hrefLabel: string; title: string }
> = {
  'guide-ia-btp-gratuit': {
    hrefLabel: 'guide IA BTP gratuit',
    title: 'Guide gratuit',
  },
  '31-prompts': {
    hrefLabel: '31 prompts ChatGPT pour le BTP',
    title: 'Guide gratuit',
  },
  'guide-pratique': {
    hrefLabel: 'guide pratique de l’IA dans le BTP',
    title: 'Guide gratuit',
  },
};

type Props = {
  variant: GuideIaBtpEncartAnchorVariant;
  className?: string;
};

/**
 * Encart maillage — titre + 1 phrase + lien vers `/ressources/guide-ia-btp`.
 */
export function GuideIaBtpEncart({ variant, className = '' }: Props) {
  const { hrefLabel, title } = ANCHORS[variant];

  return (
    <aside
      className={`rounded-2xl border border-slate-200 bg-[#F2F2F2] p-5 sm:p-6 ${className}`.trim()}
      aria-labelledby={`encart-guide-ia-btp-${variant}`}
    >
      <h2
        id={`encart-guide-ia-btp-${variant}`}
        className="font-display text-lg font-bold text-slate-900"
      >
        {title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-700">
        27 pages, 9 cas pratiques et 31 consignes ChatGPT et Claude pour préparer vos documents
        de chantier — gratuit, sans inscription.
      </p>
      <p className="mt-3">
        <Link href={GUIDE_IA_BTP_PATH} className={`font-semibold ${OFC_LINK}`}>
          {hrefLabel}
        </Link>
      </p>
    </aside>
  );
}
