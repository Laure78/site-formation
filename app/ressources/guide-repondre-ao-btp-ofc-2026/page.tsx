import { CtaButton } from '@/components/CtaButton';
import Image from 'next/image';
import Link from 'next/link';
import { Download, Check } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { MaillageRessourceFromConfig } from '@/app/components/MaillageRessource';
import { DisclaimerGains } from '@/components/formation/DisclaimerGains';
import { LINKS } from '@/lib/internal-links';
import { getMaillageRessourceConfig } from '@/lib/maillage-ressources';
import { buildMetadata, getFAQSchema, SITE_CONFIG } from '@/lib/seo';
import { formatProsFormesEtNoteQualiopi } from '@/lib/data/indicateurs-resultats-helpers';
import {
  GUIDE_AO_CONTROLES_IA,
  GUIDE_AO_ETUDE_CAS_RELATED,
  GUIDE_AO_FORMATION_RELATED,
  GUIDE_AO_METHODE_DCE_ETAPES,
} from '@/lib/geo-pages-copy';
import { formatContentUpdatedLabel } from '@/lib/content-updated-at';
import {
  GUIDE_REPONDRE_AO_BTP_OFC_2026,
  GUIDE_REPONDRE_AO_PAS_A_PAS,
  guideRepondreAoPdfPublicSummary,
} from '@/lib/data/guide-repondre-ao-btp-ofc-2026';

const GUIDE = GUIDE_REPONDRE_AO_BTP_OFC_2026;
const PATH = GUIDE.path;
const FILE_HREF = GUIDE.pdfPublic.href;
const CANONICAL = `${SITE_CONFIG.url.replace(/\/$/, '')}${PATH}`;
const FILE_URL = `${SITE_CONFIG.url.replace(/\/$/, '')}${FILE_HREF}`;
const THUMB = GUIDE.cover;

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: GUIDE.metaTitle,
  description: GUIDE.metaDescription,
  descriptionFinal: true,
  path: PATH,
  openGraphType: 'article',
  openGraphTitle: GUIDE.ogTitle,
  openGraphDescription: GUIDE.metaDescription,
  image: {
    url: THUMB.src,
    width: THUMB.width,
    height: THUMB.height,
    alt: THUMB.alt,
  },
  keywords: [
    'répondre appel offres BTP',
    'méthode AO DCE',
    'mémoire technique IA',
    'Go No-Go marché public',
    'formation IA pour le BTP',
    'DPGF CCAP',
  ],
});

const ETAPES = [
  {
    title: '01 · Décoder le DCE',
    badge: '20 min',
    items: [
      'Les 8 informations à extraire en premier',
      'Pondération, clauses, postes oubliés',
      'Prompt IA pour accélérer la lecture',
    ],
  },
  {
    title: '02 · Décider Go ou No Go',
    badge: 'Grille 8 critères',
    items: [
      'N’engager 3 jours que sur les dossiers gagnables',
      'Réflexe rentabilité avant chiffrage',
      'Prompt pour formaliser l’avis Go / No-Go',
    ],
  },
  {
    title: '03 · Chiffrer juste',
    badge: '3 contrôles',
    items: [
      'DPGF croisée avec le CCTP',
      'Sujétions cachées',
      '5 clauses du CCAP qui rongent la marge',
    ],
  },
  {
    title: '04 · Rédiger le mémoire technique',
    badge: 'Valeur technique',
    items: [
      'Plan calé sur la grille de l’acheteur',
      'Spécifique au chantier, prouvé par des faits',
      'Prompt mémoire prêt à coller',
    ],
  },
  {
    title: '05 · Contrôler et remettre',
    badge: 'J-2 / J-1',
    items: [
      'Revue finale avec l’œil de l’évaluateur',
      'Dépôt à J-1 — jamais la dernière heure',
      'Check-list dossier AO à imprimer',
    ],
  },
] as const;

const EN_BREF = [
  'Méthode complète en 5 étapes, du DCE reçu à l’offre remise',
  '4 prompts IA prêts à copier + 6 contrôles non négociables sur les sorties IA',
  'Cadre réglementaire 2026 : seuils, avance, retenue, pénalités (sources citées)',
  'Check-list imprimable pour les 2–3 jours du dossier',
] as const;

