'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useMemo, useRef, useState, useTransition } from 'react';
import {
  DOC_TYPE_LABELS,
  DOC_LIST_STATUS_LABELS,
  NDA_STATUS_LABELS,
  requiredDocTypesForTrainer,
  resolveDocListStatus,
  type ExtranetDocType,
} from '@/lib/extranet-formateurs/document-types';
import {
  ADMIN_VALIDATION_STATUS_LABELS,
  type ExtranetDocumentRow,
  type ExtranetTrainerRow,
} from '@/lib/extranet-formateurs/types';
import {
  getExtranetDocumentSignedUrlAction,
  updateExtranetProfileAction,
  uploadExtranetDocumentAction,
} from '@/app/espace-formateurs/actions';
import { ExtranetRgpdNotice } from './RgpdNotice';

const focusRing =
  'outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#377CF3]';

function latestDocs(docs: ExtranetDocumentRow[]): Map<ExtranetDocType, ExtranetDocumentRow> {
  const map = new Map<ExtranetDocType, ExtranetDocumentRow>();
  for (const d of docs) {
    if (d.status === 'superseded') continue;
    const prev = map.get(d.doc_type);
    if (!prev || d.version > prev.version) map.set(d.doc_type, d);
  }
  return map;
}

function statusBadgeClass(status: keyof typeof DOC_LIST_STATUS_LABELS): string {
  switch (status) {
    case 'valide':
      return 'bg-[#F2F2F2] text-slate-800';
    case 'en_validation':
      return 'bg-[#EFF6FF] text-[#377CF3]';
    case 'a_renouveler':
      return 'bg-[#F2F2F2] text-slate-700 ring-1 ring-slate-300';
    default:
      return 'bg-white text-slate-700 ring-1 ring-slate-300';
  }
}

