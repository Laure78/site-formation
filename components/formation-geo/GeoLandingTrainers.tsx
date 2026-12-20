import Link from 'next/link';
import { GeoLandingFormateurCard } from '@/components/formation-geo/GeoLandingFormateurCard';
import type { FormateurProfile } from '@/lib/formateurs';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK, OFC_TYPE_H2, OFC_TYPE_LEAD } from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

type Props = {
  formateurs: readonly FormateurProfile[];
  zoneLabel: string;
};

export function GeoLandingTrainers({ formateurs, zoneLabel }: Props) {
  return (
    <section
      id="formateurs"
      className={`${OFC_SEC.muted} scroll-mt-[calc(var(--site-header-height)+0.75rem)]`}
      aria-labelledby="geo-formateurs-titre"
    >
      <div className={OFC_SECTION_INNER}>
        <h2 id="geo-formateurs-titre" className={OFC_TYPE_H2}>
          Les formateurs qui accompagnent vos équipes
        </h2>
        <p className={`mt-3 max-w-3xl ${OFC_TYPE_LEAD}`}>
          Intervenants pouvant couvrir {zoneLabel}. L’affectation dépend du programme choisi et des
          disponibilités.
        </p>
        {formateurs.length === 0 ? (
          <p className="mt-6 text-[#42526B]">
            Contactez-nous pour connaître le formateur disponible sur votre créneau.
          </p>
        ) : (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {formateurs.map((formateur) => (
              <li key={formateur.id}>
                <GeoLandingFormateurCard formateur={formateur} />
              </li>
            ))}
          </ul>
        )}
        <p className="mt-6">
          <Link href={LINKS.formateurs} className={OFC_LINK}>
            Voir toute l’équipe pédagogique
          </Link>
        </p>
      </div>
    </section>
  );
}
