'use client';

import { useState } from 'react';
import { LessonMediaPreview } from '@/components/lms/LessonMediaPreview';
import { QuizPlayer } from '@/components/lms/QuizPlayer';
import { PromptBlockLearner } from '@/components/lms/blocks/PromptBlockLearner';
import { YouTubeLessonEmbed } from '@/components/lms/blocks/YouTubeLessonEmbed';
import { sanitizePreviewHtml } from '@/lib/html-preview-sanitize';
import { isAllowedExternalUrl, slugifyGoogleSlides, type LessonBlock } from '@/lib/lms/blocks';
import { toProtectedCourseFileHref } from '@/lib/course-file-url';

const CALLOUT_STYLES: Record<string, string> = {
  retenir: 'border-blue-200 bg-blue-50',
  conseil: 'border-slate-200 bg-slate-50',
  exemple: 'border-emerald-200 bg-emerald-50',
  exercice: 'border-indigo-200 bg-indigo-50',
  consigne: 'border-slate-300 bg-white',
  vigilance: 'border-amber-200 bg-amber-50',
  bonne_pratique: 'border-emerald-200 bg-white',
  confidentialite: 'border-rose-200 bg-rose-50',
  verification: 'border-slate-200 bg-white',
};

function asString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

export function LessonBlocksView({
  blocks,
  lessonId,
  previewMode = false,
}: {
  blocks: LessonBlock[];
  lessonId: string;
  previewMode?: boolean;
}) {
  if (blocks.length === 0) {
    return <p className="text-sm text-slate-500">Aucun contenu publié pour cette leçon.</p>;
  }

  return (
    <div className="space-y-6">
      {blocks.map((block) => (
        <div key={block.id}>{renderBlock(block, lessonId, previewMode)}</div>
      ))}
    </div>
  );
}

