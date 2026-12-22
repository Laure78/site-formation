'use client';

import { FileUploadButton } from '@/components/FileUploadButton';
import { extractYouTubeVideoId } from '@/lib/lms/youtube';
import type { LessonBlock } from '@/lib/lms/blocks';

const field = 'mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm';

function asItems(value: unknown): Record<string, unknown>[] {
  if (!Array.isArray(value)) return [];
  return value.map((item) => (item && typeof item === 'object' ? { ...(item as Record<string, unknown>) } : {}));
}

export function BlockSettingsPanel({
  block,
  onChange,
}: {
  block: LessonBlock;
  onChange: (data: Record<string, unknown>) => void;
}) {
  const d = block.data;
  const set = (key: string, value: unknown) => onChange({ ...d, [key]: value });

  return (
    <div className="mt-3 space-y-3 text-sm">
      {'title' in d || block.type === 'heading' ? (
        <label className="block">
          Titre
          <input
            className={field}
            value={String(d.title ?? d.text ?? '')}
            onChange={(e) => set(block.type === 'heading' ? 'text' : 'title', e.target.value)}
          />
        </label>
      ) : null}

      {block.type === 'heading' ? (
        <>
          <label className="block">
            Niveau
            <select className={field} value={String(d.level ?? 2)} onChange={(e) => set('level', Number(e.target.value))}>
              <option value={2}>H2</option>
              <option value={3}>H3</option>
              <option value={4}>H4</option>
            </select>
          </label>
          <label className="block">
            Alignement
            <select className={field} value={String(d.align ?? 'left')} onChange={(e) => set('align', e.target.value)}>
              <option value="left">Gauche</option>
              <option value="center">Centre</option>
              <option value="right">Droite</option>
            </select>
          </label>
        </>
      ) : null}

      {block.type === 'richtext' || block.type === 'html' ? (
        <label className="block">
          Contenu
          <textarea
            className={`${field} min-h-32`}
            value={String(d.html ?? '')}
            onChange={(e) => set('html', e.target.value)}
          />
        </label>
      ) : null}

      {block.type === 'callout' ? (
        <>
          <label className="block">
            Variante
            <select className={field} value={String(d.variant ?? 'retenir')} onChange={(e) => set('variant', e.target.value)}>
              <option value="retenir">À retenir</option>
              <option value="conseil">Conseil du formateur</option>
              <option value="exemple">Exemple BTP</option>
              <option value="exercice">Exercice pratique</option>
              <option value="consigne">Consigne</option>
              <option value="vigilance">Point de vigilance</option>
              <option value="bonne_pratique">Bonne pratique</option>
              <option value="confidentialite">Confidentialité</option>
              <option value="verification">Vérification humaine</option>
            </select>
          </label>
          <label className="block">
            Texte
            <textarea className={`${field} min-h-24`} value={String(d.body ?? '')} onChange={(e) => set('body', e.target.value)} />
          </label>
        </>
      ) : null}

      {block.type === 'separator' ? (
        <>
          <label className="block">
            Style
            <select className={field} value={String(d.style ?? 'line')} onChange={(e) => set('style', e.target.value)}>
              <option value="line">Ligne</option>
              <option value="space">Espacement</option>
            </select>
          </label>
          <label className="block">
            Espacement
            <select className={field} value={String(d.spacing ?? 'md')} onChange={(e) => set('spacing', e.target.value)}>
              <option value="sm">Petit</option>
              <option value="md">Moyen</option>
              <option value="lg">Grand</option>
            </select>
          </label>
        </>
      ) : null}

      {['youtube', 'pdf', 'download', 'image', 'link', 'button', 'slides', 'audio', 'video', 'form', 'visio', 'linkedin', 'youtube_live'].includes(
        block.type
      ) ? (
        <label className="block">
          URL
          <input className={field} value={String(d.url ?? '')} onChange={(e) => set('url', e.target.value)} />
          {(block.type === 'youtube' || block.type === 'youtube_live') && d.url && !extractYouTubeVideoId(String(d.url)) ? (
            <span className="mt-1 block text-xs text-amber-800">URL YouTube non reconnue.</span>
          ) : null}
        </label>
      ) : null}

      {['pdf', 'download', 'image', 'audio', 'video'].includes(block.type) ? (
        <FileUploadButton
          accept={
            block.type === 'pdf'
              ? '.pdf,application/pdf'
              : block.type === 'image'
                ? 'image/*'
                : block.type === 'audio'
                  ? 'audio/*'
                  : block.type === 'video'
                    ? 'video/mp4,video/webm'
                    : '.pdf,.docx,.xlsx,.pptx,.csv,.txt,.zip,.png,.jpg,.jpeg,.webp'
          }
          onUrl={(url) => set('url', url)}
        />
      ) : null}

      {block.type === 'image' ? (
        <>
          <label className="block">
            Texte alternatif
            <input className={field} value={String(d.alt ?? '')} onChange={(e) => set('alt', e.target.value)} />
          </label>
          <label className="block">
            Légende
            <input className={field} value={String(d.caption ?? '')} onChange={(e) => set('caption', e.target.value)} />
          </label>
          <label className="block">
            Alignement
            <select className={field} value={String(d.align ?? 'center')} onChange={(e) => set('align', e.target.value)}>
              <option value="left">Gauche</option>
              <option value="center">Centre</option>
              <option value="right">Droite</option>
            </select>
          </label>
        </>
      ) : null}

      {block.type === 'link' ? (
        <>
          <label className="block">
            Description
            <textarea className={`${field} min-h-16`} value={String(d.description ?? '')} onChange={(e) => set('description', e.target.value)} />
          </label>
          <label className="block">
            Affichage
            <select className={field} value={String(d.display ?? 'button')} onChange={(e) => set('display', e.target.value)}>
              <option value="simple">Lien simple</option>
              <option value="button">Bouton</option>
              <option value="card">Carte</option>
            </select>
          </label>
          <label className="block">
            Texte du bouton
            <input className={field} value={String(d.buttonLabel ?? '')} onChange={(e) => set('buttonLabel', e.target.value)} />
          </label>
        </>
      ) : null}

      {block.type === 'button' ? (
        <label className="block">
          Libellé
          <input className={field} value={String(d.label ?? '')} onChange={(e) => set('label', e.target.value)} />
        </label>
      ) : null}

      {block.type === 'download' ? (
        <>
          <label className="block">
            Libellé
            <input className={field} value={String(d.label ?? '')} onChange={(e) => set('label', e.target.value)} />
          </label>
          <label className="block">
            Description
            <input className={field} value={String(d.description ?? '')} onChange={(e) => set('description', e.target.value)} />
          </label>
        </>
      ) : null}

      {block.type === 'audio' ? (
        <label className="block">
          Transcription
          <textarea className={`${field} min-h-20`} value={String(d.transcript ?? '')} onChange={(e) => set('transcript', e.target.value)} />
        </label>
      ) : null}

      {block.type === 'youtube_live' ? (
        <>
          <label className="block">
            Statut manuel
            <select className={field} value={String(d.status ?? 'programme')} onChange={(e) => set('status', e.target.value)}>
              <option value="programme">Programmé</option>
              <option value="direct">En direct</option>
              <option value="termine">Terminé</option>
              <option value="replay">Replay disponible</option>
            </select>
          </label>
          <label className="block">
            URL du replay
            <input className={field} value={String(d.replayUrl ?? '')} onChange={(e) => set('replayUrl', e.target.value)} />
          </label>
        </>
      ) : null}

      {block.type === 'accordion' ? <AccordionSettings data={d} onChange={onChange} /> : null}
      {block.type === 'table' ? <TableSettings data={d} onChange={onChange} /> : null}
      {block.type === 'gallery' ? <GallerySettings data={d} onChange={onChange} /> : null}
      {block.type === 'filelist' ? <FileListSettings data={d} onChange={onChange} /> : null}

      {block.type === 'prompt' ? (
        <>
          <label className="block">
            Catégorie
            <input className={field} value={String(d.category ?? '')} onChange={(e) => set('category', e.target.value)} />
          </label>
          <label className="block">
            Métier
            <input className={field} value={String(d.metier ?? '')} onChange={(e) => set('metier', e.target.value)} />
          </label>
          <label className="block">
            Objectif
            <input className={field} value={String(d.objective ?? '')} onChange={(e) => set('objective', e.target.value)} />
          </label>
          <label className="block">
            Outil
            <select className={field} value={String(d.tool ?? 'ChatGPT')} onChange={(e) => set('tool', e.target.value)}>
              <option value="ChatGPT">ChatGPT</option>
              <option value="Claude">Claude</option>
              <option value="Gemini">Gemini</option>
            </select>
          </label>
          <label className="block">
            Documents à fournir
            <textarea className={`${field} min-h-16`} value={String(d.documents ?? '')} onChange={(e) => set('documents', e.target.value)} />
          </label>
          <label className="block">
            Prompt intégral
            <textarea className={`${field} min-h-40`} value={String(d.prompt ?? '')} onChange={(e) => set('prompt', e.target.value)} />
          </label>
          <label className="block">
            Instructions
            <textarea className={`${field} min-h-20`} value={String(d.instructions ?? '')} onChange={(e) => set('instructions', e.target.value)} />
          </label>
          <label className="block">
            Résultat attendu
            <textarea className={`${field} min-h-16`} value={String(d.expected ?? '')} onChange={(e) => set('expected', e.target.value)} />
          </label>
          <label className="block">
            Vigilance
            <textarea className={`${field} min-h-16`} value={String(d.vigilance ?? '')} onChange={(e) => set('vigilance', e.target.value)} />
          </label>
        </>
      ) : null}

      {block.type === 'quiz' ? <QuizSettings data={d} onChange={onChange} /> : null}

      {block.type === 'code' ? (
        <>
          <label className="block">
            Langage
            <input className={field} value={String(d.language ?? 'text')} onChange={(e) => set('language', e.target.value)} />
          </label>
          <label className="block">
            Code
            <textarea className={`${field} min-h-32 font-mono`} value={String(d.code ?? '')} onChange={(e) => set('code', e.target.value)} />
          </label>
        </>
      ) : null}

      {block.type === 'exercise' ? (
        <>
          <label className="block">
            Objectif
            <input className={field} value={String(d.objective ?? '')} onChange={(e) => set('objective', e.target.value)} />
          </label>
          <label className="block">
            Durée
            <input className={field} value={String(d.duration ?? '')} onChange={(e) => set('duration', e.target.value)} />
          </label>
          <label className="block">
            Consignes
            <textarea className={`${field} min-h-24`} value={String(d.instructions ?? '')} onChange={(e) => set('instructions', e.target.value)} />
          </label>
          <label className="block">
            Résultat attendu (formateur)
            <textarea className={`${field} min-h-16`} value={String(d.expected ?? '')} onChange={(e) => set('expected', e.target.value)} />
          </label>
          <label className="block">
            Correction (formateur)
            <textarea className={`${field} min-h-16`} value={String(d.correction ?? '')} onChange={(e) => set('correction', e.target.value)} />
          </label>
        </>
      ) : null}

      {block.type === 'assignment' ? (
        <>
          <label className="block">
            Consignes
            <textarea className={`${field} min-h-24`} value={String(d.instructions ?? '')} onChange={(e) => set('instructions', e.target.value)} />
          </label>
          <label className="block">
            Échéance
            <input className={field} value={String(d.dueAt ?? '')} onChange={(e) => set('dueAt', e.target.value)} />
          </label>
        </>
      ) : null}

      {block.type === 'form' || block.type === 'visio' || block.type === 'linkedin' ? (
        <label className="block">
          Description
          <textarea className={`${field} min-h-16`} value={String(d.description ?? d.instructions ?? '')} onChange={(e) => set(block.type === 'visio' ? 'instructions' : 'description', e.target.value)} />
        </label>
      ) : null}

      {block.type === 'checklist' ? (
        <label className="block">
          Tâches (une par ligne)
          <textarea
            className={`${field} min-h-24`}
            value={(Array.isArray(d.items) ? d.items : [])
              .map((item) => (item && typeof item === 'object' ? String((item as { label?: string }).label ?? '') : ''))
              .join('\n')}
            onChange={(e) =>
              set(
                'items',
                e.target.value.split('\n').map((label, i) => ({ id: `item_${i}`, label }))
              )
            }
          />
        </label>
      ) : null}
    </div>
  );
}

