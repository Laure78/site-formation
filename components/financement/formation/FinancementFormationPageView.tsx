import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, HardHat, Landmark, PencilRuler } from 'lucide-react';
import { Fragment } from 'react';
import { Breadcrumb } from '@/components/Breadcrumb';
import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { FormationsFaqSection } from '@/components/formations/FormationsFaqSection';
import { ContentUpdatedLine } from '@/components/seo/ContentUpdatedLine';
import { AllerPlusLoin } from '@/components/AllerPlusLoin';
import { FinancementFormationRdvCta } from '@/components/financement/formation/FinancementFormationRdvCta';
import { LINKS } from '@/lib/internal-links';
import {
  FAQ_FINANCEMENT_FORMATION_PAGE,
  FINANCEMENT_FORMATION_BLOG_FSE,
  FINANCEMENT_FORMATION_DATE_MODIFIED,
  FINANCEMENT_FORMATION_EN_BREF,
  FINANCEMENT_FORMATION_ETAPES,
  FINANCEMENT_FORMATION_FSE_ATLAS_OFC,
  FINANCEMENT_FORMATION_FSE_DISCLAIMER,
  FINANCEMENT_FORMATION_HERO_SUBTITLE,
  FINANCEMENT_FORMATION_OPCO_ROWS,
  FINANCEMENT_FORMATION_PAGE_H1,
  FINANCEMENT_FORMATION_PARCOURS_ACCRORD,
  FINANCEMENT_FORMATION_PATH,
  financementFormationNdaMention,
} from '@/lib/financement-formation-page-config';
import {
  FF_CARD,
  FF_H2,
  FF_PAGE,
  FF_SECTION,
  FF_SECTION_INNER,
} from '@/lib/financement-formation-ui';
import { FC_CARD, FC_CTA_SECONDARY, FC_SUBTITLE } from '@/lib/financement-constructys-ui';
import {
  SITE,
  SITE_FINANCEMENT,
  SITE_TARIFS,
  SITE_TVA_FORMATION,
  formatSiteGuideDateFr,
  siteAdresseLigne,
  siteSiegeParis12,
} from '@/lib/site-config';
import { libelleTarifParticipantCatalogue } from '@/lib/tarifs-catalogue-participant';

function FinancementFormationCtaBand({ id }: { id: string }) {
  return (
    <section className="bg-[#F2F2F2] py-8 md:py-10" aria-labelledby={id}>
      <div className={`${FF_SECTION_INNER} flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left`}>
        <p id={id} className="max-w-lg text-sm leading-relaxed text-[#475569] md:text-base">
          Préparez votre dossier OPCO avec un rendez-vous découverte — sans engagement sur la prise
          en charge.
        </p>
        <FinancementFormationRdvCta className="w-full shrink-0 sm:w-auto" />
      </div>
    </section>
  );
}

