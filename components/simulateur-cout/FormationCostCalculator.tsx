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
  SIMULATEUR_COMPLET_LIEN,
  SIMULATEUR_DISCLAIMER,
  SIMULATEUR_EXEMPLE,
  SIMULATEUR_FINANCEMENT_CTA,
  SIMULATEUR_FINANCEMENT_LIEN_AUTRE,
  SIMULATEUR_INTRO,
  SIMULATEUR_COUT_PATH,
  SIMULATEUR_OPCO_AIDE_SALARIES,
  SIMULATEUR_OPCO_CTA_RESULTAT,
  SIMULATEUR_OPCO_MENTION,
  SIMULATEUR_OPCO_TITRE,
  SIMULATEUR_RESTE_A_CONFIRMER,
  SIMULATEUR_RESULTAT_KICKER,
  SIMULATEUR_TVA,
} from '@/lib/simulateur-cout/copy';
import {
  consumeSimulateurPrefillSlug,
  SIMULATEUR_COUT_PREFILL_EVENT,
  type SimulateurCoutPrefillDetail,
} from '@/lib/simulateur-cout/prefill';
import { buildSimulateurDevisHref } from '@/lib/simulateur-cout/devis';
import { calculerCoutFormation } from '@/lib/simulateur-cout/engine';
import {
  formatEuroHtFromCentimes,
  formatEuroHtFromCentimesArrondis,
  libelleCollaborateur,
} from '@/lib/simulateur-cout/money';
import {
  apldAutorise,
  budgetOpcoDejaUtiliseAutorise,
  SIMULATEUR_ACTIVITES,
  SIMULATEUR_EFFECTIFS_ENTREPRISE,
} from '@/lib/simulateur-cout/opco-activite';
import { SIMULATEUR_PARTICIPANTS_MAX_SAISIE } from '@/lib/simulateur-cout/participants';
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
  compact = false,
}: {
  resultat: SimulateurResultat;
  liveMessage: string;
  compact?: boolean;
}) {
  const aideEstimee =
    (resultat.aide.statut === 'estimee' || resultat.aide.statut === 'a_confirmer_delegation') &&
    resultat.aide.aideCentimes != null;
  const montrerOpco =
    resultat.budgetDisponible &&
    resultat.activite != null &&
    resultat.effectifEntreprise != null;

  return (
    <div className={`${styles.result} ${compact ? styles.resultNavy : ''}`} aria-live="polite">
      <p className={styles.resultKicker}>
        {compact ? SIMULATEUR_RESULTAT_KICKER : 'Votre estimation'}
      </p>

      {resultat.budgetDisponible && resultat.budgetCentimes != null ? (
        <>
          <p className={styles.amount}>{formatEuroHtFromCentimes(resultat.budgetCentimes)}</p>
          <p className={styles.resultMeta}>
            {resultat.participants} {libelleCollaborateur(resultat.participants ?? 0)} ·{' '}
            {dureeLabel(resultat.dureeHeures)} · {resultat.dureeHeures} h
            {resultat.modalite === 'intra'
              ? ' · intra-entreprise'
              : resultat.modalite === 'collective'
                ? ' · session collective'
                : ''}
          </p>
          {resultat.tarifParticipantCentimes != null ? (
            <p className={styles.resultNote}>
              {formatEuroHtFromCentimes(resultat.tarifParticipantCentimes)} / participant
            </p>
          ) : null}
          {resultat.minimumFacturationApplique && resultat.minimumFacturationCentimes != null ? (
            <p className={styles.resultNote}>
              Minimum intra appliqué : {formatEuroHtFromCentimes(resultat.minimumFacturationCentimes)}
            </p>
          ) : null}
          {!compact && resultat.coutHoraireParParticipantCentimesArrondi != null ? (
            <p className={styles.resultNote}>
              {formatEuroHtFromCentimesArrondis(resultat.coutHoraireParParticipantCentimesArrondi)}{' '}
              par heure et par participant
            </p>
          ) : null}
        </>
      ) : (
        <>
          {resultat.statut === 'devis' || resultat.statut === 'sur_mesure' ? (
            <p className={styles.resultLead}>
              {resultat.message ??
                'Un devis personnalisé est nécessaire pour cet effectif ou cette organisation.'}
            </p>
          ) : (
            <>
              {resultat.tarifParticipantCentimes != null ? (
                <p className={styles.resultLead}>
                  Tarif par participant : {formatEuroHtFromCentimes(resultat.tarifParticipantCentimes)}
                </p>
              ) : null}
              <p className={styles.resultLead}>
                {resultat.dureeHeures == null
                  ? 'Sélectionnez une durée pour afficher le tarif.'
                  : (resultat.message ?? 'Complétez les choix pour afficher une estimation.')}
              </p>
            </>
          )}
        </>
      )}

      {resultat.budgetDisponible && resultat.message ? (
        <p className={styles.resultLead}>{resultat.message}</p>
      ) : null}

      {montrerOpco && aideEstimee ? (
        <div className={styles.opcoResult}>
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
            <details className={styles.recap}>
              <summary>Détail du calcul</summary>
              <p className={styles.resultNote}>{resultat.aide.formule}</p>
            </details>
          ) : null}
        </div>
      ) : null}

      {montrerOpco && !aideEstimee && resultat.aide.message ? (
        <div className={styles.opcoResult}>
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
        <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-[#081a3d]">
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

      {!compact && (resultat.budgetDisponible || resultat.programme) ? (
        <details className={styles.recap}>
          <summary>Récapitulatif détaillé</summary>
          <ul>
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
        <div className={`${styles.opcoMentions} ${compact ? styles.opcoMentionsNavy : ''}`}>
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
  const exempleInitial = variant === 'compact' && initialProgramme == null;

  const [dureeHeures, setDureeHeures] = useState<SimulateurDureeHeures | null>(
    initialProgramme?.dureeHeures ?? (exempleInitial ? 7 : null),
  );
  const [programmeId, setProgrammeId] = useState<string | null>(initialProgramme?.id ?? null);
  const [participants, setParticipants] = useState<number | null>(exempleInitial ? 8 : null);
  const [plusDeDouze, setPlusDeDouze] = useState(false);
  const [participantsSaisie, setParticipantsSaisie] = useState('');
  const [modalite, setModalite] = useState<SimulateurModalite | null>(
    exempleInitial ? 'intra' : null,
  );
  const [exempleActif, setExempleActif] = useState(exempleInitial);
  const [activite, setActivite] = useState<SimulateurActivite | null>(null);
  const [effectifEntreprise, setEffectifEntreprise] =
    useState<SimulateurEffectifEntreprise | null>(null);
  const [budgetOpcoSaisie, setBudgetOpcoSaisie] = useState('0');
  const [dateDebutFormation, setDateDebutFormation] = useState('2027-01-15');
  const [apldR, setApldR] = useState(false);
  const [opcoOpen, setOpcoOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [simulateurActif, setSimulateurActif] = useState(false);
  const [resultatVisible, setResultatVisible] = useState(false);
  const openedRef = useRef(false);
  const interactedRef = useRef(false);
  const lastEstimateKeyRef = useRef<string>('');
  const exempleActifRef = useRef(exempleActif);
  const shellRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  exempleActifRef.current = exempleActif;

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
  const participantsAffiches =
    participantsSaisie !== ''
      ? participantsSaisie
      : participants != null
        ? String(participants)
        : '';
  const participantsNombreCourant = (() => {
    if (participants != null) return participants;
    const parsed = Number(participantsSaisie);
    return Number.isInteger(parsed) ? parsed : null;
  })();

  const resultat = calculerCoutFormation(programmes, {
    programmeId,
    dureeHeures,
    participants: participantsValue === '' ? null : participantsValue,
    modalite,
    attenteSaisieParticipants,
    activite: opcoOpen ? activite : null,
    effectifEntreprise: opcoOpen ? effectifEntreprise : null,
    budgetOpcoDejaUtiliseHt:
      opcoOpen && budgetOpcoDejaUtiliseAutorise(activite) ? budgetOpcoSaisie : 0,
    dateDebutFormation,
    apldR,
    opcoRegles,
    opcoReglage,
  });

  useEffect(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    sendGa4Event('simulateur_open', { variant, page_path: window.location.pathname });
  }, [variant]);

  useEffect(() => {
    if (variant !== 'compact') return;

    function appliquerSlug(slug: string | null) {
      if (!slug) return;
      const next = programmes.find((item) => item.slug === slug) ?? null;
      if (!next) return;
      appliquerProgramme(next, !exempleActifRef.current);
    }

    appliquerSlug(consumeSimulateurPrefillSlug());

    function onPrefill(event: Event) {
      const detail = (event as CustomEvent<SimulateurCoutPrefillDetail>).detail;
      consumeSimulateurPrefillSlug();
      appliquerSlug(detail?.slug ?? null);
    }

    window.addEventListener(SIMULATEUR_COUT_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(SIMULATEUR_COUT_PREFILL_EVENT, onPrefill);
  }, [programmes, variant]);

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
  const usageEnCours = dureeHeures != null || participants != null || plusDeDouze || modalite != null;
  const barreMobileVisible =
    variant !== 'compact' && simulateurActif && usageEnCours && !resultatVisible;
  const opcoPanelId = `${reactId}-opco-panel`;

  function marquerInteraction() {
    setExempleActif(false);
    if (interactedRef.current) return;
    interactedRef.current = true;
    sendGa4Event('simulateur_interaction', {
      variant,
      page_path: window.location.pathname,
    });
  }

  function appliquerProgramme(next: SimulateurProgramme | null, conserverParametres: boolean) {
    if (!next) {
      setProgrammeId(null);
      return;
    }
    setProgrammeId(next.id);
    setDureeHeures(next.dureeHeures);
    setExempleActif(false);
    if (!conserverParametres) {
      setParticipants(null);
      setParticipantsSaisie('');
      setPlusDeDouze(false);
      setModalite(null);
    }
  }

  function choisirFormat(heures: SimulateurDureeHeures) {
    marquerInteraction();
    setDureeHeures(heures);
    const current = programmes.find((item) => item.id === programmeId) ?? null;
    if (current && current.dureeHeures !== heures) {
      setProgrammeId(null);
    }
  }

  function choisirProgramme(id: string) {
    marquerInteraction();
    if (!id) {
      setProgrammeId(null);
      return;
    }
    const next = programmes.find((item) => item.id === id) ?? null;
    appliquerProgramme(next, true);
  }

  function appliquerParticipantsSaisie(value: string) {
    marquerInteraction();
    if (value !== '' && !/^\d+$/.test(value)) return;
    setParticipantsSaisie(value);
    if (value === '') {
      setParticipants(null);
      setPlusDeDouze(false);
      return;
    }
    const asNumber = Number(value);
    if (Number.isInteger(asNumber) && asNumber >= 1 && asNumber <= SIMULATEUR_CAPACITE_MAX) {
      setPlusDeDouze(false);
      setParticipants(asNumber);
      return;
    }
    setPlusDeDouze(true);
    setParticipants(null);
  }

  function incrementerParticipants(delta: number) {
    const base = participantsNombreCourant;
    if (base == null) {
      if (delta > 0) appliquerParticipantsSaisie('1');
      return;
    }
    const next = Math.min(
      SIMULATEUR_PARTICIPANTS_MAX_SAISIE,
      Math.max(1, base + delta),
    );
    appliquerParticipantsSaisie(String(next));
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
    if (resultat.dureeHeures == null) {
      return 'Sélectionnez une durée pour afficher le tarif.';
    }
    return resultat.message ?? 'Estimation en attente de vos choix.';
  })();

  const devisHref =
    resultat.participants != null || resultat.dureeHeures != null
      ? buildSimulateurDevisHref(resultat)
      : LINKS.contact;

  const compact = variant === 'compact';

  return (
    <div ref={shellRef} className={`${styles.shell} ${compact ? styles.shellFlush : ''}`}>
      {showTitle ? (
        variant !== 'fiche' ? (
          <div className={styles.header}>
            <Heading className={`${styles.title} font-display`}>
              Estimez le coût de votre formation IA BTP
            </Heading>
            <p className={styles.subtitle}>{SIMULATEUR_INTRO}</p>
          </div>
        ) : (
          <div className={styles.header}>
            <Heading className={`${styles.title} font-display`}>
              Estimez le coût de cette formation
            </Heading>
            <p className={styles.subtitle}>{SIMULATEUR_INTRO}</p>
          </div>
        )
      ) : null}

      {compact && exempleActif ? (
        <p className={styles.exemple} role="status">
          {SIMULATEUR_EXEMPLE}
        </p>
      ) : null}

      <div className={`${styles.layout} ${styles.layoutSplit}`}>
        <div className={styles.config}>
          {compact && !hideProgrammeSelect ? (
            <div className={styles.field}>
              <label htmlFor={`${reactId}-programme`} className={styles.label}>
                Formation (facultatif)
              </label>
              <select
                id={`${reactId}-programme`}
                className={styles.control}
                value={programmeId ?? ''}
                onChange={(event) => choisirProgramme(event.target.value)}
              >
                <option value="">Sans programme — tarif du format</option>
                {programmes.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.titre} · {item.dureeHeures} h ·{' '}
                    {formatEuroHtFromCentimes(tarifCentimesParticipantPourDuree(item.dureeHeures))} / participant
                  </option>
                ))}
              </select>
              {selected ? (
                <p className={styles.programLink}>
                  <Link href={selected.ficheHref} className={OFC_LINK}>
                    Consulter le programme
                  </Link>
                </p>
              ) : null}
            </div>
          ) : null}

          {!hideDuree ? (
            <fieldset>
              <legend className={styles.legend}>Durée</legend>
              <div className={`${styles.segment} ${styles.segment3}`}>
                {formatsDisponibles.map((format) => {
                  const selectedFormat = dureeHeures === format.heures;
                  return (
                    <button
                      key={format.heures}
                      type="button"
                      className={`${styles.segBtn} ${selectedFormat ? styles.segBtnSelected : ''}`}
                      aria-pressed={selectedFormat}
                      onClick={() => choisirFormat(format.heures)}
                    >
                      {compact ? format.detail : `${format.detail} · ${format.label}`}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ) : null}

          <div className={!hideProgrammeSelect && !compact ? styles.rowSplit : undefined}>
            {!hideProgrammeSelect && !compact ? (
              <div className={styles.field}>
                <label htmlFor={`${reactId}-programme`} className={styles.label}>
                  Formation (facultatif)
                </label>
                <select
                  id={`${reactId}-programme`}
                  className={styles.control}
                  value={programmeId ?? ''}
                  onChange={(event) => choisirProgramme(event.target.value)}
                  disabled={dureeHeures == null}
                >
                  <option value="">
                    {dureeHeures == null ? 'Choisissez d’abord une durée' : 'Sans programme — tarif du format'}
                  </option>
                  {programmesCompatibles.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.titre} · {item.dureeHeures} h ·{' '}
                      {formatEuroHtFromCentimes(tarifCentimesParticipantPourDuree(item.dureeHeures))} / participant
                    </option>
                  ))}
                </select>
                {selected ? (
                  <p className={styles.programLink}>
                    <Link href={selected.ficheHref} className={OFC_LINK}>
                      Consulter le programme
                    </Link>
                  </p>
                ) : null}
              </div>
            ) : selected && !compact ? (
              <p className={styles.programLink}>
                <Link href={selected.ficheHref} className={OFC_LINK}>
                  Consulter le programme
                </Link>
              </p>
            ) : null}

            <fieldset className={styles.field}>
              <legend className={styles.legend}>Modalité</legend>
              <div className={`${styles.segment} ${styles.segment2}`}>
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
                      className={`${styles.segBtn} ${selectedModalite ? styles.segBtnSelected : ''}`}
                      aria-pressed={selectedModalite}
                      onClick={() => {
                        marquerInteraction();
                        setModalite(item.id);
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <div>
            <div className={styles.participantsRow}>
              <label htmlFor={`${reactId}-participants`} className={styles.participantsLabel}>
                Nombre de participants
              </label>
              <div className={styles.stepper}>
                <button
                  type="button"
                  className={styles.stepBtn}
                  aria-label="Diminuer le nombre de participants"
                  disabled={participantsNombreCourant == null || participantsNombreCourant <= 1}
                  onClick={() => incrementerParticipants(-1)}
                >
                  −
                </button>
                <input
                  id={`${reactId}-participants`}
                  className={styles.stepInput}
                  inputMode="numeric"
                  autoComplete="off"
                  aria-label="Nombre de participants"
                  placeholder="—"
                  value={participantsAffiches}
                  onChange={(event) => appliquerParticipantsSaisie(event.target.value)}
                />
                <button
                  type="button"
                  className={styles.stepBtn}
                  aria-label="Augmenter le nombre de participants"
                  disabled={
                    participantsNombreCourant != null &&
                    participantsNombreCourant >= SIMULATEUR_PARTICIPANTS_MAX_SAISIE
                  }
                  onClick={() => incrementerParticipants(1)}
                >
                  +
                </button>
              </div>
            </div>
            {selected ? (
              <p className={styles.hint}>
                Groupe habituel de {selected.effectifMin} à {selected.effectifMax} participants
              </p>
            ) : null}
            {participantsNombreCourant != null && participantsNombreCourant > SIMULATEUR_CAPACITE_MAX ? (
              <p className={styles.hint}>
                Au-delà de {SIMULATEUR_CAPACITE_MAX} participants, le budget se précise sur devis.
              </p>
            ) : null}
          </div>

          <div>
              {!compact ? (
              <button
                type="button"
                className={styles.opcoToggle}
                aria-expanded={opcoOpen}
                aria-controls={opcoPanelId}
                onClick={() => {
                  setOpcoOpen((open) => {
                    const next = !open;
                    if (next) {
                      sendGa4Event('simulateur_opco_open', {
                        variant,
                        page_path: window.location.pathname,
                      });
                    }
                    return next;
                  });
                }}
              >
                <span>{SIMULATEUR_OPCO_TITRE}</span>
                <span className={styles.opcoChevron} aria-hidden="true" />
              </button>
              ) : null}
              <div id={opcoPanelId} className={styles.opcoPanel} hidden={!opcoOpen}>
                {compact ? (
                  <p className={styles.legend}>{SIMULATEUR_OPCO_TITRE}</p>
                ) : null}
                <div className={styles.opcoGrid}>
                  <div>
                    <label htmlFor={`${reactId}-date-debut`} className={styles.label}>
                      Date de début de la formation
                    </label>
                    <input
                      id={`${reactId}-date-debut`}
                      type="date"
                      className={styles.control}
                      value={dateDebutFormation}
                      onChange={(event) => setDateDebutFormation(event.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor={`${reactId}-activite`} className={styles.label}>
                      Activité
                    </label>
                    <select
                      id={`${reactId}-activite`}
                      className={styles.control}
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
                  <div>
                    <label htmlFor={`${reactId}-effectif`} className={styles.label}>
                      Effectif de l’entreprise
                    </label>
                    <select
                      id={`${reactId}-effectif`}
                      className={styles.control}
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
                    <div>
                      <label htmlFor={`${reactId}-budget-opco`} className={styles.label}>
                        Budget OPCO déjà utilisé cette année (€ HT)
                      </label>
                      <input
                        id={`${reactId}-budget-opco`}
                        className={styles.control}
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
                </div>
                {apldAutorise(activite, effectifEntreprise) ? (
                  <label className={styles.opcoCheck}>
                    <input
                      type="checkbox"
                      className="mt-0.5"
                      checked={apldR}
                      onChange={(event) => setApldR(event.target.checked)}
                    />
                    Accord APLD-R validé ou document unilatéral homologué
                  </label>
                ) : null}
                <p className={styles.opcoNote}>{SIMULATEUR_OPCO_AIDE_SALARIES}</p>
              </div>
            </div>
        </div>

        <div ref={resultRef} className={styles.resultSticky}>
          <ResultatPanel resultat={resultat} liveMessage={liveMessage} compact={compact} />

          <p className={styles.disclaimer}>{SIMULATEUR_DISCLAIMER}</p>

          <div className={styles.actions}>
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
            {compact ? (
              <>
                <button
                  type="button"
                  className={styles.shareBtn}
                  aria-expanded={opcoOpen}
                  aria-controls={opcoPanelId}
                  onClick={() => {
                    setOpcoOpen((open) => {
                      const next = !open;
                      if (next) {
                        sendGa4Event('simulateur_opco_open', {
                          variant,
                          page_path: window.location.pathname,
                        });
                      }
                      return next;
                    });
                  }}
                >
                  {SIMULATEUR_OPCO_CTA_RESULTAT}
                </button>
                <p className={styles.compactLinks}>
                  <Link href={SIMULATEUR_COUT_PATH} className={OFC_LINK}>
                    {SIMULATEUR_COMPLET_LIEN}
                  </Link>
                  {' · '}
                  <Link href={LINKS.financement} className={OFC_LINK}>
                    Financement OPCO
                  </Link>
                  {' · '}
                  <Link href={LINKS.simulateurRoiFormationIaBtp} className={OFC_LINK}>
                    Simulateur ROI
                  </Link>
                </p>
              </>
            ) : null}
            {variant !== 'compact' ? (
              <div className={styles.secondaryRow}>
                <button
                  type="button"
                  className={styles.shareBtn}
                  onClick={() => {
                    setShareOpen(true);
                    sendGa4Event('simulateur_share_click', {
                      page_path: window.location.pathname,
                    });
                  }}
                >
                  Transmettre à ma direction
                </button>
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
              </div>
            ) : null}
            {variant === 'fiche' ? (
              <p>
                <Link href={SIMULATEUR_COUT_PATH} className={OFC_LINK}>
                  Ouvrir le simulateur de tarif
                </Link>
              </p>
            ) : null}
            {resultat.plusDeCapaciteMax ? (
              <p className="text-sm text-[#081a3d]">
                Organiser une formation pour mes équipes : le devis précisera le budget.
              </p>
            ) : null}
          </div>
        </div>
      </div>

      {variant !== 'compact' ? (
        <div className={styles.footer}>
          <p>{SIMULATEUR_TVA}</p>
          <Link href={LINKS.financement} className={OFC_LINK}>
            {SIMULATEUR_FINANCEMENT_CTA}
          </Link>
        </div>
      ) : (
        <p className={`${styles.disclaimer} mt-3`}>{SIMULATEUR_TVA}</p>
      )}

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