function AccordionSettings({
  data,
  onChange,
}: {
  data: Record<string, unknown>;
  onChange: (data: Record<string, unknown>) => void;
}) {
  const items = asItems(data.items);
  function update(next: Record<string, unknown>[]) {
    onChange({ ...data, items: next });
  }
  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <div key={index} className="rounded-lg border border-slate-200 p-2">
          <input
            className={field}
            value={String(item.title ?? '')}
            onChange={(e) => {
              const next = [...items];
              next[index] = { ...item, title: e.target.value };
              update(next);
            }}
            placeholder="Titre"
          />
          <textarea
            className={`${field} min-h-16`}
            value={String(item.body ?? '')}
            onChange={(e) => {
              const next = [...items];
              next[index] = { ...item, body: e.target.value };
              update(next);
            }}
            placeholder="Contenu"
          />
          <label className="mt-1 flex items-center gap-2 text-xs">
            <input
              type="checkbox"
              checked={Boolean(item.open)}
              onChange={(e) => {
                const next = [...items];
                next[index] = { ...item, open: e.target.checked };
                update(next);
              }}
            />
            Ouvert par défaut
          </label>
          <button
            type="button"
            className="mt-1 text-xs text-rose-700"
            onClick={() => update(items.filter((_, i) => i !== index))}
          >
            Retirer
          </button>
        </div>
      ))}
      <button
        type="button"
        className="text-sm text-[#377CF3]"
        onClick={() => update([...items, { title: 'Nouvelle question', body: '', open: false }])}
      >
        Ajouter un élément
      </button>
    </div>
  );
}

