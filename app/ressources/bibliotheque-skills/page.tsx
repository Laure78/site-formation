import Link from 'next/link';
import type { Metadata } from 'next';
import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import { JsonLd } from '@/components/JsonLd';
import { TrustLogosBand } from '@/components/landing/TrustLogosBand';
import { FAQSection } from '@/components/landing/FAQSection';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import { BibliothequeSkillsNav } from '@/components/ressources/bibliotheque-skills/BibliothequeSkillsNav';
import { BibliothequeSkillsLibrary } from '@/components/ressources/bibliotheque-skills/BibliothequeSkillsLibrary';
import { SkillTutorialsSection } from '@/components/ressources/bibliotheque-skills/SkillTutorialsSection';
import { SkillGenerator } from '@/components/ressources/bibliotheque-skills/SkillGenerator';
import { SkillExercise } from '@/components/ressources/bibliotheque-skills/SkillExercise';
import { MaillageRessourceFromConfig } from '@/app/components/MaillageRessource';
import { getMaillageRessourceConfig } from '@/lib/maillage-ressources';
import {
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
} from '@/lib/public-hero-frame';
import { createPageMetadata, SITE_CONFIG } from '@/lib/seo';
import { LINKS } from '@/lib/internal-links';
import {
  BIBLIOTHEQUE_DISTINCT_SKILLS_COUNT,
  BIBLIOTHEQUE_DOWNLOADABLE_COUNT,
  BIBLIOTHEQUE_TUTORIALS_COUNT,
  LIBRARY_SKILLS,
} from '@/lib/bibliotheque-skills';
import { BIBLIOTHEQUE_SKILLS_FAQ } from '@/lib/bibliotheque-skills/faq';
import { SKILLS_DOCS_VERIFIED_LABEL } from '@/lib/bibliotheque-skills/verification';
const PATH = LINKS.bibliothequeSkills;
const CANONICAL = `${SITE_CONFIG.url.replace(/\/$/, '')}${PATH}`;

const PAGE_META_DESCRIPTION =
  'Téléchargez des Skills IA pour le BTP et apprenez à créer vos compétences sur Claude et ChatGPT : chantier, devis, DCE, CCTP et DOE. Ressources gratuites.';

export const metadata: Metadata = createPageMetadata({
  title: 'Skills IA BTP pour Claude et ChatGPT',
  description: PAGE_META_DESCRIPTION,
  descriptionFinal: true,
  path: PATH,
  openGraphType: 'website',
  openGraphTitle: 'Skills IA BTP pour Claude et ChatGPT | Laure Olivié',
  openGraphDescription: PAGE_META_DESCRIPTION,
  appendAuthorSuffix: false,
});

const collectionJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_CONFIG.url },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Ressources',
          item: `${SITE_CONFIG.url.replace(/\/$/, '')}${LINKS.ressources}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Bibliothèque de Skills IA',
          item: CANONICAL,
        },
      ],
    },
    {
      '@type': 'CollectionPage',
      '@id': `${CANONICAL}#collection`,
      name: 'Bibliothèque de Skills IA pour le BTP',
      description: PAGE_META_DESCRIPTION,
      url: CANONICAL,
      inLanguage: 'fr-FR',
      isPartOf: { '@type': 'WebSite', name: 'laureolivie.fr', url: SITE_CONFIG.url },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: LIBRARY_SKILLS.length,
        itemListElement: LIBRARY_SKILLS.map((skill, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: skill.title,
          url: `${CANONICAL}#bibliotheque`,
        })),
      },
    },
  ],
};

const HERO_STATS = [
  { value: String(BIBLIOTHEQUE_DISTINCT_SKILLS_COUNT), label: 'Skills métier distincts' },
  { value: String(BIBLIOTHEQUE_TUTORIALS_COUNT), label: 'Tutoriels disponibles' },
  { value: String(BIBLIOTHEQUE_DOWNLOADABLE_COUNT), label: 'Fichiers téléchargeables' },
] as const;

