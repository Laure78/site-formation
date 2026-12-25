/**
 * Index public de recherche interne.
 *
 * Actualisation : l’index est reconstruit à chaque build (`scripts/generate-site-search-index.ts`)
 * à partir des sources structurées du dépôt. Toute publication, modification ou
 * dépublication de contenu passe par un nouveau build / déploiement — pas de service
 * de synchronisation supplémentaire. En développement, le script est relancé avant `next dev`.
 */
import { createHash } from 'node:crypto';
import { getAllArticles } from '@/lib/blog';
import { getBlogArticleCanonicalPath } from '@/lib/blog-article-path';
import { hasMdxBlogFile, readMdxBlogRaw } from '@/lib/blog-mdx-faq';
import matter from 'gray-matter';
import { getCasClientsOrdered, CAS_CLIENTS_HUB, casClientPath } from '@/lib/cas-clients';
import { getFormationsCatalogue } from '@/lib/formations-catalogue-display';
import { formationHref } from '@/data/formations';
import { getFormateursHubProfiles } from '@/lib/formateurs';
import { formateurPublicProfileHref } from '@/lib/formateurs/formateur-profile-href';
import { getParcoursMetiersPublicsComputed } from '@/lib/parcours-metiers-public';
import { parcoursHref } from '@/lib/catalogue-2027/parcours-href';
import { getRessourcesCatalog } from '@/lib/ressources-catalog';
import { TUTOS, TUTO_CATEGORY_META } from '@/lib/tutos';
import { DEPARTEMENT_PAGES } from '@/lib/departement-pages';
import { SERVICE_AREAS } from '@/lib/service-areas';
import {
  getSitemapIaTaskPaths,
  getSitemapMetierLandingPaths,
} from '@/lib/sitemap-public-routes';
import { LINKS } from '@/lib/internal-links';
import {
  FORMATION_IA_BTP_PILLAR_DESCRIPTION,
  FORMATION_IA_BTP_PILLAR_H1,
} from '@/lib/formation-ia-btp-pillar-content';
import { FORMATION_CHATGPT_BTP_CONFIG } from '@/lib/formation-chatgpt-btp-landing';
import {
  FORMATION_IA_CONSTRUCTION_PATH,
  FORMATION_IA_CONSTRUCTION_SEO,
} from '@/lib/formation-ia-construction-landing';
import { FORMATION_IA_CONDUCTEUR_DE_TRAVAUX_CONFIG } from '@/lib/formation-ia-conducteur-de-travaux-landing';
import {
  FORMATION_IA_METIER_ASSISTANTE,
  FORMATION_IA_METIER_CARRELEUR,
  FORMATION_IA_METIER_CHARPENTIER,
  FORMATION_IA_METIER_CHARPENTIER_MENUISIER,
  FORMATION_IA_METIER_COUVREUR,
  FORMATION_IA_METIER_ELECTRICIEN,
  FORMATION_IA_METIER_ETANCHEUR,
  FORMATION_IA_METIER_MACON,
  FORMATION_IA_METIER_MENUISIER,
  FORMATION_IA_METIER_PEINTRE,
  FORMATION_IA_METIER_PLAQUISTE,
  FORMATION_IA_METIER_PLOMBIER,
} from '@/lib/formation-ia-metier-btp-config';
import { canonicalizePublicHref, canonicalizeSearchHref } from '@/lib/site-search/href';
import {
  APPLICATIONS_METIER_BTP,
  APPLICATIONS_METIER_BTP_HUB,
  APPLICATIONS_METIER_BTP_SEARCH_KEYWORDS,
} from '@/lib/applications-metier-btp';
import { truncateSearchText } from '@/lib/site-search/normalize';
import type { SiteSearchDocument, SiteSearchIndexPayload } from '@/lib/site-search/types';
import type { SiteSearchKind } from '@/lib/site-search-labels';
import type { FormationIaMetierBtpConfig } from '@/lib/formation-ia-metier-btp-types';

