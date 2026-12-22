'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Play,
  FileText,
  LayoutList,
  Menu,
  ExternalLink,
  Link2,
  BookOpen,
  Download,
  FileSpreadsheet,
} from 'lucide-react';
import { YouTubeOrVideoEmbed } from '@/components/YouTubeOrVideoEmbed';
import { LessonMediaPreview } from '@/components/lms/LessonMediaPreview';
import { SatisfactionSurvey } from '@/components/SatisfactionSurvey';
import { QuestionnairePositionnementBanner } from '@/components/espace-apprenant/QuestionnairePositionnementBanner';
import { QuestionnaireSatisfactionBanner } from '@/components/espace-apprenant/QuestionnaireSatisfactionBanner';
import { AvisGoogleBanner } from '@/components/espace-apprenant/AvisGoogleBanner';
import {
  isSpreadsheetResource,
  spreadsheetDownloadUrl,
} from '@/lib/lesson-types';
import { escapeHtml } from '@/lib/contact-form-validation';
import { toProtectedCourseFileHref } from '@/lib/course-file-url';
import { LessonBlocksView } from '@/components/lms/blocks/LessonBlocksView';
import { QuizPlayer } from '@/components/lms/QuizPlayer';
import type { LessonBlock } from '@/lib/lms/blocks';
import { PlateformeBrandLogo } from '@/components/plateforme/PlateformeBrandLogo';

function plainTextToSafeHtml(text: string): string {
  return escapeHtml(text).replace(/\n/g, '<br />');
}
/** Modules / leçons d’intro : pas de CTA fin de formation ni avis Google. */
function isIntroductionPart(moduleTitle?: string | null, lessonTitle?: string | null): boolean {
  const hay = `${moduleTitle ?? ''} ${lessonTitle ?? ''}`.toLowerCase();
  return (
    /\bintroduc/.test(hay) ||
    /\bintroduction\b/.test(hay) ||
    /\baccueil\b/.test(hay) ||
    /\bbienvenue\b/.test(hay) ||
    /\bpr[ée]sentation\b/.test(hay)
  );
}


interface LessonResource {
  id: string;
  title: string;
  file_url: string;
  file_type: string | null;
}

interface Lesson {
  id: string;
  title: string;
  type: string;
  order_index: number;
  duration_minutes?: number;
  content_url?: string | null;
  content_text?: string | null;
  blocks?: LessonBlock[] | null;
}

interface Module {
  id: string;
  title: string;
  order_index: number;
  lessons: Lesson[];
}

interface Props {
  course: { id: string; slug: string; title: string; description?: string };
  modules: Module[];
  completedLessonIds: string[];
  enrollmentId?: string;
  userId: string;
  progressPercent: number;
  lessonResources?: Record<string, LessonResource[]>;
  previewMode?: boolean;
}

