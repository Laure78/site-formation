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
  guideRepondreAoRegulatoryVerifiedLabel,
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
    badge: '20 min · prompts 1 et 2',
    items: [
      'Les 8 informations à extraire, en 20 minutes (prompt 1)',
      'Matrice de conformité (prompt 2)',
      'Pondération, clauses, postes oubliés',
    ],
  },
  {
    title: '02 · Décider Go ou No Go',
    badge: 'Grille 9 critères',
    items: [
      'Grille de 9 critères pour trancher avant d’investir du temps',
      'Réflexe rentabilité avant chiffrage',
      'N’engager 3 jours que sur les dossiers gagnables',
    ],
  },
  {
    title: '03 · Chiffrer juste',
    badge: '3 contrôles · prompt 3',
    items: [
      '3 contrôles avant de valider le prix',
      '5 clauses du CCAP qui rongent la marge',
      'Tableau « où chercher chaque piège » (prompt 3)',
    ],
  },
  {
    title: '04 · Rédiger le mémoire technique',
    badge: 'Prompts 4 et 5',
    items: [
      'Plan calé sur la grille du RC',
      'Preuves et exemples avant / après',
      'Prompts mémoire et remplissage du gabarit',
    ],
  },
  {
    title: '05 · Contrôler et remettre',
    badge: 'J-2 / J-1 · prompt 6',
    items: [
      'Revue J-2, dépôt J-1',
      'Contre-lecture par l’évaluateur (prompt 6)',
      'Check-list dossier AO à imprimer',
    ],
  },
] as const;

const EN_BREF = [
  'Méthode en 5 étapes, du DCE reçu à l’offre remise',
  '6 prompts prêts à copier (analyse du DCE, matrice de conformité, contrôle de chiffrage, plan du mémoire, remplissage du gabarit, contre-lecture) + 2 prompts bonus',
  'Fonctions Claude et ChatGPT utiles en AO : projets, mémoire, lecture de fichiers, connecteurs, recherche approfondie, compléments Word, Skills et GPT personnalisés — vérifiées le 6 décembre 2026 dans les centres d’aide officiels',
  '3 tutos pas à pas : régler un projet AO, créer une Skill dans Claude, créer une Skill ou un GPT dans ChatGPT (avec une Skill « analyse DCE » prête à copier)',
  'Cadre réglementaire 2026 vérifié au 5 décembre 2026, 6 contrôles des sorties IA, 7 points de vigilance, check-list imprimable',
] as const;

const VERSION_4_CHANGES = [
  'Une page « Les mots du DCE » : RC, AE/ATTRI1, CCAP, CCAG, CCTP, DPGF, BPU, DQE, PSE.',
  'Les fonctions de Claude et de ChatGPT par cas d’usage : analyse du DCE et mémoire technique.',
  '3 tutos Projets et Skills, et une page de vigilance (mémoire, documents piégés, connecteurs, projets partagés).',
  'Des prompts renumérotés dans l’ordre du dossier, et une nouvelle mise en page.',
] as const;

