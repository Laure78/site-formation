import Link from 'next/link';
import { EnBref } from '@/app/components/EnBref';
import { JsonLd } from '@/components/JsonLd';
import { FAQSection } from '@/components/landing/FAQSection';
import { AoEncartIa } from '@/components/appels-offres/AoEncartIa';
import { AoFamilleCards } from '@/components/appels-offres/AoFamilleCards';
import { AoHeroImage } from '@/components/appels-offres/AoHeroImage';
import { AoListe } from '@/components/appels-offres/AoListe';
import { AoSearchForm } from '@/components/appels-offres/AoSearchForm';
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
  AO_IDF_DEPARTEMENTS,
  AO_IDF_LABELS,
  AO_IDF_SLUGS,
    aoPathBarometre,
  aoPathDepartement,
  aoPathFamille,
  aoPathHub,
  aoPathSources,
  type AoFamille,
} from '@/lib/ao';
import { buildAoCollectionJsonLd } from '@/lib/ao/schema';
import { buildMetadata, getFAQSchema } from '@/lib/seo';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { OFC_SEC } from '@/lib/ofc-section-classes';
import { SITE } from '@/lib/site-config';

export const revalidate = 43200; // 12 h ISR

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(v: string | string[] | undefined): string {
  if (Array.isArray(v)) return v[0] || '';
  return v || '';
}

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const hasFilters = Boolean(first(sp.q) || first(sp.famille) || first(sp.departement) || first(sp.statut));
  const snap = await hubSnapshot();
  const maj = formatDateFr(snap.maj);
  const description = `${snap.enCours} appels d'offres travaux et maîtrise d'œuvre en cours (CPV 45 et 71). Mise à jour ${maj}. Visio découverte gratuite.`;
  return buildMetadata({
    title: "Appels d'offres travaux BTP en cours",
    description: description.slice(0, 160),
    descriptionFinal: true,
    path: aoPathHub(),
    openGraphType: 'website',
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
  const famille =
    familleRaw === 'travaux' || familleRaw === 'archi_inge' ? familleRaw : null;
  const departement = first(sp.departement) || null;
  const statutRaw = first(sp.statut);
  const statut =
    statutRaw === 'cloture' || statutRaw === 'attribue' || statutRaw === 'en_cours'
      ? statutRaw
      : 'en_cours';
  const hasFilters = Boolean(q || famille || departement || (statutRaw && statutRaw !== 'en_cours'));

  const snap = await hubSnapshot();
  const proches = await listAvis({
    q: q || undefined,
    famille,
    departement,
    statut,
    orderByLimite: true,
    limit: 20,
  });

  const enBref = `Veille gratuite des marchés publics de travaux (CPV 45) et d’architecture-ingénierie (CPV 71), alimentée par le BOAMP, TED et les DECP. ${snap.enCours} avis en cours au ${formatDateFr(snap.maj)} (${snap.travaux} travaux, ${snap.archi} archi/ingénierie), dont ${snap.idfEnCours} en Île-de-France. Mise à jour deux fois par jour. Organisme : ${SITE.marque} — OFC Création d'Entreprise.`;

  const faq = faqVeilleAo({ majLabel: 'deux fois par jour' });
  const jsonLd = buildAoCollectionJsonLd({
    name: "Appels d'offres travaux BTP et maîtrise d'œuvre en cours",
    description: enBref,
    path: aoPathHub(),
    items: proches,
    breadcrumbs: [
      { name: 'Accueil', path: '/' },
      { name: "Appels d'offres", path: aoPathHub() },
    ],
  });

  return (
    <main>
      <JsonLd data={jsonLd} />
      <JsonLd data={getFAQSchema(faq)} />

      <section className={OFC_SEC.white}>
        <div className="mx-auto max-w-3xl px-4 py-10 md:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#377CF3]">
            Veille marchés publics
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Appels d&apos;offres travaux BTP et maîtrise d&apos;œuvre en cours
          </h1>
          <EnBref text={enBref} />
          <AoHeroImage variant="hub" priority />
          <AoFamilleCards />

          <div className="mt-8">
            <AoSearchForm
              initialQ={q}
              initialFamille={famille || ''}
              initialDepartement={departement || ''}
              initialStatut={statut}
            />
            {hasFilters ? (
              <p className="mt-2 text-xs text-slate-500">
                Vue filtrée (non indexée).{' '}
                <Link href={aoPathHub()} className={OFC_LINK}>
                  Revenir au hub
                </Link>
              </p>
            ) : null}
          </div>

          <nav className="mt-8 flex flex-wrap gap-3 text-sm" aria-label="Familles et ressources">
            <Link href={aoPathFamille('travaux')} className={OFC_LINK}>
              AO travaux
            </Link>
            <Link href={aoPathFamille('archi_inge')} className={OFC_LINK}>
              AO architecture / ingénierie
            </Link>
            <Link href={aoPathBarometre()} className={OFC_LINK}>
              Baromètre IDF
            </Link>
            <Link href={aoPathSources()} className={OFC_LINK}>
              Sources
            </Link>
          </nav>

          <h2 className="mt-10 text-xl font-semibold text-slate-900">
            Les 20 AO dont la date limite est la plus proche
          </h2>
          <div className="mt-4">
            <AoListe avis={proches} />
          </div>

          <h2 className="mt-10 text-xl font-semibold text-slate-900">
            Départements d&apos;Île-de-France
          </h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {AO_IDF_DEPARTEMENTS.map((code) => (
              <li key={code}>
                <Link
                  href={aoPathDepartement('travaux', AO_IDF_SLUGS[code])}
                  className={OFC_LINK}
                >
                  Travaux — {AO_IDF_LABELS[code]}
                </Link>
                {' · '}
                <Link
                  href={aoPathDepartement('archi_inge', AO_IDF_SLUGS[code])}
                  className={OFC_LINK}
                >
                  Archi/ingé
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <AoEncartIa />
          </div>

          <FAQSection items={faq} title="Questions fréquentes" />

          <p className="mt-8 text-sm text-slate-600">
            Signature : {SITE.marque}, marque commerciale d&apos;OFC Création d&apos;Entreprise —
            organisme de formation IA pour le BTP, présentiel Île-de-France.
          </p>

          <div className="mt-8">
            <CtaVisio src={AO_CTA_SRC} />
          </div>
          <div className="mt-8">
            <AoSourcesMention />
          </div>
        </div>
      </section>
    </main>
  );
}
