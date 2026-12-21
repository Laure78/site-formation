import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import { FAQAnswer } from '@/components/landing/FAQAnswer';
import { TrustLogosBand } from '@/components/landing/TrustLogosBand';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import { PUBLIC_HERO_H1, PUBLIC_HERO_INNER, PUBLIC_HERO_LEAD } from '@/lib/public-hero-frame';
import Link from 'next/link';
import {
  Check,
  ArrowRight,
  Lightbulb,
  TrendingUp,
  Clock,
  Euro,
  Sparkles,
  GraduationCap,
  Target,
  BookMarked,
} from 'lucide-react';
import { AllerPlusLoin } from '@/components/AllerPlusLoin';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import {
  createPageMetadata,
  getArticleSchema,
  getFAQSchema,
  SITE_CONFIG,
} from '@/lib/seo';
import { GAINS_TEMPS_MENTION_PRUDENCE } from '@/lib/gains-temps-copy';
import { formatNoteSatisfactionAffichageComplet } from '@/lib/data/indicateurs-resultats';
import { JsonLd } from '@/components/JsonLd';

export const metadata = createPageMetadata({
  title: 'IA dans le BTP : 10 cas d\'usage concrets (2026)',
  description:
    "Dix cas d’usage IA dans le BTP : devis, DCE, CR de chantier et appels d’offres. Exemples terrain pour prioriser vos actions — Laure Olivié.",
  descriptionFinal: true,
  path: '/ressources/ia-btp/10-cas-usage-concrets',
  keywords: [
    'IA dans le BTP',
    'cas d\'usage IA BTP',
    'intelligence artificielle bâtiment',
    'ChatGPT BTP',
    'automatisation BTP',
    'exemples IA construction',
    'IA chantier',
    'digital BTP',
  ],
});

const articleSchema = getArticleSchema({
  headline: 'IA dans le BTP : 10 cas d\'usage concrets (2026)',
  description:
    'Dix applications concrètes de l’IA dans le BTP : devis, DCE, CR chantier et appels d’offres. Exemples terrain et méthode — Laure Olivié.',
  path: '/ressources/ia-btp/10-cas-usage-concrets',
  datePublished: '2026-03-17',
  dateModified: '2026-03-17',
  authorName: 'Laure Olivié',
  image: '/images/ia-btp-cas-usage.png',
});

const DEMARRER_IA_BTP_STEPS = [
  {
    step: 1,
    title: 'Choisir le bon outil',
    body: (
      <>
        Pour 90&nbsp;% des cas d&apos;usage BTP, <strong>ChatGPT</strong> (version payante, 24&nbsp;€/mois) est la
        solution idéale. Simple, en français, et immédiatement opérationnel.
      </>
    ),
    Icon: Sparkles,
  },
  {
    step: 2,
    title: 'Se former (4 h suffisent)',
    body: (
      <>
        Une formation courte et pratique permet de maîtriser les bases et de créer vos premiers prompts BTP. Mes
        formations de 4&nbsp;h sont dispensées par un organisme certifié Qualiopi. {FINANCEMENT_FORMULATION_PRUDENTE}
      </>
    ),
    Icon: GraduationCap,
  },
  {
    step: 3,
    title: "Commencer par 1 ou 2 cas d'usage",
    body: (
      <>
        Ne cherchez pas à tout faire en même temps. Identifiez la tâche qui vous fait perdre le plus de temps (souvent
        : devis ou emails), et automatisez-la d&apos;abord. Une fois à l&apos;aise, étendez progressivement.
      </>
    ),
    Icon: Target,
  },
  {
    step: 4,
    title: 'Créer une bibliothèque de prompts',
    body: (
      <>
        Sauvegardez vos meilleurs prompts (instructions pour l&apos;IA) dans un document partagé. Cela permet à toute
        l&apos;équipe de gagner du temps immédiatement.
      </>
    ),
    Icon: BookMarked,
  },
] as const;

