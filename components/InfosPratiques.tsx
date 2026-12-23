import Link from 'next/link';
import { CONTACT } from '@/lib/constants';
import { OFC_IDENTITE } from '@/lib/ofc-identite';
import { LINKS } from '@/lib/internal-links';
import { getInfosPratiquesForCatalogue } from '@/lib/infos-pratiques-catalogue';
import type { InfosPratiquesFormation } from '@/lib/infos-pratiques-types';
import { QUALIOPI_INDICATEUR1_LABELS } from '@/lib/qualiopi-indicateur1-labels';
import { QuestionnairePositionnementLien } from '@/components/formation/QuestionnairePositionnementLien';
import { QuestionnaireSatisfactionLien } from '@/components/formation/QuestionnaireSatisfactionLien';
import { AvisGoogleLien } from '@/components/formation/AvisGoogleLien';
import {
  financementFichePourRef,
  FRAIS_DEPLACEMENT_FORMATEUR,
  REGLEMENT_FICHE_CATALOGUE,
} from '@/lib/financement-copy';

function phraseAvecPoint(texte: string): string {
  const trimmed = texte.trim();
  return trimmed.endsWith('.') ? trimmed : `${trimmed}.`;
}

export type { InfosPratiquesFormation } from '@/lib/infos-pratiques-types';

type InfosPratiquesProps = {
  formation: InfosPratiquesFormation;
  className?: string;
  /**
   * Mode compact (fiches commerciales) : titre unifié + contenu dans un accordéon
   * HTML natif — toutes les sections réglementaires restent présentes.
   */
  compact?: boolean;
  /** Public cible affiché en tête du bloc (optionnel, hors grille labels audit). */
  publicCible?: string;
};

type DlItemProps = {
  term: string;
  children: React.ReactNode;
};

function DlItem({ term, children }: DlItemProps) {
  return (
    <div className="border-b border-slate-200/80 py-4 last:border-b-0">
      <dt className="text-sm font-semibold text-[#377CF3]">{term}</dt>
      <dd className="mt-2 text-sm leading-relaxed text-slate-800">{children}</dd>
    </div>
  );
}