const METIER_CONFIGS: readonly FormationIaMetierBtpConfig[] = [
  FORMATION_IA_METIER_ETANCHEUR,
  FORMATION_IA_METIER_ELECTRICIEN,
  FORMATION_IA_METIER_CHARPENTIER_MENUISIER,
  FORMATION_IA_METIER_PLOMBIER,
  FORMATION_IA_METIER_MACON,
  FORMATION_IA_METIER_COUVREUR,
  FORMATION_IA_METIER_PEINTRE,
  FORMATION_IA_METIER_PLAQUISTE,
  FORMATION_IA_METIER_MENUISIER,
  FORMATION_IA_METIER_CARRELEUR,
  FORMATION_IA_METIER_CHARPENTIER,
  FORMATION_IA_METIER_ASSISTANTE,
];

const IA_TASK_PAGES: Record<string, { title: string; description: string; keywords: string }> = {
  [LINKS.iaDevis]: {
    title: 'Devis BTP avec l’IA',
    description: 'Méthode pour préparer un devis ou un chiffrage BTP avec l’IA, sous relecture humaine.',
    keywords: 'devis chiffrage btp ia chatgpt',
  },
  [LINKS.iaAnalyseDce]: {
    title: 'Analyser un DCE avec l’IA',
    description: 'Analyser un dossier de consultation des entreprises : CCTP, CCAP et pièces du DCE.',
    keywords: 'dce cctp ccap analyse appel offres',
  },
  [LINKS.iaRedactionCctp]: {
    title: 'Rédiger un CCTP avec l’IA',
    description: 'Aide à la rédaction d’un cahier des clauses techniques particulières, côté maîtrise d’œuvre.',
    keywords: 'cctp redaction maitrise oeuvre moe',
  },
  [LINKS.iaAnalyseOffresMoe]: {
    title: 'Analyser les offres et le RAO',
    description: 'Comparer les offres et préparer un rapport d’analyse des offres en maîtrise d’œuvre.',
    keywords: 'rao analyse offres moe',
  },
  [LINKS.iaDpgfQuantitatifs]: {
    title: 'DPGF et quantitatifs avec l’IA',
    description: 'Croiser DPGF, quantitatifs et CCTP, avec contrôle humain des métrés.',
    keywords: 'dpgf quantitatifs metre cctp',
  },
  [LINKS.iaCompteRenduChantier]: {
    title: 'Compte rendu de chantier avec l’IA',
    description: 'Préparer un compte rendu de chantier à partir de notes, sous relecture du conducteur de travaux.',
    keywords: 'cr chantier compte rendu ppsps doe',
  },
  [LINKS.iaMemoireTechnique]: {
    title: 'IA et appels d’offres BTP : DCE, mémoire technique et méthode en 5 étapes',
    description:
      'Méthode pour analyser un DCE et préparer un mémoire technique BTP avec l’IA, sous relecture humaine.',
    keywords: 'memoire technique dce appel offres ia',
  },
};