const FAQ = [
  {
    q: "L'IA peut-elle vraiment faire gagner du temps dans le BTP ?",
    a: "Oui : moins de temps sur les devis et les courriers récurrents, un mémoire technique structuré à partir d'une trame plutôt que d'une page blanche, des comptes rendus rédigés le jour même de la visite. Les gains varient selon l'organisation, les outils en place et le niveau de pratique.",
  },
  {
    q: "Faut-il être expert en informatique pour utiliser l'IA dans le BTP ?",
    a: "Non, absolument pas. Les outils d'IA comme ChatGPT s'utilisent en langage naturel. Vous écrivez votre demande en français, l'IA génère le document. Mes formations de 4h suffisent pour maîtriser les bases et gagner immédiatement en productivité.",
  },
  {
    q: "Combien coûte l'intégration de l'IA dans une entreprise BTP ?",
    a: "L'investissement de départ est très faible. ChatGPT coûte environ 20 € TTC/mois par utilisateur selon l'offre. La formation est éligible à une prise en charge par Constructys ou votre OPCO selon conditions en vigueur — un reste à charge peut exister selon votre dossier. Le temps libéré sur devis, CR et courriers se mesure dès les premières semaines de pratique.",
  },
  {
    q: "L'IA peut-elle analyser les documents techniques BTP (CCTP, DCE) ?",
    a: "Oui, l'IA excelle dans l'analyse de documents longs et complexes. Elle peut lire un CCTP de 300 pages en quelques secondes, extraire les points clés, identifier les exigences techniques, et même suggérer un plan de réponse. C'est l'un des usages les plus efficaces pour les entreprises qui répondent aux appels d'offres.",
  },
  {
    q: "Quels sont les secteurs BTP qui bénéficient le plus de l'IA ?",
    a: "Tous les métiers du BTP bénéficient de l'IA, mais particulièrement : les entreprises générales du bâtiment (devis, chiffrage), les conducteurs de travaux (rapports, CR), les chargés d'affaires (appels d'offres), les TPE et PME (gestion administrative), et les fonctions RH (recrutement, annonces).",
  },
];

const faqSchema = getFAQSchema(FAQ);

