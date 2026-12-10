import Link from 'next/link';
import { EnBref } from '@/app/components/EnBref';
import { JsonLd } from '@/components/JsonLd';
import { FAQSection } from '@/components/landing/FAQSection';
import { AoDepartementsGrid } from '@/components/appels-offres/AoDepartementsGrid';
import { AoHeroIllustration } from '@/components/appels-offres/AoHeroIllustration';
import { AoResultsTable } from '@/components/appels-offres/AoResultsTable';
import { AoSearchPanel } from '@/components/appels-offres/AoSearchPanel';
import { AoSidebarIa } from '@/components/appels-offres/AoSidebarIa';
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

/** Title SERP exact (≤ 60 car. avec suffixe) — intention veille, distinct de la formation NIV-02. */
const AO_HUB_TITLE =
  "Appels d'offres BTP et MOE en Île-de-France | Laure Olivié" as const;

/** Meta description figée — sans chiffre ni promesse d'exhaustivité. */
const AO_HUB_DESCRIPTION =
  "Trouvez les appels d'offres publics du BTP et de la maîtrise d'œuvre en Île-de-France. Consultez les marchés et préparez vos réponses avec l'IA." as const;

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
      url: PHOTOS.veilleAoHubHero2026.src,
      width: PHOTOS.veilleAoHubHero2026.width,
      height: PHOTOS.veilleAoHubHero2026.height,
      alt: PHOTOS.veilleAoHubHero2026.alt,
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

  const enBref = `Veille gratuite des marchés publics de travaux (CPV 45) et d’architecture-ingénierie (CPV 71), alimentée par le BOAMP, TED et les DECP. ${snap.enCours} avis en cours au ${formatDateFr(snap.maj)}, dont ${snap.idfEnCours} en Île-de-France. Mise à jour deux fois par jour. ${SITE.marque} — OFC Création d'Entreprise.`;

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

  return (
    <main className="bg-[#F7FAFF]">
      <JsonLd data={jsonLd} />
      <JsonLd data={getFAQSchema(faq)} />

      {/* Hero maquette */}
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:py-14">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-[#1e3a5f] md:text-4xl">
              {AO_HUB_H1}
            </h1>
            <p className="mt-3 text-base text-slate-600 md:text-lg">
              Marchés publics travaux et maîtrise d&apos;œuvre — focus Île-de-France pour
              dirigeants, chargés d&apos;affaires, bureaux d&apos;études et maîtres d&apos;œuvre.
            </p>
            <AoSourceBadges />
            <EnBref text={enBref} className="mt-5" />
            {hasQueryParams ? (
              <p className="mt-3 text-xs text-slate-500">
                Vue filtrée (non indexée).{' '}
                <Link href={aoPathHub()} className={OFC_LINK}>
                  Revenir au hub
                </Link>
              </p>
            ) : null}
          </div>
          <div className="mx-auto w-full max-w-md md:max-w-none">
            <AoHeroIllustration className="h-auto w-full" />
          </div>
        </div>
      </section>

      {/* Recherche + tableau + sidebar */}
      <section className="mx-auto max-w-6xl px-4 py-8 md:py-10">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
          <div className="space-y-4">
            <AoSearchPanel
              initialQ={q}
              initialFamille={famille}
              initialDepartement={departement || ''}
              initialStatut={statut}
            />
            <div className="overflow-hidden rounded-[12px] border border-slate-200 bg-white shadow-sm">
              <AoResultsTable avis={proches} />
            </div>
            <p className="text-xs text-slate-500">
              <Link href={aoPathSources()} className={OFC_LINK}>
                Sources et licences
              </Link>
              {' · '}
              <Link href={aoPathBarometre()} className={OFC_LINK}>
                Baromètre IDF
              </Link>
            </p>
          </div>
          <AoSidebarIa />
        </div>

        <AoDepartementsGrid famille={famille} />

        <div className="mt-12 rounded-[12px] border border-slate-200 bg-white px-5 py-6 md:px-8">
          <FAQSection items={faq} title="Questions fréquentes" className="!bg-transparent !py-0" />
          <p className="mt-6 text-sm text-slate-600">
            {SITE.marque} — OFC Création d&apos;Entreprise, organisme de formation IA pour le BTP,
            présentiel Île-de-France.
          </p>
          <div className="mt-5">
            <CtaVisio src={AO_CTA_SRC} />
          </div>
          <div className="mt-6">
            <AoSourcesMention />
          </div>
        </div>
      </section>
    </main>
  );
}
