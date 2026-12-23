/** Tutoriel d'installation — skills Claude. Parcours vérifiés le 23 décembre 2026. */

export const SKILL_INSTALL_TUTORIAL = {
  kicker: 'Mode d’emploi',
  title: 'Installer un Skill Claude',
  intro:
    'Téléchargez le fichier disponible, vérifiez son contenu, puis importez-le dans Claude. Les intitulés de menus peuvent varier selon l’interface.',
  steps: [
    {
      n: 1,
      title: 'Télécharger',
      text: 'Choisissez un Skill et téléchargez le fichier disponible. Ouvrez l’aperçu des instructions avant l’import.',
    },
    {
      n: 2,
      title: 'Importer',
      text: 'Dans Claude : Plugins → Ajouter → téléverser l’archive. Si Personnaliser est encore affiché : Personnaliser → Compétences → téléverser une compétence.',
    },
    {
      n: 3,
      title: 'Utiliser',
      text: 'Activez la compétence, puis décrivez la tâche. Relisez le livrable avant diffusion.',
    },
  ],
  disclaimer:
    'Avant d’installer un Skill, vérifiez sa provenance, ses instructions et les éventuels scripts inclus. Utilisez des documents anonymisés pour vos premiers tests.',
} as const;