const CAS_USAGE = [
  {
    numero: '1',
    titre: 'Automatisation des devis bâtiment',
    description:
      "Premier devis structuré en moins d'une heure vs demi-journée selon complexité — l'IA structure la trame, vous validez prix et conditions.",
    exemple: 'Un électricien dicte les prestations (installation électrique complète maison 120m²). ChatGPT structure le descriptif technique, calcule les quantités de matériel, et génère un devis professionnel avec conditions générales.',
    gain: 'Trame devis homogène, moins de page blanche',
    secteurs: ['Tous corps d\'état', 'TPE et PME bâtiment'],
  },
  {
    numero: '2',
    titre: 'Analyse d\'appels d\'offres (DCE, CCTP)',
    description: 'Synthétisez un DCE volumineux : exigences, délais, points de vigilance — avant de décider Go / No Go.',
    exemple: 'Un conducteur de travaux soumet le CCTP d\'un marché public à l\'IA. En quelques secondes, l\'IA extrait : exigences techniques, normes imposées, délais, pénalités, points de vigilance, et génère un tableau de synthèse Excel.',
    gain: 'DCE digéré plus vite, relecture métier',
    secteurs: ['Travaux publics', 'Entreprises générales', 'Génie civil'],
  },
  {
    numero: '3',
    titre: 'Rédaction de mémoires techniques',
    description: "Un mémoire technique structuré à partir d'une trame plutôt que d'une page blanche.",
    exemple: 'Un chargé d\'affaires fournit les informations clés (moyens humains, matériels, planning, références). L\'IA rédige un mémoire technique de 40 pages conforme aux attentes des acheteurs publics.',
    gain: 'Mémoire calé sur les critères du RC',
    secteurs: ['Marchés publics', 'Appels d\'offres privés'],
  },
  {
    numero: '4',
    titre: 'Comptes rendus de chantier instantanés',
    description: 'Des comptes rendus rédigés le jour même de la visite, à partir de notes vocales.',
    exemple: 'Sur chantier, un conducteur dicte vocalement ses observations (avancement, incidents, décisions). De retour au bureau, il copie la transcription dans ChatGPT qui structure un CR formel, prêt à envoyer au client.',
    gain: 'CR le jour même, documents homogènes',
    secteurs: ['Tous secteurs BTP'],
  },
  {
    numero: '5',
    titre: 'Gestion des emails clients et fournisseurs',
    description: 'Moins de temps sur les relances et les courriers récurrents, avec le bon ton.',
    exemple: 'Une entreprise reçoit une réclamation client. Elle indique la situation à ChatGPT qui génère une réponse professionnelle, empathique, avec proposition de solution. L\'équipe corrige éventuellement et envoie.',
    gain: 'Relances et courriers plus fluides',
    secteurs: ['TPE et PME', 'Entreprises de taille intermédiaire'],
  },
  {
    numero: '6',
    titre: 'Création d\'annonces de recrutement efficaces',
    description: 'Recrutez plus vite avec des annonces attractives et conformes.',
    exemple: 'Un chef d\'entreprise BTP demande à l\'IA de rédiger une annonce pour un maçon qualifié. L\'IA génère une annonce optimisée SEO (Pôle Emploi, Indeed), avec description attractive du poste, avantages, et questions de pré-sélection.',
    gain: 'Annonces plus claires et ciblées',
    secteurs: ['Fonction RH BTP'],
  },
  {
    numero: '7',
    titre: 'Pré-sélection de CV et candidatures',
    description: 'Triez un volume élevé de CV et identifiez plus vite les profils à convoquer.',
    exemple: 'Un DRH copie 50 CV reçus pour un poste de conducteur de travaux. L\'IA analyse les profils, extrait les compétences, expériences, et génère un tableau comparatif avec recommandation des 5 meilleurs candidats.',
    gain: 'Tri CV plus rapide, short-list claire',
    secteurs: ['Fonction RH', 'Grandes entreprises BTP'],
  },
  {
    numero: '8',
    titre: 'Planification et ordonnancement de chantier',
    description: 'Optimisez vos plannings chantier avec l\'IA.',
    exemple: 'Un conducteur de travaux fournit la liste des tâches, durées estimées, dépendances. L\'IA génère un planning Gantt optimisé, identifie le chemin critique, et propose des alternatives en cas de retard.',
    gain: 'Planning plus lisible, alertes plus tôt',
    secteurs: ['Gestion de projet BTP'],
  },
  {
    numero: '9',
    titre: 'Veille réglementaire et normative BTP',
    description: 'Restez à jour sur les normes et réglementations sans effort.',
    exemple: 'Un bureau d\'études demande à l\'IA un résumé des évolutions de la RE2020 applicables en 2026. L\'IA liste les changements, impacts sur les projets en cours, et recommandations.',
    gain: 'Veille structurée, relecture obligatoire',
    secteurs: ['Bureaux d\'études', 'Maîtrise d\'œuvre'],
  },
  {
    numero: '10',
    titre: 'Formation et montée en compétence des équipes',
    description: 'Créez des supports de formation sur mesure pour vos équipes.',
    exemple: 'Un dirigeant BTP veut former ses équipes sur la nouvelle réglementation amiante. L\'IA génère un support de formation PDF (15 pages), un quiz d\'évaluation, et un mémo de synthèse.',
    gain: 'Formation interne simplifiée',
    secteurs: ['Formation professionnelle BTP'],
  },
];

