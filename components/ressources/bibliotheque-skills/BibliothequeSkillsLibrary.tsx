'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { SKILL_LIBRARY_CATEGORIES } from '@/lib/bibliotheque-skills/categories';
import { LIBRARY_RESOURCES } from '@/lib/bibliotheque-skills';
import { matchesResource, type LibraryFilters } from '@/lib/bibliotheque-skills/search';
import type { LibraryResource, SkillPlatform } from '@/lib/bibliotheque-skills/types';
import { CLAUDE_APP_URL, CHATGPT_APP_URL } from '@/lib/bibliotheque-skills/verification';
import { copyText } from './copy-text';

const SUGGESTIONS = [
  'Compte rendu de chantier',
  'Analyse DCE',
  'Mémoire technique',
  'Devis',
  'Planning',
  'DOE',
];

const METIERS = [
  { id: 'conducteur-de-travaux', label: 'Conducteur de travaux' },
  { id: 'charge-affaires', label: 'Chargé d’affaires' },
  { id: 'dirigeant', label: 'Dirigeant' },
  { id: 'maitre-oeuvre', label: 'Maître d’œuvre' },
  { id: 'bureau-etudes', label: 'Bureau d’études' },
  { id: 'assistant-administratif', label: 'Assistant administratif' },
  { id: 'responsable-qse', label: 'Responsable QSE' },
] as const;

const CATEGORY_LABEL = Object.fromEntries(
  SKILL_LIBRARY_CATEGORIES.map((category) => [category.id, category.label]),
);

function statusLabel(resource: LibraryResource, platform: SkillPlatform): string {
  const variant = platform === 'claude' ? resource.claude : resource.chatgpt;
  if (!variant) return 'Indisponible';
  if (variant.status === 'disponible') return 'Fichier disponible';
  if (variant.status === 'instructions-uniquement') return 'Instructions uniquement';
  if (variant.status === 'a-verifier') return 'À vérifier';
  if (variant.status === 'incompatible') return 'Incompatible';
  return 'Indisponible';
}

