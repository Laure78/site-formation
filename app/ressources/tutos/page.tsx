import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { createPageMetadata, SITE_CONFIG } from '@/lib/seo';
import { LINKS } from '@/lib/internal-links';
import { isParcoursMetiers2027Visible } from '@/lib/parcours-metiers-2027-visibility';
import { TUTOS, TUTO_CATEGORY_META, TUTO_CATEGORY_ORDER } from '@/lib/tutos';
import { TutosGroupedByCategory } from '@/components/ressources/TutosGroupedByCategory';
import { RelatedLinks } from '@/components/RelatedLinks';
import { TrustLogosBand } from '@/components/landing/TrustLogosBand';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import { PUBLIC_HERO_EYEBROW, PUBLIC_HERO_H1, PUBLIC_HERO_INNER, PUBLIC_HERO_LEAD } from '@/lib/public-hero-frame';

const PATH = LINKS.ressourcesTutos;
const BASE = SITE_CONFIG.url.replace(/\/$/, '');
const CANONICAL = `${BASE}${PATH}`;

function tutoPageHref(slug: string): string {
  return `${LINKS.ressources}/${slug}`;
}

function pdfHref(pdfFile: string): string {
  return `${LINKS.ressources}/pdf/${pdfFile}`;
}

export const metadata: Metadata = createPageMetadata({
  title: 'Tutos PDF IA BTP gratuits — Claude & DCE',
  description:
    'Tutos PDF IA BTP : mémoire technique, DCE, DUERP et chantier, gratuits, actionnables, sans inscription. PDF gratuit OFC Qualiopi. Relecture humaine obligatoire.',
  path: PATH,
  openGraphType: 'website',
  appendAuthorSuffix: false,
});

const collectionJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${CANONICAL}#collection`,
  name: 'Tutos PDF gratuits IA BTP — Laure Olivié',
  description:
    'Index de tous les tutoriels PDF Claude et IA pour le BTP : appels d\'offres, chantier, prévention, mémoire technique, veille DCE.',
  url: CANONICAL,
  inLanguage: 'fr-FR',
  isPartOf: { '@type': 'WebSite', name: 'laureolivie.fr', url: SITE_CONFIG.url },
  mainEntity: {
    '@type': 'ItemList',
    itemListOrder: 'https://schema.org/ItemListOrderDescending',
    numberOfItems: TUTOS.length,
    itemListElement: TUTOS.map((t, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      url: `${BASE}${tutoPageHref(t.slug)}`,
      name: t.title,
    })),
  },
};

export default function RessourcesTutosIndexPage() {
  return (
    <div className="ofc-editorial min-h-screen bg-white">
      <JsonLd id="schema-tutos-index-collection" schema={collectionJsonLd} />

      <PublicHeroFrame>
        <div className={PUBLIC_HERO_INNER}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <div className="min-w-0">
              <p className={PUBLIC_HERO_EYEBROW}>
                Index des parcours gratuits · {TUTOS.length} tutos
              </p>
              <h1 className={PUBLIC_HERO_H1}>
              <PublicHeroTitleText title="Des tutos PDF IA BTP. Des parcours Claude et ChatGPT à suivre." />
            </h1>
              <p className={PUBLIC_HERO_LEAD}>
                Page web ou PDF direct — sans inscription.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2 text-sm">
              <Link
                href={LINKS.ressources}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 shadow-sm hover:border-[#377CF3] hover:text-[#377CF3]"
              >
                <ArrowRight size={14} className="rotate-180" aria-hidden />
                Hub ressources
              </Link>
              <Link
                href={LINKS.financement}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 shadow-sm hover:border-[#377CF3] hover:text-[#377CF3]"
              >
                Financement
              </Link>
            </div>
          </div>
        </div>
      </PublicHeroFrame>

      <TrustLogosBand />

      <section id="liste-tutos" className="scroll-mt-24 py-6 md:py-8">
        <div className="ofc-section-inner">
          <h2 className="sr-only">
            Liste des {TUTOS.length} tutoriels répartis en {TUTO_CATEGORY_ORDER.length} rubriques
          </h2>
          <nav
            aria-label="Accès rapide aux rubriques de tutos"
            className="mb-6 flex flex-wrap gap-2"
          >
            {TUTO_CATEGORY_ORDER.map((id) => {
              const meta = TUTO_CATEGORY_META[id];
              const count = TUTOS.filter((t) => t.category === id).length;
              if (count === 0) return null;
              return (
                <a
                  key={id}
                  href={`#${meta.sectionId}`}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:border-[#377CF3] hover:text-[#377CF3] md:text-sm"
                >
                  {meta.pillLabel}
                  <span className="ml-1 text-slate-400">({count})</span>
                </a>
              );
            })}
          </nav>
          <TutosGroupedByCategory
            tutos={TUTOS}
            badgeMode="indexed"
            readLinkLabel="Ouvrir la page du tuto"
            compact
          />
        </div>
      </section>

      <RelatedLinks
        path={PATH}
        tone="muted"
        excludeHrefs={[LINKS.ressources, LINKS.financement]}
      />

      <section className="border-t border-slate-200 bg-white py-10">
        <div className="ofc-section-inner max-w-3xl text-center">
          <p className="text-slate-700">
            Ces tutos complètent une{' '}
            <Link href={LINKS.formations} className="font-medium text-[#377CF3] hover:underline">
              formation IA pour les pros du BTP Qualiopi
            </Link>{' '}
            (présentiel Île-de-France).
            {isParcoursMetiers2027Visible() ? (
              <>
                {' '}
                En amont :{' '}
                <Link href={LINKS.parcoursMetiers} className="font-medium text-[#377CF3] hover:underline">
                  choisir un parcours métier
                </Link>
                .
              </>
            ) : (
              <>
                {' '}
                En amont : parcourir le{' '}
                <Link href={LINKS.formations} className="font-medium text-[#377CF3] hover:underline">
                  catalogue des formations
                </Link>
                .
              </>
            )}{' '}
            <Link href={LINKS.financement} className="font-medium text-[#377CF3] hover:underline">
              Financement OPCO Constructys
            </Link>{' '}
            — selon éligibilité.
          </p>
        </div>
      </section>
    </div>
  );
}
