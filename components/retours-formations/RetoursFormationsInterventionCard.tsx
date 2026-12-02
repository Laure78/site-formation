import Image from 'next/image';
import { Badge } from '@/components/ui/Badge';
import { Card, CardArrow } from '@/components/ui/Card';
import type { RetourFormationEntry } from '@/lib/retours-formations';
import { RETOURS_FORMATION_CATEGORIES } from '@/lib/retours-formations';
import { OFC_TYPE_H3 } from '@/lib/ofc-interaction-classes';

type Props = {
  intervention: RetourFormationEntry;
};

export function RetoursFormationsInterventionCard({ intervention }: Props) {
  const category = RETOURS_FORMATION_CATEGORIES.find((c) => c.id === intervention.categoryId);

  return (
    <Card href={intervention.href} className="group flex flex-col overflow-hidden p-0">
      <div className="flex aspect-[16/10] w-full items-center justify-center bg-white p-6 sm:p-8">
        <div className="relative h-full w-full max-w-[280px]">
          <Image
            src={intervention.logoSrc}
            alt={intervention.logoAlt}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 80vw, 280px"
            loading="lazy"
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col border-t border-slate-100 p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          {category ? <Badge className="w-fit">{category.label}</Badge> : null}
          <span className="text-xs font-medium text-ofc-ink-muted">{intervention.dateLabelFr}</span>
        </div>
        <h3 className={`${OFC_TYPE_H3} mt-3 group-hover:text-ofc-accent`}>{intervention.cardTitle}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ofc-ink-muted">{intervention.description}</p>
        <ul className="mt-4 space-y-1.5 text-sm text-ofc-ink-muted">
          {intervention.keyFacts.map((fact) => (
            <li key={fact} className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#377CF3]" aria-hidden />
              <span>{fact}</span>
            </li>
          ))}
        </ul>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ofc-accent">
          Découvrir l’intervention
          <CardArrow />
        </span>
      </div>
    </Card>
  );
}