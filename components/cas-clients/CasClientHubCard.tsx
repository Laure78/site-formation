import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, Users } from 'lucide-react';
import { CasClientCardCategoryIcon } from '@/components/cas-clients/CasClientHubIcons';
import type { CasClientHubCardView } from '@/lib/cas-clients-hub-presentation';
import { OFC_CARD, OFC_CARD_ARROW } from '@/lib/ofc-interaction-classes';

type Props = {
  card: CasClientHubCardView;
  /** Priorité LCP uniquement sur la 1ʳᵉ carte visible. */
  priority?: boolean;
};

export function CasClientHubCard({ card, priority = false }: Props) {
  return (
    <article className={`${OFC_CARD} group flex h-full flex-col overflow-hidden p-0`}>
      <Link
        href={card.href}
        className="flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
        aria-label={`Voir le cas : ${card.title}`}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
          <Image
            src={card.photo.src}
            alt={card.photo.alt}
            title={card.photo.title}
            width={card.photo.width}
            height={card.photo.height}
            className="h-full w-full object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.03] motion-reduce:transition-none"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
            quality={75}
            priority={priority}
          />
          <span className="absolute left-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-white/95 text-[#377CF3] shadow-sm">
            <CasClientCardCategoryIcon icon={card.icon} className="h-[1.05rem] w-[1.05rem]" />
          </span>
        </div>

        <div className="flex flex-1 flex-col px-5 pb-5 pt-4 md:px-5 md:pb-5 md:pt-4">
          <h3 className="font-display text-[1.05rem] font-bold leading-snug text-[#0B1220] md:text-[1.1rem]">
            {card.title}
          </h3>

          {/* Maquette : accroche courte ; enrichi si les 4 blocs structurés existent. */}
          {card.problematique || card.solution || card.resultat ? (
            <dl className="mt-3 space-y-2.5 text-sm leading-snug text-[#475569]">
              {card.contexte ? (
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-wide text-[#377CF3]">
                    Profil &amp; contexte
                  </dt>
                  <dd className="mt-0.5 line-clamp-2">{card.contexte}</dd>
                </div>
              ) : null}
              {card.problematique ? (
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-wide text-[#377CF3]">
                    Problématique
                  </dt>
                  <dd className="mt-0.5 line-clamp-2">{card.problematique}</dd>
                </div>
              ) : null}
              {card.solution ? (
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-wide text-[#377CF3]">
                    Solution IA
                  </dt>
                  <dd className="mt-0.5 line-clamp-2">{card.solution}</dd>
                </div>
              ) : null}
              {card.resultat ? (
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-wide text-[#377CF3]">
                    Résultat
                  </dt>
                  <dd className="mt-0.5 line-clamp-2 font-medium text-[#0B1220]">
                    {card.resultat}
                  </dd>
                </div>
              ) : null}
            </dl>
          ) : (
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#475569]">
              {card.contexte}
            </p>
          )}

          <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#DCE4EF]/90 pt-4 text-xs font-medium text-[#475569]">
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-[#377CF3]" aria-hidden strokeWidth={1.75} />
              {card.modalite}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#377CF3]" aria-hidden strokeWidth={1.75} />
              {card.dureeLabel}
            </span>
            <span className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-[#377CF3]">
              Voir le cas
              <ArrowRight className={`${OFC_CARD_ARROW} h-4 w-4`} aria-hidden />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
