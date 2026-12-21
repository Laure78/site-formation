import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { CtaVisio } from '@/components/CtaVisio';
import { CopyPromptButton } from '@/components/CopyPromptButton';
import { GuideIaBtpDownloadBlock } from '@/components/guides/GuideIaBtpDownloadBlock';
import { GuideIaBtpDownloadButton } from '@/components/guides/GuideIaBtpDownloadButton';
import { SommaireAncre } from '@/components/readability/SommaireAncre';
import {
  GUIDE_IA_BTP,
  GUIDE_IA_BTP_ACCROCHE,
  GUIDE_IA_BTP_BODY_LINKS,
  GUIDE_IA_BTP_CAS,
  GUIDE_IA_BTP_CHAPO,
  GUIDE_IA_BTP_CRAFT,
  GUIDE_IA_BTP_FAQ,
  GUIDE_IA_BTP_H1,
  GUIDE_IA_BTP_PRECAUTIONS,
  GUIDE_IA_BTP_PROMPT_DCE,
  GUIDE_IA_BTP_SOMMAIRE,
  GUIDE_IA_BTP_SUBTITLE,
} from '@/lib/guide-ia-btp';
import { OFC_CTA_SECONDARY, OFC_LINK } from '@/lib/ofc-interaction-classes';
import { PHOTOS } from '@/lib/photos';
import { TrustLogosBand } from '@/components/landing/TrustLogosBand';
import styles from './GuideIaBtpLanding.module.css';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import {
  PUBLIC_HERO_COPY,
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_GRID,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_IMAGE_FRAME,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
  PUBLIC_HERO_MEDIA,
} from '@/lib/public-hero-frame';

const PROSE =
  'max-w-[42rem] text-base leading-relaxed text-[#42526B] [&_strong]:font-semibold [&_strong]:text-[#0B1220]';

const H2 = 'font-display text-2xl font-bold tracking-tight text-[#0B1220] md:text-[1.75rem]';

const STATS = [
  { value: String(GUIDE_IA_BTP.pages), label: 'pages' },
  { value: String(GUIDE_IA_BTP.casPratiques), label: 'cas pratiques BTP' },
  { value: String(GUIDE_IA_BTP.consignes), label: 'prompts à copier' },
  { value: String(GUIDE_IA_BTP.tutoriels), label: 'tutoriels pas à pas' },
] as const;

