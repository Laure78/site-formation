import {
  CHATGPT_CREATE_PROMPT,
  CHATGPT_IMPROVE_PROMPT,
  CLAUDE_CREATE_PROMPT,
} from '@/lib/bibliotheque-skills/page-content';
import {
  CHATGPT_APP_URL,
  CHATGPT_SKILLS_DOC_URL,
  CLAUDE_APP_URL,
  CLAUDE_CREATE_SKILLS_DOC_URL,
  CLAUDE_SKILLS_DOC_URL,
  SKILLS_DOCS_VERIFIED_LABEL,
} from '@/lib/bibliotheque-skills/verification';
import { CopyBlock } from './CopyBlock';

export function SkillTutorialsSection() {
  return (
    <section className="mt-12 scroll-mt-28">
      <h2 className="font-display text-2xl font-bold text-slate-900">
        Comment créer votre premier Skill IA ?
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 md:text-base">
        Apprenez à transformer une tâche répétitive en une méthode de travail réutilisable avec
        Claude ou ChatGPT.
      </p>
      <p className="mt-2 text-sm text-slate-500">
        Documentation vérifiée le {SKILLS_DOCS_VERIFIED_LABEL}. Les menus peuvent évoluer.
      </p>

      <article id="creer-skill-claude" className="mt-8 scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#377CF3]">Débutant</p>
        <h2 className="mt-2 font-display text-xl font-bold text-slate-900">
          Comment créer un Skill sur Claude ?
        </h2>
        <p className="mt-2 text-sm text-slate-600">Exemple : créer un Skill de compte rendu de chantier.</p>

        <ol className="mt-5 space-y-4 text-sm leading-relaxed text-slate-700">
          <li>
            <strong>1. Identifier la tâche.</strong> Après une réunion de chantier, vous devez
            reprendre vos notes, identifier les décisions et préparer un compte rendu pour les
            entreprises.
          </li>
          <li>
            <strong>2. Définir votre méthode.</strong>
            <ul className="mt-2 list-disc pl-5">
              <li>Quel est votre métier ?</li>
              <li>Quels documents utilisez-vous ?</li>
              <li>Quelles étapes suivez-vous ?</li>
              <li>Quelles informations devez-vous vérifier ?</li>
              <li>Quel document souhaitez-vous obtenir ?</li>
            </ul>
          </li>
          <li>
            <strong>3. Créer le Skill avec Claude.</strong>
            <div className="mt-3">
              <CopyBlock label="Prompt Claude" text={CLAUDE_CREATE_PROMPT} />
            </div>
          </li>
          <li>
            <strong>4. Vérifier les fichiers.</strong> Le fichier SKILL.md contient le nom, la
            description de déclenchement et la méthode. Les dossiers de scripts ou de références sont
            facultatifs. L’archive ZIP doit contenir le dossier de compétence à sa racine, sans double
            imbrication.
          </li>
          <li>
            <strong>5. Installer le Skill.</strong> Parcours Plugins : ouvrir Claude, Plugins,
            Ajouter, importer l’archive ZIP, vérifier sa présence dans Vos plugins. Si Personnaliser
            est encore affiché : Personnaliser, Compétences, +, Créer une compétence, téléverser
            l’archive, vérifier l’activation. L’exécution de code et la création de fichiers doivent
            être autorisées. Sur un espace d’organisation, des droits d’administration peuvent être
            nécessaires.
          </li>
          <li>
            <strong>6. Tester le Skill</strong> avec l’exercice pratique de cette page.
          </li>
          <li>
            <strong>7. Personnaliser</strong> avec le modèle Word, le logo, les rubriques
            obligatoires, le vocabulaire métier et les règles de validation.
          </li>
        </ol>

        <details className="mt-5 rounded-xl border border-slate-200 p-4">
          <summary className="cursor-pointer font-medium text-slate-900">
            Pourquoi mon Skill ne fonctionne-t-il pas ?
          </summary>
          <ul className="mt-3 list-disc pl-5 text-sm text-slate-700">
            <li>Structure de l’archive</li>
            <li>Présence du fichier SKILL.md</li>
            <li>Validité des métadonnées</li>
            <li>Compétence activée</li>
            <li>Autorisations disponibles</li>
            <li>Description de déclenchement</li>
          </ul>
        </details>

        <div className="mt-5 flex flex-wrap gap-3">
          <a href={CLAUDE_APP_URL} className="rounded-lg bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white" target="_blank" rel="noreferrer">
            Ouvrir Claude
          </a>
          <a href={CLAUDE_SKILLS_DOC_URL} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium" target="_blank" rel="noreferrer">
            Consulter la documentation officielle
          </a>
          <a href={CLAUDE_CREATE_SKILLS_DOC_URL} className="text-sm font-medium text-[#377CF3] underline-offset-2 hover:underline" target="_blank" rel="noreferrer">
            Guide de création Claude
          </a>
        </div>
      </article>

      <article id="creer-skill-chatgpt" className="mt-8 scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#377CF3]">Débutant</p>
        <h2 className="mt-2 font-display text-xl font-bold text-slate-900">
          Comment créer un Skill sur ChatGPT ?
        </h2>
        <p className="mt-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-sm text-slate-700">
          La création de compétences natives dépend des fonctionnalités de votre compte et des
          autorisations de votre espace de travail.
        </p>

        <ol className="mt-5 space-y-4 text-sm leading-relaxed text-slate-700">
          <li>
            <strong>1. Accéder aux compétences.</strong> Ouvrir ChatGPT, sélectionner Plugins,
            ouvrir l’onglet Compétences, cliquer sur Ajouter, puis Créer dans une discussion. L’option
            Créer avec l’éditeur peut aussi être proposée.
          </li>
          <li>
            <strong>2. Décrire la compétence.</strong>
            <div className="mt-3">
              <CopyBlock label="Prompt ChatGPT" text={CHATGPT_CREATE_PROMPT} />
            </div>
          </li>
          <li>
            <strong>3. Vérifier la compétence :</strong> nom, description, conditions de
            déclenchement, règles métier, fichiers complémentaires, outils nécessaires et limites.
          </li>
          <li>
            <strong>4. Installer</strong> si ChatGPT le propose, puis vérifier sa présence dans les
            compétences installées.
          </li>
          <li>
            <strong>5. Tester</strong> dans une nouvelle conversation avec les notes de l’exercice.
          </li>
          <li>
            <strong>6. Améliorer.</strong>
            <div className="mt-3">
              <CopyBlock label="Prompt d’amélioration" text={CHATGPT_IMPROVE_PROMPT} />
            </div>
          </li>
        </ol>

        <details className="mt-5 rounded-xl border border-slate-200 p-4">
          <summary className="cursor-pointer font-medium text-slate-900">
            Je ne vois pas les Skills dans ChatGPT
          </summary>
          <div className="mt-3 space-y-2 text-sm text-slate-700">
            <p>Ces solutions ne sont pas des Skills natifs.</p>
            <p>1. Copier les instructions dans une conversation.</p>
            <p>2. Créer un projet ChatGPT et y intégrer les instructions de travail.</p>
            <p>3. Créer un GPT personnalisé si le compte le permet.</p>
          </div>
        </details>

        <div className="mt-5 flex flex-wrap gap-3">
          <a href={CHATGPT_APP_URL} className="rounded-lg bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white" target="_blank" rel="noreferrer">
            Ouvrir ChatGPT
          </a>
          <a href={CHATGPT_SKILLS_DOC_URL} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium" target="_blank" rel="noreferrer">
            Consulter la documentation officielle
          </a>
        </div>
      </article>
    </section>
  );
}
