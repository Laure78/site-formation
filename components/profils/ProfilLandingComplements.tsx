import Link from 'next/link';
import { ProfilConversionCtas } from '@/components/profils/ProfilConversionCtas';
import { ProfilCtaLink } from '@/components/profils/ProfilCtaLink';
import { DisclaimerGains } from '@/components/formation/DisclaimerGains';
import { METIER_CARD, METIER_H2, METIER_H3 } from '@/components/formation-ia-metier/MetierLandingLayout';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { contactProfilDevisHref } from '@/lib/profils-contact';
import {
  getProfilCasClients,
  getProfilFormationsPubliees,
  getProfilIaBtp,
  type ProfilIaBtpId,
} from '@/lib/profils-ia-btp';
import { SITE_FORMATION_MODALITE_DETAIL, SITE_FUNDING_COPY } from '@/lib/site-config';

type ProfilLandingComplementsProps = {
  profile: ProfilIaBtpId;
  src: string;
  /** Affiche enjeux, tâches, cas, modalités — utile si la page n’a pas déjà ces blocs. */
  variant?: 'full' | 'formations-cta';
  /** Masque la paire devis / RDV si le hero de la page l’affiche déjà. */
  showConversionCtas?: boolean;
};

/** Blocs catalogue + CTA profil — tarifs et durées lus depuis les fiches publiées. */
export function ProfilLandingComplements({
  profile,
  src,
  variant = 'full',
  showConversionCtas = true,
}: ProfilLandingComplementsProps) {
  const profil = getProfilIaBtp(profile);
  const formations = getProfilFormationsPubliees(profile);
  const casClients = getProfilCasClients(profile);
  const devisHref = contactProfilDevisHref({
    profile,
    src,
    formation: formations[0]?.titre ?? null,
  });
  const bookingSrc = `${src}-${profile}`;

  return (
    <>
      {variant === 'full' ? (
        <>
          <section id="enjeux-profil" className="scroll-mt-24 mt-14">
            <h2 className={METIER_H2}>Quels sont les enjeux de ce profil ?</h2>
            <ul className="mt-6 space-y-3">
              {profil.enjeux.map((item) => (
                <li key={item} className="text-slate-700 leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section id="taches-profil" className="scroll-mt-24 mt-14">
            <h2 className={METIER_H2}>Quelles tâches peuvent être assistées par l’IA ?</h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              L’IA prépare un brouillon. Le professionnel du BTP relit et valide avant tout usage
              opérationnel.
            </p>
            <ul className="mt-6 grid gap-4 lg:grid-cols-2">
              {profil.taches.map((item) => (
                <li key={item} className={METIER_CARD}>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </>
      ) : null}

      <section id="formations-recommandees" className="scroll-mt-24 mt-14">
        <h2 className={METIER_H2}>Quelles formations sont recommandées ?</h2>
        <p className="mt-4 text-slate-600 leading-relaxed">
          Uniquement les fiches actuellement publiées au catalogue. Durées et tarifs issus des
          programmes en vigueur.
        </p>
        {formations.length === 0 ? (
          <p className="mt-6 text-slate-600">
            Consultez le{' '}
            <Link href={LINKS.formations} className={OFC_LINK}>
              catalogue des formations
            </Link>
            .
          </p>
        ) : (
          <ul className="mt-8 grid gap-4 lg:grid-cols-2">
            {formations.map((formation) => (
              <li key={formation.code} className={METIER_CARD}>
                <p className="text-sm font-semibold text-[#377CF3]">{formation.niveauLabel}</p>
                <h3 className={`${METIER_H3} mt-2`}>
                  <ProfilCtaLink
                    href={formation.href}
                    event="profile_training_click"
                    profile={profile}
                    src={src}
                    cta={formation.code}
                    className="text-[#377CF3] underline hover:no-underline"
                  >
                    {formation.titre}
                  </ProfilCtaLink>
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {[formation.duree, formation.tarifLabel].filter(Boolean).join(' · ')}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{formation.publicLabel}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      {variant === 'full' ? (
        <>
          <section id="prerequis-profil" className="scroll-mt-24 mt-14">
            <h2 className={METIER_H2}>Quels sont les prérequis et les niveaux ?</h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Le niveau débutant ne demande pas de pratique préalable de l’IA. Les sessions avancées
              précisent le public et les prérequis sur chaque fiche. Les formations se déroulent en
              présentiel, en groupe.
            </p>
            <ul className="mt-6 space-y-2 text-slate-700">
              {formations.map((formation) => (
                <li key={`niv-${formation.code}`}>
                  {formation.titre} — {formation.niveauLabel} · {formation.duree}
                </li>
              ))}
            </ul>
          </section>

          <section id="livrables-profil" className="scroll-mt-24 mt-14">
            <h2 className={METIER_H2}>Quels livrables pédagogiques sont prévus ?</h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Les objectifs ci-dessous sont ceux des programmes catalogue. Chaque livrable produit
              avec l’IA est relu et validé par un humain.
            </p>
            <ul className="mt-6 space-y-4">
              {formations.slice(0, 3).map((formation) => (
                <li key={`liv-${formation.code}`} className={METIER_CARD}>
                  <h3 className={METIER_H3}>{formation.titre}</h3>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
                    {formation.objectifs.slice(0, 3).map((objectif) => (
                      <li key={objectif}>{objectif}</li>
                    ))}
                  </ul>
                  {formation.pdfProgramme ? (
                    <p className="mt-3">
                      <ProfilCtaLink
                        href={formation.pdfProgramme}
                        event="profile_training_click"
                        profile={profile}
                        src={src}
                        cta={`${formation.code}-programme`}
                        className={OFC_LINK}
                      >
                        Télécharger le programme
                      </ProfilCtaLink>
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
            <DisclaimerGains className="mt-6" />
          </section>

          {casClients.length > 0 ? (
            <section id="cas-clients-profil" className="scroll-mt-24 mt-14">
              <h2 className={METIER_H2}>Quels cas clients consulter ?</h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Fiches anonymisées déjà publiées. Aucun résultat n’est extrapolé au-delà de ces
                retours.
              </p>
              <ul className="mt-6 space-y-3">
                {casClients.map((cas) => (
                  <li key={cas.href}>
                    <Link href={cas.href} className={`${OFC_LINK} font-semibold`}>
                      {cas.metier}
                    </Link>
                    <p className="mt-1 text-sm text-slate-600">{cas.title}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-4">
                <Link href={LINKS.casClients} className={OFC_LINK}>
                  Voir tous les cas clients
                </Link>
              </p>
            </section>
          ) : null}

          <section id="modalites-profil" className="scroll-mt-24 mt-14">
            <h2 className={METIER_H2}>Session collective ou intra-entreprise ?</h2>
            <p className="mt-4 text-slate-600 leading-relaxed">{SITE_FORMATION_MODALITE_DETAIL}</p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Organisation d’une session dédiée :{' '}
              <Link href={LINKS.formationIaIntraEntrepriseBtp} className={OFC_LINK}>
                formation IA intra-entreprise BTP
              </Link>
              .
            </p>
          </section>

          <section id="financement-profil" className="scroll-mt-24 mt-14">
            <h2 className={METIER_H2}>Le financement OPCO est-il possible ?</h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              {SITE_FUNDING_COPY.opcoConstructysSelonEligibilite}
            </p>
            <p className="mt-3 text-slate-600 leading-relaxed">
              {SITE_FUNDING_COPY.cpfIneligible}. {SITE_FUNDING_COPY.pasSubrogation}
            </p>
            <p className="mt-3">
              <Link href={LINKS.financement} className={OFC_LINK}>
                Financement et prise en charge
              </Link>
            </p>
          </section>
        </>
      ) : null}

      <section
        id="cta-profil"
        className="scroll-mt-24 mt-14 rounded-2xl border border-[#DAE3F0] bg-[#F7F9FC] p-6 md:p-8"
      >
        <h2 className={METIER_H2}>Passer à l’étape suivante</h2>
        <ul className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {profil.secondaryCtas.map((cta) => (
            <li key={cta.label}>
              <ProfilCtaLink
                href={cta.href}
                event={cta.event}
                profile={profile}
                src={src}
                cta={cta.kind}
                className={`${OFC_LINK} inline-flex min-h-11 items-center font-semibold`}
              >
                {cta.label}
              </ProfilCtaLink>
            </li>
          ))}
          {profile === 'conducteur-travaux' ? (
            <li>
              <ProfilCtaLink
                href={devisHref}
                event="profile_quote_click"
                profile={profile}
                src={src}
                cta="transmettre-responsable"
                className={`${OFC_LINK} inline-flex min-h-11 items-center font-semibold`}
              >
                Transmettre la formation à mon responsable
              </ProfilCtaLink>
            </li>
          ) : null}
          {profile === 'responsable-formation' ? (
            <li>
              <ProfilCtaLink
                href={contactProfilDevisHref({
                  profile,
                  src,
                  objet: 'devis',
                })}
                event="profile_quote_click"
                profile={profile}
                src={src}
                cta="proposition-pedagogique"
                className={`${OFC_LINK} inline-flex min-h-11 items-center font-semibold`}
              >
                Demander une proposition pédagogique
              </ProfilCtaLink>
            </li>
          ) : null}
        </ul>
        {showConversionCtas ? (
          <ProfilConversionCtas
            devisHref={devisHref}
            bookingSrc={bookingSrc}
            profile={profile}
            src={src}
          />
        ) : null}
      </section>
    </>
  );
}
