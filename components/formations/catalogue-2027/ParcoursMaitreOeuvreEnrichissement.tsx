import Link from 'next/link';
import { ArrowRight, Clock, Coins, Layers, Calendar } from 'lucide-react';
import type { ParcoursComputed } from '@/data/catalogue-2027';
import { formatNumberFr } from '@/lib/format-number-fr';
import { libelleDureeParcoursHeures } from '@/data/catalogue-2027/parcours';
import { LINKS } from '@/lib/internal-links';
import { PARCOURS_MODULES_SECTION_ID } from '@/lib/catalogue-2027/parcours-contact-copy';
import { ParcoursScrollLink } from './ParcoursScrollLink';
import { ParcoursMaitreOeuvreHeroCtas } from './ParcoursMaitreOeuvreHeroCtas';
import { OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';
import {
  buildParcoursMoeEnBref,
  PARCOURS_MOE_AGENTS,
  PARCOURS_MOE_APPLICATIONS,
  PARCOURS_MOE_COMPARATIF_IA,
  PARCOURS_MOE_FORMATION_DETAILS,
  PARCOURS_MOE_JOURS_FORMATION,
  PARCOURS_MOE_PHASES_TABLE,
  PARCOURS_MOE_REASSURANCE,
} from '@/lib/catalogue-2027/parcours-maitre-oeuvre-landing';
import { formatAnneesExperienceBTP } from '@/lib/data/indicateurs-resultats';
import { PARCOURS_MODALITE_GEO } from '@/lib/catalogue-2027/parcours-commercial-copy';

type Props = { parcours: ParcoursComputed };

export function ParcoursMaitreOeuvreEnBref({ parcours }: Props) {
  return (
    <section
      aria-labelledby="parcours-moe-en-bref"
      className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-6 md:p-8"
    >
      <h2 id="parcours-moe-en-bref" className="ofc-type-h3 text-[#101936]">
        En bref
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-slate-700 md:text-base">{buildParcoursMoeEnBref(parcours)}</p>
    </section>
  );
}

export function ParcoursMaitreOeuvreIndicateurs({ parcours: p }: Props) {
  const items = [
    { icon: Layers, label: 'Formations', sub: `${p.moduleCount} formations` },
    { icon: Clock, label: 'Durée', sub: libelleDureeParcoursHeures(p.dureeHeures) },
    { icon: Calendar, label: 'Calendrier type', sub: `${PARCOURS_MOE_JOURS_FORMATION} jours` },
    { icon: Coins, label: 'Tarif inter', sub: `${formatNumberFr(p.prixInterHt)} € HT / participant` },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" data-testid="parcours-moe-indicateurs">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 shadow-sm"
        >
          <item.icon className="h-5 w-5 text-[#377CF3]" aria-hidden />
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{item.label}</p>
          <p className="text-sm font-semibold text-[#101936]">{item.sub}</p>
        </div>
      ))}
      <p className="col-span-2 text-sm text-slate-600 lg:col-span-4">
        Présentiel — inter-entreprises et intra-entreprise. {PARCOURS_MODALITE_GEO}.
      </p>
    </div>
  );
}

export function ParcoursMaitreOeuvreReassurance() {
  return (
    <ul className="mt-6 flex flex-col gap-2 text-sm text-slate-600 sm:flex-row sm:flex-wrap sm:gap-x-6">
      {PARCOURS_MOE_REASSURANCE.map((line) => (
        <li key={line} className="flex items-start gap-2">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#377CF3]" aria-hidden />
          {line}
        </li>
      ))}
    </ul>
  );
}

export function ParcoursMaitreOeuvreIntroSections() {
  return (
    <>
      <section aria-labelledby="parcours-moe-concu">
        <h2 id="parcours-moe-concu" className="ofc-type-h2 text-[#101936]">
          Le parcours IA conçu pour les professionnels de la maîtrise d’œuvre
        </h2>
        <p className="mt-4 max-w-3xl text-slate-600">
          Ce parcours relie trois intentions complémentaires : maîtriser les usages IA sur les livrables MOE et MOEX,
          automatiser un processus répétitif avec un agent IA, puis prototyper une application métier pour centraliser
          données et suivis. Chaque formation reste accessible à la carte ; le parcours complet structure la progression
          pédagogique sans dupliquer les programmes détaillés des fiches catalogue.
        </p>
      </section>

      <section aria-labelledby="parcours-moe-comment">
        <h2 id="parcours-moe-comment" className="ofc-type-h2 text-[#101936]">
          Comment utiliser l’intelligence artificielle en maîtrise d’œuvre ?
        </h2>
        <p className="mt-4 max-w-3xl text-slate-600">
          Sur un DCE, un CCTP ou un compte rendu, l’IA peut structurer une première version, proposer des tableaux ou
          repérer des incohérences — à condition de formuler une demande précise et de limiter les sources aux documents
          autorisés. Le maître d’œuvre, le MOEX ou l’OPC valide chaque livrable contractuel : l’IA ne signe pas les
          visas, n’engage pas la MOA et ne se substitue pas aux contrôles réglementaires.
        </p>
        <p className="mt-3 max-w-3xl text-sm text-slate-600">
          Outils enseignés : ChatGPT et Claude, avec la méthode de prompt CRAFT (Contexte – Rôle – Action – Format – Ton).
        </p>
      </section>
    </>
  );
}