export function GuideIaBtpLandingPage() {
  const portrait = PHOTOS.studioLight;

  return (
    <div className="bg-white [&_a]:scroll-mt-28 [&_button]:scroll-mt-28 [&_summary]:scroll-mt-28">
      <PublicHeroFrame>
        <div className={PUBLIC_HERO_INNER}>
          <div className={PUBLIC_HERO_GRID}>
            <div className={PUBLIC_HERO_COPY}>
              <p className={PUBLIC_HERO_EYEBROW}>
                {GUIDE_IA_BTP.editionLabel}
              </p>
              <h1 className={PUBLIC_HERO_H1}>
              <PublicHeroTitleText title={GUIDE_IA_BTP_H1} />
            </h1>
              <p className="mt-3 max-w-lg text-base font-semibold leading-snug text-[#0B1220] md:text-[1.05rem]">
                {GUIDE_IA_BTP_SUBTITLE}
              </p>
              <p className={PUBLIC_HERO_LEAD}>
                {GUIDE_IA_BTP_ACCROCHE}
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center">
                <GuideIaBtpDownloadButton
                  position="haut"
                  className="w-full sm:w-auto"
                  label="Télécharger le guide gratuit"
                />
                <a
                  href="#documents-chantier-ia"
                  className={`${OFC_CTA_SECONDARY} w-full sm:w-auto`}
                >
                  Découvrir les cas pratiques
                </a>
              </div>
              <p className="mt-3 text-sm text-[#42526B]">
                PDF · {GUIDE_IA_BTP.pdfSizeLabel} · Sans inscription
              </p>
              <p className="mt-1 max-w-xl text-sm text-[#42526B]">
                Le PDF s’ouvre dans un nouvel onglet ou se télécharge, selon le
                navigateur. Aucun e-mail n’est demandé.
              </p>
            </div>

            <figure className={`${PUBLIC_HERO_MEDIA} max-w-[260px]`}>
              <div className={`${PUBLIC_HERO_IMAGE_FRAME} ofc-no-media-zoom bg-[#F7F9FC] p-3`}>
                <Image
                  src={GUIDE_IA_BTP.coverPath}
                  alt={GUIDE_IA_BTP.coverAlt}
                  width={GUIDE_IA_BTP.coverWidth}
                  height={GUIDE_IA_BTP.coverHeight}
                  className="h-auto w-full"
                  sizes="(max-width: 1023px) 220px, 260px"
                  priority
                />
              </div>
              <figcaption className="mt-3 text-center text-sm text-[#42526B]">
                {GUIDE_IA_BTP.editionLabel.replace('Guide pratique · ', 'Édition ')}
              </figcaption>
            </figure>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {STATS.map((stat) => (
              <li
                key={stat.label}
                className="rounded-xl border border-[#DAE3F0] bg-white px-4 py-4 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
              >
                <p className={`font-display text-2xl font-bold md:text-3xl ${styles.accent}`}>
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-[#42526B]">{stat.label}</p>
              </li>
            ))}
          </ul>

          <p className="mt-5 text-sm text-[#42526B]">
            Par{' '}
            <Link href={GUIDE_IA_BTP_BODY_LINKS.aPropos} className={OFC_LINK}>
              Laure Olivié
            </Link>
            , formatrice IA spécialisée BTP · Mis à jour le{' '}
            <time dateTime={GUIDE_IA_BTP.dateModified}>18 décembre 2026</time>
            {' · '}
            Lecture du guide : {GUIDE_IA_BTP.readingMinutes} min
          </p>
        </div>
      </PublicHeroFrame>

      <TrustLogosBand />

      <div className={`ofc-px py-10 lg:py-14 ${styles.shell}`}>
        <div className={styles.contentGrid}>
          <div className={styles.sommaireSticky}>
            <SommaireAncre
              items={[...GUIDE_IA_BTP_SOMMAIRE]}
              instanceId="guide-ia-btp"
              heading="Dans ce guide"
            />
            <div className="mt-4 hidden lg:block">
              <GuideIaBtpDownloadButton
                position="haut"
                className="w-full px-4 text-sm"
                label="Télécharger le guide gratuit"
              />
            </div>
          </div>

          <article className="mt-8 min-w-0 lg:mt-0">
            <p className={PROSE}>{GUIDE_IA_BTP_CHAPO}</p>

            <section id="pourquoi-ia-documents-btp" className="mt-12 scroll-mt-28">
              <h2 className={H2}>
                Pourquoi utiliser l&apos;IA pour les documents du BTP ?
              </h2>
              <p className={`mt-4 ${PROSE}`}>
                Les premiers usages de l&apos;IA dans le BTP concernent le bureau plus
                que le chantier. Selon l&apos;Observatoire des métiers du BTP (étude
                2026), 89 % des usages constatés touchent les fonctions support et
                l&apos;administratif. Le Baromètre France Num 2026 indique que 30 % des
                entreprises du bâtiment utilisent l&apos;IA, deux fois plus qu&apos;un an
                plus tôt.
              </p>
              <p className={`mt-4 ${PROSE}`}>
                Les documents de chantier se prêtent bien à un premier essai pour
                trois raisons : leur structure change peu d&apos;un chantier à
                l&apos;autre, la matière existe déjà (notes, photos, pièces du marché),
                et vous connaissez le sujet, donc une erreur se repère à la
                relecture.
              </p>
            </section>

            <section id="contenu-guide-ia-btp" className="mt-12 scroll-mt-28">
              <h2 className={H2}>Que contient le guide IA BTP ?</h2>
              <p className={`mt-4 ${PROSE}`}>
                Le guide compte 27 pages et dix parties. Il part de la méthode, passe
                par les cas pratiques et finit par les précautions et les aides
                publiques.
              </p>
              <ul className={`mt-4 list-disc space-y-3 pl-5 ${PROSE}`}>
                <li>
                  <strong>La méthode pour écrire une consigne efficace</strong> :
                  contexte, rôle, action, format, ton, plus une règle à ajouter à
                  chaque demande : « N&apos;invente rien. Si une information manque,
                  écris-le. »
                </li>
                <li>
                  <strong>9 cas pratiques</strong>, chacun avec ce que vous
                  fournissez, ce que vous demandez, ce que vous vérifiez et la
                  consigne à copier.
                </li>
                <li>
                  <strong>3 tutoriels</strong> : décider de répondre à un appel
                  d&apos;offres avec une grille go / no go sur 100, créer un
                  assistant dédié à un type de document, construire un tableau de
                  suivi Excel.
                </li>
                <li>
                  <strong>21 consignes supplémentaires</strong> classées par métier :
                  conducteur de travaux, chef de chantier, chargé d&apos;études,
                  assistant(e) travaux, maîtrise d&apos;œuvre, service après-vente.
                </li>
                <li>
                  <strong>Les outils du marché</strong>, les projets d&apos;IA des
                  grands groupes du BTP, les précautions à prendre et le cadre de
                  l&apos;AI Act.
                </li>
              </ul>
            </section>

            <section id="documents-chantier-ia" className="mt-12 scroll-mt-28">
              <h2 className={H2}>
                Quels documents de chantier l&apos;IA peut-elle préparer ?
              </h2>
              <p className={`mt-4 ${PROSE}`}>
                Les 9 cas pratiques du guide couvrent le cycle d&apos;une affaire, de
                l&apos;appel d&apos;offres à la clôture. Chaque cas indique ce que
                vous fournissez, ce que vous demandez et ce que vous vérifiez.
              </p>
              <ul className="mt-6 grid list-none gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {GUIDE_IA_BTP_CAS.map((cas) => {
                  const cardClass =
                    'flex h-full flex-col rounded-xl border border-[#DAE3F0] bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]';
                  const body = (
                    <>
                      <p className={`text-xs font-semibold uppercase tracking-[0.12em] ${styles.accent}`}>
                        {cas.category}
                      </p>
                      <h3 className="mt-2 font-display text-lg font-bold text-[#0B1220]">
                        {cas.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-[#0B1220]">
                        {cas.benefit}
                      </p>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#42526B]">
                        {cas.detail}
                      </p>
                      {cas.href && cas.linkLabel ? (
                        <span className={`mt-4 text-sm font-semibold ${OFC_LINK}`}>
                          {cas.linkLabel}
                        </span>
                      ) : null}
                    </>
                  );

                  return (
                    <li key={cas.title}>
                      {cas.href ? (
                        <Link
                          href={cas.href}
                          className={`${cardClass} ${styles.cardLink} transition hover:shadow-[0_8px_20px_rgba(15,23,42,0.06)] motion-reduce:transition-none`}
                        >
                          {body}
                        </Link>
                      ) : (
                        <article className={cardClass}>{body}</article>
                      )}
                    </li>
                  );
                })}
              </ul>

              <aside className={`mt-8 rounded-xl bg-[#F7F9FC] p-5 ${styles.asideAccent}`}>
                <p className="font-semibold text-[#0B1220]">Aller plus loin ?</p>
                <p className={`mt-2 ${PROSE}`}>
                  Les cas du guide viennent de formations menées dans des
                  entreprises du BTP et de la maîtrise d&apos;œuvre.
                </p>
              </aside>
            </section>

            <section id="bon-prompt-btp" className="mt-12 scroll-mt-28">
              <h2 className={H2}>Comment écrire un bon prompt pour le BTP ?</h2>
              <p className={`mt-3 ${PROSE}`}>
                Une consigne efficace précise cinq éléments, puis une règle : ne
                rien inventer et signaler ce qui manque.
              </p>
              <h3 className="mt-6 font-display text-lg font-semibold text-[#0B1220]">
                La méthode en cinq points
              </h3>
              <ol className="mt-4 grid list-none gap-3 sm:grid-cols-2 xl:grid-cols-5">
                {GUIDE_IA_BTP_CRAFT.map((item, index) => (
                  <li
                    key={item.label}
                    className="rounded-xl border border-[#DAE3F0] bg-[#F7F9FC] p-4"
                  >
                    <p className={`text-xs font-semibold uppercase tracking-[0.12em] ${styles.accent}`}>
                      {index + 1} · {item.label}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#42526B]">
                      {item.hint}
                    </p>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-[#0B1220]">
                      {item.example}
                    </p>
                  </li>
                ))}
              </ol>
              <p className={`mt-4 ${PROSE}`}>
                Ajoutez à chaque demande : « N&apos;invente rien. Si une information
                manque, écris-le. »
              </p>

              <div className="mt-6 rounded-xl border border-[#DAE3F0] bg-white p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <h3 className="font-display text-base font-semibold text-[#0B1220]">
                    Exemple : analyser un DCE
                  </h3>
                  <CopyPromptButton
                    text={GUIDE_IA_BTP_PROMPT_DCE}
                    label="Copier la consigne"
                    className="min-h-11 px-4 py-2 text-sm"
                  />
                </div>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[#42526B]">
                  {GUIDE_IA_BTP_PROMPT_DCE}
                </p>
              </div>

              <p className={`mt-4 ${PROSE}`}>
                La différence se voit vite. En formation, la consigne « Résume ce
                DCE » a produit trois paragraphes plats, sans qualification exigée
                ni pondération. Sur le même dossier, une consigne cadrée a fait
                ressortir les cinq pièges du marché, dont une visite obligatoire
                condition de recevabilité et une qualification Qualibat
                éliminatoire.
              </p>
            </section>

            <section id="precautions-ia-btp" className="mt-12 scroll-mt-28">
              <h2 className={H2}>
                Quelles précautions prendre avec l&apos;IA dans une entreprise du
                BTP ?
              </h2>
              <p className={`mt-4 ${PROSE}`}>
                L&apos;IA produit un brouillon : vous restez responsable du document
                que vous signez. Le guide retient quatre règles.
              </p>
              <ul className="mt-6 grid list-none gap-4 sm:grid-cols-2">
                {GUIDE_IA_BTP_PRECAUTIONS.map((item) => (
                  <li
                    key={item.title}
                    className="rounded-xl border border-[#DAE3F0] bg-white p-5"
                  >
                    <h3 className="font-display text-base font-bold text-[#0B1220]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#42526B]">
                      {item.text}
                    </p>
                  </li>
                ))}
              </ul>
              <p className={`mt-6 ${PROSE}`}>
                Côté réglementation, l&apos;obligation de maîtrise de l&apos;IA prévue
                par l&apos;article 4 du règlement européen sur l&apos;IA s&apos;applique
                depuis le 2 février 2025. Le règlement (UE) 2026/1744, entré en
                vigueur le 27 juillet 2026, demande aux entreprises de prendre des
                mesures pour la favoriser, par exemple en informant et en formant
                les personnes qui utilisent l&apos;IA.
              </p>
            </section>

            <section
              id="auteur-guide"
              className="mt-12 scroll-mt-28"
            >
              <h2 className={H2}>Qui a écrit ce guide ?</h2>
              <div
                id="a-propos-auteure"
                className="mt-5 flex flex-col gap-5 rounded-2xl border border-[#DAE3F0] bg-[#F7F9FC] p-5 sm:flex-row sm:items-start"
              >
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  width={portrait.width}
                  height={portrait.height}
                  className="h-24 w-24 shrink-0 rounded-full object-cover object-top"
                  sizes="96px"
                />
                <div className="min-w-0">
                  <p className="font-display text-lg font-bold text-[#0B1220]">
                    Laure Olivié
                  </p>
                  <p className={`mt-2 ${PROSE}`}>
                    Fondatrice d&apos;OFC Création d&apos;Entreprise, organisme de
                    formation certifié Qualiopi. Elle a passé sept ans dans le BTP,
                    dont la direction d&apos;une entreprise de travaux publics en
                    Île-de-France, où elle a commencé à utiliser l&apos;IA pour
                    produire les documents de l&apos;entreprise. Elle est
                    l&apos;auteure de deux formations publiées sur LinkedIn Learning
                    et Activateur France Num. Elle anime les formations avec une{' '}
                    <Link
                      href={GUIDE_IA_BTP_BODY_LINKS.formateurs}
                      className={OFC_LINK}
                    >
                      équipe de formateurs
                    </Link>{' '}
                    issus du BTP.
                  </p>
                  <p className={`mt-3 ${PROSE}`}>
                    Formations IA pour les PME du BTP, en présentiel en
                    Île-de-France.{' '}
                    <Link
                      href={GUIDE_IA_BTP_BODY_LINKS.aPropos}
                      className={OFC_LINK}
                    >
                      En savoir plus
                    </Link>
                  </p>
                </div>
              </div>
            </section>

            <section id="former-equipes-ia-btp" className="mt-12 scroll-mt-28">
              <h2 className={H2}>
                Comment former vos équipes à l&apos;IA dans le BTP ?
              </h2>
              <p className={`mt-4 ${PROSE}`}>
                Le guide donne la méthode ; la pratique s&apos;acquiert sur vos
                propres documents. Les formations d&apos;OFC Création
                d&apos;Entreprise se déroulent en présentiel et en groupe : en intra
                dans vos locaux ou en sessions collectives en Île-de-France, et en
                intra sur demande à Bordeaux, Lyon, Nantes et Rennes. Trois niveaux
                sont proposés : Débutant (4 h), Avancé (7 h) et Approfondi (14 h).
                Consultez le{' '}
                <Link
                  href={GUIDE_IA_BTP_BODY_LINKS.formations}
                  className={OFC_LINK}
                >
                  catalogue des formations
                </Link>{' '}
                ou la formation{' '}
                <Link
                  href={GUIDE_IA_BTP_BODY_LINKS.formationNiv01}
                  className={OFC_LINK}
                >
                  IA pour le bâtiment et les travaux publics
                </Link>
                .
              </p>
              <p className={`mt-4 ${PROSE}`}>
                La prise en charge par l&apos;OPCO est possible selon éligibilité :
                Constructys pour les entreprises du BTP, OPCO Atlas pour les
                bureaux d&apos;études et la maîtrise d&apos;œuvre.
              </p>

              <div className="mt-8 rounded-2xl bg-[#081A3D] px-6 py-8 text-white md:flex md:items-center md:justify-between md:gap-8">
                <div className="min-w-0">
                  <p className="font-display text-xl font-bold md:text-2xl">
                    Appliquez ces méthodes à vos propres dossiers
                  </p>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/90 md:text-base">
                    Formations en présentiel, adaptées aux métiers du BTP et
                    animées par des formateurs issus du terrain.
                  </p>
                </div>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row md:mt-0 md:shrink-0">
                  <Link
                    href={GUIDE_IA_BTP_BODY_LINKS.formations}
                    className="inline-flex min-h-11 items-center justify-center rounded-[8px] bg-white px-6 py-3 text-base font-semibold text-[#081A3D] transition hover:bg-[#F2F2F2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
                  >
                    Découvrir les formations
                  </Link>
                  <CtaVisio src={GUIDE_IA_BTP.ctaSrc} />
                </div>
              </div>
            </section>

            <section id="faq-guide-ia-btp" className="mt-12 scroll-mt-28">
              <h2 className={H2}>Questions fréquentes</h2>
              <div className="mt-6 space-y-3">
                {GUIDE_IA_BTP_FAQ.map((item) => (
                  <details
                    key={item.question}
                    className="group rounded-xl border border-[#DAE3F0] bg-white open:shadow-sm"
                  >
                    <summary className={`flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-left [&::-webkit-details-marker]:hidden ${styles.faqSummary}`}>
                      <h3 className="text-base font-semibold text-[#0B1220]">
                        {item.question}
                      </h3>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none ${styles.accent}`}
                        aria-hidden
                      />
                    </summary>
                    <p className="border-t border-[#DAE3F0] px-4 py-3 text-sm leading-relaxed text-[#42526B] md:text-base">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <GuideIaBtpDownloadBlock position="bas" className="mt-12" />
          </article>
        </div>
      </div>
    </div>
  );
}
