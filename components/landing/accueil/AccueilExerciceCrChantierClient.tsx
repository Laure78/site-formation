'use client';

import { useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  ClipboardCheck,
  FileText,
  MessageSquareText,
  NotebookPen,
} from 'lucide-react';
import {
  EXERCICE_CR_PROMPT,
  EXERCICE_CR_QUESTIONS,
  QUIZ_CHOICES,
  buildPromptAvecNotes,
  libelleChoixQuiz,
  messageScoreQuiz,
  scoreQuiz,
  type QuizChoice,
} from '@/lib/accueil-exercice-cr-chantier';
import { AccueilExerciceCopyButton } from './AccueilExerciceCopyButton';
import { AccueilExerciceNotesCard } from './AccueilExerciceNotesCard';
import { AccueilExerciceResultat } from './AccueilExerciceResultat';
import styles from './AccueilExerciceCrChantier.module.css';

const TABS = [
  { id: 'notes', numero: '01', label: 'Notes terrain', Icon: NotebookPen },
  { id: 'prompt', numero: '02', label: 'Consigne IA', Icon: MessageSquareText },
  { id: 'resultat', numero: '03', label: 'Résultat IA', Icon: FileText },
  { id: 'controle', numero: '04', label: 'Contrôle humain', Icon: ClipboardCheck },
] as const;

type TabId = (typeof TABS)[number]['id'];

