import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { FAQSection } from '@/components/landing/FAQSection';
import { AoDepartementsGrid } from '@/components/appels-offres/AoDepartementsGrid';
import { AoResultsTable } from '@/components/appels-offres/AoResultsTable';
import { AoSearchPanel } from '@/components/appels-offres/AoSearchPanel';
import { AoSourceBadges } from '@/components/appels-offres/AoSourceBadges';
import { AoSourcesMention } from '@/components/appels-offres/AoSourcesMention';
import { CtaVisio } from '@/components/CtaVisio';
import { PHOTOS } from '@/lib/photos';
import { faqVeilleAo } from '@/lib/ao/faq';
import {
  formatDateFr,
  hubSnapshot,
  listAvis,
} from '@/lib/ao/queries';
import {
  AO_CTA_SRC,
  aoPathBarometre,
  aoPathHub,
  aoPathSources,
  type AoFamille,
} from '@/lib/ao';
import { buildAoCollectionJsonLd } from '@/lib/ao/schema';
import { buildMetadata, getFAQSchema } from '@/lib/seo';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { SITE } from '@/lib/site-config';

export const revalidate = 43200; // 12 h ISR

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(v: string | string[] | undefined): string {
  if (Array.isArray(v)) return v[0] || '';
  return v || '';
}

/** Title SERP (≤ 60 car. avec suffixe) — intention veille, distinct de la formation NIV-02. */
const AO_HUB_TITLE =
  "Appels d'offres BTP et MOE en Île-de-France | Laure Olivié" as const;

const AO_HUB_DESCRIPTION =
  "Trouvez les appels d'offres publics du BTP et de la maîtrise d'œuvre en Île-de-France. Consultez les marchés et préparez vos réponses avec l'IA." as const;

/** H1 SEO — mot-clé + zone IDF (maquette visuelle sans « en cours »). */
const AO_HUB_H1 =
  "Appels d'offres BTP et maîtrise d'œuvre en Île-de-France" as const;

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const hasFilters = Boolean(
    first(sp.q) || first(sp.famille) || first(sp.departement) || first(sp.statut)
  );
  return buildMetadata({
    title: AO_HUB_TITLE,
    titleAbsolute: AO_HUB_TITLE,
    description: AO_HUB_DESCRIPTION,
    descriptionFinal: true,
    path: aoPathHub(),
    openGraphType: 'website',
    openGraphTitle: AO_HUB_TITLE,
    openGraphDescription: AO_HUB_DESCRIPTION,
    robots: hasFilters ? { index: false, follow: true } : undefined,
    image: {
      url: PHOTOS.veilleAoEquipePlans2026.src,
      width: PHOTOS.veilleAoEquipePlans2026.width,
      height: PHOTOS.veilleAoEquipePlans2026.height,
      alt: PHOTOS.veilleAoEquipePlans2026.alt,
    },
  });
}