export function FinancementFormationPageView() {
  const tarifNiv1 = libelleTarifParticipantCatalogue(SITE_TARIFS.participant4hNiveau1);
  const tarifNiv2 = libelleTarifParticipantCatalogue(SITE_TARIFS.participant4hNiveau2);
  const tarifNiv3 = libelleTarifParticipantCatalogue(SITE_TARIFS.participant14hApprofondi);
  const joursConstructys = SITE_FINANCEMENT.constructysDepotJoursCalendairesAvant;

  return (
    <div className={FF_PAGE}>
      {/* Hero */}
      <section className="border-b border-[#D7E5F7] bg-gradient-to-b from-[#EAF3FF]/35 to-white pt-3 pb-10 md:pb-14">
        <div className={FF_SECTION_INNER}>
          <Breadcrumb
            className="mb-4 text-sm"
            items={[
              { label: 'Accueil', href: LINKS.home },
              { label: 'Financement', href: FINANCEMENT_FORMATION_PATH },
            ]}
          />

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start lg:gap-10">
            <div className="min-w-0">
              <h1 className="font-display text-[clamp(1.5rem,1rem+1.5vw,2.25rem)] font-extrabold leading-[1.12] tracking-tight text-[#081943]">
                {FINANCEMENT_FORMATION_PAGE_H1}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#64748B]">
                {FINANCEMENT_FORMATION_HERO_SUBTITLE}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <FinancementFormationRdvCta className="w-full sm:w-auto" />
                <Link href={LINKS.formations} className={`${FC_CTA_SECONDARY} w-full sm:w-auto`}>
                  Voir le catalogue
                </Link>
              </div>
              <ContentUpdatedLine
                date={FINANCEMENT_FORMATION_DATE_MODIFIED}
                className="mt-5 text-sm text-[#64748B]"
              />
              <p className="mt-1 text-xs text-[#64748B]">
                Informations financement vérifiées le 1<sup>er</sup> décembre 2026 (sources OPCO
                officielles).
              </p>
            </div>

            <aside
              className="rounded-2xl border border-[#D7E5F7] bg-[#F2F2F2] p-5 shadow-[0_1px_3px_rgba(8,25,67,0.05)] md:p-6 lg:mt-2"
              aria-labelledby="financement-en-bref-title"
            >
              <p
                id="financement-en-bref-title"
                className="text-xs font-bold uppercase tracking-[0.14em] text-[#377CF3]"
              >
                En bref
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#334155] md:text-[0.9375rem]">
                {FINANCEMENT_FORMATION_EN_BREF}
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* OPCO — tableau + cartes */}
      <section className={FF_SECTION} aria-labelledby="opco-heading">
        <div className={FF_SECTION_INNER}>
          <h2 id="opco-heading" className={FF_H2}>
            Quel OPCO pour votre entreprise ?
          </h2>
          <p className={FC_SUBTITLE}>
            Le rattachement dépend de la <strong>convention collective applicable</strong> et de
            l’activité réelle de l’entreprise — pas du seul code APE. Vérifiez vos bulletins de paie
            ou votre expert-comptable. Vous pouvez aussi{' '}
            <ExternalLinkAnchor href={SITE_FINANCEMENT.franceCompetencesOpcoRechercheUrl}>
              identifier votre OPCO sur France compétences
            </ExternalLinkAnchor>
            .
          </p>

          <div className="mt-8 overflow-x-auto rounded-xl border border-[#D7E5F7]">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#D7E5F7] bg-[#F2F2F2]">
                  <th scope="col" className="px-4 py-3 font-semibold text-[#081943]">
                    Activité
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-[#081943]">
                    OPCO habituel
                  </th>
                  <th scope="col" className="hidden px-4 py-3 font-semibold text-[#081943] sm:table-cell">
                    Convention
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D7E5F7] bg-white">
                {FINANCEMENT_FORMATION_OPCO_ROWS.map((row) => (
                  <tr key={`${row.activite}-${row.idcc}`}>
                    <td className="px-4 py-3 text-[#64748B]">{row.activite}</td>
                    <td className="px-4 py-3 font-medium text-[#081943]">
                      <ExternalLinkAnchor href={row.opcoUrl}>{row.opco}</ExternalLinkAnchor>
                    </td>
                    <td className="hidden px-4 py-3 text-[#64748B] sm:table-cell">{row.idcc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <OpcoCard
              icon={<HardHat className="h-5 w-5" aria-hidden />}
              title={SITE_FINANCEMENT.opcoBtp.nom}
              subtitle="Bâtiment et travaux publics"
              href={SITE_FINANCEMENT.opcoBtp.url}
              body={`Financement au titre du plan de développement des compétences, selon éligibilité. Dossier via eGestion au moins ${joursConstructys} jours calendaires avant la formation (conditions 2026 — à confirmer sur le site officiel).`}
              link={{ href: LINKS.formationIaBtpNiveau1BatimentTp, label: 'Formation IA BTP Niveau 1' }}
              foot={
                <Link href={LINKS.financementConstructys} className="text-[#377CF3] hover:underline">
                  Guide Constructys (démarches, sans barèmes ici)
                </Link>
              }
            />
            <OpcoCard
              icon={<Landmark className="h-5 w-5" aria-hidden />}
              title={SITE_FINANCEMENT.opcoMoe.nom}
              subtitle="BET, ingénierie, économistes"
              href={SITE_FINANCEMENT.opcoMoe.url}
              body="Deux branches : bureaux d’études techniques, ingénierie et conseil ; économistes de la construction. Financement selon effectif, branche et fonds disponibles."
              link={{ href: LINKS.formationIaMaitriseOeuvre, label: 'Formation IA maîtrise d’œuvre' }}
              foot={
                <ExternalLinkAnchor href={SITE_FINANCEMENT.opcoMoe.criteresFinancementUrl}>
                  Critères de financement Atlas
                </ExternalLinkAnchor>
              }
            />
            <OpcoCard
              icon={<PencilRuler className="h-5 w-5" aria-hidden />}
              title={SITE_FINANCEMENT.opcoEp.nom}
              subtitle="Cabinets d’architecture"
              href={SITE_FINANCEMENT.opcoEp.url}
              body="Les formations des salariés peuvent faire l’objet d’une demande de prise en charge selon les critères applicables à la branche architecture (IDCC 2332), selon éligibilité."
              link={{ href: LINKS.contact, label: 'Demander un devis' }}
              foot={
                <ExternalLinkAnchor href={SITE_FINANCEMENT.opcoEp.url}>
                  Site officiel {SITE_FINANCEMENT.opcoEp.nom}
                </ExternalLinkAnchor>
              }
            />
          </div>
        </div>
      </section>

      <FinancementFormationCtaBand id="financement-cta-milieu" />

      {/* Constructys */}
      <section className={`${FF_SECTION} bg-white`} aria-labelledby="constructys-detail-heading">
        <div className={`${FF_SECTION_INNER} max-w-3xl`}>
          <h2 id="constructys-detail-heading" className={`${FF_H2} !text-left`}>
            {SITE_FINANCEMENT.opcoBtp.nom} — entreprises du BTP
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#64748B]">
            La prise en charge relève du plan de développement des compétences. Pour les conditions
            en vigueur, consultez les{' '}
            <ExternalLinkAnchor href={SITE_FINANCEMENT.opcoBtp.conditionsPriseEnChargeUrl}>
              conditions officielles de prise en charge
            </ExternalLinkAnchor>
            . Nous ne publions pas les plafonds horaires sur cette page.
          </p>
        </div>
      </section>

      {/* Atlas */}
      <section className="bg-[#F2F2F2] py-10 md:py-12" aria-labelledby="atlas-detail-heading">
        <div className={`${FF_SECTION_INNER} max-w-3xl`}>
          <h2 id="atlas-detail-heading" className={`${FF_H2} !text-left`}>
            {SITE_FINANCEMENT.opcoMoe.nom} — bureaux d’études et économistes
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-[#475569]">
            <li>Bureaux d’études techniques, ingénierie et conseil.</li>
            <li>Économistes de la construction.</li>
          </ul>
          <p className="mt-4 text-base leading-relaxed text-[#64748B]">
            Les possibilités de financement dépendent notamment de l’effectif, de la branche
            professionnelle et des fonds disponibles — critères mis à jour chaque année.{' '}
            <ExternalLinkAnchor href={SITE_FINANCEMENT.opcoMoe.planDevCompetencesUrl}>
              Plan de développement des compétences Atlas
            </ExternalLinkAnchor>
            .
          </p>
        </div>
      </section>

      {/* FSE+ */}
      <section className={FF_SECTION} aria-labelledby="fse-heading">
        <div className={FF_SECTION_INNER}>
          <p className="text-center">
            <span className="inline-flex rounded-full bg-[#F2F2F2] px-3.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-[#377CF3]">
              Information — pas de promesse commerciale
            </span>
          </p>
          <h2 id="fse-heading" className={`${FF_H2} mt-4`}>
            {SITE_FINANCEMENT.fse.nom} — {SITE_FINANCEMENT.fse.label}
          </h2>

          <blockquote className="mx-auto mt-6 max-w-3xl border-l-4 border-[#377CF3] bg-[#F2F2F2]/80 px-5 py-4 text-sm leading-relaxed text-[#334155] md:text-base">
            {FINANCEMENT_FORMATION_FSE_DISCLAIMER}
          </blockquote>

          <div className="mx-auto mt-8 max-w-3xl space-y-4 text-sm leading-relaxed text-[#475569] md:text-base">
            <p className="rounded-xl border border-amber-200/80 bg-amber-50/90 px-4 py-3 text-[#78350f]">
              {FINANCEMENT_FORMATION_FSE_ATLAS_OFC}
            </p>
            <p>
              <strong>Références Atlas (vérifiées au 1<sup>er</sup> décembre 2026) :</strong>{' '}
              campagne 2026-2027 sur l’intelligence artificielle (transition numérique) ; durée
              minimale 3 h 30 ; organisme Qualiopi ; salariés d’entreprises éligibles ; dépôt avant
              engagement contractuel ; convention signée au plus tôt le lendemain du dépôt ;
              subrogation obligatoire sur ce dispositif ; soumis aux fonds disponibles.{' '}
              <ExternalLinkAnchor href={SITE_FINANCEMENT.opcoMoe.fseBeneficierUrl}>
                Bénéficier du FSE+ (Atlas)
              </ExternalLinkAnchor>
              {' · '}
              <ExternalLinkAnchor href={SITE_FINANCEMENT.opcoMoe.fseFaqUrl}>FAQ FSE+ Atlas</ExternalLinkAnchor>
            </p>
            <p className="text-sm text-[#64748B]">
              Pour {SITE_FINANCEMENT.opcoBtp.nom}, consultez la page officielle{' '}
              <ExternalLinkAnchor href={SITE_FINANCEMENT.opcoBtp.fseUrl}>FSE+</ExternalLinkAnchor> —
              sans annoncer d’ouverture de campagne 2027 tant qu’elle n’est pas publiée officiellement.
            </p>
          </div>
        </div>
      </section>

      {/* Parcours 6 étapes */}
      <section className={`${FF_SECTION} border-t border-[#D7E5F7]`} aria-labelledby="etapes-heading">
        <div className={FF_SECTION_INNER}>
          <h2 id="etapes-heading" className={FF_H2}>
            Parcours de financement
          </h2>
          <p className={FC_SUBTITLE}>{FINANCEMENT_FORMATION_PARCOURS_ACCRORD}</p>

          <ol className="mt-10 hidden min-w-0 xl:flex xl:items-start xl:justify-between">
            {FINANCEMENT_FORMATION_ETAPES.map((etape, index) => (
              <Fragment key={etape.n}>
                <li className="flex max-w-[9.5rem] flex-1 flex-col items-center text-center">
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#377CF3] text-sm font-bold text-white"
                    aria-hidden
                  >
                    {String(etape.n).padStart(2, '0')}
                  </span>
                  <p className="mt-3 text-xs font-semibold leading-snug text-[#081943] md:text-sm">
                    {etape.texte}
                  </p>
                </li>
                {index < FINANCEMENT_FORMATION_ETAPES.length - 1 ? (
                  <li className="flex shrink-0 items-center pt-5" aria-hidden>
                    <ArrowRight className="h-4 w-4 text-[#377CF3]/45" />
                  </li>
                ) : null}
              </Fragment>
            ))}
          </ol>

          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:hidden">
            {FINANCEMENT_FORMATION_ETAPES.map((etape) => (
              <li key={etape.n}>
                <article className={FC_CARD}>
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#377CF3] text-sm font-bold text-white"
                    aria-hidden
                  >
                    {String(etape.n).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-display text-base font-bold text-[#081943]">{etape.titre}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{etape.texte}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Modalités + tarifs */}
      <section className="bg-[#F2F2F2] py-12 md:py-14" aria-labelledby="modalites-heading">
        <div className={FF_SECTION_INNER}>
          <h2 id="modalites-heading" className={FF_H2}>
            Tarifs et modalités de formation
          </h2>

          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
            <ul className="space-y-3 text-sm leading-relaxed text-[#475569] md:text-base">
              <li>
                Organisme certifié Qualiopi (n° {SITE.qualiopi.numero}) ; {financementFormationNdaMention()}.
              </li>
              <li>
                Pas de subrogation : règlement par l’entreprise, puis remboursement éventuel par son
                OPCO selon l’accord de financement et l’éligibilité.
              </li>
              <li>Non éligibles au CPF. Formations pour les salariés d’une entreprise.</li>
              <li>
                Présentiel exclusivement en Île-de-France : sessions inter-entreprises à Paris 12e
                (calendrier sur demande) ; intra-entreprise dans les locaux du client.
              </li>
              <li>
                {SITE.raisonSociale} dispose d’une attestation d’exonération de TVA en vigueur
                (contrôle interne le {formatSiteGuideDateFr(SITE_TVA_FORMATION.attestationExonerationVerifieeLe)}). Actions de formation exonérées (
                <ExternalLinkAnchor href={SITE_TVA_FORMATION.legifranceArticle261Url}>
                  {SITE_TVA_FORMATION.articleLabel} — Légifrance
                </ExternalLinkAnchor>
                ). Références :{' '}
                <ExternalLinkAnchor href={SITE_TVA_FORMATION.impotsExonerationEnseignementUrl}>
                  impots.gouv.fr
                </ExternalLinkAnchor>
                {' · '}
                <ExternalLinkAnchor href={SITE_TVA_FORMATION.bofipExonerationsLegalesUrl}>
                  BOFiP
                </ExternalLinkAnchor>
                .
              </li>
              <li>
                Documents fournis : devis, programme, convention, convocation, émargement, certificat
                de réalisation, facture.
              </li>
              <li className="text-sm text-[#64748B]">
                Siège : {siteAdresseLigne()} ({siteSiegeParis12()}).
              </li>
            </ul>

            <div className="rounded-2xl border border-[#D7E5F7] bg-white p-6 md:p-7">
              <h3 className="font-display text-lg font-bold text-[#081943]">
                Grille inter-entreprises (HT / participant)
              </h3>
              <dl className="mt-5 space-y-4">
                <TarifRow label="Niveau 1 — Débutant — 4 h" value={tarifNiv1} />
                <TarifRow label="Niveau 2 — Avancé — 7 h" value={tarifNiv2} />
                <TarifRow label="Niveau 3 — Approfondi — 14 h" value={tarifNiv3} border={false} />
              </dl>
              <p className="mt-4 text-sm text-[#64748B]">
                Intra-entreprise :{' '}
                <Link href={LINKS.contact} className="font-medium text-[#377CF3] hover:underline">
                  sur devis
                </Link>
                .
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#64748B]">
                Prise en charge OPCO selon éligibilité — un reste à charge peut s’appliquer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <div className={`${FF_SECTION_INNER} pb-8`}>
        <FormationsFaqSection items={FAQ_FINANCEMENT_FORMATION_PAGE} title="Questions fréquentes" />
      </div>

      {/* Bannière CTA */}
      <section className="pb-14 pt-4" aria-labelledby="financement-cta-fin">
        <div className={FF_SECTION_INNER}>
          <div className="overflow-hidden rounded-2xl bg-[#377CF3] px-6 py-10 text-center sm:px-10 md:py-12 md:text-left">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div id="financement-cta-fin" className="max-w-xl">
                <p className="font-display text-xl font-bold text-white md:text-2xl">
                  Un doute sur votre financement ?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/90 md:text-base">
                  On regarde ensemble votre OPCO et votre dossier en 30 minutes.
                </p>
              </div>
              <FinancementFormationRdvCta className="min-w-[12rem] border-0 bg-white text-[#377CF3] shadow-none hover:bg-white/95" />
            </div>
          </div>

          <div className="mt-10 border-t border-ofc-border pt-8">
            <AllerPlusLoin
              links={[
                { href: LINKS.financementConstructys, label: 'Guide Constructys — démarches' },
                { href: LINKS.formations, label: 'Catalogue des formations IA BTP' },
                { href: LINKS.formationIaMaitriseOeuvre, label: 'Formation IA maîtrise d’œuvre' },
                { href: LINKS.parcoursMetiers, label: 'Parcours métiers IA BTP' },
                { href: FINANCEMENT_FORMATION_BLOG_FSE, label: 'Article d’information FSE+ (blog)' },
                { href: LINKS.contact, label: 'Demander un devis' },
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function TarifRow({
  label,
  value,
  border = true,
}: {
  label: string;
  value: string;
  border?: boolean;
}) {
  return (
    <div
      className={`flex items-baseline justify-between gap-4 ${border ? 'border-b border-[#D7E5F7] pb-3' : ''}`}
    >
      <dt className="text-sm text-[#64748B]">{label}</dt>
      <dd className="text-xl font-bold text-[#377CF3]">{value}</dd>
    </div>
  );
}

function OpcoCard({
  icon,
  title,
  subtitle,
  href,
  body,
  link,
  foot,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  href: string;
  body: string;
  link: { href: string; label: string };
  foot: React.ReactNode;
}) {
  return (
    <article className={FF_CARD}>
      <span
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3FF] text-[#377CF3]"
        aria-hidden
      >
        {icon}
      </span>
      <h3 className="mt-4 font-display text-lg font-bold text-[#081943]">
        <ExternalLinkAnchor href={href}>{title}</ExternalLinkAnchor>
      </h3>
      <p className="mt-1 text-sm font-semibold text-[#377CF3]">{subtitle}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-[#64748B]">{body}</p>
      <p className="mt-5 text-sm font-semibold">
        <Link href={link.href} className="inline-flex items-center gap-1 text-[#377CF3] hover:underline">
          {link.label}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </p>
      <p className="mt-2 text-xs text-[#64748B]">{foot}</p>
    </article>
  );
}
