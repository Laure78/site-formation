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
import { SIMULATEUR_FORMATS } from '@/lib/simulateur-cout/catalogue';
import {
  SIMULATEUR_DISCLAIMER,
  SIMULATEUR_FINANCEMENT_CTA,
  SIMULATEUR_FINANCEMENT_LIEN_AUTRE,
  SIMULATEUR_FINANCEMENT_TEXTE,
  SIMULATEUR_FINANCEMENT_TITRE,
  SIMULATEUR_INTRO,
  SIMULATEUR_MENTION_GRATUIT,
  SIMULATEUR_COUT_PATH,
  SIMULATEUR_OPCO_AIDE_SALARIES,
  SIMULATEUR_OPCO_MENTION,
  SIMULATEUR_OPCO_TITRE,
  SIMULATEUR_RESTE_A_CONFIRMER,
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
import {
  apldEtHorsBudgetAutorises,
  budgetOpcoDejaUtiliseAutorise,
  SIMULATEUR_ACTIVITES,
  SIMULATEUR_EFFECTIFS_ENTREPRISE,
} from '@/lib/simulateur-cout/opco-activite';
import {
  SIMULATEUR_CAPACITE_MAX,
  tarifCentimesParticipantPourDuree,
} from '@/lib/simulateur-cout/tarifs-format';
import type { OpcoPecReglage, OpcoPecRegle } from '@/lib/opco-pec/types';
import type {
  SimulateurActivite,
  SimulateurDureeHeures,
  SimulateurEffectifEntreprise,
  SimulateurModalite,
  SimulateurProgramme,
  SimulateurResultat,
} from '@/lib/simulateur-cout/types';

export type FormationCostCalculatorVariant = 'full' | 'compact' | 'fiche';

type Props = {
  programmes: readonly SimulateurProgramme[];
  variant?: FormationCostCalculatorVariant;
  initialSlug?: string | null;
  headingLevel?: 'h1' | 'h2';
  showTitle?: boolean;
  opcoRegles?: readonly OpcoPecRegle[];
  opcoReglage?: OpcoPecReglage;
};

function dureeLabel(heures: number | null): string {
  if (heures === 4) return 'demi-journée';
  if (heures === 7) return '1 journée';
  if (heures === 14) return '2 jours';
  return '';
}

function montantCompact(centimes: number | null, fallback: string): string {
  if (centimes == null) return fallback;
  return formatEuroHtFromCentimes(centimes).replace(' HT', '');
}

function ResultatPanel({
  resultat,
  liveMessage,
}: {
  resultat: SimulateurResultat;
  liveMessage: string;
}) {
  const aideEstimee =
    (resultat.aide.statut === 'estimee' || resultat.aide.statut === 'a_confirmer_delegation') &&
    resultat.aide.aideCentimes != null;
  const montrerOpco =
    resultat.budgetDisponible &&
    resultat.activite != null &&
    resultat.effectifEntreprise != null;

  return (
    <div className={styles.result} aria-live="polite">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#377cf3]">
        Votre estimation
      </p>

      {resultat.tarifParticipantCentimes != null ? (
        <p className="mt-2 text-sm text-[#0b1f4d]">
          Tarif par participant : {formatEuroHtFromCentimes(resultat.tarifParticipantCentimes)}
        </p>
      ) : null}

      {resultat.budgetDisponible && resultat.budgetCentimes != null ? (
        <>
          <p className="mt-3 text-sm font-semibold text-[#0b1f4d]">
            Tarif de la formation : {formatEuroHtFromCentimes(resultat.budgetCentimes)}
          </p>
          <p className={`${styles.amount} mt-1`}>
            {formatEuroHtFromCentimes(resultat.budgetCentimes)}
          </p>
          <p className="mt-2 text-sm text-[#0b1f4d]">
            {resultat.participants} {libelleCollaborateur(resultat.participants ?? 0)} ·{' '}
            {dureeLabel(resultat.dureeHeures)} · {resultat.dureeHeures} heures
            {resultat.modalite === 'intra'
              ? ' · intra-entreprise'
              : resultat.modalite === 'collective'
                ? ' · session collective'
                : ''}
          </p>
          {resultat.minimumFacturationApplique && resultat.minimumFacturationCentimes != null ? (
            <p className="mt-1 text-sm text-[#42526b]">
              Minimum intra appliqué : {formatEuroHtFromCentimes(resultat.minimumFacturationCentimes)}
            </p>
          ) : null}
          {resultat.coutHoraireParParticipantCentimesArrondi != null ? (
            <p className="mt-1 text-sm text-[#42526b]">
              {formatEuroHtFromCentimesArrondis(resultat.coutHoraireParParticipantCentimesArrondi)}{' '}
              par heure et par participant
            </p>
          ) : null}
        </>
      ) : (
        <p className="mt-3 text-sm leading-relaxed text-[#0b1f4d]">
          {resultat.message ?? 'Complétez les choix pour afficher une estimation.'}
        </p>
      )}

      {resultat.budgetDisponible && resultat.message ? (
        <p className="mt-3 text-sm leading-relaxed text-[#0b1f4d]">{resultat.message}</p>
      ) : null}

      {montrerOpco && aideEstimee ? (
        <div className="mt-4 space-y-1 text-sm text-[#0b1f4d]">
          <p>
            Prise en charge estimée ({resultat.aide.opco}) : jusqu’à{' '}
            {formatEuroHtFromCentimes(resultat.aide.aideCentimes ?? 0)}
          </p>
          {resultat.aide.resteAChargeAConfirmer ? (
            <p className="font-semibold">{SIMULATEUR_RESTE_A_CONFIRMER}</p>
          ) : (
            <p>
              Reste à charge estimé :{' '}
              {formatEuroHtFromCentimes(resultat.aide.resteAChargeCentimes ?? 0)}
            </p>
          )}
          {resultat.aide.remunerationCentimes != null && resultat.aide.remunerationCentimes > 0 ? (
            <p>
              Participation à la rémunération (à part, ne réduit pas le reste à charge) : jusqu’à{' '}
              {formatEuroHtFromCentimes(resultat.aide.remunerationCentimes)}
            </p>
          ) : null}
          {resultat.aide.fraisAnnexesCentimes != null ? (
            <p>
              Frais annexes :{' '}
              {resultat.aide.fraisAnnexesCentimes > 0
                ? formatEuroHtFromCentimes(resultat.aide.fraisAnnexesCentimes)
                : 'non applicables à cette action'}
            </p>
          ) : null}
          {resultat.aide.message ? <p>{resultat.aide.message}</p> : null}
          {resultat.aide.formule ? (
            <details className="mt-2 text-sm text-[#334155]">
              <summary className="cursor-pointer font-semibold text-[#0b1f4d]">
                Détail du calcul
              </summary>
              <p className="mt-2 leading-relaxed">{resultat.aide.formule}</p>
            </details>
          ) : null}
        </div>
      ) : null}

      {montrerOpco && !aideEstimee && resultat.aide.message ? (
        <div className="mt-3 space-y-1 text-sm leading-relaxed text-[#0b1f4d]">
          <p>
            {resultat.aide.message}{' '}
            {resultat.aide.statut === 'autre' ? (
              <Link href={LINKS.financement} className={OFC_LINK}>
                {SIMULATEUR_FINANCEMENT_LIEN_AUTRE}
              </Link>
            ) : null}
          </p>
        </div>
      ) : null}

      {resultat.sousSeuilPedagogique ? (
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

      <p className="sr-only">{liveMessage}</p>

      {resultat.budgetDisponible || resultat.programme ? (
        <details className="mt-4 text-sm text-[#334155]">
          <summary className="cursor-pointer font-semibold text-[#0b1f4d]">
            Récapitulatif détaillé
          </summary>
          <ul className="mt-2 space-y-1">
            <li>Formation : {resultat.programme?.titre ?? 'Selon le format choisi'}</li>
            <li>Durée : {resultat.dureeHeures != null ? `${resultat.dureeHeures} h` : '—'}</li>
            <li>Participants : {resultat.participants ?? '—'}</li>
            <li>
              Tarif individuel catalogue :{' '}
              {resultat.tarifParticipantCentimes != null
                ? formatEuroHtFromCentimes(resultat.tarifParticipantCentimes)
                : 'Tarif à confirmer sur devis'}
            </li>
            {resultat.minimumFacturationApplique && resultat.minimumFacturationCentimes != null ? (
              <li>
                Minimum de facturation :{' '}
                {formatEuroHtFromCentimes(resultat.minimumFacturationCentimes)}
              </li>
            ) : null}
            <li>
              Tarif de la formation :{' '}
              {resultat.budgetDisponible && resultat.budgetCentimes != null
                ? formatEuroHtFromCentimes(resultat.budgetCentimes)
                : resultat.statut === 'devis'
                  ? 'Sur devis'
                  : '—'}
            </li>
          </ul>
        </details>
      ) : null}

      {montrerOpco ? (
        <div className="mt-4 space-y-2 text-xs leading-relaxed text-[#64748b]">
          <p>{resultat.aide.mentionBareme ?? SIMULATEUR_OPCO_MENTION}</p>
          {resultat.aide.mentionDepot ? <p>{resultat.aide.mentionDepot}</p> : null}
        </div>
      ) : null}
    </div>
  );
}

export function FormationCostCalculator({
  programmes,
  variant = 'full',
  initialSlug = null,
  headingLevel = 'h2',
  showTitle = true,
  opcoRegles,
  opcoReglage,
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
  const [modalite, setModalite] = useState<SimulateurModalite | null>(null);
  const [activite, setActivite] = useState<SimulateurActivite | null>(null);
  const [effectifEntreprise, setEffectifEntreprise] =
    useState<SimulateurEffectifEntreprise | null>(null);
  const [budgetOpcoSaisie, setBudgetOpcoSaisie] = useState('0');
  const [dateDebutFormation, setDateDebutFormation] = useState('2027-01-15');
  const [apldR, setApldR] = useState(false);
  const [horsBudgetConstructys, setHorsBudgetConstructys] = useState<'inconnu' | 'oui' | 'non'>(
    'inconnu',
  );
  const [shareOpen, setShareOpen] = useState(false);
  const [simulateurActif, setSimulateurActif] = useState(false);
  const [resultatVisible, setResultatVisible] = useState(false);
  const openedRef = useRef(false);
  const lastEstimateKeyRef = useRef<string>('');
  const shellRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const selected = programmes.find((item) => item.id === programmeId) ?? null;
  const formatsDisponibles = SIMULATEUR_FORMATS;

  const programmesCompatibles = useMemo(() => {
    if (dureeHeures == null) return [];
    return programmes.filter((item) => item.dureeHeures === dureeHeures);
  }, [programmes, dureeHeures]);

  const attenteSaisieParticipants = plusDeDouze && participantsSaisie.trim() === '';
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
    attenteSaisieParticipants,
    activite,
    effectifEntreprise,
    budgetOpcoDejaUtiliseHt: budgetOpcoDejaUtiliseAutorise(activite) ? budgetOpcoSaisie : 0,
    dateDebutFormation,
    apldR,
    horsBudgetConfirmeParConstructys:
      horsBudgetConstructys === 'inconnu' ? null : horsBudgetConstructys === 'oui',
    opcoRegles,
    opcoReglage,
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
    const key = `${resultat.statut}-${resultat.budgetCentimes ?? 'na'}-${resultat.participants ?? 'na'}-${resultat.aide.aideCentimes ?? 'na'}`;
    if (lastEstimateKeyRef.current === key) return;
    lastEstimateKeyRef.current = key;
    sendGa4Event('simulateur_estimation', {
      variant,
      statut: resultat.statut,
      page_path: window.location.pathname,
    });
  }, [
    resultat.statut,
    resultat.budgetCentimes,
    resultat.participants,
    resultat.aide.aideCentimes,
    variant,
  ]);

  useEffect(() => {
    const shell = shellRef.current;
    const resultEl = resultRef.current;
    if (!shell) return;
    const shellIo = new IntersectionObserver(
      ([entry]) => setSimulateurActif(Boolean(entry?.isIntersecting)),
      { threshold: 0.12 },
    );
    shellIo.observe(shell);
    let resultIo: IntersectionObserver | undefined;
    if (resultEl) {
      resultIo = new IntersectionObserver(
        ([entry]) => setResultatVisible(Boolean(entry?.isIntersecting)),
        { threshold: 0.45 },
      );
      resultIo.observe(resultEl);
    }
    return () => {
      shellIo.disconnect();
      resultIo?.disconnect();
    };
  }, []);

  const Heading = headingLevel;
  const hideProgrammeSelect = variant === 'fiche' && selected != null;
  const hideDuree = variant === 'fiche' && selected != null;
  const boutonsParticipants = Array.from({ length: SIMULATEUR_CAPACITE_MAX }, (_, i) => i + 1);
  const usageEnCours = dureeHeures != null || participants != null || plusDeDouze || modalite != null;
  const barreMobileVisible =
    variant !== 'compact' && simulateurActif && usageEnCours && !resultatVisible;

  function choisirFormat(heures: SimulateurDureeHeures) {
    setDureeHeures(heures);
    const current = programmes.find((item) => item.id === programmeId) ?? null;
    if (current && current.dureeHeures !== heures) {
      setProgrammeId(null);
    }
  }

  function choisirProgramme(id: string) {
    if (!id) {
      setProgrammeId(null);
      return;
    }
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
    if (resultat.statut === 'devis') return 'Sur devis';
    if (resultat.budgetDisponible && resultat.budgetCentimes != null) {
      const tarif = `Tarif de la formation : ${formatEuroHtFromCentimes(resultat.budgetCentimes)}`;
      if (resultat.aide.statut === 'estimee' && resultat.aide.aideCentimes != null) {
        const reste = resultat.aide.resteAChargeAConfirmer
          ? SIMULATEUR_RESTE_A_CONFIRMER
          : `Reste à charge estimé : ${formatEuroHtFromCentimes(resultat.aide.resteAChargeCentimes ?? 0)}`;
        return `${tarif}. Prise en charge estimée : jusqu’à ${formatEuroHtFromCentimes(resultat.aide.aideCentimes)}. ${reste}`;
      }
      return tarif;
    }
    if (resultat.tarifParticipantCentimes != null) {
      return `Tarif par participant : ${formatEuroHtFromCentimes(resultat.tarifParticipantCentimes)}`;
    }
    return resultat.message ?? 'Estimation en attente de vos choix.';
  })();

  const devisHref =
    resultat.participants != null || resultat.dureeHeures != null
      ? buildSimulateurDevisHref(resultat)
      : LINKS.contact;

  return (
    <div ref={shellRef} className={styles.shell}>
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
                  return (
                    <button
                      key={format.heures}
                      type="button"
                      className={`${styles.capsule} ${selectedFormat ? styles.capsuleSelected : ''}`}
                      aria-pressed={selectedFormat}
                      onClick={() => choisirFormat(format.heures)}
                    >
                      <span className="block">{format.label}</span>
                      <span className="block text-xs font-medium">{format.detail}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ) : null}

          {!hideProgrammeSelect ? (
            <div>
              <label htmlFor={`${reactId}-programme`} className="text-sm font-semibold text-[#0b1f4d]">
                Formation (facultatif)
              </label>
              <select
                id={`${reactId}-programme`}
                className="mt-2 min-h-11 w-full rounded-lg border border-[#0b1f4d] bg-white px-3 text-sm text-[#0b1f4d]"
                value={programmeId ?? ''}
                onChange={(event) => choisirProgramme(event.target.value)}
                disabled={dureeHeures == null}
              >
                <option value="">
                  {dureeHeures == null ? 'Choisissez d’abord un format' : 'Sans programme — tarif du format'}
                </option>
                {programmesCompatibles.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.titre} · {item.dureeHeures} h ·{' '}
                    {formatEuroHtFromCentimes(tarifCentimesParticipantPourDuree(item.dureeHeures))} / participant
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
            </div>
          ) : selected ? (
            <p className="text-sm">
              <Link href={selected.ficheHref} className={OFC_LINK}>
                Consulter le programme
              </Link>
            </p>
          ) : null}

          <fieldset>
            <legend className="text-sm font-semibold text-[#0b1f4d]">Modalité</legend>
            <div className={`${styles.formatRow} mt-3`}>
              {(
                [
                  { id: 'intra', label: 'Intra-entreprise' },
                  { id: 'collective', label: 'Session collective' },
                ] as const
              ).map((item) => {
                const selectedModalite = modalite === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`${styles.capsule} ${selectedModalite ? styles.capsuleSelected : ''}`}
                    aria-pressed={selectedModalite}
                    onClick={() => setModalite(item.id)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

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
                  setParticipantsSaisie('');
                }}
              >
                Plus de {SIMULATEUR_CAPACITE_MAX}
              </button>
            </div>

            <div className={styles.gauge} aria-hidden="true">
              {Array.from({ length: SIMULATEUR_CAPACITE_MAX }, (_, index) => {
                const filled =
                  !plusDeDouze && participants != null && index < Math.min(participants, SIMULATEUR_CAPACITE_MAX);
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
                if (Number.isInteger(asNumber) && asNumber >= 1 && asNumber <= SIMULATEUR_CAPACITE_MAX) {
                  setPlusDeDouze(false);
                  setParticipants(asNumber);
                } else {
                  setPlusDeDouze(true);
                  setParticipants(null);
                }
              }}
            />
          </fieldset>

          {variant !== 'compact' ? (
            <fieldset className="rounded-xl border border-[#d7e5f7] bg-white p-4">
              <legend className="px-1 text-sm font-semibold text-[#0b1f4d]">
                {SIMULATEUR_OPCO_TITRE}
              </legend>
              <div className="mt-3">
                <label htmlFor={`${reactId}-date-debut`} className="text-sm font-medium text-[#0b1f4d]">
                  Date de début de la formation
                </label>
                <input
                  id={`${reactId}-date-debut`}
                  type="date"
                  className="mt-2 min-h-11 w-full rounded-lg border border-[#0b1f4d] bg-white px-3 text-sm text-[#0b1f4d]"
                  value={dateDebutFormation}
                  onChange={(event) => setDateDebutFormation(event.target.value)}
                />
              </div>
              <div className="mt-3">
                <label htmlFor={`${reactId}-activite`} className="text-sm font-medium text-[#0b1f4d]">
                  Activité
                </label>
                <select
                  id={`${reactId}-activite`}
                  className="mt-2 min-h-11 w-full rounded-lg border border-[#0b1f4d] bg-white px-3 text-sm text-[#0b1f4d]"
                  value={activite ?? ''}
                  onChange={(event) => {
                    const next = event.target.value as SimulateurActivite | '';
                    setActivite(next === '' ? null : next);
                    if (!budgetOpcoDejaUtiliseAutorise(next === '' ? null : next)) {
                      setBudgetOpcoSaisie('0');
                    }
                  }}
                >
                  <option value="">Choisir une activité</option>
                  {SIMULATEUR_ACTIVITES.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mt-3">
                <label htmlFor={`${reactId}-effectif`} className="text-sm font-medium text-[#0b1f4d]">
                  Effectif de l’entreprise
                </label>
                <select
                  id={`${reactId}-effectif`}
                  className="mt-2 min-h-11 w-full rounded-lg border border-[#0b1f4d] bg-white px-3 text-sm text-[#0b1f4d]"
                  value={effectifEntreprise ?? ''}
                  onChange={(event) => {
                    const next = event.target.value as SimulateurEffectifEntreprise | '';
                    setEffectifEntreprise(next === '' ? null : next);
                  }}
                >
                  <option value="">Choisir une tranche</option>
                  {SIMULATEUR_EFFECTIFS_ENTREPRISE.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
              {budgetOpcoDejaUtiliseAutorise(activite) ? (
                <div className="mt-3">
                  <label htmlFor={`${reactId}-budget-opco`} className="text-sm font-medium text-[#0b1f4d]">
                    Budget OPCO déjà utilisé cette année (€ HT)
                  </label>
                  <input
                    id={`${reactId}-budget-opco`}
                    className={`${styles.manual} mt-1 min-h-11 w-full max-w-[12rem] rounded-lg border border-[#0b1f4d] px-3`}
                    inputMode="decimal"
                    value={budgetOpcoSaisie}
                    onChange={(event) => {
                      const value = event.target.value;
                      if (value === '' || /^\d+([.,]\d{0,2})?$/.test(value)) {
                        setBudgetOpcoSaisie(value === '' ? '0' : value);
                      }
                    }}
                  />
                </div>
              ) : null}
              {apldEtHorsBudgetAutorises(activite, effectifEntreprise).apld ? (
                <label className="mt-3 flex items-start gap-2 text-sm text-[#0b1f4d]">
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={apldR}
                    onChange={(event) => setApldR(event.target.checked)}
                  />
                  Accord APLD-R validé ou document unilatéral homologué
                </label>
              ) : null}
              {apldEtHorsBudgetAutorises(activite, effectifEntreprise).horsBudget ? (
                <div className="mt-3">
                  <label htmlFor={`${reactId}-hors-budget`} className="text-sm font-medium text-[#0b1f4d]">
                    Constructys a-t-il déjà accepté le hors budget transition numérique ?
                  </label>
                  <select
                    id={`${reactId}-hors-budget`}
                    className="mt-2 min-h-11 w-full rounded-lg border border-[#0b1f4d] bg-white px-3 text-sm text-[#0b1f4d]"
                    value={horsBudgetConstructys}
                    onChange={(event) =>
                      setHorsBudgetConstructys(event.target.value as 'inconnu' | 'oui' | 'non')
                    }
                  >
                    <option value="inconnu">Je ne sais pas — calcul dans le budget annuel</option>
                    <option value="non">Non</option>
                    <option value="oui">Oui, accord écrit Constructys</option>
                  </select>
                </div>
              ) : null}
              <p className="mt-3 text-xs leading-relaxed text-[#64748b]">{SIMULATEUR_OPCO_AIDE_SALARIES}</p>
            </fieldset>
          ) : null}
        </div>

        <div ref={resultRef} className={styles.resultSticky}>
          <ResultatPanel resultat={resultat} liveMessage={liveMessage} />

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
              <CtaDevis
                href={devisHref}
                onClick={() =>
                  sendGa4Event('simulateur_devis_click', {
                    page_path: window.location.pathname,
                  })
                }
              />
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

      {barreMobileVisible ? (
        <div className={styles.mobileBar} role="status" aria-live="polite">
          <p>
            <span>Tarif</span>
            <strong>
              {resultat.budgetDisponible
                ? montantCompact(resultat.budgetCentimes, '—')
                : resultat.statut === 'devis'
                  ? 'Sur devis'
                  : resultat.tarifParticipantCentimes != null
                    ? `${montantCompact(resultat.tarifParticipantCentimes, '—')} / pers.`
                    : '—'}
            </strong>
          </p>
          <p>
            <span>Aide estimée</span>
            <strong>
              {(resultat.aide.statut === 'estimee' ||
                resultat.aide.statut === 'a_confirmer_delegation') &&
              resultat.aide.aideCentimes != null
                ? montantCompact(resultat.aide.aideCentimes, '—')
                : '—'}
            </strong>
          </p>
          <p>
            <span>Reste à charge</span>
            <strong>
              {resultat.aide.resteAChargeAConfirmer
                ? 'À confirmer'
                : resultat.aide.statut === 'estimee'
                  ? montantCompact(resultat.aide.resteAChargeCentimes, '—')
                  : '—'}
            </strong>
          </p>
        </div>
      ) : null}

      {shareOpen ? (
        <ShareEstimateDialog
          open={shareOpen}
          resultat={resultat}
          onClose={() => setShareOpen(false)}
        />
      ) : null}
    </div>
  );
}