export function ParcoursMaitreOeuvreApresModulesSections({ parcours: p }: Props) {
  return (
    <>
      <section aria-labelledby="parcours-moe-phases">
        <h2 id="parcours-moe-phases" className="ofc-type-h2 text-[#101936]">
          Les applications de l’IA à chaque phase d’une mission MOE
        </h2>
        <p className="mt-3 max-w-3xl text-sm text-slate-600">
          Les usages dépendent du périmètre contractuel de la mission. L’IA assiste le professionnel ; elle ne valide pas
          les études, la conformité technique, les visas ni les actes contractuels.
        </p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Phase ou mission</th>
                <th className="px-4 py-3">Usages de l’IA</th>
                <th className="px-4 py-3">Livrables possibles</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PARCOURS_MOE_PHASES_TABLE.map((row) => (
                <tr key={row.phase} className="bg-white">
                  <td className="px-4 py-3 font-medium text-[#101936]">{row.phase}</td>
                  <td className="px-4 py-3 text-slate-600">{row.usages}</td>
                  <td className="px-4 py-3 text-slate-600">{row.livrables}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="parcours-moe-agents">
        <h2 id="parcours-moe-agents" className="ofc-type-h2 text-[#101936]">
          Quels agents IA créer pour la maîtrise d’œuvre ?
        </h2>
        <p className="mt-3 max-w-3xl text-sm text-slate-600">
          Exemples de projets possibles pendant ou après la formation — la complexité et la mise en production dépendent
          de votre environnement IT et des validations à prévoir.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PARCOURS_MOE_AGENTS.map((card) => (
            <article key={card.titre} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-display text-base font-semibold text-[#101936]">{card.titre}</h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
                {card.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="parcours-moe-apps">
        <h2 id="parcours-moe-apps" className="ofc-type-h2 text-[#101936]">
          Quelles applications métier développer sans coder ?
        </h2>
        <p className="mt-3 max-w-3xl text-sm text-slate-600">
          Pistes de prototypes — non des logiciels commercialisés. Chaque exemple décrit un périmètre réaliste pour une
          session de formation.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PARCOURS_MOE_APPLICATIONS.map((app) => (
            <article key={app.titre} className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
              <h3 className="font-display text-sm font-semibold text-[#377CF3]">{app.titre}</h3>
              <dl className="mt-3 space-y-2 text-xs text-slate-600">
                <div>
                  <dt className="font-semibold text-[#101936]">Besoin</dt>
                  <dd>{app.besoin}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#101936]">Fonctionnalités</dt>
                  <dd>{app.fonctionnalites}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#101936]">Bénéfice</dt>
                  <dd>{app.benefice}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#101936]">Périmètre prototype</dt>
                  <dd>{app.perimetre}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="parcours-moe-cas-pratique">
        <h2 id="parcours-moe-cas-pratique" className="ofc-type-h2 text-[#101936]">
          Cas pratique : automatiser le suivi des réserves de chantier
        </h2>
        <p className="mt-2 text-sm font-medium text-slate-500">Exemple pédagogique fictif</p>
        <h3 className="mt-4 font-display text-lg font-semibold text-[#101936]">
          Du compte rendu de chantier à une application intelligente de suivi des réserves
        </h3>
        <p className="mt-3 text-slate-600">
          Un maître d’œuvre suit plusieurs opérations. Ses réserves sont réparties entre comptes rendus Word, photographies,
          courriels et tableaux Excel.
        </p>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm text-slate-600">
          <li>
            <strong className="text-[#101936]">Formation 1 —</strong> il utilise l’IA pour structurer les constats et
            produire une liste de réserves exploitable, relue avant diffusion.
          </li>
          <li>
            <strong className="text-[#101936]">Formation 2 —</strong> il construit un agent IA qui exploite les listes
            validées, repère les échéances dépassées et prépare des relances.
          </li>
          <li>
            <strong className="text-[#101936]">Formation 3 —</strong> il développe un prototype pour centraliser réserves,
            photos, entreprises et dates de levée.
          </li>
        </ol>
        <p className="mt-4 text-sm text-slate-600">
          Résultat attendu : une méthode de suivi structurée, reproductible et supervisée — sans promesse de gain de temps
          chiffré ni de mise en production automatique.
        </p>
      </section>

      <section aria-labelledby="parcours-moe-comparatif">
        <h2 id="parcours-moe-comparatif" className="ofc-type-h2 text-[#101936]">
          Différencier IA, assistant, agent et application métier
        </h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Solution</th>
                <th className="px-4 py-3">Fonctionnement</th>
                <th className="px-4 py-3">Exemple MOE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PARCOURS_MOE_COMPARATIF_IA.map((row) => (
                <tr key={row.solution} className="bg-white">
                  <td className="px-4 py-3 font-medium text-[#101936]">{row.solution}</td>
                  <td className="px-4 py-3 text-slate-600">{row.fonctionnement}</td>
                  <td className="px-4 py-3 text-slate-600">{row.exemple}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-slate-600">
          Ces catégories se combinent souvent. La mention « assistant IA » est pédagogique : la formation dédiée aux
          assistants personnalisés ne fait pas partie de ce parcours.
        </p>
      </section>

      <section aria-labelledby="parcours-moe-competences">
        <h2 id="parcours-moe-competences" className="ofc-type-h2 text-[#101936]">
          Compétences acquises et livrables professionnels
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
          {p.competencesVisees.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {PARCOURS_MOE_FORMATION_DETAILS.map((f) => (
            <article key={f.title} className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="font-display text-base font-semibold text-[#101936]">{f.title}</h3>
              <p className="mt-1 text-xs text-slate-500">{f.niveau}</p>
              <p className="mt-3 text-sm font-medium text-[#101936]">Livrable</p>
              <p className="text-sm text-slate-600">{f.livrable}</p>
              <Link href={f.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#377CF3] underline">
                Voir la fiche formation
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="parcours-moe-public">
        <h2 id="parcours-moe-public" className="ofc-type-h2 text-[#101936]">
          À qui s’adresse cette formation ?
        </h2>
        <p className="mt-3 text-slate-600">{p.publicCible}</p>
      </section>

      <section aria-labelledby="parcours-moe-eeat">
        <h2 id="parcours-moe-eeat" className="ofc-type-h2 text-[#101936]">
          Pourquoi choisir Laure Olivié pour votre formation IA ?
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
          <li>
            Laure Olivié, formatrice IA spécialisée BTP — {formatAnneesExperienceBTP()} d’expérience terrain dont
            l’exercice de direction d’une entreprise de travaux publics en Île-de-France.
          </li>
          <li>organisme de formation Laure Olivié, organisme certifié Qualiopi n° 520911-2 (actions de formation).</li>
          <li>Instructrice LinkedIn Learning (cours dédiés à l’IA) et Activateur France Num.</li>
          <li>Références : FFB Grand Paris, FFB Île-de-France, FFB Artisans, CSFE, CPB, Le Moniteur Formations.</li>
          <li>Exercices sur dossiers anonymisés inspirés de missions MOE/MOEX — validation humaine systématique.</li>
        </ul>
        <p className="mt-4 text-sm">
          <Link href={LINKS.aPropos} className="font-semibold text-[#377CF3] underline">
            Découvrir le parcours de Laure Olivié
          </Link>
        </p>
      </section>

      <section aria-labelledby="parcours-moe-geo" className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
        <h2 id="parcours-moe-geo" className="ofc-type-h2 text-[#101936]">
          Formation IA maîtrise d’œuvre près de votre entreprise
        </h2>
        <p className="mt-3 text-sm text-slate-600">
          Sessions inter-entreprises à Paris 12e (61 rue de Lyon) et intra-entreprise dans toute l’Île-de-France
          (75, 77, 78, 91, 92, 93, 94, 95). Présentiel uniquement — pas de formation catalogue à distance.
        </p>
        <p className="mt-3 text-sm">
          <Link href={LINKS.formationIaParis} className="text-[#377CF3] underline">
            Formation IA BTP à Paris
          </Link>
          {' · '}
          <Link href={LINKS.formationIaBtpIdfZones} className="text-[#377CF3] underline">
            Hub Île-de-France
          </Link>
        </p>
      </section>
    </>
  );
}

export function ParcoursMaitreOeuvreHeroExtras({ parcours }: Props) {
  return (
    <>
      <ParcoursMaitreOeuvreHeroCtas />
      <ParcoursMaitreOeuvreReassurance />
      <ParcoursScrollLink
        anchorId={PARCOURS_MODULES_SECTION_ID}
        className={`${OFC_CTA_SECONDARY} mt-4 inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3`}
      >
        Découvrir les 3 formations
        <ArrowRight className="h-4 w-4" aria-hidden />
      </ParcoursScrollLink>
    </>
  );
}