const FAQ = [
  {
    q: 'Que contient le guide « Répondre à un appel d’offres dans le BTP » ?',
    a: guideRepondreAoPdfPublicSummary(),
  },
  {
    q: 'La version 2 du PDF (16 pages, pas-à-pas) est-elle en ligne ?',
    a: `Pas encore : le PDF téléchargeable reste l’édition ${GUIDE.pdfPublic.version} (${GUIDE.pdfPublic.pageCount} pages). Les captures ci-dessous illustrent la version ${GUIDE.pdfDraftV2.version} en cours de validation réglementaire avant publication.`,
  },
  {
    q: 'Est-ce le même document que le guide du chargé d’affaires ?',
    a: 'Non. Le guide chargé d’affaires couvre 12 cas d’usage du DCE au DGD (situations, avenants, relances…). Celui-ci se concentre sur la réponse AO : méthode courte, contrôles et prompts pour remettre une offre solide.',
  },
  {
    q: 'Faut-il s’inscrire pour télécharger ?',
    a: 'Non. Le PDF est gratuit et téléchargeable immédiatement depuis cette page, sans inscription.',
  },
  {
    q: 'Comment passer de la méthode à la pratique en formation ?',
    a: `Laure Olivié anime la <a href="${LINKS.formationAO}">formation IA appels d’offres BTP (4 h)</a> en présentiel Île-de-France — organisme certifié Qualiopi, financement OPCO possible selon éligibilité (Constructys). ${formatProsFormesEtNoteQualiopi()}`,
  },
  {
    q: 'Comment utiliser ChatGPT ou Claude pour analyser un DCE ?',
    a: `Cadrez la question (lot, type de marché), regroupez RC/CCTP/CCAP/DPGF, demandez une synthèse avec citations de pages, croisez CCTP et DPGF, puis appliquez les six contrôles avant d’utiliser le texte dans l’offre. Détail pas à pas sur cette page ; session pratique : <a href="${LINKS.formationAO}">programme NIV-02</a> et <a href="${LINKS.tutoAnalyseDce}">tutoriel analyse DCE</a>.`,
  },
] as const;

const learningResourceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LearningResource',
  '@id': `${CANONICAL}#resource`,
  name: 'Répondre à un appel d’offres dans le BTP — méthode en 5 étapes (OFC 2026)',
  description: GUIDE.metaDescription,
  url: CANONICAL,
  inLanguage: 'fr-FR',
  learningResourceType: 'Guide',
  isAccessibleForFree: true,
  about: [
    { '@type': 'Thing', name: 'Appels d’offres BTP' },
    { '@type': 'Thing', name: 'Analyse DCE et mémoire technique' },
    { '@type': 'Thing', name: 'IA generative marchés publics' },
  ],
  audience: {
    '@type': 'Audience',
    audienceType: 'Dirigeants, chargés d’affaires et conducteurs de travaux BTP',
  },
  author: {
    '@type': 'Person',
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.url.replace(/\/$/, '')}${LINKS.aPropos}`,
  },
  publisher: { '@id': `${SITE_CONFIG.url.replace(/\/$/, '')}/#organization` },
  image: `${SITE_CONFIG.url.replace(/\/$/, '')}${THUMB.src}`,
  associatedMedia: {
    '@type': 'MediaObject',
    contentUrl: FILE_URL,
    encodingFormat: 'application/pdf',
    name: GUIDE.pdfPublic.fileName,
  },
  dateModified: GUIDE.dateModified,
};

const faqSchema = getFAQSchema(FAQ);

