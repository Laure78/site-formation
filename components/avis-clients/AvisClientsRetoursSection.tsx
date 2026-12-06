import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { RetoursFormationsInterventionCard } from '@/components/retours-formations/RetoursFormationsInterventionCard';
import { getPublishedRetoursFormations } from '@/lib/retours-formations';
import { LINKS } from '@/lib/internal-links';
import { OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

const RETOURS_HUB_LIMIT = 3;

export function AvisClientsRetoursSection() {
  const interventions = getPublishedRetoursFormations().slice(0, RETOURS_HUB_LIMIT);

  if (interventions.length === 0) return null;

  return (
    <section className={OFC_SEC.muted} aria-labelledby="retours-formation-title">
      <div className={OFC_SECTION_INNER}>
        <Reveal>
          <h2
            id="retours-formation-title"
            className="font-display text-2xl font-bold text-slate-900 md:text-2xl"
          >
            Découvrez nos interventions auprès des professionnels du BTP
          </h2>
          <p className="mt-4 max-w-3xl text-slate-600 md:text-lg">
            Retours de terrain, photos et contextes des sessions menées par{' '}
            <Link href={LINKS.formateurs} className="font-medium text-[var(--accent)] hover:underline">
              l&apos;équipe de formateurs
            </Link>{' '}
            — complément aux avis Google.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {interventions.map((intervention, index) => (
            <Reveal key={intervention.slug} delay={index * 60}>
              <RetoursFormationsInterventionCard intervention={intervention} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <Link href={LINKS.retoursFormations} className={`${OFC_CTA_SECONDARY} inline-flex`}>
            Voir tous les retours de formation
          </Link>
        </Reveal>
      </div>
    </section>
  );
}