import Link from 'next/link';
import { Check, MapPin } from 'lucide-react';
import { Breadcrumb } from '@/components/Breadcrumb';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { JsonLd } from '@/components/JsonLd';
import { FAQSection } from '@/components/landing/FAQSection';
import { EnBref } from '@/app/components/EnBref';
import { FormateurShowcaseCard } from '@/components/formateurs/FormateurShowcaseCard';
import { RenvoiFicheCatalogue } from '@/components/qualiopi/RenvoiFicheCatalogue';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import { getFormateursForFormateurZone } from '@/lib/formateurs/get-formateurs';
import {
  getFormateurInterventionNiveaux,
  formatFormateurZonesLabel,
  getFormateurZonesIntervention,
} from '@/lib/formateurs/ia-formateurs-config';
import { LINKS } from '@/lib/internal-links';
import { getMetroCatalogueParNiveau } from '@/lib/metro-formation-catalogue';
import { getMetroEditorialForArea } from '@/lib/metro-formation-pages-config';
import { MENTION_MARQUE_EXPLOITANTE, MARQUE_COMMERCIALE } from '@/lib/marque-identite';
import { QUALIOPI_MENTION } from '@/lib/qualiopi-info';
import {
  OFC_SEC,
  OFC_SECTION_INNER_ARTICLE,
} from '@/lib/ofc-section-classes';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import type { ServiceArea } from '@/lib/service-areas';
import {
  enBrefFormationIntraVille,
  libelleModalitePourZone,
  serviceAreaIdToFormateurZone,
} from '@/lib/service-areas';
import { buildFormationIaCourseJsonLd, buildFormationIaServiceJsonLd } from '@/lib/seo-formation-ia-schemas';
import { getFAQSchema } from '@/lib/seo';
import {
  getPillarPageContentUpdatedAt,
  type PillarPagePath,
} from '@/lib/content-updated-at';
import { ContentUpdatedLine } from '@/components/seo/ContentUpdatedLine';
import { filterLinksWhenParcoursMetiersHidden } from '@/lib/parcours-metiers-2027-visibility';

const OUTILS_IA = ['ChatGPT (OpenAI)', 'Claude (Anthropic)'] as const;

const PUBLICS_METIER = filterLinksWhenParcoursMetiersHidden([
  { href: LINKS.parcoursConducteurDeTravaux, label: 'Conducteur de travaux' },
  { href: LINKS.parcoursMaitreOeuvre, label: 'Maître d’œuvre' },
  { href: LINKS.parcoursChargeAffairesBtp, label: 'Chargé d’affaires' },
  { href: LINKS.parcoursDirigeantPmeBtp, label: 'Dirigeant PME BTP' },
  { href: LINKS.parcoursAmoBtp, label: 'AMO bâtiment / construction' },
]);

const ETAPE_INTRA = [
  'Identification des besoins et du public (visio découverte ou échange téléphone).',
  'Sélection de la formation du catalogue selon le niveau et les métiers.',
  'Adaptation des exercices à vos documents et processus.',
  'Devis écrit et, si besoin, estimation de prise en charge OPCO selon éligibilité.',
  'Organisation de la session en présentiel dans vos locaux ou un lieu convenu.',
  'Formation animée par un formateur certifié — exercices sur cas réels.',
  'Évaluation des acquis et restitution des supports.',
] as const;

type Props = { area: ServiceArea };