function renderBlock(block: LessonBlock, lessonId: string, previewMode: boolean) {
  const d = block.data;
  switch (block.type) {
    case 'heading': {
      const level = Number(d.level) === 3 ? 3 : Number(d.level) === 4 ? 4 : 2;
      const align = d.align === 'center' ? 'text-center' : d.align === 'right' ? 'text-right' : 'text-left';
      const text = asString(d.text);
      if (level === 3) return <h3 className={`font-display text-xl font-semibold text-slate-900 ${align}`}>{text}</h3>;
      if (level === 4) return <h4 className={`font-display text-lg font-semibold text-slate-900 ${align}`}>{text}</h4>;
      return <h2 className={`font-display text-2xl font-bold text-slate-900 ${align}`}>{text}</h2>;
    }
    case 'richtext':
      return (
        <div
          className="prose prose-slate max-w-none"
          dangerouslySetInnerHTML={{ __html: sanitizePreviewHtml(asString(d.html)) }}
        />
      );
    case 'callout': {
      const variant = asString(d.variant) || 'retenir';
      return (
        <aside className={`rounded-xl border px-4 py-3 ${CALLOUT_STYLES[variant] ?? CALLOUT_STYLES.retenir}`}>
          <p className="text-sm font-semibold text-slate-900">{asString(d.title) || 'À retenir'}</p>
          <div
            className="mt-1 text-sm text-slate-700"
            dangerouslySetInnerHTML={{ __html: sanitizePreviewHtml(asString(d.body)) }}
          />
        </aside>
      );
    }
    case 'separator':
      return d.style === 'space' ? (
        <div className={d.spacing === 'lg' ? 'h-12' : d.spacing === 'sm' ? 'h-4' : 'h-8'} />
      ) : (
        <hr className="border-slate-200" />
      );
    case 'accordion': {
      const items = Array.isArray(d.items) ? d.items : [];
      return (
        <div className="space-y-2">
          {items.map((item, i) => {
            const rec = item && typeof item === 'object' ? (item as Record<string, unknown>) : {};
            return (
              <details key={i} className="rounded-xl border border-slate-200 bg-white px-4 py-3" open={Boolean(rec.open)}>
                <summary className="cursor-pointer font-medium text-slate-900">{asString(rec.title) || `Élément ${i + 1}`}</summary>
                <div
                  className="mt-2 text-sm text-slate-700"
                  dangerouslySetInnerHTML={{ __html: sanitizePreviewHtml(asString(rec.body)) }}
                />
              </details>
            );
          })}
        </div>
      );
    }
    case 'table': {
      const headers = Array.isArray(d.headers) ? (d.headers as unknown[]).map(String) : [];
      const rows = Array.isArray(d.rows) ? (d.rows as unknown[]) : [];
      return (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                {headers.map((h, i) => (
                  <th key={i} className="px-3 py-2 font-semibold text-slate-700">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri} className="border-t border-slate-100">
                  {(Array.isArray(row) ? row : []).map((cell, ci) => (
                    <td key={ci} className="px-3 py-2 text-slate-700">
                      {String(cell ?? '')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    case 'link':
    case 'button': {
      const url = toProtectedCourseFileHref(asString(d.url));
      if (!isAllowedExternalUrl(url)) {
        return <p className="text-sm text-amber-800">Lien indisponible.</p>;
      }
      const label = asString(d.buttonLabel) || asString(d.label) || asString(d.title) || 'Ouvrir';
      if (block.type === 'link' && d.display === 'card') {
        return (
          <a href={url} target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-slate-200 p-4 hover:bg-slate-50">
            <p className="font-semibold text-slate-900">{asString(d.title) || label}</p>
            {d.description ? <p className="mt-1 text-sm text-slate-600">{asString(d.description)}</p> : null}
          </a>
        );
      }
      if (block.type === 'link' && d.display === 'simple') {
        return (
          <a href={url} target="_blank" rel="noopener noreferrer" className="text-[#377CF3] underline">
            {asString(d.title) || label}
          </a>
        );
      }
      return (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex rounded-lg bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white"
        >
          {label}
        </a>
      );
    }
    case 'pdf':
      return (
        <LessonMediaPreview type="pdf" contentUrl={asString(d.url)} title={asString(d.title) || 'PDF'} />
      );
    case 'download': {
      const url = toProtectedCourseFileHref(asString(d.url));
      if (!isAllowedExternalUrl(url)) return <p className="text-sm text-amber-800">Fichier indisponible.</p>;
      return (
        <a
          href={url}
          download
          className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          <span>
            {asString(d.label) || 'Télécharger'}
            {d.description ? <span className="mt-0.5 block text-xs font-normal text-slate-500">{asString(d.description)}</span> : null}
          </span>
          <span className="text-[#377CF3]">Télécharger</span>
        </a>
      );
    }
    case 'filelist': {
      const files = Array.isArray(d.files) ? d.files : [];
      return (
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="font-semibold text-slate-900">{asString(d.title) || 'Documents'}</p>
          <ul className="mt-3 space-y-2">
            {files.map((file, i) => {
              const rec = file && typeof file === 'object' ? (file as Record<string, unknown>) : {};
              const url = asString(rec.url);
              if (!isAllowedExternalUrl(url)) return null;
              return (
                <li key={i}>
                  <a href={url} download className="text-sm text-[#377CF3] hover:underline">
                    {asString(rec.label) || asString(rec.title) || url}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      );
    }
    case 'image': {
      const url = asString(d.url);
      if (!url) return null;
      return (
        <figure className={d.align === 'left' ? 'text-left' : d.align === 'right' ? 'text-right' : 'text-center'}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt={asString(d.alt)} className="inline-block max-h-[480px] max-w-full rounded-xl border border-slate-200" />
          {d.caption ? <figcaption className="mt-2 text-sm text-slate-500">{asString(d.caption)}</figcaption> : null}
        </figure>
      );
    }
    case 'gallery': {
      const images = Array.isArray(d.images) ? d.images : [];
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {images.map((img, i) => {
            const rec = img && typeof img === 'object' ? (img as Record<string, unknown>) : {};
            const url = asString(rec.url);
            if (!url) return null;
            return (
              <figure key={i}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt={asString(rec.alt)} className="w-full rounded-xl border border-slate-200 object-cover" />
                {rec.caption ? <figcaption className="mt-1 text-xs text-slate-500">{asString(rec.caption)}</figcaption> : null}
              </figure>
            );
          })}
        </div>
      );
    }
    case 'youtube':
      return <YouTubeLessonEmbed url={asString(d.url)} title={asString(d.title)} description={asString(d.description)} />;
    case 'youtube_live': {
      const status = asString(d.status) || 'programme';
      const labels: Record<string, string> = {
        programme: 'Programmé',
        direct: 'En direct',
        termine: 'Terminé',
        replay: 'Replay disponible',
      };
      return (
        <div className="space-y-3">
          <p className="text-sm font-medium text-slate-700">Statut : {labels[status] ?? status}</p>
          <YouTubeLessonEmbed url={asString(d.url)} title={asString(d.title)} description={asString(d.description)} />
          {d.replayUrl ? (
            <a href={asString(d.replayUrl)} target="_blank" rel="noopener noreferrer" className="text-sm text-[#377CF3] underline">
              Voir le replay
            </a>
          ) : null}
        </div>
      );
    }
    case 'video':
      return <LessonMediaPreview type="video" contentUrl={asString(d.url)} title={asString(d.title) || 'Vidéo'} />;
    case 'audio': {
      const url = asString(d.url);
      if (!url) return <p className="text-sm text-slate-500">Aucun fichier audio.</p>;
      return (
        <div className="space-y-2">
          <p className="font-medium text-slate-900">{asString(d.title) || 'Audio'}</p>
          <audio controls className="w-full" src={url}>
            Lecture audio non supportée.
          </audio>
          {d.transcript ? <p className="whitespace-pre-wrap text-sm text-slate-600">{asString(d.transcript)}</p> : null}
        </div>
      );
    }
    case 'slides': {
      const url = asString(d.url);
      const id = slugifyGoogleSlides(url);
      return (
        <div className="space-y-2">
          {id ? (
            <iframe
              title={asString(d.title) || 'Présentation'}
              src={`https://docs.google.com/presentation/d/${id}/embed?start=false&loop=false`}
              className="aspect-video w-full rounded-xl border border-slate-200"
              allowFullScreen
            />
          ) : (
            <p className="text-sm text-amber-800">
              Présentation inaccessible ou lien non reconnu. Ouvrez-la dans un nouvel onglet si le partage le permet.
            </p>
          )}
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer" className="text-sm text-[#377CF3] underline">
              Ouvrir la présentation
            </a>
          ) : null}
        </div>
      );
    }
    case 'html':
      return (
        <div
          className="prose prose-slate max-w-none"
          dangerouslySetInnerHTML={{ __html: sanitizePreviewHtml(asString(d.html)) }}
        />
      );
    case 'linkedin': {
      const url = asString(d.url);
      if (!isAllowedExternalUrl(url)) {
        return <p className="text-sm text-amber-800">Publication LinkedIn indisponible.</p>;
      }
      return (
        <a href={url} target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-slate-200 p-4 hover:bg-slate-50">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">LinkedIn</p>
          <p className="mt-1 font-semibold text-slate-900">{asString(d.title) || 'Publication LinkedIn'}</p>
          {d.description ? <p className="mt-1 text-sm text-slate-600">{asString(d.description)}</p> : null}
          <span className="mt-2 inline-block text-sm text-[#377CF3]">Consulter sur LinkedIn</span>
        </a>
      );
    }
    case 'code':
      return (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-900 p-4">
          <div className="mb-2 flex items-center justify-between text-xs text-slate-300">
            <span>{asString(d.language) || 'text'}</span>
            <button
              type="button"
              className="rounded bg-white/10 px-2 py-1"
              onClick={() => void navigator.clipboard.writeText(asString(d.code))}
            >
              Copier le code
            </button>
          </div>
          <pre className="text-sm text-slate-100">
            <code>{asString(d.code)}</code>
          </pre>
        </div>
      );
    case 'form': {
      const url = asString(d.url);
      return (
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="font-semibold text-slate-900">{asString(d.title) || 'Questionnaire'}</p>
          {d.description ? <p className="mt-1 text-sm text-slate-600">{asString(d.description)}</p> : null}
          <p className="mt-2 text-xs text-slate-500">L’ouverture du questionnaire ne vaut pas complétion.</p>
          {isAllowedExternalUrl(url) ? (
            <a href={url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex rounded-lg bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white">
              {asString(d.buttonLabel) || 'Ouvrir le questionnaire'}
            </a>
          ) : null}
        </div>
      );
    }
    case 'visio': {
      const url = asString(d.url);
      return (
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="font-semibold text-slate-900">{asString(d.title) || 'Visioconférence'}</p>
          {d.startsAt ? <p className="mt-1 text-sm text-slate-600">{asString(d.startsAt)} (Europe/Paris)</p> : null}
          {d.instructions ? <p className="mt-1 text-sm text-slate-600">{asString(d.instructions)}</p> : null}
          {isAllowedExternalUrl(url) ? (
            <a href={url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex rounded-lg bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white">
              Rejoindre
            </a>
          ) : null}
        </div>
      );
    }
    case 'quiz':
      if (d.legacyLessonQuiz) {
        return <QuizPlayer lessonId={lessonId} previewMode={previewMode} />;
      }
      return <BlockQuizPlayer lessonId={lessonId} blockId={block.id} data={d} previewMode={previewMode} />;
    case 'exercise':
      return (
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="font-semibold text-slate-900">{asString(d.title) || 'Exercice'}</p>
          {d.objective ? <p className="mt-1 text-sm text-slate-600">Objectif : {asString(d.objective)}</p> : null}
          {d.duration ? <p className="mt-1 text-xs text-slate-500">Durée indicative : {asString(d.duration)}</p> : null}
          {d.instructions ? <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{asString(d.instructions)}</p> : null}
          {previewMode && d.expected ? (
            <p className="mt-3 whitespace-pre-wrap text-sm text-slate-700">
              <span className="font-medium">Résultat attendu : </span>
              {asString(d.expected)}
            </p>
          ) : null}
          {previewMode && d.correction ? (
            <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">
              <span className="font-medium">Correction : </span>
              {asString(d.correction)}
            </p>
          ) : null}
        </div>
      );
    case 'assignment':
      return <AssignmentDrop lessonId={lessonId} blockId={block.id} data={d} previewMode={previewMode} />;
    case 'checklist':
      return <ChecklistBlock lessonId={lessonId} blockId={block.id} data={d} previewMode={previewMode} />;
    case 'prompt':
      return <PromptBlockLearner data={d} />;
    default:
      return null;
  }
}

function BlockQuizPlayer({
  lessonId,
  blockId,
  data,
  previewMode,
}: {
  lessonId: string;
  blockId: string;
  data: Record<string, unknown>;
  previewMode: boolean;
}) {
  const questions = Array.isArray(data.questions) ? data.questions : [];
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    if (previewMode) {
      setError('Mode prévisualisation : le résultat n’est pas enregistré.');
      return;
    }
    const res = await fetch('/api/quiz/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        lessonId,
        blockId,
        answers: Object.entries(answers).map(([questionId, selectedIndex]) => ({
          questionId,
          selectedIndex,
        })),
      }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(json.error ?? 'Envoi impossible');
      return;
    }
    setResult(`Score : ${json.scorePercent ?? 0} %`);
  }

  return (
    <div className="space-y-4">
      <p className="font-semibold text-slate-900">{String(data.title ?? 'Quiz')}</p>
      {questions.map((q, index) => {
        const rec = q && typeof q === 'object' ? (q as Record<string, unknown>) : {};
        const qid = String(rec.id ?? index);
        const options = Array.isArray(rec.options) ? rec.options.map(String) : [];
        return (
          <fieldset key={qid} className="rounded-xl border border-slate-200 p-4">
            <legend className="px-1 text-sm font-semibold text-slate-900">
              {index + 1}. {String(rec.prompt ?? rec.question ?? 'Question')}
            </legend>
            <div className="mt-3 space-y-2">
              {options.map((opt, optIndex) => (
                <label key={`${qid}-${optIndex}`} className="flex cursor-pointer items-start gap-2 text-sm text-slate-700">
                  <input
                    type="radio"
                    name={`${blockId}-${qid}`}
                    className="mt-1"
                    checked={answers[qid] === optIndex}
                    onChange={() => setAnswers((prev) => ({ ...prev, [qid]: optIndex }))}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </fieldset>
        );
      })}
      <button
        type="button"
        onClick={() => void submit()}
        className="rounded-xl bg-[#377CF3] px-5 py-2.5 text-sm font-semibold text-white"
      >
        Valider le quiz
      </button>
      {error ? <p className="text-sm text-amber-800">{error}</p> : null}
      {result ? <p className="text-sm font-medium text-emerald-700">{result}</p> : null}
    </div>
  );
}

function ChecklistBlock({
  lessonId,
  blockId,
  data,
  previewMode,
}: {
  lessonId: string;
  blockId: string;
  data: Record<string, unknown>;
  previewMode: boolean;
}) {
  const items = Array.isArray(data.items) ? data.items : [];
  const storageKey = `ofc-checklist:${lessonId}:${blockId}`;
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    if (previewMode || typeof window === 'undefined') return {};
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  const total = items.length;
  const done = items.filter((item) => {
    const rec = item && typeof item === 'object' ? (item as Record<string, unknown>) : {};
    return checked[String(rec.id ?? rec.label)];
  }).length;

  function toggle(id: string, value: boolean) {
    setChecked((prev) => {
      const next = { ...prev, [id]: value };
      if (!previewMode) {
        try {
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
          /* ignore */
        }
      }
      return next;
    });
  }

  return (
    <div className="rounded-xl border border-slate-200 p-4">
      <p className="font-semibold text-slate-900">{String(data.title ?? 'Checklist')}</p>
      <p className="text-xs text-slate-500">
        {done}/{total} — {total ? Math.round((done / total) * 100) : 0} %
      </p>
      <ul className="mt-3 space-y-2">
        {items.map((item, i) => {
          const rec = item && typeof item === 'object' ? (item as Record<string, unknown>) : {};
          const id = String(rec.id ?? rec.label ?? i);
          return (
            <li key={id}>
              <label className="flex items-start gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={Boolean(checked[id])}
                  onChange={(e) => toggle(id, e.target.checked)}
                />
                <span>{String(rec.label ?? '')}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function AssignmentDrop({
  lessonId,
  blockId,
  data,
  previewMode,
}: {
  lessonId: string;
  blockId: string;
  data: Record<string, unknown>;
  previewMode: boolean;
}) {
  const [msg, setMsg] = useState<string | null>(null);
  async function onFile(file: File | undefined) {
    if (!file || previewMode) {
      setMsg(previewMode ? 'Mode prévisualisation : aucun dépôt enregistré.' : null);
      return;
    }
    const form = new FormData();
    form.set('file', file);
    form.set('lessonId', lessonId);
    form.set('blockId', blockId);
    const res = await fetch('/api/lms/assignment', { method: 'POST', body: form });
    const json = await res.json().catch(() => ({}));
    setMsg(res.ok ? 'Dépôt enregistré.' : json.error ?? 'Dépôt impossible');
  }
  return (
    <div className="rounded-xl border border-slate-200 p-4">
      <p className="font-semibold text-slate-900">{String(data.title ?? 'Dépôt de travail')}</p>
      {data.instructions ? <p className="mt-1 text-sm text-slate-600">{String(data.instructions)}</p> : null}
      <input type="file" className="mt-3 block text-sm" onChange={(e) => void onFile(e.target.files?.[0])} />
      {msg ? <p className="mt-2 text-sm text-slate-700">{msg}</p> : null}
    </div>
  );
}