export function CourseViewer({
  course,
  modules,
  completedLessonIds,
  enrollmentId,
  userId,
  progressPercent,
  lessonResources = {},
  previewMode = false,
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const allLessons = modules.flatMap((m) => m.lessons.map((l) => ({ ...l, moduleTitle: m.title })));
  const firstLesson = allLessons[0];
  const storageKey = `ofc:last-lesson:${course.id}:${userId}`;
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(firstLesson?.id ?? null);

  useEffect(() => {
    const fromUrl = searchParams.get('lesson');
    const fromStore =
      typeof window !== 'undefined' ? window.localStorage.getItem(storageKey) : null;
    const candidate = fromUrl || fromStore;
    if (candidate && allLessons.some((l) => l.id === candidate)) {
      setSelectedLessonId(candidate);
    }
    // allLessons identity changes every render; ids are stable for a given course load
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.id, storageKey, searchParams]);

  useEffect(() => {
    if (!selectedLessonId || previewMode) return;
    window.localStorage.setItem(storageKey, selectedLessonId);
  }, [selectedLessonId, storageKey, previewMode]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedPdfIndex, setSelectedPdfIndex] = useState(0);
  const selectedLesson = allLessons.find((l) => l.id === selectedLessonId);

  const resList = selectedLessonId ? (lessonResources[selectedLessonId] ?? []) : [];
  const pdfResources = resList.filter((r) => r.file_type === 'pdf');

  // Bases Excel du module courant (toutes leçons du module) — affichées sous le titre module
  const currentModule = modules.find((m) =>
    (m.lessons ?? []).some((l) => l.id === selectedLessonId)
  );
  const moduleSpreadsheetResources = (() => {
    if (!currentModule) return [] as LessonResource[];
    const seen = new Set<string>();
    const list: LessonResource[] = [];
    for (const lesson of currentModule.lessons ?? []) {
      for (const r of lessonResources[lesson.id] ?? []) {
        if (
          !isSpreadsheetResource({
            fileUrl: r.file_url,
            fileType: r.file_type,
            title: r.title,
          })
        ) {
          continue;
        }
        const key = r.file_url;
        if (seen.has(key)) continue;
        seen.add(key);
        list.push(r);
      }
      if (
        lesson.type === 'lien' &&
        lesson.content_url &&
        isSpreadsheetResource({ fileUrl: lesson.content_url, title: lesson.title })
      ) {
        const key = lesson.content_url;
        if (!seen.has(key)) {
          seen.add(key);
          list.push({
            id: `lesson-${lesson.id}`,
            title: lesson.title,
            file_url: lesson.content_url,
            file_type: 'xlsx',
          });
        }
      }
    }
    return list;
  })();

  const markCompleteQuietly = async (lessonId: string) => {
    if (!enrollmentId) return;
    try {
      await fetch('/api/lesson-progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lessonId, completed: true }),
      });
      router.refresh();
    } catch {
      /* ignore */
    }
  };

  const currentIndex = allLessons.findIndex((l) => l.id === selectedLessonId);
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < allLessons.length - 1
      ? allLessons[currentIndex + 1]
      : null;

  // Progression silencieuse : après 5 s de consultation (sans bouton)
  const viewedRef = useRef<Set<string>>(new Set());
  useEffect(() => {
    if (previewMode || !selectedLessonId || !enrollmentId || completedLessonIds.includes(selectedLessonId)) {
      return;
    }
    if (viewedRef.current.has(selectedLessonId)) return;
    const t = setTimeout(() => {
      viewedRef.current.add(selectedLessonId);
      void markCompleteQuietly(selectedLessonId);
    }, 5000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mark on lesson change only
  }, [selectedLessonId, enrollmentId, completedLessonIds]);

  const icon = (type: string) => {
    switch (type) {
      case 'video':
        return <Play size={16} strokeWidth={1.5} />;
      case 'pdf':
        return <FileText size={16} strokeWidth={1.5} />;
      case 'lien':
        return <Link2 size={16} strokeWidth={1.5} />;
      case 'quiz':
        return <LayoutList size={16} strokeWidth={1.5} />;
      default:
        return <FileText size={16} strokeWidth={1.5} />;
    }
  };

  const goToLesson = (id: string) => {
    setSelectedLessonId(id);
    setSelectedPdfIndex(0);
    setSidebarOpen(false);
  };

  return (
    <div className="flex flex-col lg:flex-row">
      <header className="sticky top-0 z-30 flex h-14 items-center border-b border-slate-200 bg-white px-4 lg:hidden">
        <Link href="/espace-apprenant" className="inline-flex" title="Espace apprenant">
          <PlateformeBrandLogo
            priority
            className="h-8 w-auto max-w-[10.5rem] object-contain object-left"
          />
        </Link>
      </header>

      <div className="border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
        <select
          value={selectedLessonId ?? ''}
          onChange={(e) => {
            if (e.target.value) goToLesson(e.target.value);
          }}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-900 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20"
        >
          {allLessons.map((l) => (
            <option key={l.id} value={l.id}>
              {l.moduleTitle} — {l.title}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        onClick={() => setSidebarOpen(true)}
        className="fixed bottom-6 right-6 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-lg lg:hidden"
        aria-label="Programme"
      >
        <Menu size={24} strokeWidth={1.5} />
      </button>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-40 h-screen w-72 overflow-y-auto border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="border-b border-slate-200 p-4">
          <Link href="/espace-apprenant" className="mb-3 inline-flex" title="Espace apprenant">
            <PlateformeBrandLogo className="h-8 w-auto max-w-[10.5rem] object-contain object-left" />
          </Link>
          <div className="flex items-center justify-between">
            <Link
              href="/espace-apprenant/mes-formations"
              className="text-sm text-[var(--accent)] hover:underline"
            >
              ← Mes formations
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="rounded p-2 lg:hidden"
              aria-label="Fermer"
            >
              ×
            </button>
          </div>
          <h1 className="mt-2 font-display text-lg font-bold text-slate-900">{course.title}</h1>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-[var(--accent)]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="mt-1 text-xs text-slate-500">{progressPercent}% consulté</p>
          <p className="mt-2 text-xs text-slate-500">
            {allLessons.length === 0
              ? 'Aucune leçon n’est encore publiée pour cette formation.'
              : 'Ouvrez une leçon dans le menu pour la consulter.'}
          </p>
        </div>
        <nav className="p-2">
          {modules.map((m) => (
            <div key={m.id} className="mb-4">
              <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                {m.title}
              </p>
              <ul className="space-y-0.5">
                {(m.lessons ?? []).map((l) => {
                  const isCompleted = completedLessonIds.includes(l.id);
                  const isSelected = selectedLessonId === l.id;
                  return (
                    <li key={l.id}>
                      <button
                        type="button"
                        onClick={() => goToLesson(l.id)}
                        className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                          isSelected
                            ? 'bg-[var(--accent-soft)] font-medium text-[var(--accent)]'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {isCompleted ? (
                          <Check size={18} strokeWidth={2} className="shrink-0 text-emerald-500" />
                        ) : (
                          <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center text-slate-400">
                            {icon(l.type)}
                          </span>
                        )}
                        <span className="truncate">{l.title}</span>
                        {l.duration_minutes ? (
                          <span className="ml-auto text-xs text-slate-400">
                            {l.duration_minutes} min
                          </span>
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 p-4 lg:ml-72 lg:p-8 lg:pt-8">
        {selectedLesson ? (
          <div className="mx-auto max-w-4xl">
            <div className="mb-4 space-y-3">
              <QuestionnairePositionnementBanner compact />
              {!isIntroductionPart(currentModule?.title, selectedLesson.title) &&
              progressPercent >= 50 ? (
                <QuestionnaireSatisfactionBanner compact />
              ) : null}
              {!isIntroductionPart(currentModule?.title, selectedLesson.title) &&
              progressPercent >= 50 ? (
                <AvisGoogleBanner compact />
              ) : null}
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-8">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <span>{currentModule?.title ?? 'Module'}</span>
                <ChevronRight size={16} strokeWidth={1.5} />
                <span className="font-medium text-slate-700">{selectedLesson.title}</span>
              </div>

              {moduleSpreadsheetResources.length > 0 ? (
                <div className="mt-4 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Base de prompts Excel
                  </p>
                  {moduleSpreadsheetResources.map((r) => {
                    const href = toProtectedCourseFileHref(spreadsheetDownloadUrl(r.file_url));
                    const isDirectFile =
                      /\.(xlsx|xls|csv)(\?|$)/i.test(r.file_url) ||
                      r.file_url.startsWith('/');
                    return (
                      <a
                        key={r.id}
                        href={href}
                        download={isDirectFile ? true : undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-100"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-emerald-700 shadow-sm ring-1 ring-emerald-100">
                          <FileSpreadsheet size={20} strokeWidth={1.5} />
                        </span>
                        <span className="min-w-0 flex-1 truncate">
                          {r.title || 'Télécharger la base de prompts'}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1.5 text-emerald-800">
                          <Download size={16} strokeWidth={1.75} />
                          Télécharger
                        </span>
                      </a>
                    );
                  })}
                </div>
              ) : null}

              <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">
                {selectedLesson.title}
              </h2>

              <div className="mt-8 min-h-[200px]">
                {selectedLesson.blocks && selectedLesson.blocks.length > 0 ? (
                  <LessonBlocksView
                    blocks={selectedLesson.blocks}
                    lessonId={selectedLesson.id}
                    previewMode={previewMode}
                  />
                ) : selectedLesson.type === 'video' && selectedLesson.content_url ? (
                  <YouTubeOrVideoEmbed url={selectedLesson.content_url} />
                ) : selectedLesson.type === 'video' ? (
                  <div className="rounded-xl bg-slate-100 p-12 text-center">
                    <p className="text-slate-500">Aucune vidéo configurée pour cette leçon</p>
                  </div>
                ) : selectedLesson.type === 'texte' && selectedLesson.content_text ? (
                  <div
                    className="prose prose-slate max-w-none rounded-xl border border-slate-200 bg-white p-6 prose-p:text-pretty sm:prose-p:text-justify sm:prose-p:hyphens-auto"
                    dangerouslySetInnerHTML={{
                      __html: plainTextToSafeHtml(selectedLesson.content_text),
                    }}
                  />
                ) : selectedLesson.type === 'texte' ? (
                  <div className="rounded-xl bg-slate-100 p-12 text-center">
                    <p className="text-slate-500">Aucun contenu texte pour cette leçon</p>
                  </div>
                ) : selectedLesson.type === 'pdf' &&
                  (selectedLesson.content_url || pdfResources.length > 0) ? (
                  (() => {
                    const mainPdfUrl =
                      selectedLesson.content_url ?? pdfResources[selectedPdfIndex]?.file_url;
                    return (
                      <div className="space-y-3">
                        {pdfResources.length > 1 && !selectedLesson.content_url && (
                          <div className="flex gap-2 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-2">
                            {pdfResources.map((r, i) => (
                              <button
                                key={r.id}
                                type="button"
                                onClick={() => setSelectedPdfIndex(i)}
                                className={`shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium ${
                                  i === selectedPdfIndex
                                    ? 'bg-[var(--accent)] text-white'
                                    : 'bg-white text-slate-600 hover:bg-slate-100'
                                }`}
                              >
                                {r.title}
                              </button>
                            ))}
                          </div>
                        )}
                        {mainPdfUrl ? (
                          <LessonMediaPreview
                            type="pdf"
                            contentUrl={mainPdfUrl}
                            title={selectedLesson.title}
                          />
                        ) : null}
                      </div>
                    );
                  })()
                ) : selectedLesson.type === 'pdf' ? (
                  <div className="rounded-xl bg-slate-100 p-12 text-center">
                    <p className="text-slate-500">Aucun PDF configuré pour cette leçon</p>
                  </div>
                ) : selectedLesson.type === 'lien' ? (
                  <LessonMediaPreview
                    type="lien"
                    contentUrl={selectedLesson.content_url}
                    contentText={selectedLesson.content_text}
                    title={selectedLesson.title}
                  />
                ) : selectedLesson.type === 'quiz' ? (
                  <QuizPlayer lessonId={selectedLesson.id} previewMode={previewMode} />
                ) : (
                  <div className="rounded-xl bg-slate-100 p-12 text-center">
                    <p className="text-slate-500">Contenu non disponible</p>
                  </div>
                )}
              </div>

              {resList.length > 0 && (
                <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                  <h3 className="mb-3 flex items-center gap-2 font-semibold text-slate-800">
                    <FileText size={18} strokeWidth={1.5} />
                    Supports de la leçon
                  </h3>
                  <ul className="space-y-2">
                    {resList.map((r) => (
                      <li
                        key={r.id}
                        className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 sm:flex-row sm:items-center"
                      >
                        <span className="min-w-0 flex-1 truncate text-sm font-medium text-slate-800">
                          {r.title || r.file_url}
                        </span>
                        <div className="flex shrink-0 gap-2">
                          <a
                            href={toProtectedCourseFileHref(r.file_url)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                          >
                            <ExternalLink size={14} strokeWidth={1.5} />
                            Voir
                          </a>
                          <a
                            href={toProtectedCourseFileHref(r.file_url)}
                            download
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#377CF3] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#2A6BD9]"
                          >
                            <Download size={14} strokeWidth={1.5} />
                            Télécharger
                          </a>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between md:mt-8">
                {prevLesson ? (
                  <button
                    type="button"
                    onClick={() => goToLesson(prevLesson.id)}
                    className="flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <ChevronLeft size={20} strokeWidth={1.5} />
                    Leçon précédente
                  </button>
                ) : (
                  <span />
                )}
                {nextLesson ? (
                  <button
                    type="button"
                    onClick={() => goToLesson(nextLesson.id)}
                    className="flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 font-semibold text-white hover:bg-blue-700"
                  >
                    Leçon suivante
                    <ChevronRight size={20} strokeWidth={1.5} />
                  </button>
                ) : null}
              </div>
            </div>

            {progressPercent >= 100 && (
              <div className="mx-auto mt-10 max-w-2xl space-y-6">
                <QuestionnaireSatisfactionBanner />
                <AvisGoogleBanner />
                <SatisfactionSurvey
                  courseId={course.id}
                  courseTitle={course.title}
                  onSubmitted={() => router.refresh()}
                />
                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <p className="font-semibold text-slate-900">Formation terminée</p>
                  <p className="mt-1 text-sm text-slate-600">
                    Téléchargez votre attestation de suivi.
                  </p>
                  <Link
                    href={`/espace-apprenant/attestation/${course.id}`}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 font-medium text-white hover:bg-[var(--accent)]/90"
                  >
                    Obtenir l&apos;attestation
                  </Link>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mx-auto max-w-4xl space-y-4">
            <QuestionnairePositionnementBanner compact />
            <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-white">
              <BookOpen size={48} strokeWidth={1} className="text-slate-300" />
              <p className="mt-4 font-medium text-slate-600">
                {allLessons.length === 0
                  ? 'Le contenu de cette formation n’est pas encore disponible dans l’espace apprenant.'
                  : 'Sélectionnez une leçon dans le menu'}
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