export function MetroFormationLandingPage({ area }: Props) {
  const editorial = getMetroEditorialForArea(area);
  const zoneId = serviceAreaIdToFormateurZone(area.id);
  const formateurs = zoneId ? getFormateursForFormateurZone(zoneId) : [];
  const catalogueBlocks = getMetroCatalogueParNiveau();
  const h1 = `Formation IA BTP à ${area.villePrincipale}`;
  const campaign = `metro-${area.slug}`;
  const enBref = `${MENTION_MARQUE_EXPLOITANTE} ${enBrefFormationIntraVille(area.villePrincipale)} ${libelleModalitePourZone(area)}. ${QUALIOPI_MENTION}.`;
  const courseJson = buildFormationIaCourseJsonLd({ areaServed: [...area.areaServedSchema] });
  const serviceJson = buildFormationIaServiceJsonLd({
    name: `Formation IA BTP à ${area.villePrincipale}`,
    description: area.seo.metaDescription,
    path: area.path,
    areaServed: [...area.areaServedSchema],
  });
  const faqSchema = getFAQSchema([...editorial.faq]);
  const updatedAt = getPillarPageContentUpdatedAt(area.path as PillarPagePath);

  return (
    <div className="ofc-editorial bg-white text-slate-900">
      <JsonLd id={`schema-metro-${area.slug}-course`} schema={courseJson} />
      <JsonLd id={`schema-metro-${area.slug}-service`} schema={serviceJson} />
      <JsonLd id={`schema-metro-${area.slug}-faq`} schema={faqSchema} />

      <section className={OFC_SEC.white}>
        <div className={`mx-auto max-w-4xl ${OFC_SECTION_INNER_ARTICLE}`}>
          <Breadcrumb
            items={[
              { label: 'Accueil', href: LINKS.home },
              { label: 'Formations', href: LINKS.formations },
              { label: area.villePrincipale, href: area.path },
            ]}
            jsonLdId={`breadcrumb-metro-${area.slug}`}
          />
          <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-[#377CF3]">
            {area.region} · Présentiel · Intra-entreprise · Qualiopi
          </p>
          <h1 className="font-display mt-3 text-2xl font-bold leading-tight tracking-tight text-slate-900 md:text-3xl">
            {h1}
          </h1>
          <EnBref className="mt-5">
            <p>{enBref}</p>
          </EnBref>
          <ContentUpdatedLine date={updatedAt} className="mt-3" />
          <p className="mt-6 text-lg leading-relaxed text-slate-700">{editorial.editorialAngle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <CtaDevis href={LINKS.contact} className="inline-flex justify-center" />
            <CtaVisio src={campaign} variant="secondary" className="inline-flex justify-center" />
          </div>
        </div>
      </section>

      <section className={OFC_SEC.muted}>
        <div className={`mx-auto max-w-4xl ${OFC_SECTION_INNER_ARTICLE}`}>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Synthèse de l’offre à {area.villePrincipale}
          </h2>
          <ul className="mt-6 space-y-3 text-base leading-relaxed text-slate-700">
            <li>
              <strong>Organisme :</strong> {MARQUE_COMMERCIALE} — {MENTION_MARQUE_EXPLOITANTE}
            </li>
            <li>
              <strong>Spécialisation :</strong> intelligence artificielle appliquée au BTP uniquement
              (bâtiment, construction, travaux publics).
            </li>
            <li>
              <strong>Localisation :</strong> {area.villePrincipale} et {area.metropoleLabel}.
            </li>
            <li>
              <strong>Modalités :</strong> {libelleModalitePourZone(area)} — pas de calendrier de sessions collectives
              publié hors Île-de-France.
            </li>
            <li>
              <strong>Public :</strong> PME du bâtiment et des travaux publics, bureaux d’études, maîtrise
              d’œuvre, fonctions support.
            </li>
            <li>
              <strong>Financement :</strong> {FINANCEMENT_FORMULATION_PRUDENTE}{' '}
              <Link href={LINKS.financement} className={OFC_LINK}>
                Voir le financement
              </Link>
              .
            </li>
          </ul>
        </div>
      </section>

      <section className={OFC_SEC.white}>
        <div className={`mx-auto max-w-4xl ${OFC_SECTION_INNER_ARTICLE}`}>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Pourquoi former les équipes du BTP à l’IA ?
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {editorial.pourquoiIa.map((item) => (
              <li
                key={item.slice(0, 48)}
                className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-sm leading-relaxed text-slate-800"
              >
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#377CF3]" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-slate-600">
            L’IA prépare des brouillons ; vos équipes valident chaque production avant envoi ou
            décision.
          </p>
        </div>
      </section>

      <section className={OFC_SEC.muted}>
        <div className={`mx-auto max-w-4xl ${OFC_SECTION_INNER_ARTICLE}`}>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Catalogue des formations disponibles en intra
          </h2>
          <p className="mt-4 text-slate-700">
            Mêmes programmes Qualiopi que le{' '}
            <Link href={LINKS.formations} className={OFC_LINK}>
              catalogue formations IA BTP
            </Link>
            — tarifs HT par participant identiques en session collective et en intra.
          </p>
          <div className="mt-8 space-y-10">
            {catalogueBlocks.map((block) => (
              <div key={block.niveauLabel}>
                <h3 className="text-lg font-bold text-slate-900">{block.niveauLabel}</h3>
                <ul className="mt-4 space-y-4">
                  {block.formations.map((f) => (
                    <li
                      key={f.code}
                      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                    >
                      <Link href={f.href} className="font-semibold text-[#377CF3] hover:underline">
                        {f.titre}
                      </Link>
                      <p className="mt-1 text-sm text-slate-600">{f.promesse}</p>
                      <p className="mt-2 text-sm text-slate-500">
                        {f.duree}
                        {f.tarif ? ` · ${f.tarif} HT/participant` : ''}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <RenvoiFicheCatalogue programmeRef="NIV-01" contexte={`à ${area.villePrincipale}`} />
        </div>
      </section>

      <section className={OFC_SEC.white}>
        <div className={`mx-auto max-w-4xl ${OFC_SECTION_INNER_ARTICLE}`}>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Applications concrètes par métier
          </h2>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {editorial.casUsageMetiers.map((c) => (
              <li key={c} className="flex items-start gap-2 text-sm text-slate-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#377CF3]" aria-hidden />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={OFC_SEC.muted}>
        <div className={`mx-auto max-w-4xl ${OFC_SECTION_INNER_ARTICLE}`}>
          <h2 className="font-display text-2xl font-bold text-slate-900">Outils enseignés</h2>
          <p className="mt-4 text-slate-700">
            Méthode de prompt <strong>CRAFT</strong> (Contexte, Rôle, Action, Format, Ton) sur :
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {OUTILS_IA.map((outil) => (
              <li
                key={outil}
                className="rounded-ofc-pill border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800"
              >
                {outil}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={OFC_SEC.white}>
        <div className={`mx-auto max-w-4xl ${OFC_SECTION_INNER_ARTICLE}`}>
          <h2 className="font-display text-2xl font-bold text-slate-900">Publics concernés</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {PUBLICS_METIER.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  className="inline-flex min-h-11 items-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#377CF3] shadow-sm hover:border-[#377CF3]/40"
                >
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={OFC_SEC.muted}>
        <div className={`mx-auto max-w-4xl ${OFC_SECTION_INNER_ARTICLE}`}>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Formateurs intervenant sur {area.metropoleLabel}
          </h2>
          <p className="mt-3 text-sm text-slate-600">
            Affectations indicatives — la date effective dépend du calendrier et du programme retenu.
          </p>
          {formateurs.length === 0 ? (
            <p className="mt-4 text-slate-700">
              Contactez-nous pour connaître le formateur disponible sur votre créneau.
            </p>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {formateurs.map((f, i) => (
                <div key={f.id}>
                  <FormateurShowcaseCard formateur={f} portraitPriority={i === 0} />
                  <p className="mt-2 text-xs text-slate-500">
                    Niveaux :{' '}
                    {getFormateurInterventionNiveaux(f)
                      .map((n) => `niveau ${n}`)
                      .join(', ')}{' '}
                    · Zones : {formatFormateurZonesLabel(getFormateurZonesIntervention(f))}
                  </p>
                </div>
              ))}
            </div>
          )}
          <p className="mt-6">
            <Link href={LINKS.formateurs} className={OFC_LINK}>
              Voir toute l’équipe pédagogique
            </Link>
          </p>
        </div>
      </section>

      <section className={OFC_SEC.white}>
        <div className={`mx-auto max-w-4xl ${OFC_SECTION_INNER_ARTICLE}`}>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Organisation d’une formation intra-entreprise
          </h2>
          <ol className="mt-6 list-decimal space-y-2 pl-5 text-slate-700">
            {ETAPE_INTRA.map((step) => (
              <li key={step.slice(0, 40)} className="leading-relaxed">
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={OFC_SEC.muted}>
        <div className={`mx-auto max-w-4xl ${OFC_SECTION_INNER_ARTICLE}`}>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            <MapPin className="mr-2 inline h-6 w-6 text-[#377CF3]" aria-hidden />
            Zone géographique couverte
          </h2>
          <p className="mt-4 text-slate-700">
            Interventions en présentiel à <strong>{area.villePrincipale}</strong> et sur{' '}
            <strong>{area.metropoleLabel}</strong> ({area.region}), dans vos locaux ou un lieu convenu
            avec votre entreprise — sans adresse locale fictive et sans session collective
            annoncée dans cette métropole.
          </p>
          <p className="mt-4 text-sm text-slate-600">
            Zone principale :{' '}
            <Link href={LINKS.formationIleDeFrance} className={OFC_LINK}>
              formations en Île-de-France
            </Link>{' '}
            (session collective et intra).
          </p>
        </div>
      </section>

      <section className={OFC_SEC.white}>
        <div className={`mx-auto max-w-4xl ${OFC_SECTION_INNER_ARTICLE}`}>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Financement et certification Qualiopi
          </h2>
          <p className="mt-4 text-slate-700">{FINANCEMENT_FORMULATION_PRUDENTE}</p>
          <p className="mt-3 text-slate-700">
            {QUALIOPI_MENTION}. Constructys pour les entreprises du BTP ; OPCO Atlas pour bureaux
            d’études, ingénierie et maîtrise d’œuvre — selon éligibilité et accord de financement.
          </p>
          <Link href={LINKS.financementConstructys} className={`mt-4 inline-flex ${OFC_LINK}`}>
            Guide financement Constructys
          </Link>
        </div>
      </section>

      <section className={OFC_SEC.muted}>
        <div className={`mx-auto max-w-4xl ${OFC_SECTION_INNER_ARTICLE}`}>
          <h2 className="font-display text-2xl font-bold text-slate-900">Ressources gratuites</h2>
          <ul className="mt-6 space-y-2">
            {editorial.ressources.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="font-medium text-[#377CF3] hover:underline">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FAQSection
        title={`FAQ — formation IA BTP à ${area.villePrincipale}`}
        items={editorial.faq}
        className={OFC_SEC.white}
      />

      <section className={`${OFC_SEC.muted} pb-16`}>
        <div className={`mx-auto max-w-4xl text-center ${OFC_SECTION_INNER_ARTICLE}`}>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Cadrer votre projet à {area.villePrincipale}
          </h2>
          <p className="mt-4 text-slate-700">
            Demandez un devis intra-entreprise ou échangez 30 minutes avec notre équipe.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CtaDevis href={LINKS.contact} />
            <CtaVisio src={`${campaign}-fin`} variant="secondary" />
          </div>
          <p className="mt-6">
            <Link href={LINKS.formations} className={OFC_LINK}>
              Découvrir toutes les formations
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}