export function AccueilExerciceCrChantierClient() {
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [tab, setTab] = useState<TabId>('notes');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<(QuizChoice | null)[]>(
    () => EXERCICE_CR_QUESTIONS.map(() => null),
  );
  const [verified, setVerified] = useState(false);

  const tabIndex = TABS.findIndex((item) => item.id === tab);
  const promptAvecNotes = useMemo(() => buildPromptAvecNotes(), []);
  const allAnswered = answers.every((answer) => answer !== null);
  const score = verified ? scoreQuiz(answers) : 0;
  const question = EXERCICE_CR_QUESTIONS[questionIndex];

  function goTo(next: TabId) {
    setTab(next);
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = TABS.length - 1;
    let next = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = index === last ? 0 : index + 1;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = index === 0 ? last : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    setTab(TABS[next].id);
    tabRefs.current[next]?.focus();
  }

  function resetQuiz() {
    setQuestionIndex(0);
    setAnswers(EXERCICE_CR_QUESTIONS.map(() => null));
    setVerified(false);
  }

  const notesAside = (
    <div className={styles.notesDesktop}>
      <AccueilExerciceNotesCard />
    </div>
  );

  const notesMobile = (
    <details className={`${styles.accordion} ${styles.notesMobile}`}>
      <summary>Consulter les notes sources</summary>
      <div className={styles.accordionBody}>
        <AccueilExerciceNotesCard />
      </div>
    </details>
  );

  return (
    <div className={styles.demo}>
      <div
        className={styles.tablist}
        role="tablist"
        aria-label="Étapes de l’exercice de compte rendu de chantier"
      >
        {TABS.map((item, index) => {
          const selected = tab === item.id;
          const Icon = item.Icon;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              className={styles.tab}
              onClick={() => goTo(item.id)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              <Icon size={16} aria-hidden />
              <span>
                {item.numero} — {item.label}
              </span>
            </button>
          );
        })}
      </div>

      <p className={styles.progress}>
        Étape {tabIndex + 1} sur 4
        <span className={styles.progressBar} aria-hidden>
          <span style={{ width: `${((tabIndex + 1) / 4) * 100}%` }} />
        </span>
      </p>

      <div
        className={styles.panel}
        role="tabpanel"
        id={`${baseId}-panel-notes`}
        aria-labelledby={`${baseId}-tab-notes`}
        hidden={tab !== 'notes'}
      >
        <AccueilExerciceNotesCard />
        <div className={styles.mission}>
          <h4>Votre mission</h4>
          <p>
            À partir de ces notes, préparez un compte rendu exploitable, identifiez les actions
            prioritaires et repérez les informations qu’il faudra vérifier avant diffusion.
          </p>
        </div>
        <div className={styles.actions}>
          <button type="button" className={`${styles.btn} ${styles.btnPrimary}`} onClick={() => goTo('prompt')}>
            Découvrir la consigne IA →
          </button>
          <button type="button" className={`${styles.btn} ${styles.btnSecondary}`} onClick={() => goTo('resultat')}>
            Voir directement le résultat
          </button>
        </div>
      </div>

      <div
        className={styles.panel}
        role="tabpanel"
        id={`${baseId}-panel-prompt`}
        aria-labelledby={`${baseId}-tab-prompt`}
        hidden={tab !== 'prompt'}
      >
        {notesMobile}
        <div className={styles.split}>
          {notesAside}
          <div className={styles.promptCard}>
            <h3>Comment donner les bonnes consignes à l’IA ?</h3>
            <p>
              Une consigne précise aide l’IA à structurer les informations, à distinguer les faits des
              hypothèses et à signaler les données manquantes.
            </p>
            <pre className={styles.promptPre}>{EXERCICE_CR_PROMPT}</pre>
            <div className={styles.copyRow}>
              <AccueilExerciceCopyButton text={EXERCICE_CR_PROMPT} label="Copier le prompt seul" />
              <AccueilExerciceCopyButton
                text={promptAvecNotes}
                label="Copier le prompt avec les notes de l’exercice"
              />
            </div>
            <div className={styles.actions}>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnPrimary}`}
                onClick={() => goTo('resultat')}
              >
                Voir le résultat de l’exercice →
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        className={styles.panel}
        role="tabpanel"
        id={`${baseId}-panel-resultat`}
        aria-labelledby={`${baseId}-tab-resultat`}
        hidden={tab !== 'resultat'}
      >
        {notesMobile}
        <div className={styles.split}>
          {notesAside}
          <AccueilExerciceResultat />
        </div>
      </div>

      <div
        className={styles.panel}
        role="tabpanel"
        id={`${baseId}-panel-controle`}
        aria-labelledby={`${baseId}-tab-controle`}
        hidden={tab !== 'controle'}
      >
        {notesMobile}
        <div className={styles.split}>
          {notesAside}
          <div className={styles.resultCard}>
            <h3>Saurez-vous repérer les erreurs de l’IA ?</h3>
            <p>
              Un compte rendu bien présenté peut contenir des informations inexactes. Comparez ces
              affirmations avec les notes originales avant de valider le document.
            </p>

            {!verified ? (
              <>
                <p className={styles.progress}>
                  Question {questionIndex + 1} sur {EXERCICE_CR_QUESTIONS.length}
                </p>
                <fieldset>
                  <legend>{question.affirmation}</legend>
                  {QUIZ_CHOICES.map((choice) => {
                    const inputId = `${baseId}-${question.id}-${choice.id}`;
                    return (
                      <label key={choice.id} className={styles.choice} htmlFor={inputId}>
                        <input
                          id={inputId}
                          type="radio"
                          name={`${baseId}-${question.id}`}
                          checked={answers[questionIndex] === choice.id}
                          onChange={() => {
                            setAnswers((current) => {
                              const next = [...current];
                              next[questionIndex] = choice.id;
                              return next;
                            });
                          }}
                        />
                        {choice.label}
                      </label>
                    );
                  })}
                </fieldset>
                <div className={styles.quizNav}>
                  <button
                    type="button"
                    className={styles.navBtn}
                    disabled={questionIndex === 0}
                    onClick={() => setQuestionIndex((value) => Math.max(0, value - 1))}
                  >
                    Question précédente
                  </button>
                  <button
                    type="button"
                    className={styles.navBtn}
                    disabled={questionIndex === EXERCICE_CR_QUESTIONS.length - 1}
                    onClick={() =>
                      setQuestionIndex((value) =>
                        Math.min(EXERCICE_CR_QUESTIONS.length - 1, value + 1),
                      )
                    }
                  >
                    Question suivante
                  </button>
                  <button
                    type="button"
                    className={`${styles.btn} ${styles.btnPrimary}`}
                    disabled={!allAnswered}
                    onClick={() => setVerified(true)}
                  >
                    Vérifier mes réponses
                  </button>
                </div>
              </>
            ) : (
              <div>
                <p role="status" aria-live="polite">
                  Score : {score} / 6. {messageScoreQuiz(score)}
                </p>
                {EXERCICE_CR_QUESTIONS.map((item, index) => {
                  const given = answers[index];
                  const ok = given === item.bonneReponse;
                  return (
                    <article key={item.id} className={styles.correction}>
                      <h4>
                        Question {index + 1} — {ok ? 'Réponse juste' : 'Réponse à revoir'}
                      </h4>
                      <p>{item.affirmation}</p>
                      <p>
                        Votre réponse : {given ? libelleChoixQuiz(given) : 'Aucune'}
                        <br />
                        Bonne réponse : {libelleChoixQuiz(item.bonneReponse)}
                      </p>
                      <p>{item.explication}</p>
                      <p className={styles.extrait}>{item.extraitSource}</p>
                    </article>
                  );
                })}
                <div className={styles.takeaway}>
                  <h4>À retenir</h4>
                  <p>
                    L’IA prépare le document. Le professionnel vérifie les faits, les échéances et les
                    responsabilités avant toute diffusion.
                  </p>
                </div>
                <div className={styles.actions}>
                  <button type="button" className={`${styles.btn} ${styles.btnSecondary}`} onClick={resetQuiz}>
                    Recommencer l’exercice
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={styles.nav}>
        <button
          type="button"
          className={styles.navBtn}
          disabled={tabIndex === 0}
          onClick={() => setTab(TABS[tabIndex - 1].id)}
        >
          Précédent
        </button>
        <button
          type="button"
          className={styles.navBtn}
          disabled={tabIndex === TABS.length - 1}
          onClick={() => setTab(TABS[tabIndex + 1].id)}
        >
          Suivant
        </button>
      </div>
    </div>
  );
}