export default function GuideRepondreAoBtpOfc2026Page() {
  return (
    <div>
      <JsonLd id="schema-guide-repondre-ao-learning" schema={learningResourceJsonLd} />
      {faqSchema ? <JsonLd id="schema-guide-repondre-ao-faq" schema={faqSchema} /> : null}

      <section className="bg-[#377CF3] text-white" aria-labelledby="hero-guide-repondre-ao">
        <div className="ofc-section-inner grid gap-10 py-10 md:items-center md:gap-12 md:py-12 lg:grid-cols-2">
          <div className="min-w-0">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/80">
              Ressource gratuite · PDF · {GUIDE.editionLabel}
            </p>
            <h1
              id="hero-guide-repondre-ao"
              className="mt-3 max-w-3xl font-display text-2xl font-bold leading-tight md:text-2xl"
            >
              Répondre à un appel d&apos;offres dans le BTP
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 md:text-lg">
              La méthode en 5 étapes pour remettre une offre solide — DCE, Go/No-Go, chiffrage, mémoire
              technique, contrôles IA. Par Laure Olivié (OFC), formation IA pour le BTP.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={FILE_HREF}
                download
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#377CF3] transition hover:bg-slate-100"
              >
                <Download className="h-4 w-4" aria-hidden />
                Télécharger le PDF
              </a>
              <CtaButton origin="ressources-guide-repondre-ao-btp-ofc-2026-hero" className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10" />
            </div>
          </div>
          <figure className="mx-auto w-full max-w-xl lg:mx-0 lg:justify-self-end">
            <div className="overflow-hidden rounded-2xl bg-white/95 p-1 shadow-[0_20px_48px_-16px_rgba(0,0,0,0.25)] ring-4 ring-white/30">
              <Image
                src={THUMB.src}
                alt={THUMB.alt}
                width={THUMB.width}
                height={THUMB.height}
                className="h-auto w-full object-contain"
                sizes="(max-width: 1024px) 90vw, 520px"
                priority
              
                quality={75}/>
            </div>
          </figure>
        </div>
      </section>

      <section className="ofc-section-inner py-10 md:py-12" aria-labelledby="en-bref-repondre-ao">
        <h2 id="en-bref-repondre-ao" className="font-display text-2xl font-bold text-slate-900">
          En bref
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {EN_BREF.map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#377CF3]" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
        <DisclaimerGains className="mt-6 max-w-3xl" />
        <p className="mt-4 text-xs text-slate-500">{formatContentUpdatedLabel(GUIDE.dateModified)}</p>
      </section>

      <section className="ofc-section-inner py-10 md:py-12" aria-labelledby="methode-dce-ia">
        <h2 id="methode-dce-ia" className="font-display text-2xl font-bold text-slate-900">
          Comment analyser un DCE avec ChatGPT ou Claude
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Exemple de démarche sur un marché de travaux (lot étanchéité, rénovation de toiture-terrasse) :
          l’IA accélère la lecture des pièces ; vous gardez la décision Go/No-Go, le chiffrage et le
          mémoire. Les extraits ci-dessous sont pédagogiques — sur vos dossiers réels, n’utilisez que
          des documents autorisés par votre entreprise.
        </p>
        <ol className="mt-6 max-w-3xl space-y-4">
          {GUIDE_AO_METHODE_DCE_ETAPES.map((item) => (
            <li key={item.step} className="rounded-xl border border-slate-200 bg-white px-4 py-3">
              <p className="font-semibold text-slate-900">{item.step}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.detail}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-sm text-slate-600">
          Pour structurer le mémoire après l’analyse, voir aussi{' '}
          <Link href={LINKS.iaMemoireTechnique} className="font-medium text-[#377CF3] underline">
            rédiger un mémoire technique BTP avec l’IA
          </Link>
          .
        </p>
      </section>

      <section className="py-10 md:py-12" aria-labelledby="captures-guide-ao">
        <div className="ofc-section-inner">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#377CF3]">
            Aperçu · version {GUIDE.pdfDraftV2.version} (PDF en validation)
          </p>
          <h2 id="captures-guide-ao" className="mt-2 font-display text-2xl font-bold text-slate-900">
            Le pas-à-pas en vraies captures d&apos;écran
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
            Laure Olivié, formatrice IA BTP chez OFC Création d&apos;Entreprise, montre comment créer un projet
            par consultation dans Claude et ChatGPT, déposer les pièces et lancer les prompts. Les réponses
            ci-dessous sont réelles (6 décembre 2026, DCE fictif) — chaque source est à vérifier dans la pièce.
          </p>
          <p className="mt-3 max-w-3xl rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
            Le PDF en ligne reste l&apos;édition {GUIDE.pdfPublic.version} ({GUIDE.pdfPublic.pageCount} pages).
            La version {GUIDE.pdfDraftV2.version} ({GUIDE.pdfDraftV2.pageCount} pages, pas-à-pas complet) ne sera
            publiée qu&apos;après validation réglementaire.
          </p>
          <div className="mt-8 space-y-12">
            {GUIDE_REPONDRE_AO_PAS_A_PAS.map((block) => (
              <div key={block.tool}>
                <h3 className="font-display text-xl font-bold text-slate-900">Dans {block.tool}</h3>
                <ol className="mt-6 grid gap-6 lg:grid-cols-2">
                  {block.steps.map((c) => (
                    <li key={c.src}>
                      <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#377CF3]">
                          <span
                            className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#377CF3] text-[11px] text-white"
                            aria-hidden
                          >
                            {c.step}
                          </span>
                          {block.tool}
                        </div>
                        <Image
                          src={c.src}
                          alt={c.alt}
                          width={c.width}
                          height={c.height}
                          className="h-auto w-full"
                          sizes="(max-width: 1024px) 92vw, 560px"
                          quality={75}
                        />
                        <figcaption className="border-t border-slate-200 px-4 py-3 text-sm text-slate-600">
                          {c.caption}
                        </figcaption>
                      </figure>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <a
              href={FILE_HREF}
              download
              className="inline-flex items-center gap-2 rounded-lg bg-[#377CF3] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2d66d6]"
            >
              <Download className="h-4 w-4" aria-hidden />
              Télécharger le PDF (édition {GUIDE.pdfPublic.version})
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-[#F8FAFC] ofc-band" aria-labelledby="cinq-etapes">
        <div className="ofc-section-inner">
          <h2 id="cinq-etapes" className="font-display text-2xl font-bold text-slate-900">
            Les 5 étapes du guide
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
            Du dossier reçu à l&apos;offre remise : chaque étape a ses points de contrôle et son prompt.
            L&apos;IA accélère la lecture et la structuration — la responsabilité de l&apos;offre reste
            humaine.
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ETAPES.map((etape) => (
              <li
                key={etape.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <p className="font-display text-base font-bold text-slate-900">{etape.title}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#377CF3]">
                  {etape.badge}
                </p>
                <ul className="mt-3 space-y-2">
                  {etape.items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-slate-600">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#377CF3]" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <a
              href={FILE_HREF}
              download
              className="inline-flex items-center gap-2 rounded-lg bg-[#377CF3] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2d66d6]"
            >
              <Download className="h-4 w-4" aria-hidden />
              Télécharger le guide AO BTP 2026
            </a>
          </div>
        </div>
      </section>

      <section className="ofc-section-inner py-10 md:py-12" aria-labelledby="garde-fou-ia">
        <h2 id="garde-fou-ia" className="font-display text-2xl font-bold text-slate-900">
          Garde-fou : six contrôles avant d&apos;utiliser une sortie IA
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          L&apos;IA peut accélérer la lecture d&apos;un DCE et la structuration d&apos;un mémoire ;
          elle ne remplace ni le métré, ni la signature de l&apos;offre. Avant d&apos;intégrer une
          production IA dans votre dossier, vérifiez systématiquement :
        </p>
        <ul className="mt-6 grid max-w-3xl gap-3 sm:grid-cols-2">
          {GUIDE_AO_CONTROLES_IA.map((item) => (
            <li
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700"
            >
              <p className="font-semibold text-slate-900">{item.title}</p>
              <p className="mt-1 leading-relaxed text-slate-600">{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-sm text-slate-600">
          Retour terrain (exemple pédagogique, pas une garantie de gain) :{' '}
          <Link href={GUIDE_AO_ETUDE_CAS_RELATED.href} className="font-medium text-[#377CF3] underline">
            {GUIDE_AO_ETUDE_CAS_RELATED.label}
          </Link>
          .
        </p>
      </section>

      <section className="border-y border-slate-200 bg-[#F8FAFC] ofc-band" aria-labelledby="faq-repondre-ao">
        <div className="ofc-section-inner">
          <h2 id="faq-repondre-ao" className="font-display text-2xl font-bold text-slate-900">
            FAQ
          </h2>
          <dl className="mt-6 max-w-3xl space-y-6">
            {FAQ.map((item) => (
              <div key={item.q}>
                <dt className="font-semibold text-slate-900">{item.q}</dt>
                <dd className="mt-2 text-base leading-relaxed text-slate-600">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <MaillageRessourceFromConfig
        config={getMaillageRessourceConfig(PATH)!}
        currentPath={PATH}
      />

      <section className="ofc-section-inner py-10 md:py-12" aria-labelledby="cta-calendly-repondre-ao">
        <h2 id="cta-calendly-repondre-ao" className="font-display text-2xl font-bold text-slate-900">
          Passer à la pratique en formation
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
          Pour appliquer la méthode sur vos DCE, DPGF et mémoires avec un formateur :{' '}
          <Link href={GUIDE_AO_FORMATION_RELATED.href} className="font-medium text-[#377CF3] underline">
            {GUIDE_AO_FORMATION_RELATED.label}
          </Link>
          . Financement OPCO possible selon éligibilité — Qualiopi, présentiel Île-de-France uniquement.
        </p>
        <CtaButton origin="ressources-guide-repondre-ao-btp-ofc-2026-final" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#377CF3] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2d66d6]" />
      </section>
    </div>
  );
}
