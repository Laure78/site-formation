'use client';

import Link from 'next/link';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { ShareEstimateDialog } from '@/components/simulateur-cout/ShareEstimateDialog';
import styles from '@/components/simulateur-cout/FormationCostCalculator.module.css';
import { sendGa4Event } from '@/lib/ga4-analytics';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { enregistrerBudgetPourRoi } from '@/lib/simulateur-roi/budget-handoff';
import { SIMULATEUR_FORMATS } from '@/lib/simulateur-cout/catalogue';
import {
  SIMULATEUR_DISCLAIMER,
  SIMULATEUR_FINANCEMENT_CTA,
  SIMULATEUR_FINANCEMENT_TEXTE,
  SIMULATEUR_FINANCEMENT_TITRE,
  SIMULATEUR_INTRO,
  SIMULATEUR_MENTION_GRATUIT,
  SIMULATEUR_COUT_PATH,
  SIMULATEUR_MODALITE_COLLECTIVE,
  SIMULATEUR_MODALITE_INTRA,
  SIMULATEUR_TVA,
} from '@/lib/simulateur-cout/copy';
import { buildSimulateurDevisHref } from '@/lib/simulateur-cout/devis';
import { calculerCoutFormation } from '@/lib/simulateur-cout/engine';
import {
  formatEuroHtFromCentimes,
  formatEuroHtFromCentimesArrondis,
  libelleCollaborateur,
  libelleParticipant,
} from '@/lib/simulateur-cout/money';
import type {
  SimulateurDureeHeures,
  SimulateurModalite,
  SimulateurProgramme,
} from '@/lib/simulateur-cout/types';

export type FormationCostCalculatorVariant = 'full' | 'compact' | 'fiche';

type Props = {
  programmes: readonly SimulateurProgramme[];
  variant?: FormationCostCalculatorVariant;
  initialSlug?: string | null;
  headingLevel?: 'h1' | 'h2';
  showTitle?: boolean;
};

function dureeLabel(heures: number | null): string {
  if (heures === 4) return 'demi-journée';
  if (heures === 7) return '1 journée';
  if (heures === 14) return '2 jours';
  return '';
}