export default function BibliothequeSkillsPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <JsonLd id="schema-bibliotheque-skills" schema={collectionJsonLd} />

      <PublicHeroFrame>
        <div className={PUBLIC_HERO_INNER}>
          <p className={PUBLIC_HERO_EYEBROW}>Ressources gratuites · IA & BTP</p>
          <h1 className={PUBLIC_HERO_H1}>
            <PublicHeroTitleText title="Bibliothèque de Skills IA pour le BTP" />
          </h1>
          <p className={`${PUBLIC_HERO_LEAD} max-w-2xl`}>
            Téléchargez et créez vos propres Skills avec Claude et ChatGPT.
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">
            Comptes rendus de chantier, appels d’offres, devis, plannings et DOE. Retrouvez des
            méthodes de travail adaptées aux professionnels du bâtiment et des travaux publics.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="#bibliotheque" className="rounded-lg bg-[#377CF3] px-4 py-2.5 text-sm font-semibold text-white">
              Explorer les Skills
            </a>
            <a href="#generateur-skill" className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800">
              Créer mon Skill
            </a>
            <a href="#creer-skill-claude" className="text-sm font-medium text-[#377CF3] underline-offset-2 hover:underline">
              Voir les tutoriels Claude et ChatGPT
            </a>
          </div>

          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {HERO_STATS.map(({ value, label }) => (
              <li key={label} className="rounded-xl border border-slate-100 bg-white px-4 py-3">
                <p className="font-display text-2xl font-bold text-slate-900">{value}</p>
                <p className="text-xs text-slate-500">{label}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-500">
            Les ressources de cette page sont gratuites. L’utilisation de Claude ou ChatGPT peut
            dépendre des fonctionnalités de votre abonnement.
          </p>
        </div>
      </PublicHeroFrame>

      <BibliothequeSkillsNav />

      <main className="mx-auto max-w-6xl px-4 pb-12">
        <div className="mt-8">
          <BibliothequeSkillsLibrary />
        </div>

        <p className="mt-6 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
          Avant d’installer un Skill, vérifiez sa provenance, ses instructions et les éventuels
          scripts inclus. Utilisez des documents anonymisés pour vos premiers tests.
        </p>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-slate-900">Qu’est-ce qu’un Skill IA ?</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 md:text-base">
            Un Skill est une compétence réutilisable qui permet à une intelligence artificielle
            d’appliquer votre méthode de travail à une tâche précise. Vous définissez les
            informations à analyser, les étapes à respecter, les contrôles à effectuer et le
            résultat attendu. Vous pouvez ensuite réutiliser cette méthode sur différents dossiers.
          </p>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            <li className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold text-[#377CF3]">01 — Vos documents</p>
              <p className="mt-2 text-sm text-slate-700">Notes de chantier, CCTP, CCAP, photos, tableaux de suivi</p>
            </li>
            <li className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold text-[#377CF3]">02 — Votre Skill</p>
              <p className="mt-2 text-sm text-slate-700">Instructions métier, méthode de travail, règles de contrôle, modèle de document</p>
            </li>
            <li className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold text-[#377CF3]">03 — Votre livrable</p>
              <p className="mt-2 text-sm text-slate-700">Compte rendu, tableau de synthèse, analyse technique, document à valider</p>
            </li>
          </ol>
          <dl className="mt-6 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <dt className="font-semibold text-slate-900">Prompt</dt>
              <dd className="mt-1 text-sm text-slate-600">Une consigne donnée à l’intelligence artificielle.</dd>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <dt className="font-semibold text-slate-900">Skill</dt>
              <dd className="mt-1 text-sm text-slate-600">Une méthode structurée et réutilisable pouvant inclure des instructions, des fichiers et des scripts.</dd>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <dt className="font-semibold text-slate-900">GPT personnalisé</dt>
              <dd className="mt-1 text-sm text-slate-600">Un assistant configuré dans ChatGPT avec ses propres instructions et fonctionnalités.</dd>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <dt className="font-semibold text-slate-900">Agent IA</dt>
              <dd className="mt-1 text-sm text-slate-600">Un système capable d’enchaîner des actions dans un périmètre défini avec les outils autorisés.</dd>
            </div>
          </dl>
        </section>

        <SkillTutorialsSection />
        <SkillGenerator />
        <SkillExercise />

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Claude ou ChatGPT pour créer vos Skills BTP ?
          </h2>
          <p className="mt-2 text-sm text-slate-500">Comparatif établi d’après les documentations officielles, vérifiées le {SKILLS_DOCS_VERIFIED_LABEL}.</p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-3 py-2">Critère</th>
                  <th className="px-3 py-2">Claude</th>
                  <th className="px-3 py-2">ChatGPT</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-200"><td className="px-3 py-2">Création par conversation</td><td className="px-3 py-2">Possible selon l’interface</td><td className="px-3 py-2">Créer dans une discussion, si la fonctionnalité est disponible</td></tr>
                <tr className="border-t border-slate-200"><td className="px-3 py-2">Création avec un éditeur</td><td className="px-3 py-2">Fichier SKILL.md ou parcours de création</td><td className="px-3 py-2">Créer avec l’éditeur, si proposé</td></tr>
                <tr className="border-t border-slate-200"><td className="px-3 py-2">Importation</td><td className="px-3 py-2">Archive ZIP avec le dossier de compétence à la racine</td><td className="px-3 py-2">Import depuis l’ordinateur, si l’espace de travail l’autorise</td></tr>
                <tr className="border-t border-slate-200"><td className="px-3 py-2">Instructions réutilisables</td><td className="px-3 py-2">Oui, via une compétence</td><td className="px-3 py-2">Oui, via une compétence, un projet ou une conversation</td></tr>
                <tr className="border-t border-slate-200"><td className="px-3 py-2">Documents complémentaires</td><td className="px-3 py-2">Possibles dans le dossier de compétence</td><td className="px-3 py-2">Possibles selon la compétence et le compte</td></tr>
                <tr className="border-t border-slate-200"><td className="px-3 py-2">Scripts</td><td className="px-3 py-2">Possibles si l’exécution de code est activée</td><td className="px-3 py-2">Possibles selon la compétence ; à vérifier avant usage</td></tr>
                <tr className="border-t border-slate-200"><td className="px-3 py-2">Partage en entreprise</td><td className="px-3 py-2">Team et Enterprise, selon les réglages</td><td className="px-3 py-2">Espace de travail Business, Enterprise, Edu, selon les droits</td></tr>
                <tr className="border-t border-slate-200"><td className="px-3 py-2">Conditions d’accès</td><td className="px-3 py-2">Selon l’offre et l’activation des capacités</td><td className="px-3 py-2">Selon le compte et les autorisations de l’espace de travail</td></tr>
                <tr className="border-t border-slate-200"><td className="px-3 py-2">Cas d’usage BTP</td><td className="px-3 py-2">CR, DCE, DOE, devis, avec fichiers .skill de cette bibliothèque</td><td className="px-3 py-2">Mêmes tâches, via instructions adaptées ; pas d’équivalence automatique</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-12">
          <FAQSection
            id="faq"
            title="Questions fréquentes"
            items={BIBLIOTHEQUE_SKILLS_FAQ}
          />
        </div>

        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#377CF3]">
            Formation IA pour les entreprises du BTP
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
            Créez les Skills IA de votre entreprise
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Apprenez à transformer vos méthodes de travail, vos modèles de documents et vos tâches
            répétitives en compétences IA adaptées à vos équipes.
          </p>
          <ul className="mt-4 grid gap-2 text-sm text-slate-700 md:grid-cols-2">
            <li>Analyse de DCE</li>
            <li>Comptes rendus de chantier</li>
            <li>Préparation des devis</li>
            <li>Suivi des réserves</li>
            <li>Gestion administrative</li>
            <li>Création d’assistants métier</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={LINKS.formations} className="rounded-lg bg-[#377CF3] px-4 py-2.5 text-sm font-semibold text-white">
              Découvrir les formations IA BTP
            </Link>
            <Link href={LINKS.prendreRdv} className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-800">
              Échanger sur votre projet
            </Link>
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <li><Link href={LINKS.bibliothequePromptsBtpParMetier} className="text-[#377CF3] hover:underline">Bibliothèque de prompts</Link></li>
            <li><Link href={LINKS.guideIaBtp} className="text-[#377CF3] hover:underline">Guides IA BTP</Link></li>
            <li><Link href={LINKS.formationMaitriserClaudeAiBtp} className="text-[#377CF3] hover:underline">Formation Claude</Link></li>
            <li><Link href={LINKS.formationChatgptBtp} className="text-[#377CF3] hover:underline">Formation ChatGPT</Link></li>
            <li><Link href={LINKS.formationAgentsIaAutonomesBtp} className="text-[#377CF3] hover:underline">Formation Agents IA BTP</Link></li>
            <li><Link href={LINKS.formationIaConducteurDeTravaux} className="text-[#377CF3] hover:underline">Formation conducteur de travaux</Link></li>
            <li><Link href={LINKS.formationIaAppelsOffresBtp} className="text-[#377CF3] hover:underline">Formation appels d’offres</Link></li>
            <li><Link href={LINKS.formationIaMaitriseOeuvre} className="text-[#377CF3] hover:underline">Formation maîtrise d’œuvre</Link></li>
          </ul>
        </section>
      </main>

      <MaillageRessourceFromConfig
        config={getMaillageRessourceConfig(PATH)!}
      />

      <TrustLogosBand />
    </div>
  );
}
