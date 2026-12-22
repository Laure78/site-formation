'use client';

import { useEffect, useState } from 'react';

type Question = { id: string; question: string; options: string[] };

export function QuizPlayer({
  lessonId,
  previewMode = false,
}: {
  lessonId: string;
  previewMode?: boolean;
}) {
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<{ scorePercent: number; passed: boolean } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/quiz/questions?lessonId=${encodeURIComponent(lessonId)}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? 'Quiz indisponible');
        if (!cancelled) setQuestions(data.questions ?? []);
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Quiz indisponible');
      });
    return () => {
      cancelled = true;
    };
  }, [lessonId]);

  if (error) {
    return <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-950">{error}</p>;
  }
  if (!questions) {
    return <p className="text-sm text-slate-500">Chargement du quiz…</p>;
  }
  if (questions.length === 0) {
    return <p className="text-sm text-slate-500">Aucune question configurée pour ce quiz.</p>;
  }

  async function submit() {
    if (previewMode) {
      setError('Mode prévisualisation : le résultat n’est pas enregistré.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/quiz/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonId,
          answers: Object.entries(answers).map(([questionId, selectedIndex]) => ({
            questionId,
            selectedIndex,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Envoi impossible');
      setResult({ scorePercent: data.scorePercent ?? 0, passed: Boolean(data.passed) });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Envoi impossible');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {questions.map((q, index) => (
        <fieldset key={q.id} className="rounded-xl border border-slate-200 p-4">
          <legend className="px-1 text-sm font-semibold text-slate-900">
            {index + 1}. {q.question}
          </legend>
          <div className="mt-3 space-y-2">
            {q.options.map((opt, optIndex) => (
              <label key={`${q.id}-${optIndex}`} className="flex cursor-pointer items-start gap-2 text-sm text-slate-700">
                <input
                  type="radio"
                  name={q.id}
                  className="mt-1"
                  checked={answers[q.id] === optIndex}
                  onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: optIndex }))}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <button
        type="button"
        onClick={() => void submit()}
        disabled={loading}
        className="rounded-xl bg-[#377CF3] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2A6BD9] disabled:opacity-50"
      >
        {loading ? 'Envoi…' : 'Valider le quiz'}
      </button>
      {result ? (
        <p className={`text-sm font-medium ${result.passed ? 'text-emerald-700' : 'text-amber-800'}`}>
          Score : {result.scorePercent} % {result.passed ? '— seuil atteint' : '— seuil non atteint'}
        </p>
      ) : null}
    </div>
  );
}