function ListItems({ items }: { items: readonly string[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/**
 * Bloc « Informations réglementaires » — Indicateur 1 Qualiopi (11 sections audit + modalité pédagogique).
 * Charte OFC : #377CF3 · #F2F2F2 · Inter (layout racine) · arrondis 8px.
 */
export function InfosPratiques({
  formation,
  className = '',
  compact = false,
  publicCible,
}: InfosPratiquesProps) {
  const {
    formationTitle,
    programmeRef,
    programmeVersion,
    prerequis,
    objectifs,
    contenu,
    programmePdfUrl,
    duree,
    modalitesAcces,
    delaiAcces,
    tarif,
    methodes,
    modalitesEvaluation,
    modalitePedagogique,
    accessibiliteHandicap,
    dateMaj,
  } = formation;

  const labels = QUALIOPI_INDICATEUR1_LABELS;

  const body = (
    <>
      <dl className={compact ? 'mt-4' : 'mt-6'}>
        {publicCible ? (
          <DlItem term="Public">
            <p>{publicCible}</p>
          </DlItem>
        ) : null}

        <DlItem term={labels.prerequis}>
          <p>{prerequis}</p>
        </DlItem>

        <DlItem term={labels.objectifs}>
          <ListItems items={objectifs} />
        </DlItem>

        <DlItem term={labels.contenu}>
          <ListItems items={contenu} />
          {programmePdfUrl ? (
            <p className="mt-3">
              <Link
                href={programmePdfUrl}
                className="font-medium text-[#377CF3] underline-offset-2 hover:underline"
              >
                Télécharger le programme officiel (PDF)
              </Link>
            </p>
          ) : (
            <p className="mt-3 text-slate-600">
              Le programme PDF officiel sera disponible prochainement. Demandez-le avec votre devis.
            </p>
          )}
        </DlItem>

        <DlItem term={labels.duree}>
          <p>{duree}</p>
        </DlItem>

        <DlItem term={labels.modalitePedagogique}>
          <p>{modalitePedagogique}</p>
        </DlItem>

        <DlItem term={labels.modalitesAcces}>
          <p>{modalitesAcces}</p>
          <QuestionnairePositionnementLien />
        </DlItem>

        <DlItem term={labels.delaisAcces}>
          <p>{delaiAcces}</p>
        </DlItem>

        <DlItem term={labels.tarif}>
          <p>{tarif}</p>
          <p className="mt-2 text-slate-700">{FRAIS_DEPLACEMENT_FORMATEUR}</p>
          <p className="mt-2 text-slate-700">
            <span className="font-medium text-slate-900">Financement — </span>
            {phraseAvecPoint(financementFichePourRef(programmeRef))}
          </p>
          <p className="mt-2 text-slate-700">
            <span className="font-medium text-slate-900">Règlement — </span>
            {phraseAvecPoint(formation.reglement ?? REGLEMENT_FICHE_CATALOGUE)}
          </p>
        </DlItem>

        <DlItem term={labels.contact}>
          <p>
            <a
              href={`mailto:${CONTACT.email}`}
              className="font-medium text-[#377CF3] underline-offset-2 hover:underline"
            >
              {CONTACT.email}
            </a>
            {' · '}
            <a
              href={`tel:${CONTACT.phone}`}
              className="font-medium text-[#377CF3] underline-offset-2 hover:underline"
            >
              {CONTACT.phoneDisplay}
            </a>
            {' · '}
            {OFC_IDENTITE.raisonSociale}, {CONTACT.address}.
          </p>
        </DlItem>

        <DlItem term={labels.methodes}>
          <ListItems items={methodes} />
        </DlItem>

        <DlItem term={labels.evaluation}>
          <ListItems items={modalitesEvaluation} />
          <QuestionnaireSatisfactionLien />
          <AvisGoogleLien />
        </DlItem>

        <DlItem term={labels.handicap}>
          <div
            className="rounded-lg border border-[#377CF3]/20 bg-white p-4"
            role="note"
            aria-label={labels.handicap}
          >
            <p className="text-slate-800">{accessibiliteHandicap}</p>
            <p className="mt-3">
              <Link
                href={LINKS.accessibiliteHandicap}
                className="font-medium text-[#377CF3] underline-offset-2 hover:underline"
              >
                Accessibilité des formations — parcours d&apos;aménagement
              </Link>
            </p>
          </div>
        </DlItem>
      </dl>

      <p className="mt-6 text-center text-xs text-slate-500">
        Programme mis à jour le {dateMaj} — {programmeVersion} · Référence {programmeRef}
      </p>

      {programmeRef === 'NIV-10' ? (
        <p className="mt-4 text-sm leading-relaxed text-slate-700">
          <span className="font-semibold text-slate-900">Propriété intellectuelle — </span>
          Le programme et les supports de cette formation sont la propriété d&apos;organisme de formation Laure Olivié. Toute reproduction ou diffusion, totale ou partielle, sans autorisation
          écrite est interdite.
        </p>
      ) : null}

      <p className="mt-4 text-center text-xs leading-relaxed text-slate-600">
        Avant votre inscription : consultez le{' '}
        <Link href={LINKS.livretAccueilStagiaire} className="font-medium text-[#377CF3] hover:underline">
          livret d&apos;accueil
        </Link>
        , le{' '}
        <Link href={LINKS.reglementInterieur} className="font-medium text-[#377CF3] hover:underline">
          règlement intérieur
        </Link>
        , nos{' '}
        <Link href={LINKS.indicateursResultats} className="font-medium text-[#377CF3] hover:underline">
          indicateurs de résultats
        </Link>{' '}
        et notre{' '}
        <Link href={LINKS.reclamations} className="font-medium text-[#377CF3] hover:underline">
          procédure de réclamation
        </Link>
        .
      </p>
    </>
  );

  const heading = compact
    ? 'Informations pratiques et réglementaires'
    : `Informations réglementaires — ${formationTitle}`;

  return (
    <section
      id="informations-pratiques"
      aria-labelledby="infos-pratiques-heading"
      className={`scroll-mt-28 px-4 ${compact ? 'py-6 md:py-8' : 'py-14 md:py-16'} ${className}`.trim()}
    >
      <div
        className="mx-auto max-w-4xl rounded-lg border border-slate-200 bg-white px-4 py-4 md:px-5 md:py-5"
      >
        {compact ? (
          <details className="group">
            <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-4 marker:content-none [&::-webkit-details-marker]:hidden">
              <div>
                <h2 id="infos-pratiques-heading" className="text-lg font-semibold text-slate-900">
                  {heading}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Référence {programmeRef} · obligations Qualiopi (information du public)
                </p>
              </div>
              <span className="mt-2 shrink-0 text-sm font-semibold text-[#377CF3] group-open:hidden">
                Afficher
              </span>
              <span className="mt-2 hidden shrink-0 text-sm font-semibold text-[#377CF3] group-open:inline">
                Masquer
              </span>
            </summary>
            {body}
          </details>
        ) : (
          <>
            <header>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#377CF3]">
                Indicateur 1 Qualiopi — information du public
              </p>
              <h2 id="infos-pratiques-heading" className="mt-2 text-2xl font-bold text-[#377CF3] md:text-2xl">
                {heading}
              </h2>
              <p className="mt-2 text-sm text-slate-500">Référence programme : {programmeRef}</p>
            </header>
            {body}
          </>
        )}
      </div>
    </section>
  );
}

/** Wrapper catalogue — données dérivées de `getInfosPratiquesForCatalogue`. */
export function CatalogueInfosPratiques({
  programmeRef,
  compact = false,
  publicCible,
  className,
}: {
  programmeRef: string;
  compact?: boolean;
  publicCible?: string;
  className?: string;
}) {
  return (
    <InfosPratiques
      formation={getInfosPratiquesForCatalogue(programmeRef)}
      compact={compact}
      publicCible={publicCible}
      className={className}
    />
  );
}
