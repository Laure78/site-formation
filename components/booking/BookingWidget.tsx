'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PHOTOS } from '@/lib/photos';
import { LINKS } from '@/lib/internal-links';
import { BOOKING_HEADCOUNT, BOOKING_TOPICS, topicFromSrc, type BookingTopic } from '@/lib/booking/topics';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { SITE_RDV_DUREE_MINUTES, SITE_RDV_MODE_LABEL } from '@/lib/site-config';

type Slot = { startAt: string; endAt: string; label: string };
type Day = { date: string; slots: Slot[] };
type AvailabilityResponse = {
  ok: boolean;
  ready: boolean;
  reason?: string;
  timezone: string;
  durationMinutes: number;
  days: Day[];
};

type Step = 'date' | 'time' | 'need' | 'form';

const WEEKDAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

function parisTodayKey(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Paris',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function monthLabel(year: number, month: number): string {
  return new Date(Date.UTC(year, month, 1)).toLocaleDateString('fr-FR', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function buildMonthCells(year: number, month: number): (string | null)[] {
  const first = new Date(Date.UTC(year, month, 1));
  const jsDay = first.getUTCDay();
  const mondayIndex = jsDay === 0 ? 6 : jsDay - 1;
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const cells: (string | null)[] = Array.from({ length: mondayIndex }, () => null);
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(`${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

function formatLongDate(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function weekdayLabel(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString('fr-FR', {
    weekday: 'long',
    timeZone: 'UTC',
  });
}

export type BookingWidgetProps = {
  src?: string;
  presetStartAt?: string;
  compact?: boolean;
  preview?: boolean;
  mode?: 'book' | 'reschedule';
  onConfirmed?: (token: string) => void;
  onReschedule?: (startAt: string, endAt: string) => Promise<void> | void;
};

export function BookingWidget({
  src,
  presetStartAt,
  compact = false,
  preview = false,
  mode = 'book',
  onConfirmed,
  onReschedule,
}: BookingWidgetProps) {
  const router = useRouter();
  const today = parisTodayKey();
  const initial = today.split('-').map(Number);
  const [year, setYear] = useState(initial[0] ?? 2026);
  const [month, setMonth] = useState((initial[1] ?? 1) - 1);
  const [data, setData] = useState<AvailabilityResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [topic, setTopic] = useState<BookingTopic>(topicFromSrc(src));
  const [step, setStep] = useState<Step>('date');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [idempotencyKey] = useState(() =>
    typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
  );

  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [entreprise, setEntreprise] = useState('');
  const [fonction, setFonction] = useState('');
  const [telephone, setTelephone] = useState('');
  const [typeRdv, setTypeRdv] = useState<'visio' | 'telephone'>('visio');
  const [ville, setVille] = useState('');
  const [personnes, setPersonnes] = useState('');
  const [notes, setNotes] = useState('');
  const [website, setWebsite] = useState('');
  const [layoutMode, setLayoutMode] = useState<'css' | 'mobile' | 'desktop'>('css');

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const apply = () => setLayoutMode(mq.matches ? 'desktop' : 'mobile');
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const previewQuery = preview ? '?preview=1' : '';
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25000);
    fetch(`/api/booking/availability${previewQuery}`, { signal: controller.signal })
      .then((r) => r.json())
      .then((json: AvailabilityResponse) => {
        if (cancelled) return;
        setData(json);
        if (presetStartAt) {
          const day = json.days.find((d) => d.slots.some((s) => s.startAt === presetStartAt));
          const slot = day?.slots.find((s) => s.startAt === presetStartAt);
          if (day && slot) {
            setSelectedDate(day.date);
            setSelectedSlot(slot);
            const [y, m] = day.date.split('-').map(Number);
            if (y && m) {
              setYear(y);
              setMonth(m - 1);
            }
            setStep(mode === 'reschedule' ? 'time' : 'need');
          }
        }
      })
      .catch(() => {
        if (!cancelled) {
          setData({
            ok: false,
            ready: false,
            reason: "Les disponibilités n'ont pas pu être chargées.",
            timezone: 'Europe/Paris',
            durationMinutes: SITE_RDV_DUREE_MINUTES,
            days: [],
          });
        }
      })
      .finally(() => {
        window.clearTimeout(timeout);
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [presetStartAt, preview, mode]);

  const daysByDate = useMemo(() => {
    const map = new Map<string, Day>();
    for (const d of data?.days ?? []) map.set(d.date, d);
    return map;
  }, [data]);

  const cells = buildMonthCells(year, month);
  const selectedDaySlots = selectedDate ? daysByDate.get(selectedDate)?.slots ?? [] : [];
  const durationMinutes = data?.durationMinutes ?? SITE_RDV_DUREE_MINUTES;

  const goMonth = (delta: number) => {
    const d = new Date(Date.UTC(year, month + delta, 1));
    setYear(d.getUTCFullYear());
    setMonth(d.getUTCMonth());
  };

  const confirm = async () => {
    if (!selectedSlot) return;
    if (preview) {
      setError("Aperçu local : aucune réservation réelle n'est créée tant que Google Agenda n'est pas connecté.");
      return;
    }
    if (mode === 'reschedule') {
      setSubmitting(true);
      setError(null);
      try {
        await onReschedule?.(selectedSlot.startAt, selectedSlot.endAt);
      } catch {
        setError('La modification a échoué. Merci de réessayer.');
      } finally {
        setSubmitting(false);
      }
      return;
    }
    if (typeRdv === 'telephone' && !telephone.trim()) {
      setError('Merci d’indiquer un numéro de téléphone pour un rendez-vous par téléphone.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/booking/reserve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          startAt: selectedSlot.startAt,
          endAt: selectedSlot.endAt,
          prenom,
          nom,
          email,
          entreprise,
          fonction,
          telephone,
          typeRdv,
          ville,
          personnes,
          topic,
          notes,
          website,
          sourcePage: src || (typeof window !== 'undefined' ? window.location.pathname : ''),
          idempotencyKey,
        }),
      });
      const json = (await res.json()) as { ok: boolean; error?: string; manageToken?: string };
      if (!json.ok || !json.manageToken) {
        setError(json.error || 'La réservation a échoué.');
        return;
      }
      if (onConfirmed) onConfirmed(json.manageToken);
      else router.push(`/merci-rdv?t=${encodeURIComponent(json.manageToken)}`);
    } catch {
      setError('La réservation a échoué. Merci de réessayer.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600" aria-busy="true">
        Chargement des disponibilités…
      </div>
    );
  }

  if (!data?.ready) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <p className="font-semibold text-slate-900">Réservation en ligne indisponible pour le moment</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {data?.reason ||
            "Les disponibilités n'ont pas pu être vérifiées. Aucun créneau n'est proposé tant que l'agenda n'est pas consultable."}
        </p>
        <p className="mt-4 text-sm">
          <Link href={LINKS.contact} className={OFC_LINK}>
            Nous écrire
          </Link>
          {' · '}
          <a href="mailto:contact@laureolivie.fr" className={OFC_LINK}>
            contact@laureolivie.fr
          </a>
        </p>
      </div>
    );
  }

  const summary = selectedSlot && selectedDate && (
    <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm text-slate-700">
      <p className="font-semibold text-slate-900">Créneau sélectionné</p>
      <dl className="mt-2 space-y-1">
        <div>
          <dt className="inline text-slate-500">Jour : </dt>
          <dd className="inline capitalize">{weekdayLabel(selectedDate)}</dd>
        </div>
        <div>
          <dt className="inline text-slate-500">Date : </dt>
          <dd className="inline capitalize">{formatLongDate(selectedDate)}</dd>
        </div>
        <div>
          <dt className="inline text-slate-500">Heure : </dt>
          <dd className="inline">{selectedSlot.label} (heure de Paris)</dd>
        </div>
        <div>
          <dt className="inline text-slate-500">Durée : </dt>
          <dd className="inline">{durationMinutes} minutes</dd>
        </div>
        <div>
          <dt className="inline text-slate-500">Lieu : </dt>
          <dd className="inline">{typeRdv === 'telephone' ? 'Téléphone' : 'Visio Google Meet'}</dd>
        </div>
        {mode === 'book' ? (
          <div>
            <dt className="inline text-slate-500">Sujet : </dt>
            <dd className="inline">{BOOKING_TOPICS.find((t) => t.value === topic)?.label}</dd>
          </div>
        ) : null}
      </dl>
    </div>
  );

  const calendar = (
    <div>
      <div className="mb-3 flex items-center justify-between gap-2">
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100"
          onClick={() => goMonth(-1)}
          aria-label="Mois précédent"
        >
          ‹
        </button>
        <p className="font-display text-base font-semibold capitalize text-slate-900">{monthLabel(year, month)}</p>
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100"
          onClick={() => goMonth(1)}
          aria-label="Mois suivant"
        >
          ›
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-slate-500">
        {WEEKDAYS.map((d) => (
          <div key={d} className="py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((dateKey, idx) => {
          if (!dateKey) return <div key={`e-${idx}`} />;
          const day = daysByDate.get(dateKey);
          const available = Boolean(day?.slots.length);
          const past = dateKey < today;
          const selected = selectedDate === dateKey;
          const isToday = dateKey === today;
          return (
            <button
              key={dateKey}
              type="button"
              disabled={!available || past}
              aria-pressed={selected}
              aria-label={`${formatLongDate(dateKey)}${available && !past ? ', disponible' : ', indisponible'}`}
              onClick={() => {
                setSelectedDate(dateKey);
                setSelectedSlot(null);
                setStep('time');
              }}
              className={`min-h-11 rounded-lg text-sm font-medium transition-colors ${
                selected
                  ? 'bg-[#377CF3] text-white'
                  : available && !past
                    ? 'bg-[#EFF6FF] text-[#1d4ed8] hover:bg-[#dbeafe]'
                    : 'cursor-not-allowed text-slate-300'
              } ${isToday && !selected ? 'ring-1 ring-[#377CF3]' : ''}`}
            >
              {Number(dateKey.slice(-2))}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-slate-500">Fuseau horaire : Europe/Paris</p>
    </div>
  );

  const times = (
    <div>
      <p className="text-sm font-semibold text-slate-900">Horaires disponibles</p>
      {selectedDate ? (
        <p className="mt-1 text-sm capitalize text-slate-600">{formatLongDate(selectedDate)}</p>
      ) : (
        <p className="mt-1 text-sm text-slate-500">Choisissez d&apos;abord une date.</p>
      )}
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
        {selectedDaySlots.map((slot) => (
          <button
            key={slot.startAt}
            type="button"
            aria-pressed={selectedSlot?.startAt === slot.startAt}
            onClick={() => setSelectedSlot(slot)}
            className={`min-h-11 rounded-lg border px-3 text-sm font-semibold ${
              selectedSlot?.startAt === slot.startAt
                ? 'border-[#377CF3] bg-[#377CF3] text-white'
                : 'border-slate-200 bg-white text-slate-800 hover:border-[#377CF3]'
            }`}
          >
            {slot.label}
          </button>
        ))}
      </div>
      {selectedDate && selectedDaySlots.length === 0 && (
        <p className="mt-3 text-sm text-slate-500">Aucun créneau ce jour-là.</p>
      )}
      {selectedSlot && (
        <button
          type="button"
          className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-[8px] bg-[#377CF3] px-4 text-sm font-semibold text-white"
          onClick={() => {
            if (mode === 'reschedule') void confirm();
            else setStep('need');
          }}
        >
          {mode === 'reschedule' ? (submitting ? 'Modification…' : 'Confirmer le nouveau créneau') : 'Continuer'}
        </button>
      )}
      {selectedDate ? (
        <button
          type="button"
          className="mt-2 inline-flex min-h-11 w-full items-center justify-center rounded-[8px] border border-slate-200 px-4 text-sm font-semibold text-slate-800"
          onClick={() => {
            setSelectedSlot(null);
            setStep('date');
          }}
        >
          Changer de date
        </button>
      ) : null}
    </div>
  );

  const need = (
    <div>
      <p className="text-sm font-semibold text-slate-900">Quel est votre projet ?</p>
      <div className="mt-3 grid gap-2">
        {BOOKING_TOPICS.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setTopic(item.value)}
            className={`min-h-11 rounded-lg border px-3 py-2 text-left text-sm ${
              topic === item.value
                ? 'border-[#377CF3] bg-[#EFF6FF] font-semibold text-slate-900'
                : 'border-slate-200 bg-white text-slate-700'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-[8px] bg-[#377CF3] px-4 text-sm font-semibold text-white"
        onClick={() => setStep('form')}
      >
        Continuer
      </button>
    </div>
  );

  const form = (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        void confirm();
      }}
    >
      {summary}
      {preview ? (
        <p className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm text-slate-700">
          Aperçu local de l&apos;agenda. Aucune réservation réelle n&apos;est enregistrée.
        </p>
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm">
          Prénom
          <input required maxLength={80} value={prenom} onChange={(e) => setPrenom(e.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-slate-200 px-3" />
        </label>
        <label className="text-sm">
          Nom
          <input required maxLength={80} value={nom} onChange={(e) => setNom(e.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-slate-200 px-3" />
        </label>
      </div>
      <label className="block text-sm">
        Adresse email
        <input required type="email" maxLength={160} value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-slate-200 px-3" />
      </label>
      <label className="block text-sm">
        Entreprise ou organisation
        <input required maxLength={160} value={entreprise} onChange={(e) => setEntreprise(e.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-slate-200 px-3" />
      </label>
      <label className="block text-sm">
        Fonction (facultatif)
        <input maxLength={80} value={fonction} onChange={(e) => setFonction(e.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-slate-200 px-3" />
      </label>
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium text-slate-900">Mode du rendez-vous</legend>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={typeRdv === 'visio'}
            onClick={() => setTypeRdv('visio')}
            className={`min-h-11 rounded-lg border px-3 text-sm font-semibold ${
              typeRdv === 'visio'
                ? 'border-[#377CF3] bg-[#377CF3] text-white'
                : 'border-slate-200 bg-white text-slate-800'
            }`}
          >
            Visio
          </button>
          <button
            type="button"
            aria-pressed={typeRdv === 'telephone'}
            onClick={() => setTypeRdv('telephone')}
            className={`min-h-11 rounded-lg border px-3 text-sm font-semibold ${
              typeRdv === 'telephone'
                ? 'border-[#377CF3] bg-[#377CF3] text-white'
                : 'border-slate-200 bg-white text-slate-800'
            }`}
          >
            Téléphone
          </button>
        </div>
      </fieldset>
      <label className="block text-sm">
        Téléphone {typeRdv === 'telephone' ? '(obligatoire)' : '(facultatif)'}
        <input
          required={typeRdv === 'telephone'}
          maxLength={30}
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
          className="mt-1 min-h-11 w-full rounded-lg border border-slate-200 px-3"
        />
      </label>
      <label className="block text-sm">
        Ville (facultatif)
        <input maxLength={80} value={ville} onChange={(e) => setVille(e.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-slate-200 px-3" />
      </label>
      <label className="block text-sm">
        Nombre de personnes à former (facultatif)
        <select value={personnes} onChange={(e) => setPersonnes(e.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-slate-200 px-3">
          <option value="">Non renseigné</option>
          {BOOKING_HEADCOUNT.map((h) => (
            <option key={h.value} value={h.value}>
              {h.label}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        Précisions sur le projet (facultatif)
        <textarea maxLength={1200} value={notes} onChange={(e) => setNotes(e.target.value)} className="mt-1 min-h-24 w-full rounded-lg border border-slate-200 px-3 py-2" />
      </label>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>
          Site web
          <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>
      <p className="text-xs leading-relaxed text-slate-500">
        Merci de ne transmettre aucun document confidentiel ni aucune donnée sensible dans ce formulaire.
        Vos données servent uniquement à organiser l&apos;échange.{' '}
        <Link href={LINKS.politiqueConfidentialite} className={OFC_LINK}>
          Politique de confidentialité
        </Link>
        . Aucune inscription à une newsletter.
      </p>
      {error && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-[8px] bg-[#377CF3] px-4 text-base font-semibold text-white disabled:opacity-60"
      >
        {submitting ? 'Confirmation…' : 'Confirmer mon rendez-vous'}
      </button>
      <button
        type="button"
        className="inline-flex min-h-11 w-full items-center justify-center rounded-[8px] border border-slate-200 px-4 text-sm font-semibold text-slate-800"
        onClick={() => setStep('time')}
      >
        Modifier mon créneau
      </button>
    </form>
  );

  const showMobile = layoutMode !== 'desktop';
  const showDesktop = layoutMode !== 'mobile';

  return (
    <div className={`relative overflow-x-hidden rounded-2xl border border-slate-200 bg-white ${compact ? 'p-3' : 'p-4 sm:p-5'}`}>
      {showMobile ? (
      <div className={layoutMode === 'css' ? 'lg:hidden' : undefined}>
        <ol className="mb-4 flex gap-2 text-xs text-slate-500">
          {(mode === 'reschedule' ? (['date', 'time'] as Step[]) : (['date', 'time', 'need', 'form'] as Step[])).map((s, i) => (
            <li key={s} className={step === s ? 'font-semibold text-[#377CF3]' : ''}>
              {i + 1}. {s === 'date' ? 'Date' : s === 'time' ? 'Heure' : s === 'need' ? 'Besoin' : 'Confirmation'}
            </li>
          ))}
        </ol>
        {step !== 'date' && (
          <button type="button" className="mb-3 text-sm font-medium text-[#377CF3]" onClick={() => setStep(step === 'form' ? 'need' : step === 'need' ? 'time' : 'date')}>
            Retour
          </button>
        )}
        {summary && step !== 'form' ? <div className="mb-4">{summary}</div> : null}
        {step === 'date' && calendar}
        {step === 'time' && times}
        {step === 'need' && need}
        {step === 'form' && form}
      </div>
      ) : null}

      {showDesktop ? (
      <div className={layoutMode === 'css' ? 'hidden lg:block' : undefined}>
        {mode === 'book' && (step === 'need' || step === 'form') ? (
          <div className="mx-auto max-w-2xl">
            <button type="button" className="mb-4 text-sm font-medium text-[#377CF3]" onClick={() => setStep(step === 'form' ? 'need' : 'time')}>
              Retour
            </button>
            {step === 'need' ? need : form}
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            <aside className="border-r border-slate-100 pr-4">
              <Image
                src={PHOTOS.portraitPro2026.src}
                alt={PHOTOS.portraitPro2026.alt}
                width={88}
                height={88}
                className="h-[88px] w-[88px] rounded-full object-cover"
              />
              <p className="mt-3 font-display text-lg font-bold text-slate-900">Laure Olivié</p>
              <p className="text-sm text-slate-600">Formatrice IA spécialisée BTP</p>
              <p className="mt-4 text-sm font-semibold text-slate-900">Rendez-vous découverte</p>
              <ul className="mt-2 space-y-1 text-sm text-slate-600">
                <li>Durée : {durationMinutes} minutes</li>
                <li>Mode : {SITE_RDV_MODE_LABEL}</li>
                <li>Tarif : gratuit</li>
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Nous échangeons sur vos besoins, vos documents métier et les usages de l&apos;IA adaptés à votre
                entreprise.
              </p>
              {summary ? <div className="mt-4">{summary}</div> : null}
            </aside>
            <div>{calendar}</div>
            <div>{times}</div>
          </div>
        )}
      </div>
      ) : null}
    </div>
  );
}
