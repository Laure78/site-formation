import Link from 'next/link';
import { Check } from 'lucide-react';
import { CatalogueFormationDevWebModalitesSection } from '@/components/formations/catalogue/CatalogueFormationDevWebMarketingSections';
import { DevWebIaPrixLancementCard } from '@/components/formations/DevWebIaPrixLancementCard';
import { DevWebIaSectionVisual } from '@/components/formations/DevWebIaSectionVisual';
import { getFormationByCode } from '@/data/formations';
import { OFC_EYEBROW, OFC_LINK, OFC_TYPE_H3 } from '@/lib/ofc-interaction-classes';
import {
  FORMATION_CATALOGUE_H2,
  FORMATION_CATALOGUE_INNER_MAX_3XL,
  FORMATION_CATALOGUE_INNER_MAX_4XL,
  FORMATION_CATALOGUE_INNER_MAX_6XL,
  FORMATION_CATALOGUE_SECTION,
  FORMATION_CATALOGUE_SECTION_MUTED,
} from '@/lib/formation-catalogue-layout-classes';
import { PHOTOS } from '@/lib/photos';
import { LINKS } from '@/lib/internal-links';
import {
  DEV_WEB_IA_ESPACE,
  DEV_WEB_IA_EVALUATION,
  DEV_WEB_IA_FORMATS,
  DEV_WEB_IA_PEDAGOGIE,
  DEV_WEB_IA_PREREQUIS,
  DEV_WEB_IA_PUBLIC,
  DEV_WEB_IA_PUBLIC_EGALEMENT,
  DEV_WEB_IA_PUBLIC_PRINCIPAL,
} from '@/lib/formation-developpement-web-ia-content';

const FORMATION = getFormationByCode('NIV-10')!;

const V = {
  public: PHOTOS.formationNiv10DevWebIaPublic2026,
  outils: PHOTOS.formationNiv10DevWebIaOutils2026,
  apres: PHOTOS.formationNiv10DevWebIaApres2026,
} as const;

