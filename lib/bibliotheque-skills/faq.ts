import type { FAQItem } from '@/lib/faq';
import {
  CHATGPT_SKILLS_DOC_URL,
  CLAUDE_CREATE_SKILLS_DOC_URL,
  CLAUDE_SKILLS_DOC_URL,
} from './verification';

export const BIBLIOTHEQUE_SKILLS_FAQ: FAQItem[] = [
  {
    q: 'Qu’est-ce qu’un Skill IA ?',
    a: 'Un Skill est une compétence réutilisable qui permet à une intelligence artificielle d’appliquer votre méthode de travail à une tâche précise : documents à analyser, étapes, contrôles et résultat attendu.',
  },
  {
    q: 'Quelle différence entre un prompt et un Skill ?',
    a: 'Un prompt est une consigne donnée à l’intelligence artificielle. Un Skill est une méthode structurée et réutilisable, pouvant inclure des instructions, des fichiers et parfois des scripts.',
  },
  {
    q: 'Comment créer un Skill sur Claude ?',
    a: `Décrivez la tâche, la méthode et le livrable, puis créez ou importez la compétence. Le parcours actuel passe par Plugins, ou par Personnaliser si cette interface est encore affichée. Documentation : <a href="${CLAUDE_CREATE_SKILLS_DOC_URL}" target="_blank" rel="noreferrer">créer des compétences personnalisées dans Claude</a>`,
  },
  {
    q: 'Comment créer un Skill sur ChatGPT ?',
    a: `Lorsque la fonctionnalité est disponible, ouvrez Plugins, puis l’onglet Compétences, puis Ajouter. La création dépend du compte et des autorisations de l’espace de travail. Documentation : <a href="${CHATGPT_SKILLS_DOC_URL}" target="_blank" rel="noreferrer">Skills dans ChatGPT</a>`,
  },
  {
    q: 'Peut-on utiliser un Skill Claude dans ChatGPT ?',
    a: 'Pas automatiquement. Un fichier Claude, surtout s’il contient des scripts ou dépend d’un environnement comme Claude in Chrome, n’est pas une installation ChatGPT. Une méthode équivalente peut être proposée sous forme d’instructions, sans la présenter comme un Skill natif.',
  },
  {
    q: 'Les Skills IA sont-ils gratuits ?',
    a: 'Les ressources de cette bibliothèque sont gratuites et sans inscription. L’utilisation de Claude ou ChatGPT peut dépendre des fonctionnalités et de l’abonnement de votre compte.',
  },
  {
    q: 'Pourquoi les Skills ne s’affichent-ils pas sur mon compte ?',
    a: 'Les compétences dépendent de l’offre, de l’exécution de code, des droits du compte et des réglages de l’espace de travail. Si le menu n’apparaît pas, vous pouvez encore copier les instructions dans une conversation.',
  },
  {
    q: 'Comment personnaliser un Skill avec mon modèle Word ?',
    a: 'Ajoutez le modèle, le logo, les rubriques obligatoires et le vocabulaire de l’entreprise dans les instructions. Pour le compte rendu de chantier, le document reste neutre tant que ces éléments ne sont pas fournis.',
  },
  {
    q: 'Peut-on partager un Skill avec ses collaborateurs ?',
    a: 'Le partage dépend de la plateforme et de l’offre. Sur Claude Team ou Enterprise, une compétence peut être partagée ou publiée. Sur ChatGPT, le partage dépend des autorisations de l’espace de travail.',
  },
  {
    q: 'Comment vérifier un Skill avant son installation ?',
    a: 'Lisez les instructions, vérifiez la présence du fichier principal, la structure de l’archive et les éventuels scripts. N’installez pas un fichier dont vous ne connaissez pas la provenance.',
  },
  {
    q: 'Comment protéger les documents confidentiels ?',
    a: 'Anonymisez les premiers tests. Ne déposez pas de pièces nominatives, de prix confidentiels ou de données personnelles tant que la méthode n’est pas validée. Respectez les règles internes de votre entreprise.',
  },
  {
    q: 'Comment créer un Skill adapté à mon métier du BTP ?',
    a: 'Partez d’une tâche répétitive, listez les documents, les étapes, les contrôles et le livrable. Le générateur de cette page prépare des instructions personnalisées, sans envoyer vos réponses à un service externe.',
  },
];

export const BIBLIOTHEQUE_SKILLS_FAQ_DOCS = {
  claude: CLAUDE_SKILLS_DOC_URL,
  chatgpt: CHATGPT_SKILLS_DOC_URL,
};