function humanizePath(path: string): string {
  const slug = path.replace(/^\//, '').replace(/\//g, ' ');
  return slug
    .split('-')
    .filter(Boolean)
      .map((part) => (part === 'ia' || part === 'btp' ? part.toUpperCase() : part.charAt(0).toUpperCase() + part.slice(1)))
    .join(' ');
}

function pushDoc(
  docs: SiteSearchDocument[],
  partial: Omit<SiteSearchDocument, 'headings' | 'body' | 'geo'> &
    Partial<Pick<SiteSearchDocument, 'headings' | 'body' | 'geo'>>,
): void {
  const href = canonicalizeSearchHref(partial.href);
  if (!href) return;
  docs.push({
    id: partial.id,
    title: partial.title.trim(),
    href,
    description: truncateSearchText(partial.description, 220),
    kind: partial.kind,
    keywords: partial.keywords,
    headings: partial.headings ?? '',
    body: truncateSearchText(partial.body ?? '', 720),
    geo: partial.geo ?? '',
  });
}

function articleBody(article: ReturnType<typeof getAllArticles>[number]): {
  headings: string;
  body: string;
} {
  const headings: string[] = [];
  const chunks: string[] = [];
  for (const section of article.sections) {
    if (section.title) headings.push(section.title);
    if (typeof section.content === 'string') chunks.push(section.content);
    else if (Array.isArray(section.content) && section.content.every((item) => typeof item === 'string')) {
      chunks.push(section.content.join(' '));
    }
    if (chunks.join(' ').length > 900) break;
  }
  if (chunks.length === 0 && hasMdxBlogFile(article.slug)) {
    const raw = readMdxBlogRaw(article.slug);
    if (raw) {
      const { content } = matter(raw);
      for (const line of content.split('\n')) {
        const heading = /^#{2,3}\s+(.+)$/.exec(line.trim());
        if (heading) headings.push(heading[1].replace(/\s+#+\s*$/, '').trim());
      }
      chunks.push(
        content
          .replace(/```[\s\S]*?```/g, ' ')
          .replace(/<[^>]+>/g, ' ')
          .replace(/[#>*_`[\]()]/g, ' ')
          .replace(/\s+/g, ' ')
          .trim(),
      );
    }
  }
  return { headings: headings.join(' · '), body: chunks.join(' ') };
}

function collectDocuments(): SiteSearchDocument[] {
  const docs: SiteSearchDocument[] = [];

  pushDoc(docs, {
    id: 'page-home',
    title: 'Laure Olivié — formation IA pour le BTP',
    description: 'Organisme de formation IA spécialisé BTP, présentiel en Île-de-France, certifié Qualiopi.',
    href: LINKS.home,
    kind: 'page',
    keywords: 'accueil laure olivie formation ia btp qualiopi',
    geo: 'Île-de-France Paris',
  });

  pushDoc(docs, {
    id: 'page-formation-ia-btp',
    title: FORMATION_IA_BTP_PILLAR_H1,
    description: FORMATION_IA_BTP_PILLAR_DESCRIPTION,
    href: LINKS.formationIaBtp,
    kind: 'formation',
    keywords: 'formation ia btp formation ia batiment intelligence artificielle',
    geo: 'Île-de-France',
  });

  pushDoc(docs, {
    id: 'page-formations',
    title: 'Catalogue des formations IA BTP',
    description: 'Programmes de formation IA BTP en présentiel : durée, public et objectifs.',
    href: LINKS.formations,
    kind: 'formation',
    keywords: 'catalogue programmes formation qualiopi',
    geo: 'Île-de-France',
  });

  pushDoc(docs, {
    id: 'page-simulateur-cout',
    title: 'Simulateur de tarif formation IA BTP',
    description:
      'Estimer le budget pédagogique d’une formation IA BTP selon le programme, la durée et l’effectif.',
    href: LINKS.simulateurCoutFormation,
    kind: 'outil',
    keywords: 'simulateur tarif cout formation ia btp budget',
    geo: 'Île-de-France',
  });

  pushDoc(docs, {
    id: 'page-simulateur-roi',
    title: 'Simulateur ROI formation IA BTP',
    description:
      'Estimer le temps potentiellement libéré par l’IA et le comparer aux coûts de formation et de déploiement.',
    href: LINKS.simulateurRoiFormationIaBtp,
    kind: 'outil',
    keywords: 'simulateur roi retour investissement formation ia btp',
    geo: 'Île-de-France',
  });

  pushDoc(docs, {
    id: 'page-chatgpt',
    title: FORMATION_CHATGPT_BTP_CONFIG.h1,
    description: FORMATION_CHATGPT_BTP_CONFIG.seo.description,
    href: FORMATION_CHATGPT_BTP_CONFIG.path,
    kind: 'formation',
    keywords: (FORMATION_CHATGPT_BTP_CONFIG.seo.keywords ?? []).join(' '),
    geo: 'Île-de-France',
  });

  pushDoc(docs, {
    id: 'page-construction',
    title: FORMATION_IA_CONSTRUCTION_SEO.h1,
    description: FORMATION_IA_CONSTRUCTION_SEO.description,
    href: FORMATION_IA_CONSTRUCTION_PATH,
    kind: 'formation',
    keywords: 'formation ia construction entreprise generale moe bet',
    geo: 'Île-de-France',
  });

  pushDoc(docs, {
    id: 'page-cdt-guide',
    title: FORMATION_IA_CONDUCTEUR_DE_TRAVAUX_CONFIG.h1,
    description: FORMATION_IA_CONDUCTEUR_DE_TRAVAUX_CONFIG.seo.description,
    href: FORMATION_IA_CONDUCTEUR_DE_TRAVAUX_CONFIG.path,
    kind: 'formation',
    keywords: 'ia conducteur de travaux chatgpt chantier ppsps doe',
    geo: 'Île-de-France',
  });

  pushDoc(docs, {
    id: 'page-idf',
    title: SERVICE_AREAS['ile-de-france'].seo.metaTitle,
    description: SERVICE_AREAS['ile-de-france'].seo.metaDescription,
    href: SERVICE_AREAS['ile-de-france'].path,
    kind: 'formation',
    keywords: SERVICE_AREAS['ile-de-france'].seo.keywords.join(' '),
    geo: 'Île-de-France Paris',
  });

  pushDoc(docs, {
    id: 'page-paris',
    title: 'Formation IA BTP à Paris',
    description: 'Formation IA pour le BTP en présentiel à Paris et en Île-de-France.',
    href: LINKS.formationIaParis,
    kind: 'formation',
    keywords: 'formation ia paris btp presentiel 75',
    geo: 'Paris Île-de-France',
  });

  for (const area of Object.values(SERVICE_AREAS)) {
    if (area.primary) continue;
    pushDoc(docs, {
      id: `geo-${area.id}`,
      title: area.seo.metaTitle,
      description: area.seo.metaDescription,
      href: area.path,
      kind: 'formation',
      keywords: area.seo.keywords.join(' '),
      geo: area.villePrincipale,
    });
  }

  for (const dept of DEPARTEMENT_PAGES) {
    pushDoc(docs, {
      id: `dept-${dept.code}`,
      title: dept.metaTitle ?? `Formation IA BTP ${dept.nom}`,
      description: dept.accroche,
      href: dept.path,
      kind: 'formation',
      keywords: [...(dept.keywords ?? []), dept.nom, ...dept.villes].join(' '),
      headings: dept.casUsageLocaux.join(' · '),
      geo: `${dept.nom} Île-de-France`,
    });
  }

  pushDoc(docs, {
    id: 'page-financement',
    title: 'Financement formation IA BTP — OPCO, Constructys, Atlas',
    description:
      'Prise en charge OPCO selon éligibilité : Constructys pour le BTP, OPCO Atlas pour la maîtrise d’œuvre et les bureaux d’études.',
    href: LINKS.financement,
    kind: 'financement',
    keywords: 'financement opco constructys atlas prise en charge',
  });

  pushDoc(docs, {
    id: 'page-financement-constructys',
    title: 'Financement Constructys — formation IA BTP',
    description: 'Guide Constructys : éligibilité, dossier et prise en charge selon les règles de l’OPCO.',
    href: LINKS.financementConstructys,
    kind: 'financement',
    keywords: 'constructys opco financement btp',
  });

  pushDoc(docs, {
    id: 'page-ressources',
    title: 'Ressources gratuites IA BTP',
    description: 'Guides, tutoriels, skills et modèles pour utiliser l’IA dans le BTP.',
    href: LINKS.ressources,
    kind: 'guide',
    keywords: 'ressources guides tutos skills articles',
  });

  pushDoc(docs, {
    id: 'page-guide-ia-btp',
    title: 'Guide IA BTP',
    description: 'Guide gratuit : cas pratiques et prompts ChatGPT et Claude pour le BTP.',
    href: LINKS.guideIaBtp,
    kind: 'guide',
    keywords: 'guide ia btp prompts chatgpt claude',
  });

  pushDoc(docs, {
    id: 'page-blog',
    title: 'Articles et guides pratiques IA BTP',
    description: 'Blog : méthodes, cas d’usage et tutoriels pour les professionnels du BTP.',
    href: LINKS.blog,
    kind: 'article',
    keywords: 'blog articles guides pratiques',
  });

  pushDoc(docs, {
    id: 'page-cas-clients',
    title: CAS_CLIENTS_HUB.h1,
    description: CAS_CLIENTS_HUB.metaDescription,
    href: LINKS.casClients,
    kind: 'cas-client',
    keywords: 'cas clients retours formation ia btp',
  });

  pushDoc(docs, {
    id: 'page-a-propos',
    title: 'À propos — Laure Olivié',
    description: 'Parcours, Qualiopi et références de l’organisme de formation IA BTP.',
    href: LINKS.aPropos,
    kind: 'page',
    keywords: 'laure olivie a propos qualiopi',
  });

  pushDoc(docs, {
    id: 'page-formateurs',
    title: 'Formateurs IA BTP',
    description: 'Équipe de formateurs de l’organisme.',
    href: LINKS.formateurs,
    kind: 'formateur',
    keywords: 'formateurs equipe',
  });

  pushDoc(docs, {
    id: 'page-contact',
    title: 'Contact et demande de devis',
    description: 'Demander un devis pour une formation IA BTP.',
    href: LINKS.contact,
    kind: 'page',
    keywords: 'contact devis',
  });

  pushDoc(docs, {
    id: 'page-rdv',
    title: 'Prendre rendez-vous',
    description: 'Visio découverte pour un projet de formation IA BTP.',
    href: LINKS.prendreRdv,
    kind: 'page',
    keywords: 'rdv visio calendly',
  });

  pushDoc(docs, {
    id: 'page-dates',
    title: 'Dates et lieux des sessions',
    description: 'Sessions collectives en présentiel à Paris 12e et intra en Île-de-France.',
    href: LINKS.datesEtLieux,
    kind: 'page',
    keywords: 'dates lieux sessions paris',
    geo: 'Paris Île-de-France',
  });

  pushDoc(docs, {
    id: 'page-diagnostic',
    title: 'Diagnostic IA BTP',
    description: 'Auto-diagnostic des usages IA en entreprise BTP.',
    href: LINKS.diagnostic,
    kind: 'outil',
    keywords: 'diagnostic ia btp',
  });

  pushDoc(docs, {
    id: 'page-outils-ia-btp',
    title: 'Outils IA BTP',
    description: 'Outils interactifs pour les usages IA dans le BTP.',
    href: LINKS.outilsIaBtp,
    kind: 'outil',
    keywords: 'outils ia btp diagnostic checklist',
  });

  pushDoc(docs, {
    id: 'demo-applications-btp-hub',
    title: 'Applications BTP à tester gratuitement',
    description:
      'Démonstrations interactives : relevé d’heures, planning, devis et analyse CCAP/CCTP. Accès gratuit, sans inscription.',
    href: APPLICATIONS_METIER_BTP_HUB.href,
    kind: 'demo',
    keywords: APPLICATIONS_METIER_BTP_SEARCH_KEYWORDS,
  });

  for (const tool of APPLICATIONS_METIER_BTP) {
    pushDoc(docs, {
      id: `demo-${tool.id}`,
      title: `${tool.title} — démo interactive`,
      description: `${tool.description} Démonstration interactive, distincte d’une formation.`,
      href: tool.href,
      kind: 'demo',
      keywords: [APPLICATIONS_METIER_BTP_SEARCH_KEYWORDS, ...tool.keywords, ...tool.metiers].join(' '),
    });
  }

  pushDoc(docs, {
    id: 'page-checklist-ia-btp',
    title: 'Checklist IA BTP',
    description: 'Checklist pour cadrer les usages IA en entreprise BTP.',
    href: LINKS.checklist,
    kind: 'outil',
    keywords: 'checklist ia btp',
  });

  pushDoc(docs, {
    id: 'page-claude',
    title: 'Claude AI pour le BTP',
    description: 'Usages de Claude pour les métiers du BTP.',
    href: LINKS.claudeAiBtp,
    kind: 'page',
    keywords: 'claude ai anthropic btp',
  });

  pushDoc(docs, {
    id: 'page-intra',
    title: 'Formation IA intra-entreprise BTP',
    description: 'Former les équipes en présentiel dans les locaux de l’entreprise, en Île-de-France.',
    href: LINKS.formationIaIntraEntrepriseBtp,
    kind: 'formation',
    keywords: 'intra entreprise formation ia btp',
    geo: 'Île-de-France',
  });

  pushDoc(docs, {
    id: 'page-appels-offres',
    title: 'Veille des appels d’offres BTP',
    description: 'Veille des marchés publics de travaux et d’ingénierie. Ce n’est pas une formation.',
    href: LINKS.appelsOffres,
    kind: 'outil',
    keywords: 'appels offres ao veille boamp',
  });

  for (const [href, meta] of Object.entries(IA_TASK_PAGES)) {
    pushDoc(docs, {
      id: `task-${href}`,
      title: meta.title,
      description: meta.description,
      href,
      kind: 'guide',
      keywords: meta.keywords,
    });
  }

  for (const formation of getFormationsCatalogue()) {
    pushDoc(docs, {
      id: `formation-${formation.slug}`,
      title: formation.title,
      description: formation.pitch,
      href: formation.href || formationHref({ slug: formation.slug }),
      kind: 'formation',
      keywords: [
        formation.ref,
        formation.level,
        ...formation.objectifs,
        formation.comparatif.publicLabel,
        formation.comparatif.casUsage,
        ...formation.casUsageCourts,
      ].join(' '),
      headings: formation.objectifs.join(' · '),
      body: formation.promesse,
      geo: 'Île-de-France',
    });
  }

  for (const parcours of getParcoursMetiersPublicsComputed()) {
    pushDoc(docs, {
      id: `parcours-${parcours.id}`,
      title: parcours.titre,
      description: parcours.benefice,
      href: parcoursHref(parcours.id),
      kind: 'parcours',
      keywords: [parcours.publicCible, parcours.objectif, ...parcours.competencesVisees].join(' '),
      headings: parcours.competencesVisees.join(' · '),
      body: parcours.objectif,
    });
  }

  for (const fiche of getCasClientsOrdered()) {
    pushDoc(docs, {
      id: `cas-${fiche.slug}`,
      title: fiche.h1,
      description: fiche.metaDescription,
      href: casClientPath(fiche.slug),
      kind: 'cas-client',
      keywords: [fiche.hub.metier, fiche.hub.besoinPrincipal, ...fiche.livrables].join(' '),
      headings: fiche.sections.map((section) => section.title).join(' · '),
      body: fiche.metaDescription,
    });
  }

  for (const formateur of getFormateursHubProfiles()) {
    if (formateur.status !== 'confirmed') continue;
    pushDoc(docs, {
      id: `formateur-${formateur.slug}`,
      title: `${formateur.prenom} ${formateur.nom}`,
      description: formateur.intitule,
      href: formateurPublicProfileHref(formateur),
      kind: 'formateur',
      keywords: [formateur.parcours, ...formateur.specialites].join(' '),
    });
  }

  for (const tuto of TUTOS) {
    pushDoc(docs, {
      id: `tuto-${tuto.slug}`,
      title: tuto.title,
      description: tuto.subtitle || tuto.metaDescription,
      href: `${LINKS.ressources}/${tuto.slug}`,
      kind: 'tuto',
      keywords: [tuto.shortTitle, tuto.metaDescription, ...tuto.keywords, TUTO_CATEGORY_META[tuto.category].title].join(
        ' ',
      ),
    });
  }

  for (const ressource of getRessourcesCatalog()) {
    if (ressource.external) continue;
    const kind: SiteSearchKind =
      ressource.resourceType === 'article'
        ? 'article'
        : ressource.resourceType === 'tutoriel' || ressource.resourceType === 'skill'
          ? 'tuto'
          : 'guide';
    pushDoc(docs, {
      id: `ressource-${ressource.id}`,
      title: ressource.title,
      description: ressource.shortDescription,
      href: ressource.viewUrl,
      kind,
      keywords: [ressource.topic, ressource.format, ...ressource.useCases, ...ressource.needs].join(' '),
    });
  }

  for (const article of getAllArticles()) {
    const { headings, body } = articleBody(article);
    pushDoc(docs, {
      id: `article-${article.slug}`,
      title: article.title,
      description: article.description,
      href: getBlogArticleCanonicalPath(article),
      kind: 'article',
      keywords: (article.keywords ?? []).join(' '),
      headings,
      body,
    });
  }

  for (const config of METIER_CONFIGS) {
    const canonical = canonicalizePublicHref(config.path);
    if (!canonical) continue;
    if (
      canonical !== config.path &&
      METIER_CONFIGS.some((other) => other.path === canonical)
    ) {
      continue;
    }
    pushDoc(docs, {
      id: `metier-${config.id}`,
      title: config.h1,
      description: config.metaDescription,
      href: canonical,
      kind: 'formation',
      keywords: config.keywords.join(' '),
      geo: 'Île-de-France',
    });
  }

  const indexedHrefs = new Set(docs.map((doc) => doc.href));
  for (const path of getSitemapIaTaskPaths()) {
    const href = canonicalizePublicHref(path);
    if (!href || IA_TASK_PAGES[href] || indexedHrefs.has(href)) continue;
    pushDoc(docs, {
      id: `task-fallback-${href}`,
      title: humanizePath(href),
      description: 'Ressource métier IA BTP.',
      href,
      kind: 'guide',
      keywords: href.replace(/\//g, ' '),
    });
    indexedHrefs.add(href);
  }

  for (const path of getSitemapMetierLandingPaths()) {
    const href = canonicalizePublicHref(path);
    if (!href || indexedHrefs.has(href)) continue;
    pushDoc(docs, {
      id: `metier-fallback-${href}`,
      title: humanizePath(href),
      description: 'Page formation IA BTP par métier ou usage.',
      href,
      kind: 'formation',
      keywords: href.replace(/\//g, ' '),
      geo: 'Île-de-France',
    });
    indexedHrefs.add(href);
  }

  const byHref = new Map<string, SiteSearchDocument>();
  for (const doc of docs) {
    if (!doc.title) continue;
    const enriched = enrichDocumentKeywords(doc);
    const existing = byHref.get(doc.href);
    if (!existing) {
      byHref.set(doc.href, enriched);
      continue;
    }
    if (documentRichness(enriched) > documentRichness(existing)) {
      byHref.set(doc.href, enriched);
    }
  }
  return [...byHref.values()];
}

function documentRichness(doc: SiteSearchDocument): number {
  const fallbackPenalty = doc.id.includes('fallback') ? -40 : 0;
  return fallbackPenalty + doc.title.length + doc.description.length + doc.body.length + doc.keywords.length;
}

/** Ajoute les acronymes BTP réellement présents dans le contenu public. */
function enrichDocumentKeywords(doc: SiteSearchDocument): SiteSearchDocument {
  const haystack = `${doc.title} ${doc.description} ${doc.keywords} ${doc.headings} ${doc.body} ${doc.geo}`
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/œ/g, 'oe');
  const extras: string[] = [];
  const add = (needle: string, acronym: string) => {
    if (haystack.includes(needle) || haystack.split(/[^a-z0-9]+/).includes(acronym)) {
      extras.push(acronym);
    }
  };
  add('maitrise d oeuvre d execution', 'moex');
  if (!extras.includes('moex')) add('maitrise d oeuvre', 'moe');
  add('maitrise d ouvrage', 'moa');
  add('assistance a maitrise d ouvrage', 'amo');
  add('cahier des clauses techniques', 'cctp');
  add('cahier des clauses administratives', 'ccap');
  add('dossier de consultation', 'dce');
  add('dossier des ouvrages executes', 'doe');
  add('plan particulier de securite', 'ppsps');
  add('compte rendu', 'cr chantier');
  add('appel d offres', 'ao');
  add('appels d offres', 'ao');
  add('intelligence artificielle', 'ia');
  return extras.length === 0 ? doc : { ...doc, keywords: `${doc.keywords} ${extras.join(' ')}`.trim() };
}

export function buildSiteSearchDocuments(): SiteSearchDocument[] {
  return collectDocuments();
}

export function buildSiteSearchIndexPayload(): SiteSearchIndexPayload {
  const documents = buildSiteSearchDocuments();
  const version = createHash('sha256')
    .update('site-search-v3')
    .update(JSON.stringify(documents.map((doc) => [doc.id, doc.href, doc.title, doc.description, doc.keywords])))
    .digest('hex')
    .slice(0, 16);

  return {
    version,
    generatedAt: new Date().toISOString(),
    documentCount: documents.length,
    documents,
  };
}
