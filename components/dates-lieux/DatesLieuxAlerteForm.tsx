'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { submitContactFormAction } from '@/app/actions/contact';
import { CONTACT_FORM_RGPD_NOTICE, CONTACT_FORM_SUCCESS } from '@/lib/contact-page-config';
import { LINKS } from '@/lib/internal-links';
import { OFC_CTA_PRIMARY } from '@/lib/ofc-interaction-classes';
import { trackContactFormSuccess } from '@/lib/ga4-analytics';

type Option = { slug: string; title: string };

export function DatesLieuxAlerteForm({ formationOptions }: { formationOptions: Option[] }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const formationSlug = String(fd.get('formationSlug') ?? '');
    const selected = formationOptions.find((f) => f.slug === formationSlug);
    const formationTitle = selected?.title ?? '';
    const email = String(fd.get('email') ?? '').trim();
    const consent = fd.get('consentement') === '1';
    const localName = email.split('@')[0]?.replace(/[^a-zA-Z0-9._-]/g, '') ?? '';

    if (!formationTitle) {
      setError('Choisissez une formation.');
      return;
    }
    if (!consent) {
      setError('Le consentement RGPD est requis pour vous prévenir.');
      return;
    }

    setPending(true);
    setError(null);
    const result = await submitContactFormAction({
      name: localName.length >= 2 ? localName : 'Alerte session',
      email,
      company: 'Alerte session',
      subject: 'choix-formation',
      message: `Je souhaite être prévenu de la prochaine session de la formation « ${formationTitle} ». Consentement RGPD donné pour cette alerte.`,
      phone: '',
      participants: '',
      participantRole: '',
      location: '',
      format: 'inter',
      period: '',
      formationTheme: formationTitle,
      formationHint: formationTitle,
      website: String(fd.get('website') ?? ''),
      fax: String(fd.get('fax') ?? ''),
      src: 'dates-et-lieux-alerte',
      formStartedAt: startedAt.current,
    });
    setPending(false);
    if (result.ok) {
      setSuccess(true);
      trackContactFormSuccess('choix-formation');
    } else {
      setError(result.error);
    }
  }

  if (success) {
    return (
      <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
        {CONTACT_FORM_SUCCESS}
      </p>
    );
  }

  const fieldClass =
    'mt-1 w-full min-h-11 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#377CF3] focus:outline-none focus:ring-2 focus:ring-[#377CF3]/25';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block text-sm font-medium text-slate-800">
        Formation souhaitée
        <select name="formationSlug" required className={fieldClass} defaultValue="">
          <option value="" disabled>
            Choisir une formation
          </option>
          {formationOptions.map((f) => (
            <option key={f.slug} value={f.slug}>
              {f.title}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium text-slate-800">
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={254}
          className={fieldClass}
        />
      </label>
      <label className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
        <input
          name="consentement"
          type="checkbox"
          value="1"
          required
          className="mt-1 h-4 w-4 rounded border-slate-300 text-[#377CF3] focus:ring-[#377CF3]"
        />
        <span>
          J’accepte que mon email soit utilisé pour me prévenir de la prochaine session.{' '}
          {CONTACT_FORM_RGPD_NOTICE.replace(' Consultez la politique de confidentialité.', '')}{' '}
          <Link href={LINKS.politiqueConfidentialite} className="font-medium text-[#377CF3] underline">
            Politique de confidentialité
          </Link>
          .
        </span>
      </label>
      <div className="hidden" aria-hidden>
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        <input name="fax" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className={`${OFC_CTA_PRIMARY} inline-flex min-h-11 items-center justify-center rounded-[8px] px-5 py-2.5 text-sm font-semibold disabled:opacity-70`}
      >
        {pending ? 'Envoi en cours…' : 'Être prévenu de la prochaine session'}
      </button>
    </form>
  );
}