export default async function AppelsOffresHubPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const q = first(sp.q);
  const familleRaw = first(sp.famille) as AoFamille | '';
  const famille: AoFamille =
    familleRaw === 'archi_inge' ? 'archi_inge' : 'travaux';
  const departement = first(sp.departement) || null;
  const statutRaw = first(sp.statut);
  const statut =
    statutRaw === 'cloture' || statutRaw === 'attribue' || statutRaw === 'en_cours'
      ? statutRaw
      : 'en_cours';
  const hasQueryParams = Boolean(
    first(sp.q) || first(sp.famille) || first(sp.departement) || first(sp.statut)
  );

  const snap = await hubSnapshot();
  const proches = await listAvis({
    q: q || undefined,
    famille,
    departement,
    statut,
    orderByLimite: true,
    limit: 20,
  });

  const enBref = `Veille gratuite des marchés publics de travaux (CPV 45) et d’architecture-ingénierie (CPV 71), alimentée par le BOAMP, TED et les DECP. ${snap.enCours} avis en cours au ${formatDateFr(snap.maj)}, dont ${snap.idfEnCours} en Île-de-France. Mise à jour deux fois par jour. ${SITE.marque}.`;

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
      ? "d'attribution"
      : statut === 'cloture'
        ? 'clôturés'
        : 'en cours';

  return (
    <main className="bg-ofc-canvas">
      <JsonLd data={jsonLd} />
      <JsonLd data={getFAQSchema(faq)} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ofc-border bg-white">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(55,124,243,0.09),transparent_55%),linear-gradient(180deg,#ffffff_0%,#f7f9fc_100%)]"
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-12 md:py-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ofc-accent">
              Veille marchés publics
            </p>
            <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-ofc-ink md:text-[2.35rem] md:leading-[1.15]">
              {AO_HUB_H1}
            </h1>
            <p className="mt-3 max-w-xl text-base text-ofc-ink-muted md:text-lg">
              Identifiez les marchés publics adaptés à votre entreprise.
            </p>
            <AoSourceBadges />
            {hasQueryParams ? (
              <p className="mt-3 text-xs text-ofc-ink-subtle">
                Vue filtrée (non indexée).{' '}
                <Link href={aoPathHub()} className={OFC_LINK}>
                  Revenir au hub
                </Link>
              </p>
            ) : null}
          </div>
          <figure className="relative mx-auto w-full max-w-lg md:max-w-none">
            <div className="absolute -inset-3 rounded-ofc-card bg-ofc-accent/10 blur-2xl" aria-hidden />
            <div className="relative overflow-hidden rounded-ofc-lg shadow-ofc-lg ring-1 ring-ofc-border">
              <Image
                src={heroPhoto.src}
                alt={heroPhoto.alt}
                width={heroPhoto.width}
                height={heroPhoto.height}
                className="h-auto w-full object-cover"
                sizes="(max-width: 768px) 100vw, 440px"
                priority
                quality={75}
              />
            </div>
          </figure>
        </div>

        {/* Indicateurs sous le hero */}
        <div className="relative border-t border-ofc-border bg-white/80 backdrop-blur-sm">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px sm:grid-cols-4">
            {[
              { label: 'Avis en cours', value: String(snap.enCours) },
              { label: 'Dont Île-de-France', value: String(snap.idfEnCours) },
              { label: 'Travaux (CPV 45)', value: String(snap.travaux) },
              {
                label: 'Dernière mise à jour',
                value: snap.maj ? formatDateFr(snap.maj) : '—',
              },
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

      {/* Recherche + résultats */}
      <section className="mx-auto max-w-6xl px-4 py-8 md:py-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-ofc-ink md:text-2xl">
              Consulter les avis {statutLabel}
            </h2>
            <p className="mt-1 text-sm text-ofc-ink-muted">
              {proches.length} résultat{proches.length > 1 ? 's' : ''} affiché
              {proches.length > 1 ? 's' : ''}
              {departement ? ` · dép. ${departement}` : ' · France / IDF'}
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
            initialDepartement={departement || ''}
            initialStatut={statut}
          />
          <div className="overflow-hidden rounded-ofc-lg border border-ofc-border bg-white shadow-ofc-sm">
            <AoResultsTable avis={proches} />
          </div>
        </div>

        <AoDepartementsGrid famille={famille} />

        <div className="mt-12 overflow-hidden rounded-ofc-lg border border-ofc-border bg-white shadow-ofc-sm">
          <div className="border-b border-ofc-border bg-gradient-to-br from-ofc-accent-soft to-white px-5 py-6 md:px-8 md:py-8">
            <h2 className="font-display text-xl font-bold text-ofc-ink md:text-2xl">
              Une question sur cette veille ?
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-ofc-ink-muted md:text-base">
              {SITE.marque}, organisme de formation IA pour le BTP — présentiel en Île-de-France.
            </p>
            <div className="mt-5">
              <CtaVisio src={AO_CTA_SRC} />
            </div>
          </div>
          <div className="px-5 py-6 md:px-8 md:py-8">
            <FAQSection items={faq} title="Questions fréquentes" className="!bg-transparent !py-0" />
            <div className="mt-8 border-t border-ofc-border pt-5">
              <AoSourcesMention />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