function TableSettings({
  data,
  onChange,
}: {
  data: Record<string, unknown>;
  onChange: (data: Record<string, unknown>) => void;
}) {
  const headers = Array.isArray(data.headers) ? data.headers.map(String) : ['Colonne 1'];
  const rows = Array.isArray(data.rows)
    ? data.rows.map((row) => (Array.isArray(row) ? row.map((c) => String(c ?? '')) : []))
    : [];

  function setHeaders(next: string[]) {
    onChange({
      ...data,
      headers: next,
      rows: rows.map((row) => next.map((_, i) => row[i] ?? '')),
    });
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1">
        {headers.map((h, i) => (
          <input
            key={i}
            className="w-24 rounded border border-slate-200 px-1 py-1 text-xs"
            value={h}
            onChange={(e) => {
              const next = [...headers];
              next[i] = e.target.value;
              setHeaders(next);
            }}
          />
        ))}
      </div>
      {rows.map((row, ri) => (
        <div key={ri} className="flex flex-wrap gap-1">
          {headers.map((_, ci) => (
            <input
              key={ci}
              className="w-24 rounded border border-slate-200 px-1 py-1 text-xs"
              value={row[ci] ?? ''}
              onChange={(e) => {
                const next = rows.map((r) => [...r]);
                next[ri][ci] = e.target.value;
                onChange({ ...data, rows: next });
              }}
            />
          ))}
          <button type="button" className="text-xs text-rose-700" onClick={() => onChange({ ...data, rows: rows.filter((_, i) => i !== ri) })}>
            ×
          </button>
        </div>
      ))}
      <div className="flex flex-wrap gap-2">
        <button type="button" className="text-xs text-[#377CF3]" onClick={() => setHeaders([...headers, `Colonne ${headers.length + 1}`])}>
          Ajouter une colonne
        </button>
        <button
          type="button"
          className="text-xs text-[#377CF3]"
          onClick={() => onChange({ ...data, rows: [...rows, headers.map(() => '')] })}
        >
          Ajouter une ligne
        </button>
      </div>
    </div>
  );
}

