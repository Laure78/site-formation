'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import { SITE } from '@/lib/site';
import { SITE as SITE_CONFIG_PUBLIC, siteAdresseLigne } from '@/lib/site-config';
import {
  SIMULATEUR_DISCLAIMER,
  SIMULATEUR_OPCO_MENTION,
  SIMULATEUR_TVA,
} from '@/lib/simulateur-cout/copy';
import {
  aideShareLabel,
  buildDirectionMailto,
  buildDirectionShareText,
  coutEffectifOuSurDevis,
  montantOuSurDevis,
  resteShareLabel,
} from '@/lib/simulateur-cout/share';
import {
  libelleSimulateurActivite,
  libelleSimulateurEffectifEntreprise,
} from '@/lib/simulateur-cout/opco-activite';
import type { SimulateurResultat } from '@/lib/simulateur-cout/types';
import styles from '@/components/simulateur-cout/FormationCostCalculator.module.css';

type Props = {
  open: boolean;
  resultat: SimulateurResultat;
  onClose: () => void;
};

export function ShareEstimateDialog({ open, resultat, onClose }: Props) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const recapRef = useRef<HTMLTextAreaElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const texte = buildDirectionShareText(resultat);
  const dateLabel = new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'long',
  }).format(new Date());

  useEffect(() => {
    if (!open) return;
    previouslyFocused.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button, a, textarea, [href]',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      previouslyFocused.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-[#0b1f4d]/40 p-3 sm:items-center"
      role="presentation"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`${styles.shell} max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#d7e5f7] bg-white p-5 shadow-[0_16px_40px_rgba(55,124,243,0.16)] sm:p-7`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <h2 id={titleId} className="font-display text-xl font-bold text-[#0b1f4d]">
            Transmettre à ma direction
          </h2>
          <button
            ref={closeRef}
            type="button"
            className="min-h-11 rounded-lg px-3 text-sm font-semibold text-[#0b1f4d] underline-offset-2 hover:underline"
            onClick={onClose}
          >
            Fermer
          </button>
        </div>

        <div id="simulateur-print-document" className="mt-5 space-y-4 text-sm leading-relaxed text-[#334155]">
          <div className="flex items-center gap-3">
            <Image
              src={SITE.logo.src}
              alt={SITE.logo.alt}
              width={SITE.logo.width}
              height={SITE.logo.height}
              className="h-10 w-auto"
            />
            <div>
              <p className="font-semibold text-[#0b1f4d]">{SITE_CONFIG_PUBLIC.marque}</p>
              <p>
                {SITE_CONFIG_PUBLIC.raisonSociale} · {siteAdresseLigne()}
              </p>
              <p>
                {SITE_CONFIG_PUBLIC.contact.email} · {SITE_CONFIG_PUBLIC.contact.tel}
              </p>
            </div>
          </div>
          <p>Date de simulation : {dateLabel}</p>
          <p className="font-semibold text-[#0b1f4d]">Estimation indicative</p>
          <dl className="grid gap-2 sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Formation</dt>
              <dd>{resultat.programme?.titre ?? 'À préciser'}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Durée</dt>
              <dd>{resultat.dureeHeures != null ? `${resultat.dureeHeures} h` : 'À préciser'}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Participants</dt>
              <dd>{resultat.participants ?? 'À préciser'}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Tarif de la formation</dt>
              <dd>{montantOuSurDevis(resultat)}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Coût par participant</dt>
              <dd>{coutEffectifOuSurDevis(resultat)}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Modalité</dt>
              <dd>
                {resultat.modalite === 'intra'
                  ? 'Intra-entreprise'
                  : resultat.modalite === 'collective'
                    ? 'Session collective'
                    : 'À préciser'}
              </dd>
            </div>
            {resultat.activite ? (
              <div>
                <dt className="text-xs uppercase tracking-wide text-slate-500">Activité</dt>
                <dd>{libelleSimulateurActivite(resultat.activite)}</dd>
              </div>
            ) : null}
            {resultat.effectifEntreprise ? (
              <div>
                <dt className="text-xs uppercase tracking-wide text-slate-500">Effectif</dt>
                <dd>{libelleSimulateurEffectifEntreprise(resultat.effectifEntreprise)}</dd>
              </div>
            ) : null}
            {resultat.activite && resultat.effectifEntreprise ? (
              <>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-slate-500">Aide estimée</dt>
                  <dd>{aideShareLabel(resultat)}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-slate-500">Reste à charge</dt>
                  <dd>{resteShareLabel(resultat)}</dd>
                </div>
              </>
            ) : null}
          </dl>
          {resultat.programme ? (
            <p>
              Programme :{' '}
              <a className="font-semibold text-[#377cf3] underline" href={resultat.programme.ficheHref}>
                {resultat.programme.titre}
              </a>
            </p>
          ) : null}
          {resultat.activite && resultat.effectifEntreprise ? (
            <p>{SIMULATEUR_OPCO_MENTION}</p>
          ) : null}
          <p>{SIMULATEUR_DISCLAIMER}</p>
          <p>{SIMULATEUR_TVA}</p>
          <p>Ce document ne constitue pas un devis contractuel.</p>
          <label className="block">
            <span className="mb-1 block font-medium text-[#0b1f4d]">Récapitulatif</span>
            <textarea
              ref={recapRef}
              readOnly
              value={texte}
              className="min-h-48 w-full rounded-lg border border-[#cbd5e1] p-3 text-sm"
            />
          </label>
        </div>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            className="inline-flex min-h-11 items-center justify-center rounded-[8px] bg-[#377cf3] px-4 text-sm font-semibold text-white"
            onClick={async () => {
              const markCopied = () => {
                setCopied(true);
                setCopyFailed(false);
              };
              try {
                await navigator.clipboard.writeText(texte);
                markCopied();
                return;
              } catch {
                const field = recapRef.current;
                if (field) {
                  field.focus();
                  field.select();
                  try {
                    if (document.execCommand('copy')) {
                      markCopied();
                      return;
                    }
                  } catch {
                    /* copie manuelle via le champ */
                  }
                }
                setCopyFailed(true);
              }
            }}
          >
            {copied ? 'Récapitulatif copié' : 'Copier le récapitulatif'}
          </button>
          {copyFailed ? (
            <p className="w-full text-sm text-[#0b1f4d]" role="status">
              La copie automatique n’a pas abouti. Sélectionnez le récapitulatif ci-dessus pour le
              copier.
            </p>
          ) : null}
          <a
            href={buildDirectionMailto(resultat)}
            className="inline-flex min-h-11 items-center justify-center rounded-[8px] border border-[#0b1f4d] px-4 text-sm font-semibold text-[#0b1f4d]"
          >
            Préparer un email
          </a>
          <button
            type="button"
            className="inline-flex min-h-11 items-center justify-center rounded-[8px] border border-[#0b1f4d] px-4 text-sm font-semibold text-[#0b1f4d]"
            onClick={() => window.print()}
          >
            Imprimer ou enregistrer en PDF
          </button>
        </div>
      </div>
    </div>
  );
}