export function BibliothequeSkillsLibrary() {
  const searchId = useId();
  const [filters, setFilters] = useState<LibraryFilters>({
    query: '',
    platform: 'all',
    kind: 'all',
    category: 'all',
    metier: 'all',
    fileType: 'all',
  });
  const [moreOpen, setMoreOpen] = useState(false);
  const [active, setActive] = useState<LibraryResource | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const results = useMemo(
    () => LIBRARY_RESOURCES.filter((resource) => matchesResource(resource, filters)),
    [filters],
  );

  function reset() {
    setFilters({
      query: '',
      platform: 'all',
      kind: 'all',
      category: 'all',
      metier: 'all',
      fileType: 'all',
    });
  }

  return (
    <section id="bibliotheque" className="scroll-mt-28">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
        <label htmlFor={searchId} className="sr-only">
          Rechercher un Skill
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            id={searchId}
            value={filters.query}
            onChange={(event) => setFilters((current) => ({ ...current, query: event.target.value }))}
            placeholder="Rechercher un Skill : devis, chantier, CCTP, DOE…"
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#377CF3] focus:outline-none focus:ring-2 focus:ring-[#377CF3]/20"
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => setFilters((current) => ({ ...current, query: suggestion }))}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:border-[#377CF3]/40"
            >
              {suggestion}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filtrer par outil">
          {([
            ['all', 'Tous'],
            ['claude', 'Claude'],
            ['chatgpt', 'ChatGPT'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={filters.platform === id}
              onClick={() => setFilters((current) => ({ ...current, platform: id }))}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                filters.platform === id
                  ? 'bg-[#377CF3] text-white'
                  : 'border border-slate-200 bg-white text-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filtrer par type de ressource">
          {([
            ['all', 'Toutes les ressources'],
            ['skill', 'Skills'],
            ['tutoriel', 'Tutoriels'],
            ['modele', 'Modèles'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={filters.kind === id}
              onClick={() => setFilters((current) => ({ ...current, kind: id }))}
              className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                filters.kind === id ? 'bg-[#0B1F3A] text-white' : 'bg-slate-100 text-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-expanded={moreOpen}
            onClick={() => setMoreOpen((open) => !open)}
            className="text-sm font-medium text-[#377CF3] underline-offset-2 hover:underline"
          >
            Plus de filtres
          </button>
          <button
            type="button"
            onClick={reset}
            className="text-sm font-medium text-slate-600 underline-offset-2 hover:underline"
          >
            Réinitialiser
          </button>
          <p className="text-sm text-slate-600" aria-live="polite">
            {results.length} résultat{results.length > 1 ? 's' : ''}
          </p>
        </div>

        {moreOpen ? (
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <label className="text-sm text-slate-700">
              Métier
              <select
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                value={filters.metier}
                onChange={(event) =>
                  setFilters((current) => ({
                    ...current,
                    metier: event.target.value as LibraryFilters['metier'],
                  }))
                }
              >
                <option value="all">Tous les métiers</option>
                {METIERS.map((metier) => (
                  <option key={metier.id} value={metier.id}>
                    {metier.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm text-slate-700">
              Thématique
              <select
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                value={filters.category}
                onChange={(event) =>
                  setFilters((current) => ({
                    ...current,
                    category: event.target.value as LibraryFilters['category'],
                  }))
                }
              >
                <option value="all">Toutes les thématiques</option>
                {SKILL_LIBRARY_CATEGORIES.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm text-slate-700">
              Type de fichier
              <select
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                value={filters.fileType}
                onChange={(event) =>
                  setFilters((current) => ({
                    ...current,
                    fileType: event.target.value as LibraryFilters['fileType'],
                  }))
                }
              >
                <option value="all">Tous les fichiers</option>
                <option value="skill">Archive .skill</option>
                <option value="md">Instructions Markdown</option>
                <option value="pdf">PDF</option>
                <option value="docx">DOCX</option>
                <option value="instructions">Instructions ChatGPT</option>
              </select>
            </label>
          </div>
        ) : null}
      </div>

      {results.length === 0 ? (
        <p className="mt-6 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
          Aucune ressource ne correspond à cette recherche. Modifiez les filtres ou réinitialisez la
          bibliothèque.
        </p>
      ) : (
        <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {results.map((resource) => (
            <li key={resource.id}>
              <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#377CF3]">
                  {CATEGORY_LABEL[resource.category]}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-900">{resource.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{resource.description}</p>
                <p className="mt-3 text-xs text-slate-500">
                  {resource.claude ? 'Claude' : null}
                  {resource.claude && resource.chatgpt ? ' | ' : null}
                  {resource.chatgpt ? 'ChatGPT' : null}
                </p>
                <p className="mt-1 text-xs text-slate-500">Livrable : {resource.expectedResult}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={(event) => {
                      triggerRef.current = event.currentTarget;
                      setActive(resource);
                    }}
                    className="rounded-lg bg-[#377CF3] px-3 py-2 text-sm font-semibold text-white hover:bg-[#2d66d6]"
                  >
                    Utiliser ce Skill
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      triggerRef.current = event.currentTarget;
                      setActive(resource);
                    }}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700"
                  >
                    Aperçu
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}

      {active ? (
        <SkillDetailDialog
          resource={active}
          onClose={() => {
            setActive(null);
            triggerRef.current?.focus();
          }}
        />
      ) : null}
    </section>
  );
}

function SkillDetailDialog({
  resource,
  onClose,
}: {
  resource: LibraryResource;
  onClose: () => void;
}) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [platform, setPlatform] = useState<SkillPlatform>(
    resource.chatgpt?.status === 'incompatible' ? 'claude' : 'claude',
  );
  const [fetchedPreview, setFetchedPreview] = useState<{ url: string; text: string } | null>(null);
  const [copyState, setCopyState] = useState<'idle' | 'ok' | 'manual'>('idle');
  const variant = platform === 'claude' ? resource.claude : resource.chatgpt;
  const preview =
    variant?.instructionsUrl && fetchedPreview?.url === variant.instructionsUrl
      ? fetchedPreview.text
      : '';

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    const url = variant?.instructionsUrl;
    if (!url) return;
    let cancelled = false;
    fetch(url)
      .then((response) => (response.ok ? response.text() : ''))
      .then((text) => {
        if (!cancelled) setFetchedPreview({ url, text });
      })
      .catch(() => {
        if (!cancelled) setFetchedPreview({ url, text: '' });
      });
    return () => {
      cancelled = true;
    };
  }, [variant?.instructionsUrl]);

  async function handleCopy() {
    if (!preview) {
      setCopyState('manual');
      return;
    }
    const ok = await copyText(preview);
    setCopyState(ok ? 'ok' : 'manual');
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 p-3 sm:items-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-5 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#377CF3]">
              {CATEGORY_LABEL[resource.category]}
            </p>
            <h2 id={titleId} className="mt-1 font-display text-2xl font-bold text-slate-900">
              {resource.title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm"
            aria-label="Fermer l’aperçu"
          >
            Fermer
          </button>
        </div>

        <dl className="mt-4 grid gap-3 text-sm text-slate-700 md:grid-cols-2">
          <div>
            <dt className="font-semibold text-slate-900">Objectif</dt>
            <dd>{resource.description}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-900">Métiers concernés</dt>
            <dd>{resource.metiers.join(', ')}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-900">Documents nécessaires</dt>
            <dd>{resource.documentsNeeded.join(', ')}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-900">Résultat attendu</dt>
            <dd>{resource.expectedResult}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-900">Exemple d’utilisation</dt>
            <dd>{resource.exampleUse}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-900">Prérequis</dt>
            <dd>{resource.prerequisites.join(' ')}</dd>
          </div>
        </dl>

        <p className="mt-3 text-sm text-slate-600">Limites : {resource.limits.join(' ')}</p>
        {resource.hasScripts ? (
          <p className="mt-2 text-sm text-slate-600">
            Cette ressource contient un script. Vérifiez-le avant installation. Il n’est pas exécuté sur ce site.
          </p>
        ) : null}

        <div className="mt-4 flex gap-2" role="tablist" aria-label="Plateforme">
          {(['claude', 'chatgpt'] as const).map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={platform === item}
              onClick={() => {
                setPlatform(item);
                setCopyState('idle');
              }}
              className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
                platform === item ? 'bg-[#377CF3] text-white' : 'border border-slate-200'
              }`}
            >
              {item === 'claude' ? 'Claude' : 'ChatGPT'}
            </button>
          ))}
        </div>

        <p className="mt-3 text-sm text-slate-600">
          Statut : {statusLabel(resource, platform)}. {variant?.formatNote} {variant?.installationNote}
        </p>
        {variant?.restrictions?.length ? (
          <ul className="mt-2 list-disc pl-5 text-sm text-slate-600">
            {variant.restrictions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}

        {preview ? (
          <pre className="mt-4 max-h-64 overflow-auto whitespace-pre-wrap rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
            {preview}
          </pre>
        ) : (
          <p className="mt-4 text-sm text-slate-500">Aperçu des instructions indisponible pour cette variante.</p>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {variant?.fileUrl ? (
            <a
              href={variant.fileUrl}
              className="rounded-lg bg-[#377CF3] px-3 py-2 text-sm font-semibold text-white"
            >
              {variant.fileLabel ?? 'Télécharger le fichier disponible'}
            </a>
          ) : null}
          {resource.tutorialFileUrl && platform === 'claude' ? (
            <a
              href={resource.tutorialFileUrl}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium"
            >
              {resource.tutorialFileLabel ?? 'Télécharger le tutoriel'}
            </a>
          ) : null}
          {preview ? (
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium"
            >
              Copier les instructions
            </button>
          ) : null}
          {resource.tutorialUrl ? (
            <Link href={resource.tutorialUrl} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium">
              Voir le tutoriel
            </Link>
          ) : (
            <a
              href={platform === 'claude' ? '#creer-skill-claude' : '#creer-skill-chatgpt'}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium"
            >
              Voir le tutoriel
            </a>
          )}
          <a
            href={platform === 'claude' ? CLAUDE_APP_URL : CHATGPT_APP_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium"
          >
            {platform === 'claude' ? 'Ouvrir Claude' : 'Ouvrir ChatGPT'}
          </a>
        </div>

        <p className="mt-3 text-sm text-slate-600" aria-live="polite">
          {copyState === 'ok' ? 'Instructions copiées.' : null}
          {copyState === 'manual'
            ? 'La copie automatique a échoué. Sélectionnez le texte de l’aperçu pour le copier manuellement.'
            : null}
        </p>
      </div>
    </div>
  );
}