const FAQ = [
  {
    q: 'Que contient le guide « Répondre à un appel d’offres dans le BTP » ?',
    a: guideRepondreAoPdfPublicSummary(),
  },
  {
    q: 'Le guide explique-t-il les Projets et les Skills ?',
    a: 'Oui. Trois tutos pas à pas montrent comment régler un projet AO dans Claude et dans ChatGPT, créer une Skill d’analyse de DCE dans Claude, et créer une Skill ou un GPT personnalisé dans ChatGPT selon ton offre.',
  },
  {
    q: 'La version 4 du PDF (24 pages, pas-à-pas) est-elle en ligne ?',
    a: `Oui. Le PDF téléchargeable est la version ${GUIDE.pdfPublic.version} (${GUIDE.pdfPublic.pageCount} pages) : méthode, cadre réglementaire vérifié au ${guideRepondreAoRegulatoryVerifiedLabel()}, pas-à-pas Claude et ChatGPT, 6 prompts et check-list. Les captures ci-dessous reprennent les écrans du guide.`,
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
    a: `Laure Olivié anime la <a href="${LINKS.formationAO}">formation IA appels d’offres BTP (7 h)</a> en présentiel Île-de-France — organisme certifié Qualiopi, financement OPCO possible selon éligibilité (Constructys). Pour repérer les consultations en cours : <a href="${LINKS.appelsOffres}">veille gratuite des appels d’offres BTP</a>. ${formatProsFormesEtNoteQualiopi()}`,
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
            <p className="text-base font-semibold uppercase tracking-[0.12em] text-white/80 md:text-lg">
              Ressource gratuite · PDF
            </p>
            <h1
              id="hero-guide-repondre-ao"
              className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight md:text-4xl"
            >
              Répondre à un appel d&apos;offres dans le BTP
            </h1>
            <p className="mt-3 max-w-2xl text-lg font-medium leading-relaxed text-white/95 md:text-xl">
              {GUIDE.heroSubtitle}
            </p>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl">
              La méthode en 5 étapes pour remettre une offre solide, les fonctions de chaque outil pour
              analyser le DCE et rédiger le mémoire technique, et les tutos Projets et Skills pas à pas.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={FILE_HREF}
                download
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-base font-semibold text-[#377CF3] transition hover:bg-slate-100"
              >
                <Download className="h-5 w-5" aria-hidden />
                Télécharger le PDF
              </a>
              <CtaButton origin="ressources-guide-repondre-ao-btp-ofc-2026-hero" className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-6 py-3.5 text-base font-semibold text-white transition hover:bg-white/10" />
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
        <h2 id="en-bref-repondre-ao" className="font-display text-2xl font-bold text-slate-900 md:text-3xl">
          En bref
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {EN_BREF.map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 text-base font-medium leading-relaxed text-slate-700 md:text-lg"
            >
              <Check className="mt-1 h-5 w-5 shrink-0 text-[#377CF3]" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
        <DisclaimerGains className="mt-6 max-w-3xl !text-sm md:!text-base" />
        <p className="mt-4 text-sm text-slate-500 md:text-base">{formatContentUpdatedLabel(GUIDE.dateModified)}</p>
      </section>

      <section className="ofc-section-inner py-10 md:py-12" aria-labelledby="methode-dce-ia">
        <h2 id="methode-dce-ia" className="font-display text-2xl font-bold text-slate-900 md:text-3xl">
          Comment analyser un DCE avec ChatGPT ou Claude
        </h2>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-slate-600 md:text-xl">
          Exemple de démarche sur un marché de travaux (lot étanchéité, rénovation de toiture-terrasse) :
          l’IA accélère la lecture des pièces ; vous gardez la décision Go/No-Go, le chiffrage et le
          mémoire. Les extraits ci-dessous sont pédagogiques — sur vos dossiers réels, n’utilisez que
          des documents autorisés par votre entreprise.
        </p>
        <ol className="mt-6 max-w-3xl space-y-4">
          {GUIDE_AO_METHODE_DCE_ETAPES.map((item) => (
            <li key={item.step} className="rounded-xl border border-slate-200 bg-white px-5 py-4">
              <p className="text-lg font-semibold text-slate-900">{item.step}</p>
              <p className="mt-2 text-base leading-relaxed text-slate-600 md:text-lg">{item.detail}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-base text-slate-600 md:text-lg">
          Pour structurer le mémoire après l’analyse, voir aussi{' '}
          <Link href={LINKS.iaMemoireTechnique} className="font-medium text-[#377CF3] underline">
            rédiger un mémoire technique BTP avec l’IA
          </Link>
          .
        </p>
      </section>

      <section className="py-10 md:py-12" aria-labelledby="captures-guide-ao">
        <div className="ofc-section-inner">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#377CF3] md:text-base">
            Nouveau dans la version {GUIDE.pdfPublic.version}
          </p>
          <h2 id="captures-guide-ao" className="mt-2 font-display text-2xl font-bold text-slate-900 md:text-3xl">
            Le pas-à-pas en vraies captures d&apos;écran
          </h2>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed text-slate-600 md:text-xl">
            Laure Olivié, formatrice IA BTP chez OFC Création d&apos;Entreprise, montre comment créer un projet
            par consultation dans Claude et ChatGPT, déposer les pièces et lancer les prompts. Les réponses
            ci-dessous sont réelles (6 décembre 2026, DCE fictif) — chaque source est à vérifier dans la pièce.
          </p>
          <p className="mt-3 max-w-3xl text-base text-slate-600 md:text-lg">
            Le même pas-à-pas est inclus dans le{' '}
            <a href={FILE_HREF} download className="font-medium text-[#377CF3] underline">
              PDF {GUIDE.pdfPublic.pageCount} pages
            </a>
            . Ce guide donne une méthode, pas un conseil juridique : les clauses de chaque marché prévalent.
          </p>
          <div className="mt-8 space-y-12">
            {GUIDE_REPONDRE_AO_PAS_A_PAS.map((block) => (
              <div key={block.tool}>
                <h3 className="font-display text-xl font-bold text-slate-900 md:text-2xl">Dans {block.tool}</h3>
                <ol className="mt-6 grid gap-6 lg:grid-cols-2">
                  {block.steps.map((c) => (
                    <li key={c.src}>
                      <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold uppercase tracking-wide text-[#377CF3] md:text-base">
                          <span
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#377CF3] text-xs text-white"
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
                        <figcaption className="border-t border-slate-200 px-4 py-3.5 text-base leading-relaxed text-slate-600 md:text-lg">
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
              className="inline-flex items-center gap-2 rounded-lg bg-[#377CF3] px-6 py-3.5 text-base font-semibold text-white transition hover:bg-[#2d66d6]"
            >
              <Download className="h-5 w-5" aria-hidden />
              Télécharger le guide avec le pas-à-pas
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-[#F8FAFC] ofc-band" aria-labelledby="cinq-etapes">
        <div className="ofc-section-inner">
          <h2 id="cinq-etapes" className="font-display text-2xl font-bold text-slate-900 md:text-3xl">
            Les 5 étapes du guide
          </h2>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed text-slate-600 md:text-xl">
            Du dossier reçu à l&apos;offre remise : chaque étape a ses points de contrôle et son prompt.
            L&apos;IA accélère la lecture et la structuration — la responsabilité de l&apos;offre reste
            humaine.
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ETAPES.map((etape) => (
              <li
                key={etape.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="font-display text-lg font-bold text-slate-900 md:text-xl">{etape.title}</p>
                <p className="mt-1.5 text-sm font-semibold uppercase tracking-wide text-[#377CF3] md:text-base">
                  {etape.badge}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {etape.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-base leading-relaxed text-slate-600 md:text-lg">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-[#377CF3]" aria-hidden />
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
              className="inline-flex items-center gap-2 rounded-lg bg-[#377CF3] px-6 py-3.5 text-base font-semibold text-white transition hover:bg-[#2d66d6]"
            >
              <Download className="h-5 w-5" aria-hidden />
              Télécharger le guide AO BTP 2026
            </a>
          </div>
        </div>
      </section>

      <section className="ofc-section-inner py-10 md:py-12" aria-labelledby="version-4-guide-ao">
        <h2 id="version-4-guide-ao" className="font-display text-2xl font-bold text-slate-900 md:text-3xl">
          Ce qui change dans la version 4
        </h2>
        <ul className="mt-6 max-w-3xl list-disc space-y-3 pl-5 text-lg leading-relaxed text-slate-600 md:text-xl">
          {VERSION_4_CHANGES.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="ofc-section-inner py-10 md:py-12" aria-labelledby="garde-fou-ia">
        <h2 id="garde-fou-ia" className="font-display text-2xl font-bold text-slate-900 md:text-3xl">
          Garde-fou : six contrôles avant d&apos;utiliser une sortie IA
        </h2>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-slate-600 md:text-xl">
          L&apos;IA peut accélérer la lecture d&apos;un DCE et la structuration d&apos;un mémoire ;
          elle ne remplace ni le métré, ni la signature de l&apos;offre. Avant d&apos;intégrer une
          production IA dans votre dossier, vérifiez systématiquement :
        </p>
        <ul className="mt-6 grid max-w-3xl gap-3 sm:grid-cols-2">
          {GUIDE_AO_CONTROLES_IA.map((item) => (
            <li
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white px-5 py-4 text-base text-slate-700 md:text-lg"
            >
              <p className="text-lg font-semibold text-slate-900">{item.title}</p>
              <p className="mt-2 leading-relaxed text-slate-600">{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-base text-slate-600 md:text-lg">
          La version 4 ajoute 7 points de vigilance propres aux nouvelles fonctions : mémoire, documents
          piégés, connecteurs, projets partagés, compléments Word — détail dans le{' '}
          <a href={FILE_HREF} download className="font-medium text-[#377CF3] underline">
            PDF du guide
          </a>
          .
        </p>
        <p className="mt-4 max-w-3xl text-base text-slate-600 md:text-lg">
          Retour terrain (exemple pédagogique, pas une garantie de gain) :{' '}
          <Link href={GUIDE_AO_ETUDE_CAS_RELATED.href} className="font-medium text-[#377CF3] underline">
            {GUIDE_AO_ETUDE_CAS_RELATED.label}
          </Link>
          .
        </p>
      </section>

      <section className="border-y border-slate-200 bg-[#F8FAFC] ofc-band" aria-labelledby="faq-repondre-ao">
        <div className="ofc-section-inner">
          <h2 id="faq-repondre-ao" className="font-display text-2xl font-bold text-slate-900 md:text-3xl">
            FAQ
          </h2>
          <dl className="mt-6 max-w-3xl space-y-8">
            {FAQ.map((item) => (
              <div key={item.q}>
                <dt className="text-lg font-semibold text-slate-900 md:text-xl">{item.q}</dt>
                <dd className="mt-3 text-base leading-relaxed text-slate-600 md:text-lg">{item.a}</dd>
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
        <h2 id="cta-calendly-repondre-ao" className="font-display text-2xl font-bold text-slate-900 md:text-3xl">
          Passer à la pratique en formation
        </h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-600 md:text-xl">
          Pour appliquer la méthode sur vos DCE, DPGF et mémoires avec un formateur :{' '}
          <Link href={GUIDE_AO_FORMATION_RELATED.href} className="font-medium text-[#377CF3] underline">
            {GUIDE_AO_FORMATION_RELATED.label}
          </Link>
          . Financement OPCO possible selon éligibilité — Qualiopi, présentiel Île-de-France uniquement.
        </p>
        <CtaButton origin="ressources-guide-repondre-ao-btp-ofc-2026-final" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#377CF3] px-6 py-3.5 text-base font-semibold text-white transition hover:bg-[#2d66d6]" />
      </section>
    </div>
  );
}