export function CatalogueFormationDevWebAfterObjectives() {
  return (
    <>
{/* Public + formats */}
<section
  id="pour-qui"
  className={`${FORMATION_CATALOGUE_SECTION} scroll-mt-24`}
  aria-labelledby="public-prerequis-title"
>
  <div className={FORMATION_CATALOGUE_INNER_MAX_6XL}>
    <h2 id="public-prerequis-title" className={FORMATION_CATALOGUE_H2}>
      Pour qui est la formation IA sans coder BTP&nbsp;?
    </h2>
    <p className="mt-3 max-w-2xl text-base text-slate-600">
      Une formation pratique pour les PME du bâtiment : concevoir et construire une première version
      d&apos;outil métier avec l&apos;IA — sans savoir programmer.
    </p>

    <div className="mt-10 grid items-start gap-10 lg:grid-cols-2">
      <div className="order-2 lg:order-1">
        <h3 className={OFC_TYPE_H3}>Public principal</h3>
        <p className="mt-3 text-base leading-relaxed text-slate-700">{DEV_WEB_IA_PUBLIC_PRINCIPAL}</p>
        <h3 className={`${OFC_TYPE_H3} mt-6`}>Également</h3>
        <p className="mt-3 text-base leading-relaxed text-slate-700">{DEV_WEB_IA_PUBLIC_EGALEMENT}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {DEV_WEB_IA_PUBLIC.map((item) => (
            <li
              key={item}
              className="rounded-full border border-slate-200 bg-[#F2F2F2] px-3 py-1.5 text-sm font-medium text-slate-800"
            >
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-base font-semibold text-slate-800">
          Aucune compétence en programmation n&apos;est nécessaire.
        </p>
      </div>
      <DevWebIaSectionVisual
        className="order-1 shrink-0 lg:order-2"
        src={V.public.src}
        alt={V.public.alt}
        width={V.public.width}
        height={V.public.height}
        title={V.public.title}
        description={V.public.description}
      />
    </div>

    <p className="mt-8 max-w-2xl text-base text-slate-600">
      Présentiel en Île-de-France : voir{' '}
      <a href="#modalites-participation" className={OFC_LINK}>
        Modalités de participation
      </a>
      . Tarifs et inscription :{' '}
      <a href="#tarifs-modalites" className={OFC_LINK}>
        Format et tarifs
      </a>
      .
    </p>
  </div>
</section>

<CatalogueFormationDevWebModalitesSection />

{/* Prérequis / outils */}
<section className={FORMATION_CATALOGUE_SECTION_MUTED} aria-labelledby="outils-title">
  <div className={FORMATION_CATALOGUE_INNER_MAX_6XL}>
    <div className="grid items-start gap-10 lg:grid-cols-2">
      <div>
        <p className={OFC_EYEBROW}>Prérequis</p>
        <h2 id="outils-title" className={`${FORMATION_CATALOGUE_H2} mt-3`}>
          Quels prérequis pour créer un ERP BTP avec l&apos;IA&nbsp;?
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Ce qu&apos;il faut prévoir avant la session — abonnement ChatGPT ou Claude AI actif requis
          (non inclus dans le tarif).
        </p>
        <ul className="mt-6 space-y-2.5">
          {DEV_WEB_IA_PREREQUIS.map((item) => (
            <li key={item} className="flex gap-3 text-base text-slate-800">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#377CF3]" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          L&apos;abonnement à ChatGPT ou Claude n&apos;est pas compris dans le prix de la
          formation.
        </p>
      </div>
      <DevWebIaSectionVisual
        className="shrink-0 lg:justify-self-end"
        src={V.outils.src}
        alt={V.outils.alt}
        width={V.outils.width}
        height={V.outils.height}
        title={V.outils.title}
        description={V.outils.description}
      />
    </div>
  </div>
</section>


    </>
  );
}

export function CatalogueFormationDevWebAfterDeliverables() {
  return (
    <>
{/* Et après */}
<section className={FORMATION_CATALOGUE_SECTION} aria-labelledby="apres-title">
  <div className={FORMATION_CATALOGUE_INNER_MAX_6XL}>
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div>
        <p className={OFC_EYEBROW}>Après la session</p>
        <h2 id="apres-title" className={`${FORMATION_CATALOGUE_H2} mt-3`}>
          Que repartez-vous avec après la formation ERP BTP&nbsp;?
        </h2>
        <ul className="mt-6 space-y-3">
          {[
            'Un premier module d’ERP adapté à votre organisation',
            'Une méthode pour ajouter des modules progressivement',
            'Des exports préparés pour le bureau ou le gestionnaire de paie',
            'Une feuille de route pour faire évoluer l’outil après la session',
          ].map((item) => (
            <li key={item} className="flex gap-3 text-base text-slate-800">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#377CF3]" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <DevWebIaSectionVisual
        className="shrink-0 lg:justify-self-end"
        src={V.apres.src}
        alt={V.apres.alt}
        width={V.apres.width}
        height={V.apres.height}
        title={V.apres.title}
        description={V.apres.description}
      />
    </div>
  </div>
</section>

{/* Méthode + espace */}
<section className={FORMATION_CATALOGUE_SECTION_MUTED} aria-labelledby="methode-title">
  <div className={FORMATION_CATALOGUE_INNER_MAX_4XL}>
    <div className="grid gap-12 lg:grid-cols-2">
      <div>
        <h2 id="methode-title" className={FORMATION_CATALOGUE_H2}>
          Comment se déroule la formation ERP BTP avec l&apos;IA&nbsp;?
        </h2>
        <ul className="mt-6 space-y-3">
          {DEV_WEB_IA_PEDAGOGIE.map((item) => (
            <li key={item} className="flex gap-3 text-base text-slate-800">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#377CF3]" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className={FORMATION_CATALOGUE_H2}>Espace de formation</h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Les participants retrouvent dans l&apos;{' '}
          <Link href={LINKS.formationPlateforme} className={OFC_LINK}>
            espace apprenant laureolivie.fr
          </Link>{' '}
          :
        </p>
        <ul className="mt-5 space-y-3">
          {DEV_WEB_IA_ESPACE.map((item) => (
            <li key={item} className="flex gap-3 text-base text-slate-800">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#377CF3]" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <h3 className={OFC_TYPE_H3}>Évaluation</h3>
          <ul className="mt-4 space-y-2.5">
            {DEV_WEB_IA_EVALUATION.map((item) => (
              <li key={item} className="text-sm leading-relaxed text-slate-600">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

{/* Accessibilité */}
<section className={FORMATION_CATALOGUE_SECTION} aria-labelledby="accessibilite-title">
  <div className={FORMATION_CATALOGUE_INNER_MAX_3XL}>
    <h2 id="accessibilite-title" className={FORMATION_CATALOGUE_H2}>
      Accessibilité handicap
    </h2>
    <p className="mt-3 text-base leading-relaxed text-slate-600">
      Laure Olivié est la référente handicap. Chaque besoin d&apos;aménagement est étudié au cas
      par cas avant l&apos;entrée en formation.
    </p>
    <p className="mt-4">
      <Link href={LINKS.accessibiliteHandicap} className={OFC_LINK}>
        Parcours d&apos;aménagement et contact accessibilité
      </Link>
    </p>
  </div>
</section>
    </>
  );
}

export function CatalogueFormationDevWebTariffsSection() {
  return (
    <section
      id="tarifs-modalites"
      className="scroll-mt-24 border-b border-slate-200 bg-white px-4 py-8 md:py-10"
      aria-labelledby="tarifs-modalites-title"
    >
      <div className={FORMATION_CATALOGUE_INNER_MAX_4XL}>
        <h2 id="tarifs-modalites-title" className={FORMATION_CATALOGUE_H2}>
          Combien coûte la formation catalogue (14 h) ?
        </h2>
        <p className="mt-2 max-w-2xl text-base text-slate-600">
          Offre catalogue : 14 heures sur 2 jours (2 × 7 h par journée), tarif HT par participant en
          sessions collectives à Paris 12e ou intra en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux.
        </p>
        <DevWebIaPrixLancementCard className="mt-6" formationTitle={FORMATION.titre} showCtas={false} />
        <ul className="mt-6 list-disc space-y-1 pl-5 text-base text-slate-700">
          {DEV_WEB_IA_FORMATS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-slate-600">
          <Link href={LINKS.financement} className={OFC_LINK}>
            Financement OPCO possible selon éligibilité
          </Link>
        </p>
      </div>
    </section>
  );
}
