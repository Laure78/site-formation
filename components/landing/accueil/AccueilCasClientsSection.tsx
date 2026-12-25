import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { AccueilCasClientCardLink } from '@/components/landing/accueil/AccueilCasClientCardLink';
import {
  ACCUEIL_CAS_CLIENTS_LEAD,
  ACCUEIL_CAS_CLIENTS_TITLE,
  getAccueilCasClientsCartes,
} from '@/lib/accueil-cas-clients-home';
import { LINKS } from '@/lib/internal-links';
import {
  OFC_CARD,
  OFC_CARD_ARROW,
  OFC_EYEBROW,
  OFC_LINK,
  OFC_TYPE_H2,
  OFC_TYPE_H3,
  OFC_TYPE_LEAD,
} from '@/lib/ofc-interaction-classes';

export function AccueilCasClientsSection() {
  const cartes = getAccueilCasClientsCartes();
  if (cartes.length === 0) return null;

  return (
    <section
      id="accueil-cas-clients"
      className="scroll-mt-24 bg-ofc-canvas"
      aria-labelledby="accueil-cas-clients-title"
    >
      <Container className="py-[clamp(1.75rem,4vw,3rem)]">
        <p className={`${OFC_EYEBROW} text-ofc-accent`}>Cas clients anonymisés</p>
        <h2 id="accueil-cas-clients-title" className={`${OFC_TYPE_H2} mt-3`}>
          {ACCUEIL_CAS_CLIENTS_TITLE}
        </h2>
        <p className={`${OFC_TYPE_LEAD} mt-4`}>{ACCUEIL_CAS_CLIENTS_LEAD}</p>

        <ul className="mt-8 grid list-none gap-5 p-0 md:grid-cols-2">
          {cartes.map((carte) => (
            <li key={carte.slug} className="min-w-0">
              <article className={`${OFC_CARD} flex h-full flex-col overflow-hidden`}>
                <div className="relative aspect-[16/9] overflow-hidden bg-[#F2F2F2]">
                  <Image
                    src={carte.photo.src}
                    alt={carte.photo.alt}
                    width={carte.photo.width}
                    height={carte.photo.height}
                    className="h-full w-full object-cover"
                    sizes="(max-width: 768px) 94vw, 40vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#377CF3]">
                    {carte.secteur}
                  </p>
                  <h3 className={`${OFC_TYPE_H3} mt-2`}>{carte.zone}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ofc-ink-muted">
                    {carte.problematique}
                  </p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-[#081A3D]">
                    Applications travaillées
                  </p>
                  <ul className="mt-2 space-y-1 text-sm text-ofc-ink-muted">
                    {carte.applications.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-[#081A3D]">
                    Livrables
                  </p>
                  <ul className="mt-2 space-y-1 text-sm text-ofc-ink-muted">
                    {carte.livrables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <AccueilCasClientCardLink
                    href={carte.href}
                    slug={carte.slug}
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#081A3D]"
                  >
                    Découvrir le cas client
                    <ArrowRight className={`${OFC_CARD_ARROW} h-4 w-4`} aria-hidden />
                  </AccueilCasClientCardLink>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-ofc-ink-muted">
          Illustrations anonymisées. Aucun nom d’entreprise cliente n’est publié.
        </p>
        <p className="mt-3">
          <Link href={LINKS.casClients} className={`${OFC_LINK} text-sm font-semibold`}>
            Voir tous les cas clients
          </Link>
        </p>
      </Container>
    </section>
  );
}
