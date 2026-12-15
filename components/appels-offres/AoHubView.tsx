import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { AoClosingSection } from '@/components/appels-offres/AoClosingSection';
import { AoDepartementsGrid } from '@/components/appels-offres/AoDepartementsGrid';
import { AoPagination } from '@/components/appels-offres/AoPagination';
import { AoResultsTable } from '@/components/appels-offres/AoResultsTable';
import { AoSearchPanel } from '@/components/appels-offres/AoSearchPanel';
import { AoSourceBadges } from '@/components/appels-offres/AoSourceBadges';
import { PHOTOS } from '@/lib/photos';
import { faqVeilleAo } from '@/lib/ao/faq';
import type { AoHubSnapshot, AoListPage } from '@/lib/ao/queries';
import { formatDateFr } from '@/lib/ao/display';
import {
  AO_CTA_SRC,
  aoPathBarometre,
  aoPathHub,
  aoPathSources,
} from '@/lib/ao';
import { buildAoCollectionJsonLd } from '@/lib/ao/schema';
import { getFAQSchema } from '@/lib/seo';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { SITE } from '@/lib/site-config';

export const AO_HUB_H1 =
  "Appels d'offres BTP et maîtrise d'œuvre" as const;

export function AoHubView({
  snap,
  list,
  famille,
  departement,
  zone = null,
  statut,
  q,
  hasQueryParams,
  prevHref,
  nextHref,
  initialDepartement = '',
  initialZone = 'idf',
  initialMetiers = [],
  initialAcheteur = '',
  initialSource = '',
  initialDepartements = [],
}: {
  snap: AoHubSnapshot;
  list: AoListPage;
  famille: string;
  departement: string | null;
  zone?: string | null;
  statut: string;
  q: string;
  hasQueryParams: boolean;
  prevHref: string | null;
  nextHref: string | null;
  initialDepartement?: string;
  initialZone?: string;
  initialMetiers?: string[];
  initialAcheteur?: string;
  initialSource?: string;
  initialDepartements?: string[];
}) {
  const { items: proches, total, page, pageCount } = list;
  const enBref = `Veille gratuite des marchés publics de travaux (CPV 45) et d’architecture-ingénierie (CPV 71), alimentée par le BOAMP, TED et les DECP. ${snap.enCours} consultations ouvertes au ${formatDateFr(snap.maj)}, dont ${snap.idfEnCours} en Île-de-France. Mise à jour deux fois par jour. ${SITE.marque}.`;
  const faq = faqVeilleAo({ majLabel: 'deux fois par jour' });
  const jsonLd = buildAoCollectionJsonLd({
    name: AO_HUB_H1,
    description: enBref,
    path: aoPathHub(),
    items: proches,
    breadcrumbs: [
      { name: 'Accueil', path: '/' },
      { name: 'Ressources', path: '/ressources' },
      { name: "Appels d'offres BTP", path: aoPathHub() },
    ],
  });

  const heroPhoto = PHOTOS.veilleAoEquipePlans2026;
  const statutLabel =
    statut === 'attribue'
      ? 'attribués'
      : statut === 'cloture'
        ? 'clôturés'
        : 'ouverts';

  const geoLabel =
    zone === 'idf'
      ? 'Île-de-France'
      : departement
        ? `dép. ${departement}`
        : zone === 'france'
          ? 'France entière'
          : 'périmètre sélectionné';

  return (
    <main className="bg-ofc-canvas">
      <JsonLd data={jsonLd} />
      <JsonLd data={getFAQSchema(faq)} />

      <section className="relative overflow-hidden border-b border-ofc-border bg-white">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(55,124,243,0.09),transparent_55%),linear-gradient(180deg,#ffffff_0%,#f7f9fc_100%)]"
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-4 py-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:gap-10 md:py-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ofc-accent">
              Veille marchés publics
            </p>
            <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-ofc-ink md:text-[2.2rem] md:leading-[1.15]">
              {AO_HUB_H1}
            </h1>
            <p className="mt-2 max-w-xl text-base text-ofc-ink-muted md:text-lg">
              Identifiez les marchés publics adaptés à votre entreprise, en Île-de-France et
              partout en France.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ofc-ink-muted">{enBref}</p>
            <AoSourceBadges />
            <p className="mt-2 text-xs text-ofc-ink-subtle">
              Sources officielles · données indicatives · seule l’avis officiel fait foi
              {snap.maj ? ` · dernière synchro ${formatDateFr(snap.maj)}` : ''}
            </p>
            {hasQueryParams ? (
              <p className="mt-2 text-xs text-ofc-ink-subtle">
                Vue filtrée (non indexée).{' '}
                <Link href={aoPathHub()} className={OFC_LINK}>
                  Revenir au hub
                </Link>
              </p>
            ) : null}
          </div>
          <figure className="relative mx-auto hidden w-full max-w-lg md:block md:max-w-none">
            <div className="absolute -inset-3 rounded-ofc-card bg-ofc-accent/10 blur-2xl" aria-hidden />
            <div className="relative overflow-hidden rounded-ofc-lg shadow-ofc-lg ring-1 ring-ofc-border">
              <Image
                src={heroPhoto.src}
                alt={heroPhoto.alt}
                width={heroPhoto.width}
                height={heroPhoto.height}
                className="h-auto w-full object-cover"
                sizes="440px"
                priority
                quality={75}
              />
            </div>
          </figure>
        </div>

        <div className="relative border-t border-ofc-border bg-white/80 backdrop-blur-sm">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px sm:grid-cols-4">
            {[
              { label: 'Consultations ouvertes', value: String(snap.enCours) },
              { label: 'Dont Île-de-France', value: String(snap.idfEnCours) },
              { label: 'Travaux (CPV 45)', value: String(snap.travaux) },
              { label: 'Archi. / ingénierie (CPV 71)', value: String(snap.archi) },
            ].map((item) => (
              <div key={item.label} className="px-4 py-4 sm:px-5 sm:py-5">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ofc-ink-subtle">
                  {item.label}
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ofc-ink sm:text-xl">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 md:py-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-ofc-ink md:text-2xl">
              Consulter les marchés {statutLabel}
            </h2>
            <p className="mt-1 text-sm text-ofc-ink-muted">
              {total === 0
                ? 'Aucun résultat'
                : `Page ${page} sur ${pageCount} · ${total} consultation${total > 1 ? 's' : ''}`}
              {` · ${geoLabel}`}
              {q ? ` · « ${q} »` : ''}
            </p>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ofc-ink-subtle">
            <Link href={aoPathSources()} className={OFC_LINK}>
              Sources et licences
            </Link>
            <Link href={aoPathBarometre()} className={OFC_LINK}>
              Baromètre IDF
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          <AoSearchPanel
            initialQ={q}
            initialFamille={famille}
            initialDepartement={initialDepartement}
            initialDepartements={initialDepartements}
            initialZone={initialZone}
            initialStatut={statut}
            initialMetiers={initialMetiers}
            initialAcheteur={initialAcheteur}
            initialSource={initialSource}
          />
          <div className="overflow-hidden rounded-2xl border border-ofc-border bg-white shadow-ofc-sm">
            <AoResultsTable avis={proches} />
            <AoPagination
              page={page}
              pageCount={pageCount}
              total={total}
              prevHref={prevHref}
              nextHref={nextHref}
            />
          </div>
        </div>

        <AoDepartementsGrid
          famille={famille === 'archi_inge' ? 'archi_inge' : 'travaux'}
        />

        <AoClosingSection src={AO_CTA_SRC} faq={faq} />
      </section>
    </main>
  );
}
