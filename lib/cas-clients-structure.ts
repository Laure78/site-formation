/**
 * Structure commune des fiches cas clients — uniquement à partir des données
 * déjà documentées. Aucune section n’est inventée si la source est vide.
 */
import type { CasClientFiche } from '@/lib/cas-clients';

export type CasClientStructureBloc = {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
};

function sectionByTitle(fiche: CasClientFiche, title: string) {
  return fiche.sections.find((section) => section.title === title);
}

export function getCasClientStructureCommune(fiche: CasClientFiche): readonly CasClientStructureBloc[] {
  const profil = sectionByTitle(fiche, 'Profil & Contexte');
  const problematique = sectionByTitle(fiche, 'Problématique');
  const solution = sectionByTitle(fiche, 'Solution IA déployée');
  const applications = sectionByTitle(fiche, 'Applications métier');
  const resultatsSection = sectionByTitle(fiche, 'Résultats opérationnels');
  const premium = fiche.premium;

  const exercices = premium?.programme?.modules.flatMap((module) =>
    module.exercices.map((exercice) => `${module.title} — ${exercice}`),
  );
  const outils = [
    ...(solution?.bullets ?? []),
    ...(premium?.reponse ?? []),
  ].filter((item, index, list) => list.indexOf(item) === index);

  const resultats = premium?.resultatsVerifies?.length
    ? premium.resultatsVerifies
    : resultatsSection?.bullets;

  const blocs: CasClientStructureBloc[] = [
    {
      id: 'contexte',
      title: 'Contexte de l’entreprise',
      paragraphs: profil?.paragraphs,
    },
    {
      id: 'participants',
      title: 'Profil des participants',
      paragraphs: profil?.paragraphs?.slice(1),
      bullets: premium?.chiffresCles?.map((item) => `${item.value} — ${item.label}`),
    },
    {
      id: 'problematiques',
      title: 'Problématiques métiers',
      bullets: premium?.enjeux.length ? premium.enjeux : problematique?.bullets,
    },
    {
      id: 'objectifs',
      title: 'Objectifs de la formation',
      paragraphs: premium?.lead ? [premium.lead] : undefined,
    },
    {
      id: 'exercices',
      title: 'Exercices réalisés',
      bullets: exercices && exercices.length > 0 ? exercices : applications?.bullets,
    },
    {
      id: 'outils',
      title: 'Outils IA utilisés',
      bullets: outils.length > 0 ? outils : undefined,
    },
    {
      id: 'livrables',
      title: 'Livrables',
      bullets: fiche.livrables.map((item) => item.replace(/\*\*/g, '')),
    },
    {
      id: 'resultats',
      title: 'Résultats documentés',
      bullets: resultats && resultats.length > 0 ? resultats : undefined,
      paragraphs:
        resultats && resultats.length > 0
          ? undefined
          : [
              'Aucun résultat chiffré propre à cette entreprise n’est publié ici, faute de mesure documentée.',
            ],
    },
    {
      id: 'formations',
      title: 'Formations associées',
      bullets: fiche.formationsLiees.map((lien) => lien.label),
    },
  ];

  return blocs.filter(
    (bloc) =>
      (bloc.paragraphs && bloc.paragraphs.length > 0) ||
      (bloc.bullets && bloc.bullets.length > 0) ||
      bloc.id === 'resultats',
  );
}