function GallerySettings({
  data,
  onChange,
}: {
  data: Record<string, unknown>;
  onChange: (data: Record<string, unknown>) => void;
}) {
  const images = asItems(data.images);
  return (
    <div className="space-y-2">
      {images.map((img, index) => (
        <div key={index} className="rounded-lg border border-slate-200 p-2">
          <input
            className={field}
            value={String(img.url ?? '')}
            onChange={(e) => {
              const next = [...images];
              next[index] = { ...img, url: e.target.value };
              onChange({ ...data, images: next });
            }}
            placeholder="URL de l’image"
          />
          <FileUploadButton
            accept="image/*"
            onUrl={(url) => {
              const next = [...images];
              next[index] = { ...img, url };
              onChange({ ...data, images: next });
            }}
          />
          <input
            className={field}
            value={String(img.alt ?? '')}
            onChange={(e) => {
              const next = [...images];
              next[index] = { ...img, alt: e.target.value };
              onChange({ ...data, images: next });
            }}
            placeholder="Texte alternatif"
          />
          <button
            type="button"
            className="mt-1 text-xs text-rose-700"
            onClick={() => onChange({ ...data, images: images.filter((_, i) => i !== index) })}
          >
            Retirer
          </button>
        </div>
      ))}
      <button
        type="button"
        className="text-sm text-[#377CF3]"
        onClick={() => onChange({ ...data, images: [...images, { url: '', alt: '', caption: '' }] })}
      >
        Ajouter une image
      </button>
    </div>
  );
}

