'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  BLOCK_CATALOG,
  createEmptyBlock,
  type LessonBlock,
  type LessonBlockType,
} from '@/lib/lms/blocks';
import {
  copyBlockToLessonAction,
  publishLessonAction,
  restoreLessonVersionAction,
  saveLessonDraftAction,
} from '@/app/admin/formations/lesson-actions';
import { LessonBlocksView } from '@/components/lms/blocks/LessonBlocksView';
import { BlockSettingsPanel } from '@/components/admin/lms/BlockSettingsPanel';
import type { LessonVersion } from '@/lib/lms/lesson-document';

type TreeLesson = { id: string; title: string; moduleId: string };
type TreeModule = { id: string; title: string; lessons: TreeLesson[] };

type SaveState = 'idle' | 'dirty' | 'saving' | 'saved' | 'error' | 'conflict';

export function LessonBlockEditor({
  courseId,
  courseTitle,
  courseSlug,
  moduleId,
  lessonId,
  initialTitle,
  initialDuration,
  initialBlocks,
  initialUpdatedAt,
  versions,
  modules,
}: {
  courseId: string;
  courseTitle: string;
  courseSlug: string;
  moduleId: string;
  lessonId: string;
  initialTitle: string;
  initialDuration: number | null;
  initialBlocks: LessonBlock[];
  initialUpdatedAt: string;
  versions: LessonVersion[];
  modules: TreeModule[];
}) {
  const [title, setTitle] = useState(initialTitle);
  const [duration, setDuration] = useState(initialDuration ? String(initialDuration) : '');
  const [blocks, setBlocks] = useState<LessonBlock[]>(initialBlocks);
  const [selectedId, setSelectedId] = useState<string | null>(initialBlocks[0]?.id ?? null);
  const [updatedAt, setUpdatedAt] = useState(initialUpdatedAt);
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [error, setError] = useState<string | null>(null);
  const [plusOpen, setPlusOpen] = useState(false);
  const [preview, setPreview] = useState<'desktop' | 'mobile'>('desktop');
  const [history, setHistory] = useState<LessonBlock[][]>([initialBlocks]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [search, setSearch] = useState('');
  const [paletteQuery, setPaletteQuery] = useState('');
  const [copyTargetId, setCopyTargetId] = useState('');
  const [dragId, setDragId] = useState<string | null>(null);
  const [scheduledPublishAt, setScheduledPublishAt] = useState('');

  const selected = blocks.find((b) => b.id === selectedId) ?? null;
  const primary = BLOCK_CATALOG.filter((b) => b.primary);
  const extra = BLOCK_CATALOG.filter((b) => !b.primary);
  const paletteFiltered = BLOCK_CATALOG.filter((item) => {
    const q = paletteQuery.trim().toLowerCase();
    if (!q) return true;
    return `${item.label} ${item.description}`.toLowerCase().includes(q);
  });
  const allLessons = modules.flatMap((m) => m.lessons);

  function pushHistory(next: LessonBlock[]) {
    const sliced = history.slice(0, historyIndex + 1);
    sliced.push(next);
    setHistory(sliced.slice(-40));
    setHistoryIndex(Math.min(sliced.length, 40) - 1);
  }

  function updateBlocks(next: LessonBlock[]) {
    setBlocks(next);
    setSaveState('dirty');
    pushHistory(next);
  }

  function addBlock(type: LessonBlockType, at?: number) {
    const block = createEmptyBlock(type);
    const next = [...blocks];
    const index = at == null ? next.length : at;
    next.splice(index, 0, block);
    updateBlocks(next);
    setSelectedId(block.id);
    setPlusOpen(false);
  }

  function move(id: string, dir: -1 | 1) {
    const index = blocks.findIndex((b) => b.id === id);
    const target = index + dir;
    if (index < 0 || target < 0 || target >= blocks.length) return;
    const next = [...blocks];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    updateBlocks(next);
  }

  function dropOn(targetId: string) {
    if (!dragId || dragId === targetId) {
      setDragId(null);
      return;
    }
    const from = blocks.findIndex((b) => b.id === dragId);
    const to = blocks.findIndex((b) => b.id === targetId);
    if (from < 0 || to < 0) {
      setDragId(null);
      return;
    }
    const next = [...blocks];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    updateBlocks(next);
    setDragId(null);
  }

  async function saveDraft() {
    setSaveState('saving');
    setError(null);
    const res = await saveLessonDraftAction({
      lessonId,
      title,
      durationMinutes: duration ? parseInt(duration, 10) : null,
      blocks,
      expectedUpdatedAt: updatedAt,
    });
    if (!res.ok) {
      setSaveState(res.conflict ? 'conflict' : 'error');
      setError(res.error);
      return;
    }
    setUpdatedAt(res.updatedAt);
    setSaveState('saved');
  }

  async function publish() {
    setSaveState('saving');
    setError(null);
    const saved = await saveLessonDraftAction({
      lessonId,
      title,
      durationMinutes: duration ? parseInt(duration, 10) : null,
      blocks,
      expectedUpdatedAt: updatedAt,
    });
    if (!saved.ok) {
      setSaveState(saved.conflict ? 'conflict' : 'error');
      setError(saved.error);
      return;
    }
    const res = await publishLessonAction({
      lessonId,
      blocks,
      expectedUpdatedAt: saved.updatedAt,
      scheduledPublishAt: scheduledPublishAt
        ? new Date(scheduledPublishAt).toISOString()
        : null,
    });
    if (!res.ok) {
      setSaveState(res.conflict ? 'conflict' : 'error');
      setError(res.error);
      return;
    }
    setUpdatedAt(res.updatedAt);
    setSaveState('saved');
  }

  useEffect(() => {
    if (saveState !== 'dirty') return;
    const t = setTimeout(() => {
      void saveDraft();
    }, 2500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blocks, title, duration, saveState]);

  const filteredModules = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return modules;
    return modules
      .map((m) => ({
        ...m,
        lessons: m.lessons.filter((l) => l.title.toLowerCase().includes(q)),
      }))
      .filter((m) => m.lessons.length > 0 || m.title.toLowerCase().includes(q));
  }, [modules, search]);

  const saveLabel =
    saveState === 'dirty'
      ? 'Modifications en attente'
      : saveState === 'saving'
        ? 'Enregistrement en cours'
        : saveState === 'saved'
          ? 'Modifications enregistrées'
          : saveState === 'conflict'
            ? 'Conflit de modification'
            : saveState === 'error'
              ? 'Erreur de sauvegarde'
              : 'Brouillon';

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F9FC]">
      <header className="sticky top-0 z-20 flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white px-3 py-2">
        <Link href={`/admin/formations/${courseId}`} className="text-sm text-[#377CF3] hover:underline">
          Retour
        </Link>
        <span className="text-sm font-medium text-slate-800">{courseTitle}</span>
        <span className="text-xs text-slate-500">{saveLabel}</span>
        <div className="ml-auto flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm"
            onClick={() => {
              if (historyIndex <= 0) return;
              const nextIndex = historyIndex - 1;
              setHistoryIndex(nextIndex);
              setBlocks(history[nextIndex]);
              setSaveState('dirty');
            }}
          >
            Annuler
          </button>
          <button
            type="button"
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm"
            onClick={() => {
              if (historyIndex >= history.length - 1) return;
              const nextIndex = historyIndex + 1;
              setHistoryIndex(nextIndex);
              setBlocks(history[nextIndex]);
              setSaveState('dirty');
            }}
          >
            Rétablir
          </button>
          <button type="button" onClick={() => void saveDraft()} className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm">
            Enregistrer
          </button>
          <button
            type="button"
            onClick={() => setPreview('desktop')}
            className={`rounded-lg px-3 py-1.5 text-sm ${preview === 'desktop' ? 'bg-slate-900 text-white' : 'border border-slate-200'}`}
          >
            Ordinateur
          </button>
          <button
            type="button"
            onClick={() => setPreview('mobile')}
            className={`rounded-lg px-3 py-1.5 text-sm ${preview === 'mobile' ? 'bg-slate-900 text-white' : 'border border-slate-200'}`}
          >
            Mobile
          </button>
          <Link
            href={`/espace-apprenant/cours/${courseSlug}?preview=1`}
            target="_blank"
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm"
          >
            Voir comme un apprenant
          </Link>
          <Link
            href={`/espace-apprenant/cours/${courseSlug}?preview=1&role=formateur`}
            target="_blank"
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm"
          >
            Voir comme un formateur
          </Link>
          <label className="flex items-center gap-2 text-xs text-slate-600">
            Publication programmée
            <input
              type="datetime-local"
              value={scheduledPublishAt}
              onChange={(e) => setScheduledPublishAt(e.target.value)}
              className="rounded-lg border border-slate-200 px-2 py-1"
            />
          </label>
          <button
            type="button"
            onClick={() => void publish()}
            className="rounded-lg bg-[#377CF3] px-3 py-1.5 text-sm font-semibold text-white"
          >
            Publier
          </button>
        </div>
      </header>

      {error ? (
        <p className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-950" role="alert">
          {error}
        </p>
      ) : null}

      <div className="grid flex-1 lg:grid-cols-[240px_minmax(0,1fr)_280px]">
        <aside className="border-r border-slate-200 bg-white p-3">
          <label className="block text-xs font-medium text-slate-500">
            Rechercher une leçon
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
            />
          </label>
          <nav className="mt-3 space-y-3">
            {filteredModules.map((mod) => (
              <div key={mod.id}>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{mod.title}</p>
                <ul className="mt-1 space-y-0.5">
                  {mod.lessons.map((lesson) => (
                    <li key={lesson.id}>
                      <Link
                        href={`/admin/formations/${courseId}/modules/${lesson.moduleId}/lecons/${lesson.id}`}
                        className={`block rounded-lg px-2 py-1.5 text-sm ${
                          lesson.id === lessonId ? 'bg-[#EAF3FF] font-medium text-[#377CF3]' : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {lesson.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        <main className="p-4">
          <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_120px]">
            <label className="text-sm">
              Titre de la leçon
              <input
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setSaveState('dirty');
                }}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
              />
            </label>
            <label className="text-sm">
              Durée (min)
              <input
                type="number"
                min={0}
                value={duration}
                onChange={(e) => {
                  setDuration(e.target.value);
                  setSaveState('dirty');
                }}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
              />
            </label>
          </div>

          <div className="mb-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => addBlock('richtext', 0)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              + Ajouter un bloc en début
            </button>
            <label className="text-sm">
              Rechercher un bloc
              <input
                value={paletteQuery}
                onChange={(e) => setPaletteQuery(e.target.value)}
                className="ml-2 rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
              />
            </label>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            {(paletteQuery ? paletteFiltered.filter((b) => b.primary) : primary).map((item) => (
              <button
                key={item.type}
                type="button"
                onClick={() => addBlock(item.type)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-sm hover:border-[#377CF3]"
              >
                <span className="block font-semibold text-slate-900">+ {item.label}</span>
                <span className="block text-xs text-slate-500">{item.description}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPlusOpen((v) => !v)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold"
            >
              + Plus
            </button>
          </div>

          {plusOpen || paletteQuery ? (
            <div className="mb-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {(paletteQuery ? paletteFiltered.filter((b) => !b.primary) : extra).map((item) => (
                <button
                  key={item.type}
                  type="button"
                  onClick={() => addBlock(item.type)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-sm hover:border-[#377CF3]"
                >
                  <span className="block font-semibold">{item.label}</span>
                  <span className="block text-xs text-slate-500">{item.description}</span>
                </button>
              ))}
            </div>
          ) : null}

          <div className={`mx-auto space-y-3 ${preview === 'mobile' ? 'max-w-sm' : 'max-w-3xl'}`}>
            {blocks.map((block, index) => (
              <article
                key={block.id}
                draggable
                onDragStart={() => setDragId(block.id)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => dropOn(block.id)}
                className={`rounded-xl border bg-white p-3 ${selectedId === block.id ? 'border-[#377CF3]' : 'border-slate-200'}`}
              >
                <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <button type="button" onClick={() => setSelectedId(block.id)} className="font-semibold uppercase">
                    {BLOCK_CATALOG.find((c) => c.type === block.type)?.label ?? block.type}
                  </button>
                  {block.hidden ? <span>Masqué</span> : null}
                  <button type="button" onClick={() => addBlock('richtext', index)} className="ml-auto hover:text-[#377CF3]">
                    Ajouter au-dessus
                  </button>
                  <button type="button" onClick={() => move(block.id, -1)}>
                    Monter
                  </button>
                  <button type="button" onClick={() => move(block.id, 1)}>
                    Descendre
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const copy = { ...block, id: createEmptyBlock(block.type).id, data: { ...block.data } };
                      const next = [...blocks];
                      next.splice(index + 1, 0, copy);
                      updateBlocks(next);
                    }}
                  >
                    Dupliquer
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateBlocks(blocks.map((b) => (b.id === block.id ? { ...b, hidden: !b.hidden } : b)))
                    }
                  >
                    {block.hidden ? 'Afficher' : 'Masquer'}
                  </button>
                  <button
                    type="button"
                    className="text-rose-700"
                    onClick={() => {
                      if (!confirm('Supprimer ce bloc ?')) return;
                      updateBlocks(blocks.filter((b) => b.id !== block.id));
                    }}
                  >
                    Supprimer
                  </button>
                </div>
                <LessonBlocksView blocks={[{ ...block, hidden: false }]} lessonId={lessonId} previewMode />
              </article>
            ))}
            <button
              type="button"
              onClick={() => addBlock('richtext')}
              className="w-full rounded-xl border border-dashed border-slate-300 py-3 text-sm text-slate-600"
            >
              + Ajouter un bloc en fin de leçon
            </button>
          </div>
        </main>

        <aside className="border-l border-slate-200 bg-white p-3">
          <h2 className="text-sm font-semibold text-slate-900">Paramètres du bloc</h2>
          {selected ? (
            <>
              <BlockSettingsPanel
                block={selected}
                onChange={(data) =>
                  updateBlocks(blocks.map((b) => (b.id === selected.id ? { ...b, data } : b)))
                }
              />
              <div className="mt-4 space-y-2 rounded-lg border border-slate-200 p-2">
                <p className="text-xs font-medium text-slate-600">Copier vers une autre leçon</p>
                <select
                  value={copyTargetId}
                  onChange={(e) => setCopyTargetId(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
                >
                  <option value="">Choisir une leçon</option>
                  {allLessons
                    .filter((l) => l.id !== lessonId)
                    .map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.title}
                      </option>
                    ))}
                </select>
                <button
                  type="button"
                  className="text-sm text-[#377CF3]"
                  disabled={!copyTargetId}
                  onClick={() => {
                    if (!selected || !copyTargetId) return;
                    void (async () => {
                      const saved = await saveLessonDraftAction({
                        lessonId,
                        title,
                        durationMinutes: duration ? parseInt(duration, 10) : null,
                        blocks,
                        expectedUpdatedAt: updatedAt,
                      });
                      if (!saved.ok) {
                        setError(saved.error);
                        return;
                      }
                      setUpdatedAt(saved.updatedAt);
                      const res = await copyBlockToLessonAction({
                        sourceLessonId: lessonId,
                        targetLessonId: copyTargetId,
                        blockId: selected.id,
                      });
                      if (!res.ok) setError(res.error);
                      else setError(null);
                    })();
                  }}
                >
                  Copier ce bloc
                </button>
              </div>
            </>
          ) : (
            <p className="mt-2 text-sm text-slate-500">Sélectionnez un bloc.</p>
          )}

          <h2 className="mt-6 text-sm font-semibold text-slate-900">Historique</h2>
          {versions.length === 0 ? (
            <p className="mt-2 text-xs text-slate-500">Aucune publication antérieure.</p>
          ) : (
            <ul className="mt-2 space-y-2">
              {versions
                .slice()
                .reverse()
                .map((v) => (
                  <li key={v.id} className="rounded-lg border border-slate-200 p-2 text-xs">
                    <p>{v.label}</p>
                    <button
                      type="button"
                      className="mt-1 text-[#377CF3]"
                      onClick={() =>
                        void restoreLessonVersionAction({ lessonId, versionId: v.id }).then((res) => {
                          if (!res.ok) setError(res.error);
                          else window.location.reload();
                        })
                      }
                    >
                      Restaurer en brouillon
                    </button>
                  </li>
                ))}
            </ul>
          )}
          <p className="mt-4 text-xs text-slate-500">
            Module : {moduleId.slice(0, 8)}… Les brouillons ne sont visibles qu’après publication.
          </p>
        </aside>
      </div>
    </div>
  );
}