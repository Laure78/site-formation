'use client';

import { useMemo, useState } from 'react';
import {
  buildPlatformInstructions,
  buildSkillMarkdown,
  emptyGeneratorAnswers,
  GENERATOR_EXAMPLES,
  technicalSkillName,
  validateGeneratorAnswers,
  type SkillGeneratorAnswers,
} from '@/lib/bibliotheque-skills/generator';
import { CLAUDE_APP_URL, CHATGPT_APP_URL } from '@/lib/bibliotheque-skills/verification';
import { copyText } from './copy-text';

function downloadMarkdown(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function SkillGenerator() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<SkillGeneratorAnswers>(emptyGeneratorAnswers);
  const [errors, setErrors] = useState<string[]>([]);
  const [tab, setTab] = useState<'claude' | 'chatgpt' | 'skill'>('claude');
  const [generated, setGenerated] = useState(false);
  const [copyState, setCopyState] = useState<'idle' | 'ok' | 'manual'>('idle');

  const claudeText = useMemo(() => buildPlatformInstructions(answers, 'claude'), [answers]);
  const chatgptText = useMemo(() => buildPlatformInstructions(answers, 'chatgpt'), [answers]);
  const skillMd = useMemo(() => buildSkillMarkdown(answers), [answers]);
  const currentText = tab === 'claude' ? claudeText : tab === 'chatgpt' ? chatgptText : skillMd;

  function update<K extends keyof SkillGeneratorAnswers>(key: K, value: SkillGeneratorAnswers[K]) {
    setAnswers((current) => ({ ...current, [key]: value }));
  }

  function generate() {
    const missing = validateGeneratorAnswers(answers);
    setErrors(missing);
    if (missing.length > 0) return;
    setGenerated(true);
    setTab(answers.tool === 'chatgpt' ? 'chatgpt' : 'claude');
  }

  return (
    <section id="generateur-skill" className="mt-12 scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
      <h2 className="font-display text-2xl font-bold text-slate-900">Créez votre propre Skill IA BTP</h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        Décrivez votre méthode de travail et obtenez des instructions personnalisées pour Claude ou
        ChatGPT. Le générateur fonctionne localement dans le navigateur. Aucune API, aucune clé,
        aucun envoi automatique, aucune inscription.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {Object.keys(GENERATOR_EXAMPLES).map((example) => (
          <button
            key={example}
            type="button"
            onClick={() =>
              setAnswers((current) => ({
                ...current,
                ...GENERATOR_EXAMPLES[example],
                metier: current.metier || 'Conducteur de travaux',
              }))
            }
            className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium"
          >
            {example}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm font-medium text-slate-700">Étape {step} sur 3</p>

      {step === 1 ? (
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <label className="text-sm">
            Outil souhaité
            <select
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
              value={answers.tool}
              onChange={(event) => update('tool', event.target.value as SkillGeneratorAnswers['tool'])}
            >
              <option value="claude">Claude</option>
              <option value="chatgpt">ChatGPT</option>
              <option value="both">Les deux</option>
            </select>
          </label>
          <Field label="Métier" value={answers.metier} onChange={(value) => update('metier', value)} />
          <Field label="Activité" value={answers.activite} onChange={(value) => update('activite', value)} />
          <Field label="Nom du Skill" value={answers.skillName} onChange={(value) => update('skillName', value)} />
        </div>
      ) : null}

      {step === 2 ? (
        <div className="mt-3 grid gap-3">
          <Area label="Tâche à réaliser" value={answers.task} onChange={(value) => update('task', value)} />
          <Area label="Documents utilisés" value={answers.documents} onChange={(value) => update('documents', value)} />
          <Area label="Étapes de traitement" value={answers.steps} onChange={(value) => update('steps', value)} />
          <Area label="Règles à respecter" value={answers.rules} onChange={(value) => update('rules', value)} />
          <Area label="Erreurs à éviter" value={answers.errors} onChange={(value) => update('errors', value)} />
        </div>
      ) : null}

      {step === 3 ? (
        <div className="mt-3 grid gap-3">
          <Area label="Format souhaité" value={answers.outputFormat} onChange={(value) => update('outputFormat', value)} />
          <Area label="Rubriques obligatoires" value={answers.requiredSections} onChange={(value) => update('requiredSections', value)} />
          <Area label="Contrôles à effectuer" value={answers.checks} onChange={(value) => update('checks', value)} />
          <Area label="Consignes complémentaires" value={answers.extra} onChange={(value) => update('extra', value)} />
        </div>
      ) : null}

      {errors.length > 0 ? (
        <p className="mt-3 text-sm text-slate-700" role="alert">
          Champs obligatoires manquants : {errors.join(', ')}.
        </p>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2">
        {step > 1 ? (
          <button type="button" onClick={() => setStep((value) => value - 1)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
            Étape précédente
          </button>
        ) : null}
        {step < 3 ? (
          <button type="button" onClick={() => setStep((value) => value + 1)} className="rounded-lg bg-[#377CF3] px-3 py-2 text-sm font-semibold text-white">
            Continuer
          </button>
        ) : (
          <button type="button" onClick={generate} className="rounded-lg bg-[#377CF3] px-3 py-2 text-sm font-semibold text-white">
            Générer mes instructions
          </button>
        )}
      </div>

      {generated ? (
        <div className="mt-6">
          <p className="text-sm text-slate-600">
            Cet outil prépare vos instructions personnalisées. Vous devez ensuite les installer ou les
            utiliser dans votre outil IA. Nom technique : {technicalSkillName(answers.skillName)}.
          </p>
          <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Résultats du générateur">
            {answers.tool !== 'chatgpt' ? (
              <TabButton active={tab === 'claude'} onClick={() => setTab('claude')}>
                Instructions Claude
              </TabButton>
            ) : null}
            {answers.tool !== 'claude' ? (
              <TabButton active={tab === 'chatgpt'} onClick={() => setTab('chatgpt')}>
                Instructions ChatGPT
              </TabButton>
            ) : null}
            {answers.tool !== 'chatgpt' ? (
              <TabButton active={tab === 'skill'} onClick={() => setTab('skill')}>
                Fichier SKILL.md
              </TabButton>
            ) : null}
          </div>
          <pre className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
            {currentText}
          </pre>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={async () => {
                const ok = await copyText(currentText);
                setCopyState(ok ? 'ok' : 'manual');
              }}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
            >
              Copier
            </button>
            <button
              type="button"
              onClick={() => downloadMarkdown(`${technicalSkillName(answers.skillName)}.md`, currentText)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
            >
              Télécharger en Markdown
            </button>
            <button type="button" onClick={() => setGenerated(false)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
              Modifier mes réponses
            </button>
            <button
              type="button"
              onClick={() => {
                setAnswers(emptyGeneratorAnswers());
                setGenerated(false);
                setStep(1);
                setErrors([]);
              }}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
            >
              Recommencer
            </button>
            <a href={CLAUDE_APP_URL} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
              Ouvrir Claude
            </a>
            <a href={CHATGPT_APP_URL} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
              Ouvrir ChatGPT
            </a>
          </div>
          <p className="mt-2 text-sm text-slate-600" aria-live="polite">
            {copyState === 'ok' ? 'Instructions copiées.' : null}
            {copyState === 'manual'
              ? 'La copie automatique a échoué. Sélectionnez le texte pour le copier manuellement.'
              : null}
          </p>
        </div>
      ) : null}
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="text-sm">
      {label}
      <input
        className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function Area({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="text-sm">
      {label}
      <textarea
        className="mt-1 min-h-24 w-full rounded-lg border border-slate-200 px-3 py-2"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`rounded-full px-3 py-1.5 text-sm ${active ? 'bg-[#377CF3] text-white' : 'border border-slate-200'}`}
    >
      {children}
    </button>
  );
}