function FileListSettings({
  data,
  onChange,
}: {
  data: Record<string, unknown>;
  onChange: (data: Record<string, unknown>) => void;
}) {
  const files = asItems(data.files);
  return (
    <div className="space-y-2">
      {files.map((file, index) => (
        <div key={index} className="rounded-lg border border-slate-200 p-2">
          <input
            className={field}
            value={String(file.label ?? file.title ?? '')}
            onChange={(e) => {
              const next = [...files];
              next[index] = { ...file, label: e.target.value };
              onChange({ ...data, files: next });
            }}
            placeholder="Libellé"
          />
          <input
            className={field}
            value={String(file.url ?? '')}
            onChange={(e) => {
              const next = [...files];
              next[index] = { ...file, url: e.target.value };
              onChange({ ...data, files: next });
            }}
            placeholder="URL"
          />
          <FileUploadButton
            accept=".pdf,.docx,.xlsx,.pptx,.csv,.txt,.zip,.png,.jpg,.jpeg,.webp"
            onUrl={(url) => {
              const next = [...files];
              next[index] = { ...file, url };
              onChange({ ...data, files: next });
            }}
          />
          <button
            type="button"
            className="mt-1 text-xs text-rose-700"
            onClick={() => onChange({ ...data, files: files.filter((_, i) => i !== index) })}
          >
            Retirer
          </button>
        </div>
      ))}
      <button
        type="button"
        className="text-sm text-[#377CF3]"
        onClick={() => onChange({ ...data, files: [...files, { url: '', label: 'Document' }] })}
      >
        Ajouter un fichier
      </button>
    </div>
  );
}

function QuizSettings({
  data,
  onChange,
}: {
  data: Record<string, unknown>;
  onChange: (data: Record<string, unknown>) => void;
}) {
  const questions = Array.isArray(data.questions) ? data.questions : [];
  return (
    <div className="space-y-2">
      <label className="block">
        Seuil de réussite (%)
        <input
          type="number"
          min={0}
          max={100}
          className={field}
          value={Number(data.passPercent ?? 70)}
          onChange={(e) => onChange({ ...data, passPercent: Number(e.target.value) })}
        />
      </label>
      {questions.map((q, index) => {
        const rec = q && typeof q === 'object' ? (q as Record<string, unknown>) : {};
        return (
          <div key={String(rec.id ?? index)} className="rounded-lg border border-slate-200 p-2">
            <input
              className="w-full rounded border border-slate-200 px-2 py-1 text-sm"
              value={String(rec.prompt ?? '')}
              onChange={(e) => {
                const next = [...questions];
                next[index] = { ...rec, prompt: e.target.value };
                onChange({ ...data, questions: next });
              }}
            />
            <input
              className="mt-1 w-full rounded border border-slate-200 px-2 py-1 text-sm"
              value={Array.isArray(rec.options) ? rec.options.join(' | ') : ''}
              onChange={(e) => {
                const next = [...questions];
                next[index] = { ...rec, options: e.target.value.split('|').map((s) => s.trim()) };
                onChange({ ...data, questions: next });
              }}
              placeholder="Options séparées par |"
            />
            <label className="mt-1 block text-xs">
              Index bonne réponse
              <input
                type="number"
                min={0}
                className="ml-2 w-16 rounded border border-slate-200 px-1"
                value={Number(rec.correctIndex ?? 0)}
                onChange={(e) => {
                  const next = [...questions];
                  next[index] = { ...rec, correctIndex: Number(e.target.value) };
                  onChange({ ...data, questions: next });
                }}
              />
            </label>
            <button
              type="button"
              className="mt-1 text-xs text-rose-700"
              onClick={() => onChange({ ...data, questions: questions.filter((_, i) => i !== index) })}
            >
              Retirer la question
            </button>
          </div>
        );
      })}
      <button
        type="button"
        className="text-sm text-[#377CF3]"
        onClick={() =>
          onChange({
            ...data,
            questions: [
              ...questions,
              { id: `q_${Date.now()}`, prompt: 'Nouvelle question', options: ['A', 'B'], correctIndex: 0 },
            ],
          })
        }
      >
        Ajouter une question
      </button>
    </div>
  );
}