export function FormationCostCalculator({
  programmes,
  variant = 'full',
  initialSlug = null,
  headingLevel = 'h2',
  showTitle = true,
}: Props) {
  const reactId = useId();
  const initialProgramme = initialSlug
    ? programmes.find((item) => item.slug === initialSlug) ?? null
    : null;

  const [dureeHeures, setDureeHeures] = useState<SimulateurDureeHeures | null>(
    initialProgramme?.dureeHeures ?? null,
  );
  const [programmeId, setProgrammeId] = useState<string | null>(initialProgramme?.id ?? null);
  const [participants, setParticipants] = useState<number | null>(null);
  const [plusDeDouze, setPlusDeDouze] = useState(false);
  const [participantsSaisie, setParticipantsSaisie] = useState('');
  const [modalite, setModalite] = useState<SimulateurModalite | null>(
    variant === 'fiche' ? 'intra' : null,
  );
  const [shareOpen, setShareOpen] = useState(false);
  const openedRef = useRef(false);
  const lastEstimateKeyRef = useRef<string>('');

  const selected = programmes.find((item) => item.id === programmeId) ?? null;
  const formatsDisponibles = useMemo(() => {
    const set = new Set(programmes.map((item) => item.dureeHeures));
    return SIMULATEUR_FORMATS.filter((item) => set.has(item.heures));
  }, [programmes]);

  const programmesCompatibles = useMemo(() => {
    const filtered =
      dureeHeures == null
        ? programmes
        : programmes.filter((item) => item.dureeHeures === dureeHeures);
    if (selected && !filtered.some((item) => item.id === selected.id)) {
      return [selected, ...filtered];
    }
    return filtered;
  }, [programmes, dureeHeures, selected]);

  const participantsValue = plusDeDouze
    ? participantsSaisie
    : participants != null
      ? participants
      : '';

  const resultat = calculerCoutFormation(programmes, {
    programmeId,
    dureeHeures,
    participants: participantsValue === '' ? null : participantsValue,
    modalite,
  });

  useEffect(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    sendGa4Event('simulateur_open', { variant, page_path: window.location.pathname });
  }, [variant]);

  useEffect(() => {
    if (resultat.statut !== 'calcule' && resultat.statut !== 'devis' && resultat.statut !== 'sur_mesure') {
      return;
    }
    const key = `${resultat.statut}-${resultat.budgetCentimes ?? 'na'}-${resultat.participants ?? 'na'}`;
    if (lastEstimateKeyRef.current === key) return;
    lastEstimateKeyRef.current = key;
    sendGa4Event('simulateur_estimation', {
      variant,
      statut: resultat.statut,
      page_path: window.location.pathname,
    });
  }, [resultat.statut, resultat.budgetCentimes, resultat.participants, variant]);

  const Heading = headingLevel;
  const hideProgrammeSelect = variant === 'fiche' && selected != null;
  const hideDuree = variant === 'fiche' && selected != null;
  const maxCercles = selected?.effectifMax ?? 12;
  const boutonsParticipants = Array.from({ length: Math.min(12, maxCercles) }, (_, i) => i + 1);

  function choisirFormat(heures: SimulateurDureeHeures) {
    setDureeHeures(heures);
  }

  function choisirProgramme(id: string) {
    const next = programmes.find((item) => item.id === id) ?? null;
    setProgrammeId(id);
    if (next) setDureeHeures(next.dureeHeures);
  }

  function choisirParticipants(value: number) {
    setPlusDeDouze(false);
    setParticipants(value);
    setParticipantsSaisie(String(value));
  }

  const liveMessage = (() => {
    if (resultat.budgetDisponible && resultat.budgetCentimes != null) {
      return `Budget pédagogique estimé : ${formatEuroHtFromCentimes(resultat.budgetCentimes)}`;
    }
    return resultat.message ?? 'Estimation en attente de vos choix.';
  })();

  return (
    <div className={styles.shell}>
      {showTitle ? (
        variant !== 'fiche' ? (
          <div className="mb-5">
            <Heading className="font-display text-2xl font-bold tracking-tight text-[#0b1f4d] md:text-[1.75rem]">
              Estimez le coût de votre formation IA BTP
            </Heading>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#42526b] md:text-base">
              {SIMULATEUR_INTRO}
            </p>
            <p className="mt-2 text-xs font-medium text-[#64748b]">{SIMULATEUR_MENTION_GRATUIT}</p>
          </div>
        ) : (
          <div className="mb-5">
            <Heading className="font-display text-xl font-bold text-[#0b1f4d]">
              Estimez le coût de cette formation
            </Heading>
            <p className="mt-2 text-sm text-[#42526b]">{SIMULATEUR_MENTION_GRATUIT}</p>
          </div>
        )
      ) : null}

      <div className={`${styles.layout} ${variant === 'compact' ? '' : styles.layoutSplit}`}>
        <div className="space-y-6">
          {!hideDuree ? (
            <fieldset>
              <legend className="text-sm font-semibold text-[#0b1f4d]">Format</legend>
              <div className={`${styles.formatRow} mt-3`}>
                {formatsDisponibles.map((format) => {
                  const selectedFormat = dureeHeures === format.heures;
                  const compatible =
                    selected == null || selected.dureeHeures === format.heures;
                  return (
                    <button
                      key={format.heures}
                      type="button"
                      className={`${styles.capsule} ${selectedFormat ? styles.capsuleSelected : ''}`}
                      aria-pressed={selectedFormat}
                      onClick={() => choisirFormat(format.heures)}
                    >
                      <span className="block">{format.label}</span>
                      <span className="block text-xs font-medium opacity-90">{format.detail}</span>
                      {!compatible && selectedFormat ? (
                        <span className="sr-only">Format incompatible avec le programme actuel</span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ) : null}

          {!hideProgrammeSelect ? (
            <div>
              <label htmlFor={`${reactId}-programme`} className="text-sm font-semibold text-[#0b1f4d]">
                Formation
              </label>
              <select
                id={`${reactId}-programme`}
                className="mt-2 min-h-11 w-full rounded-lg border border-[#0b1f4d] bg-white px-3 text-sm text-[#0b1f4d]"
                value={programmeId ?? ''}
                onChange={(event) => choisirProgramme(event.target.value)}
              >
                <option value="">Choisir un programme</option>
                {programmesCompatibles.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.titre} · {item.dureeHeures} h ·{' '}
                    {item.tarifParticipantCentimes != null
                      ? formatEuroHtFromCentimes(item.tarifParticipantCentimes)
                      : 'Tarif à confirmer sur devis'}{' '}
                    / participant
                  </option>
                ))}
              </select>
              {selected ? (
                <p className="mt-2 text-sm">
                  <Link href={selected.ficheHref} className={OFC_LINK}>
                    Consulter le programme
                  </Link>
                </p>
              ) : null}
              {dureeHeures != null && selected && selected.dureeHeures !== dureeHeures ? (
                <p className="mt-2 text-sm text-[#0b1f4d]" role="status">
                  Le format choisi ne correspond pas à {selected.titre}. Sélectionnez un programme
                  compatible ci-dessus. Le programme actuel n’a pas été modifié automatiquement.
                </p>
              ) : null}
            </div>
          ) : selected ? (
            <p className="text-sm">
              <Link href={selected.ficheHref} className={OFC_LINK}>
                Consulter le programme
              </Link>
            </p>
          ) : null}

          <fieldset>
            <legend className="text-sm font-semibold text-[#0b1f4d]">Nombre de participants</legend>
            <div className={`${styles.circleRow} mt-3`}>
              {boutonsParticipants.map((value) => {
                const selectedCircle = !plusDeDouze && participants === value;
                return (
                  <button
                    key={value}
                    type="button"
                    className={`${styles.circle} ${selectedCircle ? styles.circleSelected : ''}`}
                    aria-pressed={selectedCircle}
                    aria-label={`${value} ${libelleParticipant(value)}`}
                    onClick={() => choisirParticipants(value)}
                  >
                    {value}
                  </button>
                );
              })}
              <button
                type="button"
                className={`${styles.plusBtn} ${plusDeDouze ? styles.capsuleSelected : ''}`}
                aria-pressed={plusDeDouze}
                onClick={() => {
                  setPlusDeDouze(true);
                  setParticipants(null);
                }}
              >
                Plus de {maxCercles}
              </button>
            </div>

            <div className={styles.gauge} aria-hidden="true">
              {Array.from({ length: maxCercles }, (_, index) => {
                const filled =
                  !plusDeDouze && participants != null && index < Math.min(participants, maxCercles);
                return (
                  <span
                    key={index}
                    className={`${styles.gaugeDot} ${filled ? styles.gaugeDotOn : ''}`}
                  />
                );
              })}
            </div>

            <p className="mt-2 text-sm text-[#0b1f4d]">
              {plusDeDouze
                ? participantsSaisie
                  ? `${participantsSaisie} participants sélectionnés`
                  : 'Indiquez un effectif supérieur à 12'
                : participants != null
                  ? `${participants} ${libelleParticipant(participants)} sélectionné${participants > 1 ? 's' : ''}`
                  : 'Aucun participant sélectionné'}
            </p>
            {selected ? (
              <p className="mt-1 text-sm text-[#42526b]">
                Groupe habituel de {selected.effectifMin} à {selected.effectifMax} participants
              </p>
            ) : null}

            <label htmlFor={`${reactId}-manuel`} className="mt-3 block text-sm font-medium text-[#0b1f4d]">
              Ou saisissez un nombre
            </label>
            <input
              id={`${reactId}-manuel`}
              className={`${styles.manual} mt-1 min-h-11 w-full max-w-[12rem] rounded-lg border border-[#0b1f4d] px-3`}
              inputMode="numeric"
              value={plusDeDouze ? participantsSaisie : participants != null ? String(participants) : participantsSaisie}
              onChange={(event) => {
                const value = event.target.value;
                setParticipantsSaisie(value);
                const asNumber = Number(value);
                if (value === '') {
                  setParticipants(null);
                  setPlusDeDouze(false);
                  return;
                }
                if (Number.isInteger(asNumber) && asNumber >= 1 && asNumber <= maxCercles) {
                  setPlusDeDouze(false);
                  setParticipants(asNumber);
                } else {
                  setPlusDeDouze(true);
                  setParticipants(null);
                }
              }}
            />
          </fieldset>

          <fieldset>
            <legend className="text-sm font-semibold text-[#0b1f4d]">Modalité</legend>
            <div className={`${styles.modeGrid} mt-3`}>
              <button
                type="button"
                className={`${styles.modeBtn} ${modalite === 'intra' ? styles.modeSelected : ''}`}
                aria-pressed={modalite === 'intra'}
                onClick={() => setModalite('intra')}
              >
                <span className="block font-semibold">{SIMULATEUR_MODALITE_INTRA.label}</span>
                <span className="mt-1 block text-xs leading-relaxed opacity-90">
                  {SIMULATEUR_MODALITE_INTRA.detail}
                </span>
              </button>
              <button
                type="button"
                className={`${styles.modeBtn} ${modalite === 'collective' ? styles.modeSelected : ''}`}
                aria-pressed={modalite === 'collective'}
                onClick={() => setModalite('collective')}
              >
                <span className="block font-semibold">{SIMULATEUR_MODALITE_COLLECTIVE.label}</span>
                <span className="mt-1 block text-xs leading-relaxed opacity-90">
                  {SIMULATEUR_MODALITE_COLLECTIVE.detail}
                </span>
              </button>
            </div>
          </fieldset>
        </div>

        <div>
          <div className={styles.result} aria-live="polite">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#377cf3]">
              Votre budget formation
            </p>
            {resultat.budgetDisponible && resultat.budgetCentimes != null ? (
              <>
                <p className={`${styles.amount} mt-2`}>
                  {formatEuroHtFromCentimes(resultat.budgetCentimes)}
                </p>
                <p className="mt-2 text-sm text-[#0b1f4d]">
                  {resultat.participants} {libelleCollaborateur(resultat.participants ?? 0)} ·{' '}
                  {dureeLabel(resultat.dureeHeures)} · {resultat.dureeHeures} heures
                </p>
                {resultat.tarifParticipantCentimes != null ? (
                  <p className="mt-1 text-sm text-[#42526b]">
                    {formatEuroHtFromCentimes(resultat.tarifParticipantCentimes)} par participant
                    {resultat.minimumFacturationApplique ? ' (tarif catalogue)' : ''}
                  </p>
                ) : null}
                {resultat.coutHoraireParParticipantCentimesArrondi != null ? (
                  <p className="mt-1 text-sm text-[#42526b]">
                    {formatEuroHtFromCentimesArrondis(
                      resultat.coutHoraireParParticipantCentimesArrondi,
                    )}{' '}
                    par heure et par participant
                  </p>
                ) : null}
                {resultat.minimumFacturationApplique &&
                resultat.minimumFacturationCentimes != null &&
                resultat.coutEffectifParParticipantCentimesArrondi != null ? (
                  <p className="mt-3 text-sm leading-relaxed text-[#0b1f4d]">
                    {resultat.message} Minimum :{' '}
                    {formatEuroHtFromCentimes(resultat.minimumFacturationCentimes)}. Coût effectif
                    par participant :{' '}
                    {formatEuroHtFromCentimesArrondis(
                      resultat.coutEffectifParParticipantCentimesArrondi,
                    )}
                    . Le tarif individuel catalogue demeure{' '}
                    {resultat.tarifParticipantCentimes != null
                      ? formatEuroHtFromCentimes(resultat.tarifParticipantCentimes)
                      : ''}
                    .
                  </p>
                ) : null}
              </>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-[#0b1f4d]">
                {resultat.message ?? 'Complétez les choix pour afficher une estimation.'}
              </p>
            )}

            {resultat.statut === 'devis' && resultat.sousSeuilPedagogique ? (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#0b1f4d]">
                <li>Étudier une formation sur mesure</li>
                <li>
                  <Link href={LINKS.datesEtLieux} className={OFC_LINK}>
                    Consulter les sessions collectives disponibles
                  </Link>
                </li>
                <li>Demander un devis</li>
              </ul>
            ) : null}

            {resultat.repartition ? (
              <div className="mt-3 text-sm text-[#0b1f4d]">
                <p>
                  {resultat.repartition.groupes} groupe
                  {resultat.repartition.groupes > 1 ? 's' : ''} minimum pour {resultat.participants}{' '}
                  collaborateurs.
                </p>
                {resultat.repartition.faisable ? (
                  <p className="mt-1">
                    Répartition possible : {resultat.repartition.tailles.join(' + ')} participants.
                  </p>
                ) : (
                  <p className="mt-1">Une organisation sur mesure est nécessaire.</p>
                )}
              </div>
            ) : null}

            <p className="sr-only">{liveMessage}</p>

            {resultat.programme && (resultat.participants != null || resultat.statut !== 'incomplet') ? (
              <details className="mt-4 text-sm text-[#334155]">
                <summary className="cursor-pointer font-semibold text-[#0b1f4d]">
                  Récapitulatif détaillé
                </summary>
                <ul className="mt-2 space-y-1">
                  <li>Formation : {resultat.programme.titre}</li>
                  <li>
                    Modalité :{' '}
                    {resultat.modalite === 'intra'
                      ? 'Intra-entreprise'
                      : resultat.modalite === 'collective'
                        ? 'Session collective'
                        : 'À choisir'}
                  </li>
                  <li>Durée : {resultat.dureeHeures} h</li>
                  <li>Participants : {resultat.participants ?? '—'}</li>
                  <li>
                    Tarif individuel catalogue :{' '}
                    {resultat.tarifParticipantCentimes != null
                      ? formatEuroHtFromCentimes(resultat.tarifParticipantCentimes)
                      : 'Tarif à confirmer sur devis'}
                  </li>
                  {resultat.minimumFacturationApplique &&
                  resultat.minimumFacturationCentimes != null ? (
                    <li>
                      Minimum de facturation :{' '}
                      {formatEuroHtFromCentimes(resultat.minimumFacturationCentimes)}
                    </li>
                  ) : null}
                  {resultat.repartition ? (
                    <li>Nombre de groupes : {resultat.repartition.groupes}</li>
                  ) : null}
                  <li>
                    Budget pédagogique :{' '}
                    {resultat.budgetDisponible && resultat.budgetCentimes != null
                      ? formatEuroHtFromCentimes(resultat.budgetCentimes)
                      : 'Sur devis'}
                  </li>
                  <li>
                    Coût effectif par participant :{' '}
                    {resultat.budgetDisponible &&
                    resultat.coutEffectifParParticipantCentimesArrondi != null
                      ? formatEuroHtFromCentimesArrondis(
                          resultat.coutEffectifParParticipantCentimesArrondi,
                        )
                      : 'Sur devis'}
                  </li>
                </ul>
              </details>
            ) : null}
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[#64748b]">{SIMULATEUR_DISCLAIMER}</p>
          <p className="mt-1 text-xs text-[#64748b]">{SIMULATEUR_TVA}</p>

          {variant !== 'compact' ? (
            <div className="mt-4 rounded-xl border border-[#d7e5f7] bg-white p-4">
              <p className="text-sm font-semibold text-[#0b1f4d]">{SIMULATEUR_FINANCEMENT_TITRE}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#42526b]">{SIMULATEUR_FINANCEMENT_TEXTE}</p>
              <p className="mt-3">
                <Link href={LINKS.financement} className={OFC_LINK}>
                  {SIMULATEUR_FINANCEMENT_CTA}
                </Link>
              </p>
            </div>
          ) : (
            <p className="mt-3">
              <Link href={SIMULATEUR_COUT_PATH} className={OFC_LINK}>
                Ouvrir le simulateur de tarif
              </Link>
            </p>
          )}

          <div className={`${styles.actions} mt-4`}>
            {variant !== 'fiche' ? (
              resultat.programme && resultat.participants != null && resultat.modalite ? (
                <CtaDevis
                  href={buildSimulateurDevisHref(resultat)}
                  onClick={() =>
                    sendGa4Event('simulateur_devis_click', {
                      page_path: window.location.pathname,
                    })
                  }
                />
              ) : (
                <CtaDevis href={LINKS.contact} />
              )
            ) : null}
            {variant !== 'compact' ? (
              <button
                type="button"
                className="inline-flex min-h-11 items-center justify-center rounded-[8px] border border-[#0b1f4d] px-4 text-sm font-semibold text-[#0b1f4d]"
                onClick={() => {
                  setShareOpen(true);
                  sendGa4Event('simulateur_share_click', {
                    page_path: window.location.pathname,
                  });
                }}
              >
                Transmettre à ma direction
              </button>
            ) : null}
            {variant === 'full' && resultat.budgetDisponible && resultat.budgetCentimes != null ? (
              <Link
                href={LINKS.simulateurRoiFormationIaBtp}
                className={OFC_LINK}
                onClick={() => enregistrerBudgetPourRoi(resultat.budgetCentimes!)}
              >
                Comparer ce budget dans le simulateur ROI
              </Link>
            ) : null}
            {variant === 'full' ? (
              <CtaVisio
                src="simulateur-cout"
                variant="secondary"
                onClick={() =>
                  sendGa4Event('simulateur_rdv_click', {
                    page_path: window.location.pathname,
                  })
                }
              />
            ) : null}
            {variant === 'fiche' ? (
              <p className="w-full">
                <Link href={SIMULATEUR_COUT_PATH} className={OFC_LINK}>
                  Ouvrir le simulateur de tarif
                </Link>
              </p>
            ) : null}
            {resultat.plusDeCapaciteMax ? (
              <p className="text-sm text-[#0b1f4d]">
                Organiser une formation pour mes équipes : le devis précisera le budget.
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <ShareEstimateDialog
        open={shareOpen}
        resultat={resultat}
        onClose={() => setShareOpen(false)}
      />
    </div>
  );
}