export default function CasUsageIABTPPage() {
  return (
    <div className="ofc-editorial">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <JsonLd id="schema-faq-page" schema={faqSchema} />

      {/* Hero Article */}
      <PublicHeroFrame>
        <div className={`${PUBLIC_HERO_INNER} max-w-4xl`}>
          <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-[#475569]">
            <span className="rounded-full bg-white/90 px-4 py-1 ring-1 ring-[#DCE4EF]/80">Guide 2026</span>
            <span>Par Laure Olivié</span>
            <span>•</span>
            <span>17 mars 2026</span>
            <span>•</span>
            <span>Lecture : 12 min</span>
          </div>
          <h1 className={PUBLIC_HERO_H1}>
              <PublicHeroTitleText title="10 cas d’usage IA dans le BTP. Des méthodes concrètes pour 2026." />
            </h1>
          <p className={PUBLIC_HERO_LEAD}>
            Découvrez 10 applications pratiques de l&apos;intelligence artificielle
            dans les entreprises du bâtiment et des travaux publics.
            Exemples concrets, cas terrain, priorisation pour décider.
          </p>
        </div>
      </PublicHeroFrame>

      <TrustLogosBand />

      {/* Introduction */}
      <section className="border-b border-slate-200 bg-white ofc-band">
        <div className="prose prose-lg ofc-section-inner max-w-4xl prose-p:text-pretty sm:prose-p:text-justify sm:prose-p:hyphens-auto">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Pourquoi l'IA change la donne dans le BTP en 2026
          </h2>
          <p className="text-slate-700">
            L&apos;intelligence artificielle n&apos;est plus réservée aux grandes entreprises tech.
            En 2026, les entreprises du BTP qui l&apos;intègrent gagnent du temps sur les relances et courriers
            récurrents, structurent leurs mémoires techniques à partir d&apos;une trame plutôt que d&apos;une page
            blanche, et produisent des documents homogènes d&apos;un chantier à l&apos;autre — toujours sous
            validation métier.
          </p>

          <div className="not-prose my-8 grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
              <Clock size={40} className="mx-auto text-[var(--accent)]" strokeWidth={1.5} />
              <p className="mt-4 text-lg font-bold text-slate-900">Devis &amp; CR</p>
              <p className="text-sm text-slate-600">moins de page blanche, trames réutilisables</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
              <TrendingUp size={40} className="mx-auto text-[var(--accent)]" strokeWidth={1.5} />
              <p className="mt-4 text-lg font-bold text-slate-900">Appels d&apos;offres</p>
              <p className="text-sm text-slate-600">mémoire calé sur les critères du RC</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
              <Euro size={40} className="mx-auto text-[var(--accent)]" strokeWidth={1.5} />
              <p className="mt-4 text-lg font-bold text-slate-900">Documents homogènes</p>
              <p className="text-sm text-slate-600">d&apos;un chantier à l&apos;autre</p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-slate-500">{GAINS_TEMPS_MENTION_PRUDENCE}</p>

          <p className="text-slate-700">
            Pourtant, beaucoup de TPE et PME du BTP n&apos;ont jamais testé l&apos;IA,
            par manque de temps ou par méconnaissance des usages concrets.
          </p>
          <p className="text-slate-700">
            {`Ce guide présente 10 cas d'usage opérationnels testés en formation BTP depuis 2023. Chaque cas inclut un exemple réel, le gain de temps mesuré et les secteurs concernés. Satisfaction publiée : ${formatNoteSatisfactionAffichageComplet()}.`}
          </p>
        </div>
      </section>

      {/* 10 Cas d'usage */}
      <section className="border-b border-slate-200 bg-slate-50 ofc-band">
        <div className="ofc-section-inner max-w-5xl">
          <h2 className="font-display text-center text-2xl font-bold text-slate-900 md:text-[1.75rem]">
            10 cas d'usage IA pour le BTP
          </h2>
          <p className="mt-4 text-center text-slate-600">
            Applications concrètes, testées sur le terrain
          </p>

          <div className="mt-12 space-y-8">
            {CAS_USAGE.map((cas) => (
              <div
                key={cas.numero}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
              >
                <div className="flex items-start gap-6">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent)] text-2xl font-bold text-white">
                    {cas.numero}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-slate-900">{cas.titre}</h3>
                    <p className="mt-2 text-lg font-medium text-[var(--accent)]">{cas.description}</p>
                    
                    <div className="mt-4 rounded-xl bg-blue-50 p-4">
                      <p className="flex items-start gap-2 text-sm text-slate-700">
                        <Lightbulb size={20} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                        <span><strong>Exemple concret :</strong> {cas.exemple}</span>
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      <div className="rounded-lg bg-green-100 px-4 py-2">
                        <p className="text-sm font-semibold text-green-800">{cas.gain}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {cas.secteurs.map((secteur) => (
                          <span
                            key={secteur}
                            className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs text-slate-700"
                          >
                            {secteur}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comment démarrer */}
      <section
        className="border-b border-slate-200 bg-[#F2F2F2] ofc-band"
        aria-labelledby="demarrer-ia-btp-titre"
      >
        <div className="ofc-section-inner">
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="demarrer-ia-btp-titre"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 md:text-[1.75rem]"
            >
              Comment démarrer avec l&apos;IA dans votre entreprise BTP
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Quatre étapes concrètes pour passer du constat à la pratique, sans dispersion.
            </p>
          </div>

          <ol className="mt-12 grid list-none gap-6 sm:grid-cols-2 lg:gap-8">
            {DEMARRER_IA_BTP_STEPS.map(({ step, title, body, Icon }) => (
              <li
                key={step}
                className="group relative flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-[transform,box-shadow,border-color] duration-200 hover:border-[var(--accent)]/35 hover:shadow-md md:p-8"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)] transition-colors group-hover:bg-[var(--accent)] group-hover:text-white"
                    aria-hidden
                  >
                    <Icon className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Étape {step}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold text-slate-900">{title}</h3>
                  </div>
                </div>
                <p className="mt-4 text-base leading-relaxed text-slate-600">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-slate-200 bg-slate-50 ofc-band">
        <div className="ofc-section-inner max-w-4xl">
          <h2 className="font-display text-center text-2xl font-bold text-slate-900">
            Questions fréquentes
          </h2>
          <div className="mt-12 space-y-6">
            {FAQ.map((item, index) => (
              <details
                key={index}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-slate-900">
                  <span>{item.q}</span>
                  <ArrowRight
                    size={20}
                    className="shrink-0 transition-transform group-open:rotate-90"
                  />
                </summary>
                <p className="mt-4 text-slate-700"><FAQAnswer content={item.a} /></p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Ressources liées */}
      <section className="border-b border-slate-200 bg-white ofc-band">
        <div className="ofc-section-inner max-w-5xl">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Ressources utiles
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <Link
              href="/formations"
              className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-[transform,box-shadow,border-color] hover:border-[var(--accent)] hover:shadow-md"
            >
              <h3 className="font-semibold text-slate-900 group-hover:text-[var(--accent)]">
                Formations IA appliquées au bâtiment
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Catalogue complet des formations IA pour le bâtiment
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
                Voir les formations <ArrowRight size={16} />
              </span>
            </Link>

            <Link
              href="/formations/ia-batiment-travaux-publics"
              className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-[transform,box-shadow,border-color] hover:border-[var(--accent)] hover:shadow-md"
            >
              <h3 className="font-semibold text-slate-900 group-hover:text-[var(--accent)]">
                ChatGPT pour entreprises BTP
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Guide complet ChatGPT pour le bâtiment et les travaux publics
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
                Lire le guide <ArrowRight size={16} />
              </span>
            </Link>

            <Link
              href="/formations/ia-appels-offre-btp"
              className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-[transform,box-shadow,border-color] hover:border-[var(--accent)] hover:shadow-md"
            >
              <h3 className="font-semibold text-slate-900 group-hover:text-[var(--accent)]">
                IA pour appels d'offres
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Formation spécialisée appels d'offres BTP
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
                En savoir plus <ArrowRight size={16} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-gradient-to-br from-[var(--accent)] to-blue-800 ofc-band">
        <div className="ofc-section-inner max-w-4xl text-center">
          <h2 className="font-display text-2xl font-bold text-white">
            Prêt à passer à l'action ?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-50">
            Découvrez combien d'heures vous pourriez gagner chaque semaine avec l'IA. 
            Diagnostic gratuit et personnalisé en 2 minutes.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/diagnostic-ia-btp"
              className="rounded-xl bg-white px-8 py-4 font-semibold text-[var(--accent)] hover:bg-blue-50"
            >
              Faire le diagnostic gratuit
            </Link>
            <Link
              href="/formations"
              className="rounded-xl border-2 border-white px-8 py-4 font-semibold text-white hover:bg-white/10"
            >
              Voir les formations
            </Link>
          </div>
        </div>
      </section>

      <AllerPlusLoin />
    </div>
  );
}