function DocDropZone({
  docType,
  disabled,
  onUploaded,
}: {
  docType: ExtranetDocType;
  disabled: boolean;
  onUploaded: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [expiresAt, setExpiresAt] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const uploadFile = useCallback(
    (file: File | null) => {
      if (!file) return;
      setError(null);
      const fd = new FormData();
      fd.set('doc_type', docType);
      fd.set('file', file);
      if (expiresAt) fd.set('expires_at', expiresAt);
      startTransition(async () => {
        const res = await uploadExtranetDocumentAction(fd);
        if (!res.ok) setError(res.error ?? 'Dépôt impossible.');
        else {
          setExpiresAt('');
          onUploaded();
        }
      });
    },
    [docType, expiresAt, onUploaded]
  );

  return (
    <div className="mt-4 space-y-3 border-t border-[#F2F2F2] pt-4">
      <div
        role="button"
        tabIndex={0}
        aria-label={`Zone de dépôt pour ${DOC_TYPE_LABELS[docType]}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragEnter={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const file = e.dataTransfer.files?.[0] ?? null;
          uploadFile(file);
        }}
        onClick={() => inputRef.current?.click()}
        className={`cursor-pointer rounded-[12px] border-2 border-dashed px-4 py-6 text-center transition-colors ${focusRing} ${
          dragging ? 'border-[#377CF3] bg-[#EFF6FF]' : 'border-[#D0D0D0] bg-[#F2F2F2]/60 hover:border-[#377CF3]'
        } ${disabled || pending ? 'pointer-events-none opacity-60' : ''}`}
      >
        <p className="text-sm font-medium text-slate-800">
          Glissez-déposez votre fichier ici, ou cliquez pour parcourir
        </p>
        <p className="mt-1 text-xs text-slate-500">PDF, Word ou image — 15 Mo max.</p>
        <input
          ref={inputRef}
          type="file"
          className="sr-only"
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp"
          disabled={disabled || pending}
          onChange={(e) => {
            uploadFile(e.target.files?.[0] ?? null);
            e.target.value = '';
          }}
        />
      </div>

      <label className="block text-sm">
        <span className="font-medium text-slate-700">Date d&apos;expiration (si applicable)</span>
        <input
          type="date"
          value={expiresAt}
          onChange={(e) => setExpiresAt(e.target.value)}
          className={`mt-1 w-full max-w-xs rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 ${focusRing}`}
        />
      </label>

      {pending ? <p className="text-sm text-slate-500">Dépôt en cours…</p> : null}
      {error ? <p className="text-sm text-slate-800" role="alert">{error}</p> : null}
    </div>
  );
}

export function DocumentsPanel({
  trainer,
  docs,
}: {
  trainer: ExtranetTrainerRow;
  docs: ExtranetDocumentRow[];
}) {
  const router = useRouter();
  const [pendingProfile, startProfileTransition] = useTransition();
  const [profileMsg, setProfileMsg] = useState<string | null>(null);
  const [, startReload] = useTransition();

  const required = useMemo(
    () =>
      requiredDocTypesForTrainer({
        requires_urssaf_vigilance: trainer.requires_urssaf_vigilance,
        requires_rc_pro: trainer.requires_rc_pro,
        requires_qualiopi_certificate: trainer.requires_qualiopi_certificate,
        requires_pedagogy_proof: trainer.requires_pedagogy_proof,
        nda_status: trainer.nda_status,
      }),
    [trainer]
  );
  const byType = useMemo(() => latestDocs(docs), [docs]);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Mes documents</h1>
        <p className="mt-2 text-sm text-slate-600">
          Dépôt sécurisé des pièces pour la conformité Qualiopi (indicateur 27 — sous-traitance).
        </p>
      </header>

      <section
        aria-labelledby="mes-informations"
        className="rounded-[12px] border border-[#E5E5E5] bg-white p-5 shadow-sm md:p-6"
      >
        <h2 id="mes-informations" className="text-lg font-bold text-slate-900">
          Mes informations
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Identité utilisée pour votre dossier formateur. L&apos;e-mail de connexion n&apos;est pas
          modifiable ici.
        </p>

        <form
          className="mt-5 grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            setProfileMsg(null);
            startProfileTransition(async () => {
              const res = await updateExtranetProfileAction(fd);
              setProfileMsg(res.ok ? 'Informations enregistrées.' : (res.error ?? 'Erreur.'));
            });
          }}
        >
          {/* Conserver les champs hors formulaire (évite d’écraser le dossier). */}
          <input type="hidden" name="specialty" value={trainer.specialty ?? ''} />
          <input type="hidden" name="siret" value={trainer.siret ?? ''} />
          <input type="hidden" name="siren" value={trainer.siren ?? ''} />
          <input type="hidden" name="company_name" value={trainer.company_name ?? ''} />
          <input
            type="hidden"
            name="btp_experience_years"
            value={trainer.btp_experience_years ?? ''}
          />
          <input
            type="hidden"
            name="btp_experience_summary"
            value={trainer.btp_experience_summary ?? ''}
          />
          <input type="hidden" name="ia_tools_summary" value={trainer.ia_tools_summary ?? ''} />
          <input type="hidden" name="pedagogy_summary" value={trainer.pedagogy_summary ?? ''} />

          <label className="block text-sm sm:col-span-1">
            <span className="font-medium text-slate-700">Prénom</span>
            <input
              name="first_name"
              defaultValue={trainer.first_name ?? ''}
              autoComplete="given-name"
              className={`mt-1 w-full rounded-lg border border-[#E5E5E5] px-3 py-2 ${focusRing}`}
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium text-slate-700">Nom</span>
            <input
              name="last_name"
              defaultValue={trainer.last_name ?? ''}
              autoComplete="family-name"
              className={`mt-1 w-full rounded-lg border border-[#E5E5E5] px-3 py-2 ${focusRing}`}
            />
          </label>
          <div className="text-sm">
            <p className="font-medium text-slate-700">E-mail</p>
            <p className="mt-1 rounded-lg bg-[#F2F2F2] px-3 py-2 text-slate-800">{trainer.email}</p>
          </div>
          <label className="block text-sm">
            <span className="font-medium text-slate-700">Téléphone</span>
            <input
              name="phone"
              type="tel"
              defaultValue={trainer.phone ?? ''}
              autoComplete="tel"
              className={`mt-1 w-full rounded-lg border border-[#E5E5E5] px-3 py-2 ${focusRing}`}
            />
          </label>
          <label className="block text-sm sm:col-span-2">
            <span className="font-medium text-slate-700">Numéro NDA (si obtenu)</span>
            <input
              name="nda_number"
              defaultValue={trainer.nda_number ?? ''}
              className={`mt-1 w-full rounded-lg border border-[#E5E5E5] px-3 py-2 ${focusRing}`}
            />
          </label>

          <dl className="grid gap-2 text-sm sm:col-span-2 sm:grid-cols-2">
            <div>
              <dt className="text-slate-500">Situation NDA</dt>
              <dd className="font-medium text-slate-900">{NDA_STATUS_LABELS[trainer.nda_status]}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Validation OFC</dt>
              <dd className="font-medium text-slate-900">
                {ADMIN_VALIDATION_STATUS_LABELS[trainer.admin_validation_status]}
              </dd>
            </div>
          </dl>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={pendingProfile}
              className={`rounded-lg bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60 ${focusRing}`}
            >
              {pendingProfile ? 'Enregistrement…' : 'Enregistrer'}
            </button>
            {profileMsg ? (
              <p className="mt-2 text-sm text-slate-600" role="status">
                {profileMsg}
              </p>
            ) : null}
          </div>
        </form>
      </section>

      <ul className="space-y-4">
        {required.map((docType) => {
          const current = byType.get(docType);
          const listStatus = resolveDocListStatus(current?.status);
          return (
            <li
              key={docType}
              className="rounded-[12px] border border-[#E5E5E5] bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="font-semibold text-slate-900">{DOC_TYPE_LABELS[docType]}</h2>
                  <p className="mt-2">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusBadgeClass(listStatus)}`}
                    >
                      {DOC_LIST_STATUS_LABELS[listStatus]}
                    </span>
                  </p>
                  {current ? (
                    <p className="mt-2 text-sm text-slate-600">
                      Déposé le {new Date(current.uploaded_at).toLocaleDateString('fr-FR')}
                      {current.expires_at
                        ? ` · Expire le ${new Date(current.expires_at).toLocaleDateString('fr-FR')}`
                        : ''}
                    </p>
                  ) : (
                    <p className="mt-2 text-sm text-slate-600">Aucune pièce déposée.</p>
                  )}
                  {current?.admin_comment ? (
                    <p className="mt-2 text-sm text-slate-700">
                      Commentaire OFC : {current.admin_comment}
                    </p>
                  ) : null}
                </div>
                {current ? (
                  <button
                    type="button"
                    className={`text-sm font-medium text-[#377CF3] hover:underline ${focusRing}`}
                    onClick={() => {
                      startReload(async () => {
                        const res = await getExtranetDocumentSignedUrlAction(current.id);
                        if (res.ok) window.open(res.url, '_blank', 'noopener,noreferrer');
                      });
                    }}
                  >
                    Télécharger
                  </button>
                ) : null}
              </div>

              <DocDropZone
                docType={docType}
                disabled={false}
                onUploaded={() => {
                  router.refresh();
                }}
              />
            </li>
          );
        })}
      </ul>

      <ExtranetRgpdNotice />
    </div>
  );
}
