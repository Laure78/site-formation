'use client';

import { useMemo, useState, useTransition } from 'react';
import Link from 'next/link';
import { MES_OUTILS_IA_ICONS, type MesOutilIa } from '@/lib/mes-outils-ia/catalog';
import { MES_OUTILS_IA_PATH } from '@/lib/mes-outils-ia/paths';
import {
  moveMesOutilIaAction,
  saveMesOutilIaAction,
  setMesOutilIaActiveAction,
} from './actions';

const EMPTY_FORM = {
  id: '',
  name: '',
  category: '',
  description: '',
  url: '',
  imageSrc: '/images/mes-outils-ia/apercu-plateforme-formation.webp',
  imageAlt: '',
  icon: 'layout-grid',
  featuresText: '',
  sortOrder: 100,
  isActive: true,
  ctaLabel: 'Ouvrir',
};

type FormState = typeof EMPTY_FORM;

function toForm(outil: MesOutilIa): FormState {
  return {
    id: outil.id,
    name: outil.name,
    category: outil.category,
    description: outil.description,
    url: outil.url,
    imageSrc: outil.imageSrc,
    imageAlt: outil.imageAlt,
    icon: outil.icon,
    featuresText: outil.features.join('\n'),
    sortOrder: outil.sortOrder,
    isActive: outil.isActive,
    ctaLabel: outil.ctaLabel,
  };
}

export function MesOutilsIaAdminClient({
  outils,
  source,
}: {
  outils: MesOutilIa[];
  source: 'database' | 'defaults';
}) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const title = useMemo(
    () => (editingId ? `Modifier « ${form.name || editingId} »` : 'Ajouter un outil'),
    [editingId, form.name]
  );

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function startEdit(outil: MesOutilIa) {
    setEditingId(outil.id);
    setForm(toForm(outil));
    setError(null);
    setMessage(null);
  }

  function resetForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  function submit() {
    setError(null);
    setMessage(null);
    startTransition(async () => {
      const result = await saveMesOutilIaAction({
        id: form.id || undefined,
        name: form.name,
        category: form.category,
        description: form.description,
        url: form.url,
        imageSrc: form.imageSrc,
        imageAlt: form.imageAlt,
        icon: form.icon,
        features: form.featuresText,
        sortOrder: Number(form.sortOrder) || 0,
        isActive: form.isActive,
        ctaLabel: form.ctaLabel,
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setMessage(editingId ? 'Fiche mise à jour.' : 'Outil ajouté.');
      resetForm();
    });
  }

  return (
    <div className="p-4 md:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">Mes outils IA</h1>
          <p className="mt-1 text-slate-600">
            Catalogue de la page partageable — hors indexation, accessible via le lien direct.
          </p>
        </div>
        <Link
          href={MES_OUTILS_IA_PATH}
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2D66D6]"
        >
          Ouvrir la plateforme
        </Link>
      </div>

      {source === 'defaults' ? (
        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          La table <code>mes_outils_ia</code> n’est pas encore disponible. La plateforme affiche le
          catalogue par défaut. Appliquez la migration <code>103_mes_outils_ia.sql</code> pour activer
          l’ajout, la modification et le masquage.
        </p>
      ) : null}

      {message ? (
        <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          {message}
        </p>
      ) : null}
      {error ? (
        <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900" role="alert">
          {error}
        </p>
      ) : null}

      <div className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Outils enregistrés</h2>
          <ul className="mt-4 space-y-3">
            {outils.map((outil, index) => (
              <li
                key={outil.id}
                className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-semibold text-slate-900">{outil.name}</p>
                  <p className="text-sm text-slate-500">
                    {outil.category} · {outil.isActive ? 'Actif' : 'Masqué'} · ordre {outil.sortOrder}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={pending || index === 0}
                    onClick={() =>
                      startTransition(async () => {
                        const result = await moveMesOutilIaAction(outil.id, 'up');
                        if (!result.ok) setError(result.error);
                      })
                    }
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:opacity-40"
                  >
                    Monter
                  </button>
                  <button
                    type="button"
                    disabled={pending || index === outils.length - 1}
                    onClick={() =>
                      startTransition(async () => {
                        const result = await moveMesOutilIaAction(outil.id, 'down');
                        if (!result.ok) setError(result.error);
                      })
                    }
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:opacity-40"
                  >
                    Descendre
                  </button>
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => startEdit(outil)}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  >
                    Modifier
                  </button>
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() =>
                      startTransition(async () => {
                        const result = await setMesOutilIaActiveAction(outil.id, !outil.isActive);
                        if (!result.ok) setError(result.error);
                        else setMessage(outil.isActive ? 'Outil masqué.' : 'Outil réactivé.');
                      })
                    }
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  >
                    {outil.isActive ? 'Masquer' : 'Réactiver'}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
          <form
            className="mt-4 space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              submit();
            }}
          >
            <label className="block text-sm font-medium text-slate-700">
              Identifiant
              <input
                value={form.id}
                onChange={(e) => update('id', e.target.value)}
                disabled={Boolean(editingId)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                placeholder="ex. nouvel-outil"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Nom
              <input
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                required
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Catégorie
              <input
                value={form.category}
                onChange={(e) => update('category', e.target.value)}
                required
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Description
              <textarea
                value={form.description}
                onChange={(e) => update('description', e.target.value)}
                required
                rows={3}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              URL
              <input
                value={form.url}
                onChange={(e) => update('url', e.target.value)}
                required
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Image (chemin /images/…)
              <input
                value={form.imageSrc}
                onChange={(e) => update('imageSrc', e.target.value)}
                required
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Texte alternatif
              <input
                value={form.imageAlt}
                onChange={(e) => update('imageAlt', e.target.value)}
                required
                maxLength={125}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Icône
              <select
                value={form.icon}
                onChange={(e) => update('icon', e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              >
                {MES_OUTILS_IA_ICONS.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Fonctionnalités (une par ligne)
              <textarea
                value={form.featuresText}
                onChange={(e) => update('featuresText', e.target.value)}
                required
                rows={4}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Libellé du bouton
              <input
                value={form.ctaLabel}
                onChange={(e) => update('ctaLabel', e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Ordre
              <input
                type="number"
                value={form.sortOrder}
                onChange={(e) => update('sortOrder', Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => update('isActive', e.target.checked)}
              />
              Outil actif
            </label>
            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={pending}
                className="rounded-lg bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
              >
                {editingId ? 'Enregistrer' : 'Ajouter'}
              </button>
              {editingId ? (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm"
                >
                  Annuler
                </button>
              ) : null}
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
