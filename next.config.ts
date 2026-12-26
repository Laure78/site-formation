import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  blogConsolidationRedirectsJuly2026,
  blogTemplatedMetierRedirects,
  formationIaHubConsolidationRedirects,
  gscHubMergeRedirects,
  gscRedirects2026April,
} from "./lib/gsc-redirects-2026";
import { resolveElfsightGoogleReviewsAppId } from "./lib/resolve-elfsight-google-reviews-app-id";

/** Racine du dépôt — évite que Turbopack ne remonte à un lockfile parent (build Railway / CI). */
const TURBOPACK_ROOT = path.dirname(fileURLToPath(import.meta.url));

const resolvedElfsightGoogleReviewsAppId =
  resolveElfsightGoogleReviewsAppId(TURBOPACK_ROOT);

const nextConfig: NextConfig = {
  /** Réduit la fingerprinting stack (ASVS — ne pas annoncer le framework). */
  poweredByHeader: false,
  env: {
    NEXT_PUBLIC_ELFSIGHT_GOOGLE_REVIEWS_APP_ID:
      resolvedElfsightGoogleReviewsAppId ||
      process.env.NEXT_PUBLIC_ELFSIGHT_GOOGLE_REVIEWS_APP_ID ||
      "",
  },
  serverExternalPackages: ['unpdf', 'mammoth'],
  outputFileTracingIncludes: {
    '/api/lms-supports/[id]': ['./content/lms-supports/**/*'],
    '/api/lms-supports/[id]/preview': ['./content/lms-supports/**/*'],
    '/api/kits-formateurs/[id]': ['./content/kits-formateurs/**/*'],
    '/api/kits-formateurs/[id]/preview': ['./content/kits-formateurs/**/*'],
    '/api/kits-formateurs/kit/[kitId]': ['./content/kits-formateurs/**/*'],
  },
  turbopack: {
    root: TURBOPACK_ROOT,
  },
  experimental: {
    /** Build Railway / CI : limite les workers (évite OOM à la génération statique). */
    cpus: 1,
    workerThreads: false,
    optimizePackageImports: ['lucide-react', '@supabase/supabase-js'],
    /** Formulaires carrière — CV PDF jusqu’à 5 Mo */
    serverActions: {
      bodySizeLimit: '6mb',
    },
  },
  async headers() {
    return [
      {
        /** ISR accueil — `revalidate=3600` ; `public` pour cache edge (Cloudflare) si éligible. */
        source: '/',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, s-maxage=3600, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/videos/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/og/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/documents/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800',
          },
        ],
      },
      {
        source: '/:file(favicon.ico|icon-192.png|icon-512.png|apple-touch-icon.png|favicon-32.png)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/llms.txt',
        headers: [
          { key: 'Content-Type', value: 'text/plain; charset=utf-8' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        /** Tous les PDF sous /public — hors index Google, téléchargement inchangé. */
        source: '/:path*.pdf',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        /** Guides conducteur V9 — canonique HTML + cache (anti-cannibalisation, PDF indexable). */
        source: '/guides/guide-claude-btp-conducteur-de-travaux.pdf',
        headers: [
          {
            key: 'Link',
            value:
              '<https://www.laureolivie.fr/ressources/guide-claude-btp>; rel="canonical"',
          },
          { key: 'Cache-Control', value: 'public, max-age=86400' },
          { key: 'X-Robots-Tag', value: 'index, follow' },
        ],
      },
      {
        source: '/guides/guide-chatgpt-btp-conducteur-de-travaux.pdf',
        headers: [
          {
            key: 'Link',
            value:
              '<https://www.laureolivie.fr/ressources/guide-chatgpt-btp>; rel="canonical"',
          },
          { key: 'Cache-Control', value: 'public, max-age=86400' },
          { key: 'X-Robots-Tag', value: 'index, follow' },
        ],
      },
      {
        source: '/guides/guide-ia-btp-laure-olivie.pdf',
        headers: [
          {
            key: 'Link',
            value:
              '<https://www.laureolivie.fr/ressources/guide-ia-btp>; rel="canonical"',
          },
          { key: 'Cache-Control', value: 'public, max-age=86400' },
          { key: 'X-Robots-Tag', value: 'index, follow' },
        ],
      },
      {
        source: '/invitation/:path*',
        headers: [
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Cache-Control', value: 'no-store' },
        ],
      },
      {
        source: '/admin/:path*',
        headers: [
          { key: 'Cache-Control', value: 'no-store, private' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        source: '/acces-admin',
        headers: [
          { key: 'Cache-Control', value: 'no-store, private' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        source: '/mes-outils-ia-btp',
        headers: [
          { key: 'Cache-Control', value: 'private, no-store, no-cache, must-revalidate' },
          { key: 'Pragma', value: 'no-cache' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, nosnippet' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
        ],
      },
      {
        source: '/mes-outils-ia-btp/:path*',
        headers: [
          { key: 'Cache-Control', value: 'private, no-store, no-cache, must-revalidate' },
          { key: 'Pragma', value: 'no-cache' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, nosnippet' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
        ],
      },
      {
        source: '/mes-outils-ia',
        headers: [
          { key: 'Cache-Control', value: 'private, no-store, no-cache, must-revalidate' },
          { key: 'Pragma', value: 'no-cache' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, nosnippet' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
        ],
      },
      {
        source: '/mes-outils-ia/:path*',
        headers: [
          { key: 'Cache-Control', value: 'private, no-store, no-cache, must-revalidate' },
          { key: 'Pragma', value: 'no-cache' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, nosnippet' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          /**
           * CSP Report-Only — n’bloque rien ; permet d’observer les violations
           * (GA4, Calendly, Elfsight, Supabase) avant un passage en enforce.
           * Ne pas basculer en Content-Security-Policy sans validation prod.
           */
          {
            key: 'Content-Security-Policy-Report-Only',
            value: [
              "default-src 'self'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'self'",
              "object-src 'none'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://assets.calendly.com https://static.elfsight.com https://cdn.elfsight.com https://static.cloudflareinsights.com",
              "style-src 'self' 'unsafe-inline' https://assets.calendly.com https://fonts.googleapis.com https://static.elfsight.com",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data: https://fonts.gstatic.com https://assets.calendly.com",
              "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://calendly.com https://api.calendly.com https://static.elfsight.com https://core.service.elfsight.com https://cloudflareinsights.com",
              "frame-src 'self' https://calendly.com https://www.google.com https://static.elfsight.com https://elfsightcdn.com",
              "media-src 'self' blob: https:",
              "worker-src 'self' blob:",
            ].join('; '),
          },
        ],
      },
    ];
  },
  images: {
    /** AVIF puis WebP — réduit le poids LCP sans changer les sources. */
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      // Apex sans www → www (filet de sécurité pour assets exclus du middleware matcher)
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'laureolivie.fr' }],
        destination: 'https://www.laureolivie.fr/:path*',
        permanent: true,
      },
      {
        source: '/mes-outils-ia',
        destination: '/mes-outils-ia-btp',
        permanent: true,
      },
      {
        source: '/mes-outils-ia/:path*',
        destination: '/mes-outils-ia-btp/:path*',
        permanent: true,
      },
      {
        source: '/bework',
        destination: '/formations/developpement-web-ia-sans-coder',
        permanent: true,
      },
      {
        source: '/demo/cursor-ffb-home',
        destination: '/outils/demo-cursor-vitrine-ffb',
        permanent: false,
      },
      {
        source: '/bework/:path*',
        destination: '/formations/developpement-web-ia-sans-coder',
        permanent: true,
      },
      {
        source: '/video/formations-ia-btp',
        destination: '/formations',
        permanent: true,
      },
      // /bework/plateforme couvert par /bework/:path* → NIV-10 (pas de chaîne via /bework)
      {
        source: '/video/formations-ia-btp/:path*',
        destination: '/formations',
        permanent: true,
      },
      {
        source: '/prendre-rendez-vous',
        destination: '/prendre-rdv',
        permanent: true,
      },
      {
        source: '/evenements/repondre-appel-offres-btp-5-etapes',
        destination: '/formations/ia-appels-offre-btp',
        permanent: true,
      },
      {
        source: '/prendre-rendez-vous/',
        destination: '/prendre-rdv',
        permanent: true,
      },
      // GSC — href non interpolé (chaîne littérale « ${LINKS.prendreRdv} ») en 404
      {
        source: '/${LINKS.prendreRdv}',
        destination: '/prendre-rdv',
        permanent: true,
      },
      {
        source: '/$%7BLINKS.prendreRdv%7D',
        destination: '/prendre-rdv',
        permanent: true,
      },
      {
        source: '/blog/categorie/${LINKS.prendreRdv}',
        destination: '/prendre-rdv',
        permanent: true,
      },
      {
        source: '/blog/categorie/$%7BLINKS.prendreRdv%7D',
        destination: '/prendre-rdv',
        permanent: true,
      },
      {
        source: '/emplois',
        destination: '/nous-rejoindre',
        permanent: true,
      },
      {
        source: '/emplois/:slug',
        destination: '/nous-rejoindre/:slug',
        permanent: true,
      },
      {
        source: '/rejoindre-equipe',
        destination: '/nous-rejoindre#rejoindre-equipe',
        permanent: true,
      },
      {
        source: '/rejoindre-equipe/',
        destination: '/nous-rejoindre#rejoindre-equipe',
        permanent: true,
      },
      {
        source: '/devenez-consultant',
        destination: '/nous-rejoindre#candidature-formateur',
        permanent: true,
      },
      {
        source: '/devenez-consultant/',
        destination: '/nous-rejoindre#candidature-formateur',
        permanent: true,
      },
      {
        source: '/devenez-consultant/merci',
        destination: '/nous-rejoindre/merci',
        permanent: true,
      },
      {
        source: '/devenez-consultant/merci/',
        destination: '/nous-rejoindre/merci',
        permanent: true,
      },
      {
        source: '/candidatures-spontanees',
        destination: '/nous-rejoindre#candidature-spontanee',
        permanent: true,
      },
      {
        source: '/candidatures-spontanees/',
        destination: '/nous-rejoindre#candidature-spontanee',
        permanent: true,
      },
      {
        source: '/formations/ia-pdf-btp-administratif-chantier/08-synthese-replay-zoom.pdf',
        destination: '/formations/ia-pdf-btp-administratif-chantier/08-synthese-session.pdf',
        permanent: true,
      },
      // Admin Agent Chat retiré
      {
        source: '/admin/agent',
        destination: '/admin',
        permanent: true,
      },
      {
        source: '/admin/agent/:path*',
        destination: '/admin',
        permanent: true,
      },
      // --- Consolidation blog (juin 2026) — mémoire technique (ia-devis couvert par B2 juillet) ---
      {
        source: '/blog/memoire-technique-btp-ia-gagner-temps-appels-offres',
        destination: '/blog/ia-memoire-technique-appel-offres-guide-2026',
        permanent: true,
      },
      {
        source: '/blog/formation-ia-intra-entreprise-btp',
        destination: '/formation-ia-intra-entreprise-btp',
        permanent: true,
      },
      {
        source: '/blog/formation-ia-intra-entreprise-btp/',
        destination: '/formation-ia-intra-entreprise-btp',
        permanent: true,
      },
      {
        source: '/blog/charte-ia-btp',
        destination: '/ressources/charte-ia-btp',
        permanent: true,
      },
      {
        source: '/blog/charte-ia-btp/',
        destination: '/ressources/charte-ia-btp',
        permanent: true,
      },
      {
        source: '/blog/creer-skill-chatgpt-claude-btp',
        destination: '/ressources/creer-skill-chatgpt-claude-btp',
        permanent: true,
      },
      {
        source: '/blog/creer-skill-chatgpt-claude-btp/',
        destination: '/ressources/creer-skill-chatgpt-claude-btp',
        permanent: true,
      },
      // --- Consolidation blog B2 (juillet 2026) — suffixes cron + sémantiques ---
      ...blogConsolidationRedirectsJuly2026(),
      ...blogTemplatedMetierRedirects(),
      // --- Plan de canonisation (juin 2026) — 9 doublons → page maître (308) ---
      // Placées en tête pour primer sur les redirections génériques (legacy/GSC) spreadées plus bas.
      // Fiche legacy CCTP/DCE → catalogue NIV-02 (Qualiopi : une seule action de formation)
      {
        source: '/formations/formation-ia-cctp-analyse-dce-btp',
        destination: '/formations/ia-appels-offre-btp',
        permanent: true,
      },
      {
        source: '/formations/formation-ia-cctp-analyse-dce-btp/:path*',
        destination: '/formations/ia-appels-offre-btp',
        permanent: true,
      },
      {
        source: '/formations/parcours/chef-dequipe',
        destination: '/parcours-metiers',
        permanent: true,
      },
      {
        source: '/formations/parcours/chef-dequipe/',
        destination: '/parcours-metiers',
        permanent: true,
      },
      {
        source: '/formations/parcours/chef-de-chantier',
        destination: '/parcours-metiers',
        permanent: true,
      },
      {
        source: '/formations/parcours/chef-de-chantier/',
        destination: '/parcours-metiers',
        permanent: true,
      },
      {
        source: '/formations/parcours/assistant-de-gestion-btp',
        destination: '/formations/parcours/assistant-travaux',
        permanent: true,
      },
      {
        source: '/formations/parcours/assistant-de-gestion-btp/',
        destination: '/formations/parcours/assistant-travaux',
        permanent: true,
      },
      {
        source: '/formations/parcours/referent-ia-btp',
        destination: '/formations',
        permanent: true,
      },
      {
        source: '/formations/parcours/referent-ia-btp/',
        destination: '/formations',
        permanent: true,
      },
      // PDF obsolètes (Guyancourt / SIRET 00010 / anciens tarifs) — retirés 18/12/2026
      {
        source: '/programmes/programme-outils-chantier-ia-7h.pdf',
        destination: '/formations',
        permanent: true,
      },
      {
        source: '/programmes/programme-outils-chantier-ia-14h.pdf',
        destination: '/formations',
        permanent: true,
      },
      // Hub études de cas → hub cas clients (évite cannibalisation)
      {
        source: '/etudes-de-cas',
        destination: '/cas-clients',
        permanent: true,
      },
      {
        source: '/etudes-de-cas/',
        destination: '/cas-clients',
        permanent: true,
      },
      {
        source: '/formations/parcours/conducteur-de-travaux',
        destination: '/formations',
        permanent: true,
      },
      {
        source: '/formations/parcours/conducteur-de-travaux/',
        destination: '/formations',
        permanent: true,
      },
      // Parcours AMO non publié (publication progressive) — aligné CDT / référent IA
      {
        source: '/formations/parcours/amo-btp',
        destination: '/formations',
        permanent: true,
      },
      {
        source: '/formations/parcours/amo-btp/',
        destination: '/formations',
        permanent: true,
      },
      {
        source: '/parcours/applications-metier-btp',
        destination: '/formations/developpement-web-ia-sans-coder',
        permanent: true,
      },
      {
        source: '/parcours/applications-metier-btp/:path*',
        destination: '/formations/developpement-web-ia-sans-coder',
        permanent: true,
      },
      {
        source: '/formations/cursor-btp',
        destination: '/formations/developpement-web-ia-sans-coder',
        permanent: true,
      },
      {
        source: '/formations/cursor-btp/:path*',
        destination: '/formations/developpement-web-ia-sans-coder',
        permanent: true,
      },
      // Parcours applications métier NIV-06/07/08 → fiche catalogue NIV-10
      {
        source: '/formations/application-metier-btp-niveau-1',
        destination: '/formations/developpement-web-ia-sans-coder',
        permanent: true,
      },
      {
        source: '/formations/application-metier-btp-niveau-1/',
        destination: '/formations/developpement-web-ia-sans-coder',
        permanent: true,
      },
      {
        source: '/formations/application-metier-btp-niveau-2',
        destination: '/formations/developpement-web-ia-sans-coder',
        permanent: true,
      },
      {
        source: '/formations/application-metier-btp-niveau-2/',
        destination: '/formations/developpement-web-ia-sans-coder',
        permanent: true,
      },
      {
        source: '/formations/application-metier-btp-niveau-3',
        destination: '/formations/developpement-web-ia-sans-coder',
        permanent: true,
      },
      {
        source: '/formations/application-metier-btp-niveau-3/',
        destination: '/formations/developpement-web-ia-sans-coder',
        permanent: true,
      },
      // NIV-12 fusionné dans NIV-05 — maîtrise d’œuvre unique
      {
        source: '/formations/ia-maitrise-oeuvre-cctp-dpgf',
        destination: '/formations/ia-maitrise-oeuvre',
        permanent: true,
      },
      {
        source: '/formations/ia-maitrise-oeuvre-cctp-dpgf/',
        destination: '/formations/ia-maitrise-oeuvre',
        permanent: true,
      },

      {
        source: '/formations/formation-claude-ia-btp/programme_OFC_IA_BTP_4h.pdf',
        destination:
          '/formations/maitriser-claude-ai-btp/programme_OFC_NIV-04_Maitriser_Claude_BTP_20261017.pdf',
        permanent: true,
      },
      {
        source: '/formations/formation-claude-ia-btp/:path*',
        destination: '/formations/maitriser-claude-ai-btp',
        permanent: true,
      },
      {
        source: '/formations/claude-ia-chat-cowork-code-skills-btp',
        destination: '/formations/maitriser-claude-ai-btp',
        permanent: true,
      },
      {
        source: '/formations/claude-ia-chat-cowork-code-skills-btp/:path*',
        destination: '/formations/maitriser-claude-ai-btp',
        permanent: true,
      },
      {
        source: '/formation-claude-btp',
        destination: '/formations/maitriser-claude-ai-btp',
        permanent: true,
      },
      {
        source: '/formation-claude-btp/:path*',
        destination: '/formations/maitriser-claude-ai-btp',
        permanent: true,
      },
      {
        source: '/formation-claude-ai-btp',
        destination: '/formations/maitriser-claude-ai-btp',
        permanent: true,
      },
      {
        source: '/formation-claude-ai-btp/:path*',
        destination: '/formations/maitriser-claude-ai-btp',
        permanent: true,
      },
      // Landings bâtiment / TP différenciées — plus de 301 vers le guide (pages recréées).
      { source: '/offres', destination: '/formations', permanent: true },
      { source: '/formation-ia-et-chatgpt', destination: '/formations', permanent: true },
      {
        source: '/formation-ia-assistante-btp',
        destination: '/formation-ia-assistante-administrative-btp',
        permanent: true,
      },
      {
        source: '/formation-ia-assistante-gestion-btp',
        destination: '/formation-ia-assistante-administrative-btp',
        permanent: true,
      },
      {
        source: '/formation-ia-responsable-administratif-btp',
        destination: '/formation-ia-assistante-administrative-btp',
        permanent: true,
      },
      {
        source: '/formation-ia-conducteur-de-travaux-btp',
        destination: '/formation-ia-conducteur-de-travaux',
        permanent: true,
      },
      {
        source: '/formation-ia-conducteur-de-travaux-btp/:path*',
        destination: '/formation-ia-conducteur-de-travaux',
        permanent: true,
      },
      {
        source: '/formation-ia-conducteur-travaux',
        destination: '/formation-ia-conducteur-de-travaux',
        permanent: true,
      },
      {
        source: '/formation-ia-conducteur-travaux/:path*',
        destination: '/formation-ia-conducteur-de-travaux',
        permanent: true,
      },
      {
        source: '/formation-ia-analyse-cctp',
        destination: '/formations/ia-appels-offre-btp',
        permanent: true,
      },
      {
        source: '/formation-ia-btp-yvelines',
        destination: '/formation-ia-btp-yvelines-78',
        permanent: true,
      },
      {
        source: '/financement-constructys-100-ia-btp',
        destination: '/financement-constructys-formation-ia-btp',
        permanent: true,
      },
      {
        source: '/ressources/guide-conducteur-travaux-ia-btp',
        destination: '/ressources/guide-conducteur-de-travaux',
        permanent: true,
      },
      { source: '/checklist-prompts-btp', destination: '/checklist-ia-btp', permanent: true },
      // Canonique métier : ancienne landing courte → URL formation-
      {
        source: '/ia-conducteur-travaux',
        destination: '/formation-ia-conducteur-de-travaux',
        permanent: true,
      },
      {
        source: '/ia-conducteur-travaux/',
        destination: '/formation-ia-conducteur-de-travaux',
        permanent: true,
      },
      {
        source: '/ressources/skill-ia-conducteur-travaux',
        destination: '/ressources/guide-conducteur-de-travaux',
        permanent: true,
      },
      {
        source: '/ressources/skill-ia-conducteur-travaux/',
        destination: '/ressources/guide-conducteur-de-travaux',
        permanent: true,
      },
      {
        source: '/ressources/skill-ia-conducteur-travaux/merci',
        destination: '/ressources/guide-conducteur-de-travaux/merci',
        permanent: true,
      },
      {
        source: '/ressources/skill-ia-conducteur-travaux/merci/',
        destination: '/ressources/guide-conducteur-de-travaux/merci',
        permanent: true,
      },
      // GSC avril 2026 — 28 URLs (blog parasites, géo, doublons hub & landings)
      ...gscRedirects2026April(),
      ...gscHubMergeRedirects(),
      {
        source: '/formations/ia-rh-btp',
        destination: '/formations',
        permanent: true,
      },
      {
        source: '/formations/ia-rh-btp/:path*',
        destination: '/formations',
        permanent: true,
      },
      {
        source: '/formations/ia-architecture-claude-dpgf',
        destination: '/formations',
        permanent: true,
      },
      {
        source: '/formations/ia-architecture-claude-dpgf/:path*',
        destination: '/formations',
        permanent: true,
      },
      {
        source: '/formations/ia-au-service-du-batiment',
        destination: '/formations/ia-batiment-travaux-publics',
        permanent: true,
      },
      {
        source: '/formations/ia-au-service-du-batiment/:path*',
        destination: '/formations/ia-batiment-travaux-publics',
        permanent: true,
      },
      {
        source: '/formations/ia-travaux-publics',
        destination: '/formations/ia-batiment-travaux-publics',
        permanent: true,
      },
      {
        source: '/formations/ia-travaux-publics/:path*',
        destination: '/formations/ia-batiment-travaux-publics',
        permanent: true,
      },
      {
        source: '/formations/sensibilisation-ia-assistants-personnalises',
        destination: '/formations',
        permanent: true,
      },
      {
        source: '/formations/sensibilisation-ia-assistants-personnalises/:path*',
        destination: '/formations',
        permanent: true,
      },
      {
        source: '/formations/ia-btp-ile-de-france',
        destination: '/formation-ia-btp-ile-de-france',
        permanent: true,
      },
      { source: '/cours', destination: '/formations', permanent: true },
      {
        source: '/clients-partenaires',
        destination: '/partenaires',
        permanent: true,
      },
      { source: '/tarifs', destination: '/financement-constructys-formation-ia-btp', permanent: true },
      {
        source: '/financement-constructys',
        destination: '/financement-constructys-formation-ia-btp',
        permanent: true,
      },
      {
        source: '/formation-ia-btp-paris-2026',
        destination: '/formation-ia-paris',
        permanent: true,
      },
      {
        source: '/formation-ia-btp-paris-75',
        destination: '/formation-ia-paris',
        permanent: true,
      },
      {
        source: '/formations/ia-btp-paris',
        destination: '/formation-ia-paris',
        permanent: true,
      },
      { source: '/merci-devis', destination: '/contact', permanent: true },
      // /formation-ia-btp = page pilier SEO (200) — ne plus rediriger vers /formations
      {
        source: '/documents/checklist-10-prompts-chatgpt-btp',
        destination: '/checklist-ia-btp',
        permanent: true,
      },
      {
        source: '/documents/checklist-10-prompts-chatgpt-btp.html',
        destination: '/checklist-ia-btp',
        permanent: true,
      },
      {
        source: '/formations/ia-productivite-chantier',
        destination: '/formations',
        permanent: true,
      },
      {
        source: '/formations/ia-niveau2-assistant-ao-dce-memoire',
        destination: '/formations/ia-appels-offre-btp#parcours-lms',
        permanent: true,
      },
      // Ancienne URL « artisans » (étiquette éditoriale interdite) + Elementor WP → NIV-01
      {
        source: '/formation-ia-artisans-btp',
        destination: '/formation-ia-dirigeant-pme-btp',
        permanent: true,
      },
      {
        source: '/formation-ia-artisans-btp/',
        destination: '/formation-ia-dirigeant-pme-btp',
        permanent: true,
      },
      // Blog : retrait mot-clé « artisans » → PME du bâtiment
      {
        source: '/blog/5-cas-usage-chatgpt-artisans-btp',
        destination: '/blog/5-cas-usage-chatgpt-pme-batiment',
        permanent: true,
      },
      {
        source: '/blog/5-cas-usage-chatgpt-artisans-btp/',
        destination: '/blog/5-cas-usage-chatgpt-pme-batiment',
        permanent: true,
      },
      {
        source: '/blog/formation-ia-artisans-batiment-programme-objectifs-livrables',
        destination: '/blog/formation-ia-pme-batiment-programme-objectifs-livrables',
        permanent: true,
      },
      {
        source: '/blog/formation-ia-artisans-batiment-programme-objectifs-livrables/',
        destination: '/blog/formation-ia-pme-batiment-programme-objectifs-livrables',
        permanent: true,
      },
      {
        source: '/elementor-2487',
        destination: '/formations/ia-batiment-travaux-publics',
        permanent: true,
      },
      {
        source: '/elementor-2487/',
        destination: '/formations/ia-batiment-travaux-publics',
        permanent: true,
      },
      {
        source: '/chatgpt-artisans-btp',
        destination: '/formations/ia-batiment-travaux-publics',
        permanent: true,
      },
      {
        source: '/chatgpt-artisans-btp/',
        destination: '/formations/ia-batiment-travaux-publics',
        permanent: true,
      },
      // Anciennes URLs WordPress (Hello World, catégorie par défaut) — consolidation SEO
      { source: '/hello-world', destination: '/', permanent: true },
      { source: '/hello-world/', destination: '/', permanent: true },
      {
        source: '/2024/08/06/hello-world',
        destination: '/',
        permanent: true,
      },
      {
        source: '/2024/08/06/hello-world/',
        destination: '/',
        permanent: true,
      },
      {
        source: '/category/uncategorized',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/category/uncategorized/',
        destination: '/blog',
        permanent: true,
      },
      // Blog : fusion « Devis 15 min » + « ChatGPT devis » électricien → article unique
      {
        source: '/blog/devis-en-15-min-le-guide-electricien',
        destination: '/blog/chatgpt-devis-electricien-btp',
        permanent: true,
      },
      {
        source: '/blog/devis-en-15-min-le-guide-electricien/',
        destination: '/blog/chatgpt-devis-electricien-btp',
        permanent: true,
      },
      {
        source: '/blog/comment-utiliser-chatgpt-pour-vos-devis-electricien',
        destination: '/blog/chatgpt-devis-electricien-btp',
        permanent: true,
      },
      {
        source: '/blog/comment-utiliser-chatgpt-pour-vos-devis-electricien/',
        destination: '/blog/chatgpt-devis-electricien-btp',
        permanent: true,
      },

      // Filtres ?categorie= sur /blog : gérés côté client (liste redesign).
      // Les pages SEO /blog/categorie/* restent accessibles en URL directe.

      // Articles formateurs supprimés — redirection vers /communaute-formateurs
      { source: '/blog/comment-trouver-premiers-clients-formateur', destination: '/communaute-formateurs', statusCode: 301 },
      { source: '/blog/9-actions-developper-activite-formation', destination: '/communaute-formateurs', statusCode: 301 },
      { source: '/blog/prospection-formation-methodes-qui-marchent', destination: '/communaute-formateurs', statusCode: 301 },

      // Articles renommés (lsr-*) — redirection vers nouveau slug
      { source: '/blog/lsr-analyse-dce-notebooklm-claude-btp', destination: '/blog/analyse-dce-notebooklm-claude-btp', statusCode: 301 },
      { source: '/blog/lsr-go-no-go-rentabilite-appels-offres-btp', destination: '/blog/go-no-go-rentabilite-appels-offres-btp', statusCode: 301 },
      { source: '/blog/lsr-memoire-technique-claude-projet-btp', destination: '/formations/ia-appels-offre-btp', statusCode: 301 },
      { source: '/blog/lsr-chiffrage-cctp-bpu-appels-offres-btp', destination: '/formations/ia-appels-offre-btp', statusCode: 301 },
      { source: '/blog/chiffrage-cctp-bpu-appels-offres-btp', destination: '/formations/ia-appels-offre-btp', permanent: true },
      { source: '/blog/memoire-technique-claude-projet-btp', destination: '/formations/ia-appels-offre-btp', permanent: true },
      { source: '/blog/devis-btp-chatgpt-20-minutes', destination: '/blog/chatgpt-devis-btp-methode-2026', permanent: true },
      { source: '/guide-skill-ia-conducteur-travaux', destination: '/blog/guide-skill-ia-conducteur-travaux-btp', permanent: true },
      { source: '/guide-skill-ia-conducteur-travaux/', destination: '/blog/guide-skill-ia-conducteur-travaux-btp', permanent: true },
      { source: '/formation-ia-entreprise-batiment-paris', destination: '/formation-ia-paris', permanent: true },
      { source: '/formation-ia-entreprise-batiment-paris/', destination: '/formation-ia-paris', permanent: true },

      // Cannibalisation SEO — consolidation oct. 2026 (permanent: true = 308)
      {
        source: '/formation-ia-appels-offres-btp',
        destination: '/formations/ia-appels-offre-btp',
        permanent: true,
      },
      {
        source: '/formation-ia-appels-offres-btp/',
        destination: '/formations/ia-appels-offre-btp',
        permanent: true,
      },
      {
        source: '/formation-ia-appels-offres-btp/:path*',
        destination: '/formations/ia-appels-offre-btp',
        permanent: true,
      },
      {
        source: '/ia-memoire-technique-btp',
        destination: '/blog/ia-memoire-technique-appel-offres-guide-2026',
        permanent: true,
      },
      {
        source: '/ia-memoire-technique-btp/',
        destination: '/blog/ia-memoire-technique-appel-offres-guide-2026',
        permanent: true,
      },
      { source: '/formation-ia-btp-paris', destination: '/formation-ia-paris', permanent: true },
      { source: '/formation-ia-btp-paris/', destination: '/formation-ia-paris', permanent: true },
      { source: '/formation-claude-ai-batiment', destination: '/formations/maitriser-claude-ai-btp', permanent: true },
      { source: '/formation-claude-ai-batiment/', destination: '/formations/maitriser-claude-ai-btp', permanent: true },
      { source: '/formation-claude-ai-travaux-publics', destination: '/formations/maitriser-claude-ai-btp', permanent: true },
      { source: '/formation-claude-ai-travaux-publics/', destination: '/formations/maitriser-claude-ai-btp', permanent: true },
      { source: '/formation-ia-charpentier-menuisier-btp', destination: '/formation-ia-charpentier-btp', permanent: true },
      { source: '/formation-ia-charpentier-menuisier-btp/', destination: '/formation-ia-charpentier-btp', permanent: true },
      { source: '/formation-ia-dirigeant-btp', destination: '/formation-ia-dirigeant-pme-btp', permanent: true },
      { source: '/formation-ia-dirigeant-btp/', destination: '/formation-ia-dirigeant-pme-btp', permanent: true },
      { source: '/formations/ia-pme-btp', destination: '/formation-ia-dirigeant-pme-btp', permanent: true },
      { source: '/formations/ia-pme-btp/', destination: '/formation-ia-dirigeant-pme-btp', permanent: true },
      { source: '/formations/ia-pme-btp/:path*', destination: '/formation-ia-dirigeant-pme-btp', permanent: true },
      { source: '/expert-ia-btp', destination: '/a-propos', permanent: true },
      { source: '/expert-ia-btp/', destination: '/a-propos', permanent: true },
      { source: '/formateurs/nicolas-perrin', destination: '/formateurs', permanent: true },
      { source: '/formateurs/nicolas-perrin/', destination: '/formateurs', permanent: true },
      { source: '/formateurs/thomas-g', destination: '/formateurs', permanent: true },
      { source: '/formateurs/thomas-g/', destination: '/formateurs', permanent: true },
      { source: '/formateurs/thomas-garnier', destination: '/formateurs', permanent: true },
      { source: '/formateurs/thomas-garnier/', destination: '/formateurs', permanent: true },
      // Formateurs — anonymisation URL (nom → initiale)
      { source: '/formateurs/manuel-gomez', destination: '/formateurs/manuel-g', permanent: true },
      { source: '/formateurs/manuel-gomez/', destination: '/formateurs/manuel-g', permanent: true },
      { source: '/formateurs/louis-ndam', destination: '/formateurs/louis-n', permanent: true },
      { source: '/formateurs/louis-ndam/', destination: '/formateurs/louis-n', permanent: true },
      { source: '/formateurs/marc-delcourt', destination: '/formateurs/marc-d', permanent: true },
      { source: '/formateurs/marc-delcourt/', destination: '/formateurs/marc-d', permanent: true },
      { source: '/formateurs/christophe-delgery', destination: '/formateurs/christophe-d', permanent: true },
      { source: '/formateurs/christophe-delgery/', destination: '/formateurs/christophe-d', permanent: true },
      { source: '/blog/formation-ia-cctp-analyse-dce-btp', destination: '/blog/analyser-cctp-ia-methode-complete-20-minutes', permanent: true },
      { source: '/blog/formation-ia-cctp-analyse-dce-btp/', destination: '/blog/analyser-cctp-ia-methode-complete-20-minutes', permanent: true },
      { source: '/formations/formation-claude-ia-btp', destination: '/formations/maitriser-claude-ai-btp', permanent: true },

      // Blog : fusion SEO (doublons sémantiques — audit avril 2026)
      {
        source: '/blog/analyse-cctp-btp',
        destination: '/blog/analyser-cctp-ia-methode-complete-20-minutes',
        permanent: true,
      },
      {
        source: '/blog/analyse-cctp-chatgpt-btp',
        destination: '/blog/analyser-cctp-ia-methode-complete-20-minutes',
        permanent: true,
      },
      {
        source: '/blog/ia-btp-analyse-dce',
        destination: '/blog/analyse-dce-notebooklm-claude-btp',
        permanent: true,
      },
      {
        source: '/blog/formation-ia-btp-guide-2026',
        destination: '/blog/formation-ia-btp-guide-complet-2026',
        permanent: true,
      },
      {
        source: '/blog/compte-rendu-chantier-ia-methode',
        destination: '/blog/compte-rendu-chantier-ia-automatiser-gagner-temps',
        permanent: true,
      },
      {
        source: '/blog/ia-btp-2026-tendances',
        destination: '/blog/adoption-ia-btp-2026-chiffres-freins-leviers',
        permanent: true,
      },

      // Nettoyage pages villes IDF non différenciées — Avril 2026
      // (Template générique, non indexé par Google — cf. audit SEO)
      { source: '/formation-ia/btp-argenteuil', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-aubervilliers', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-aulnay-sous-bois', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-boulogne-billancourt', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-champigny-sur-marne', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-chelles', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-colombes', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-courbevoie-la-defense', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-evry-courcouronnes', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-issy-les-moulineaux', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-longjumeau', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-mantes-la-jolie', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-massy', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-meaux', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-montreuil', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-noisy-le-grand', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-palaiseau', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-pantin', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-poissy', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-pontault-combault', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-saint-denis', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-saint-maur-des-fosses', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-sarcelles', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-savigny-le-temple', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-villiers-le-bel', destination: '/formation-ia-btp-ile-de-france', permanent: true },
      { source: '/formation-ia/btp-vitry-sur-seine', destination: '/formation-ia-btp-ile-de-france', permanent: true },

      // Anciennes URLs villes hub /formation-ia/btp-[ville] → fiche catalogue /formations/ia-btp-[ville]
      // (308 permanent). Uniquement les villes dont la page cible existe réellement.
      { source: '/formation-ia/btp-paris', destination: '/formation-ia-paris', permanent: true },
      {
        source: '/formation-ia/btp-saint-quentin-en-yvelines',
        destination: '/formation-ia-btp-yvelines-78',
        permanent: true,
      },
      {
        source: '/formations/ia-btp-saint-quentin-en-yvelines',
        destination: '/formation-ia-btp-yvelines-78',
        permanent: true,
      },

      // Préfectures hub → pages département canoniques (juil. 2026 — pas de page ville dédiée)
      { source: '/formation-ia/btp-versailles', destination: '/formation-ia-btp-yvelines-78', permanent: true },
      { source: '/formation-ia/btp-creteil', destination: '/formation-ia-btp-val-de-marne-94', permanent: true },
      { source: '/formation-ia/btp-nanterre', destination: '/formation-ia-btp-hauts-de-seine-92', permanent: true },
      { source: '/formation-ia/btp-cergy-pontoise', destination: '/formation-ia-btp-val-doise-95', permanent: true },
      { source: '/formation-ia/btp-melun', destination: '/formation-ia-btp-seine-et-marne-77', permanent: true },
      // Variantes tiret (évite chaîne hyphen → slash → 301)
      { source: '/formation-ia-btp-versailles', destination: '/formation-ia-btp-yvelines-78', permanent: true },
      { source: '/formation-ia-btp-creteil', destination: '/formation-ia-btp-val-de-marne-94', permanent: true },
      { source: '/formation-ia-btp-nanterre', destination: '/formation-ia-btp-hauts-de-seine-92', permanent: true },
      { source: '/formation-ia-btp-cergy-pontoise', destination: '/formation-ia-btp-val-doise-95', permanent: true },
      { source: '/formation-ia-btp-melun', destination: '/formation-ia-btp-seine-et-marne-77', permanent: true },

      // --- Images SEO phase 2 (retrait années / artisans) — 301 anciens chemins ---
      {
        source: '/images/blog-analyser-ccap-ia-btp-hero-2026.png',
        destination: '/images/blog-analyser-ccap-ia-btp-hero.png',
        permanent: true,
      },
      {
        source: '/images/blog-btp-chantier-encadrement-2026.png',
        destination: '/images/blog-btp-chantier-encadrement.png',
        permanent: true,
      },
      {
        source: '/images/blog-btp-chantier-plans-echange-2026.png',
        destination: '/images/blog-btp-chantier-plans-echange.png',
        permanent: true,
      },
      {
        source: '/images/blog-formation-ia-btp-handshake-convention-2026.png',
        destination: '/images/blog-formation-ia-btp-handshake-convention.png',
        permanent: true,
      },
      {
        source: '/images/blog-formation-ia-dans-btp-salle-2026.png',
        destination: '/images/blog-formation-ia-dans-btp-salle.png',
        permanent: true,
      },
      {
        source: '/images/blog-ia-au-service-artisans-batiment-2026.png',
        destination: '/images/formation-ia-batiment-salle-public.png',
        permanent: true,
      },
      {
        source: '/images/btp-architecte-plans.png',
        destination: '/images/professionnel-btp-plans-bureau.png',
        permanent: true,
      },
      {
        source: '/images/btp-formation-bureau-conseil-2026.png',
        destination: '/images/btp-formation-bureau-conseil.png',
        permanent: true,
      },
      {
        source: '/images/btp-formation-chantier-equipe-2026.png',
        destination: '/images/btp-formation-chantier-equipe.png',
        permanent: true,
      },
      {
        source: '/images/btp-formation-chantier-plans-2026.png',
        destination: '/images/btp-formation-chantier-plans.png',
        permanent: true,
      },
      {
        source: '/images/btp-formation-ecran-ia-btp-2026.png',
        destination: '/images/btp-formation-ecran-ia-btp.png',
        permanent: true,
      },
      {
        source: '/images/btp-formation-salle-intervention-2026.png',
        destination: '/images/btp-formation-salle-intervention.png',
        permanent: true,
      },
      {
        source: '/images/btp-formation-visio-chantier-2026.png',
        destination: '/images/btp-formation-visio-chantier.png',
        permanent: true,
      },
      {
        source: '/images/claude-ai-btp-hero-2026.png',
        destination: '/images/claude-ai-btp-hero.png',
        permanent: true,
      },
      {
        source: '/images/claude-btp-hero-chantier-2026.png',
        destination: '/images/claude-btp-hero-chantier.png',
        permanent: true,
      },
      {
        source: '/images/tuto-importer-skill-claude-btp.jpg',
        destination: '/images/creer-skill-claude-btp.webp',
        permanent: true,
      },
      {
        source: '/images/ffb-affiche-ia-tous-concernes.png',
        destination: '/images/affiche-ffb-intelligence-artificielle-btp.png',
        permanent: true,
      },
      {
        source: '/images/financement-constructys-formation-ia-btp-hero-2026.jpg',
        destination: '/images/financement-constructys-formation-ia-btp-hero.jpg',
        permanent: true,
      },
      {
        source: '/images/financement-constructys-formation-ia-btp-hero-2026.png',
        destination: '/images/financement-constructys-formation-ia-btp-hero.png',
        permanent: true,
      },
      {
        source: '/images/financement-constructys-formation-ia-btp-hero-2026.webp',
        destination: '/images/financement-constructys-formation-ia-btp-hero.webp',
        permanent: true,
      },
      {
        source: '/images/formation-btp-01-ia-artisans-batiment-2026.png',
        destination: '/images/carte-catalogue-ia-batiment-btp-01.png',
        permanent: true,
      },
      {
        source: '/images/formation-ia-appels-offres-2026.png',
        destination: '/images/formation-ia-appels-offres.png',
        permanent: true,
      },
      {
        source: '/images/formation-ia-appels-offres-btp-hero-2026.jpg',
        destination: '/images/formation-ia-appels-offres-btp-hero.jpg',
        permanent: true,
      },
      {
        source: '/images/formation-ia-architecture-claude-presentiel-groupe-2026.jpg',
        destination: '/images/formation-ia-architecture-claude-presentiel-groupe.jpg',
        permanent: true,
      },
      {
        source: '/images/formation-ia-artisans-batiment-laure-olivie-2026.png',
        destination: '/images/laure-olivie-formation-ia-batiment-salle.png',
        permanent: true,
      },
      {
        source: '/images/formation-ia-btp-carte-catalogue-btp-01-2026.png',
        destination: '/images/formation-ia-btp-carte-catalogue-btp-01.png',
        permanent: true,
      },
      {
        source: '/images/formation-ia-btp-catalogue-hero-laure-olivie-2026.jpg',
        destination: '/images/formation-ia-btp-catalogue-hero-laure-olivie.jpg',
        permanent: true,
      },
      {
        source: '/images/formation-ia-btp-catalogue-hero-laure-olivie-2026.webp',
        destination: '/images/formation-ia-btp-catalogue-hero-laure-olivie.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-btp-ffb-salle.jpg',
        destination: '/images/laure-olivie-formation-ia-btp-salle.jpg',
        permanent: true,
      },
      {
        source: '/images/formation-ia-btp-salle-interactive-2026.jpg',
        destination: '/images/formation-ia-btp-salle-interactive.jpg',
        permanent: true,
      },
      {
        source: '/images/formation-ia-btp-salle-moderne-2026.jpg',
        destination: '/images/formation-ia-btp-salle-moderne.jpg',
        permanent: true,
      },
      {
        source: '/images/formation-ia-btp-visio-bureau-2026.jpg',
        destination: '/images/formation-ia-btp-visio-bureau.jpg',
        permanent: true,
      },
      {
        source: '/images/formation-ia-claude-2026.png',
        destination: '/images/formation-ia-claude.png',
        permanent: true,
      },
      {
        source: '/images/formation-ia-rh-2026.png',
        destination: '/images/formation-ia-rh.png',
        permanent: true,
      },
      {
        source: '/images/formation-ia-sensibilisation-2026.png',
        destination: '/images/formation-ia-sensibilisation.png',
        permanent: true,
      },
      {
        source: '/images/formation-ia-tp-2026.png',
        destination: '/images/formation-ia-tp.png',
        permanent: true,
      },
      {
        source: '/images/formation-sensibilisation-assistants-ia-btp-2026.png',
        destination: '/images/formation-sensibilisation-assistants-ia-btp.png',
        permanent: true,
      },
      {
        source: '/images/guide-conducteur-travaux-hero-2026.png',
        destination: '/images/guide-conducteur-travaux-hero.png',
        permanent: true,
      },
      {
        source: '/images/hero-accueil-formation-ia-btp-echange-2026.png',
        destination: '/images/hero-accueil-formation-ia-btp-echange.png',
        permanent: true,
      },
      {
        source: '/logo-lo.svg',
        destination: '/images/logo-laure-olivie-formation-ia-btp.webp',
        permanent: true,
      },
      {
        source: '/images/laure-avatar-bleu-2026.png',
        destination: '/images/laure-avatar-bleu.png',
        permanent: true,
      },
      {
        source: '/images/laure-avatar-bleu-2026.webp',
        destination: '/images/laure-avatar-bleu.webp',
        permanent: true,
      },
      {
        source: '/images/laure-olivie-a-propos-hero-2026.jpg',
        destination: '/images/laure-olivie-a-propos-hero.jpg',
        permanent: true,
      },
      {
        source: '/images/laure-olivie-portrait-bleu-circulaire-2026.jpg',
        destination: '/images/laure-olivie-portrait-bleu-circulaire.jpg',
        permanent: true,
      },
      {
        source: '/images/laure-olivie-portrait-bleu-circulaire-2026.webp',
        destination: '/images/laure-olivie-portrait-bleu-circulaire.webp',
        permanent: true,
      },
      {
        source: '/images/laure-portrait-header-2026.png',
        destination: '/images/laure-portrait-header.png',
        permanent: true,
      },
      {
        source: '/images/laure-portrait-pro-2026.png',
        destination: '/images/laure-portrait-pro.png',
        permanent: true,
      },
      {
        source: '/images/ressources-gratuites-ia-btp-hero-2026.png',
        destination: '/images/ressources-gratuites-ia-btp-hero.png',
        permanent: true,
      },
      {
        source: '/images/ressources-ia-btp-hero-2026.png',
        destination: '/images/ressources-ia-btp-hero.png',
        permanent: true,
      },
      {
        source: '/images/tuto-analyse-dce-hero-2026.png',
        destination: '/images/tuto-analyse-dce-hero.png',
        permanent: true,
      },
      {
        source: '/images/tuto-constat-retard-hero-2026.png',
        destination: '/images/tuto-constat-retard-hero.png',
        permanent: true,
      },
      {
        source: '/images/tuto-cr-chantier-hero-2026.png',
        destination: '/images/tuto-cr-chantier-hero.png',
        permanent: true,
      },
      {
        source: '/images/tuto-dispatch-btp-hero-2026.png',
        destination: '/images/tuto-dispatch-btp-hero.png',
        permanent: true,
      },
      {
        source: '/images/tuto-doe-hero-2026.png',
        destination: '/images/tuto-doe-hero.png',
        permanent: true,
      },
      {
        source: '/images/tuto-duerp-hero-2026.png',
        destination: '/images/tuto-duerp-hero.png',
        permanent: true,
      },
      {
        source: '/images/tuto-memoire-technique-hero-2026.png',
        destination: '/images/tuto-memoire-technique-hero.png',
        permanent: true,
      },
      {
        source: '/images/tuto-ppsps-hero-2026.png',
        destination: '/images/tuto-ppsps-hero.png',
        permanent: true,
      },
      {
        source: '/images/tuto-pv-levee-reserves-hero-2026.png',
        destination: '/images/tuto-pv-levee-reserves-hero.png',
        permanent: true,
      },
      {
        source: '/images/tuto-tri-dce-claude-chrome-hero-2026.png',
        destination: '/images/tuto-tri-dce-claude-chrome-hero.png',
        permanent: true,
      },
      // --- Images renommées (SEO) — 301 vers nouveaux chemins /public ---
      {
        source: '/images/formation-ia-artisans-2026.png',
        destination: '/images/laure-olivie-formation-ia-batiment-salle.png',
        permanent: true,
      },
      {
        source: '/images/hero-accueil-formation-ia-btp-echange-2026.jpg',
        destination: '/images/formation-ia-btp-laure-olivie-ile-de-france.webp',
        permanent: true,
      },
      {
        source: '/images/hero-accueil-formation-ia-btp-echange.png',
        destination: '/images/formation-ia-btp-laure-olivie-ile-de-france.webp',
        permanent: true,
      },
      {
        source: '/images/hero-formation-ia-btp-visio-2026.jpg',
        destination: '/images/formation-ia-btp-laure-olivie-ile-de-france.webp',
        permanent: true,
      },
      {
        source: '/images/accueil-hero-formation-ia-btp-laure-olivie-2026.png',
        destination: '/images/formation-ia-btp-laure-olivie-ile-de-france.webp',
        permanent: true,
      },
      {
        source: '/images/accueil-formation-ia-btp-salle-presentiel-2026.png',
        destination: '/images/formation-ia-btp-salle-laure-olivie.webp',
        permanent: true,
      },
      {
        source: '/images/accueil-ia-appliquee-chantier-btp-2026.png',
        destination: '/images/formation-ia-chantier-conducteur-travaux.webp',
        permanent: true,
      },
      {
        source: '/images/accueil-ia-devis-chiffrage-btp-2026.png',
        destination: '/images/formation-ia-devis-chiffrage-btp.webp',
        permanent: true,
      },
      {
        source: '/images/accueil-analyse-dce-appels-offres-btp-2026.png',
        destination: '/images/formation-ia-analyse-dce-btp.webp',
        permanent: true,
      },
      {
        source: '/images/accueil-compte-rendu-doe-pv-chantier-2026.png',
        destination: '/images/formation-ia-compte-rendu-chantier.webp',
        permanent: true,
      },
      {
        source: '/images/accueil-etude-cas-ffb-laure-intervention.jpg',
        destination: '/images/formation-ia-btp-ffb-salle.webp',
        permanent: true,
      },
      {
        source: '/images/bework-hero-relais-administratif-support.png',
        destination: '/images/bework-relais-administratif-chantier-support.webp',
        permanent: true,
      },
      {
        source: '/images/formation-niv-01-ia-batiment-travaux-publics-2026.png',
        destination: '/images/formation-ia-batiment-travaux-publics.webp',
        permanent: true,
      },
      {
        source: '/images/formation-niv-02-ia-appels-offre-btp-2026.png',
        destination: '/images/formation-ia-appels-offres-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-niv-03-ia-conduite-travaux-2026.png',
        destination: '/images/formation-ia-conduite-travaux-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-niv-04-maitriser-claude-ai-btp-2026.png',
        destination: '/images/formations/carte-claude-assistants-ia-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-niv-05-ia-maitrise-oeuvre-2026.png',
        destination: '/images/formation-ia-maitrise-oeuvre-btp.webp',
        permanent: true,
      },
      {
        source: '/images/logo-qualiopi-actions-de-formation.png',
        destination: '/images/logo-qualiopi-certifopac-actions-formation.png',
        permanent: true,
      },
      {
        source: '/images/laure-portrait-laureolivie-fr-2026.jpg',
        destination: '/images/formatrice-ia-btp-laure-olivie.webp',
        permanent: true,
      },
      {
        source: '/images/ouvrier-plan-chantier.png',
        destination: '/images/formation-ia-conducteur-travaux-plans.webp',
        permanent: true,
      },
      {
        source: '/images/architecte-concentration.png',
        destination: '/images/formation-ia-analyse-plans-btp.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/ffb-logo-officiel.png',
        destination: '/images/partenaires/logo-ffb-partenaire-formation-ia-btp.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/ffb-grand-paris-ile-de-france.png',
        destination: '/images/partenaires/logo-ffb-grand-paris-formation-idf.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/csfe-logo.png',
        destination: '/images/partenaires/logo-csfe-partenaire-formation-btp.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/cnam-entreprises.png',
        destination: '/images/partenaires/logo-cnam-formation-continue-ia-btp.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/arfab.png',
        destination: '/images/partenaires/logo-arfab-partenaire-formation-btp.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/ifrb-78.jpg',
        destination: '/images/partenaires/logo-ifrb-78-91-95-formation-batiment.webp',
        permanent: true,
      },
      // --- WebP (accueil) — 301 depuis chemins SEO .png / .jpg intermédiaires ---
      {
        source: '/images/formation-ia-btp-laure-olivie-dashboard.png',
        destination: '/images/formation-ia-btp-laure-olivie-ile-de-france.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-btp-atelier-salle-presentiel.png',
        destination: '/images/formation-ia-btp-salle-laure-olivie.webp',
        permanent: true,
      },
      {
        source: '/images/ia-chantier-conducteur-travaux-tablette.png',
        destination: '/images/formation-ia-chantier-conducteur-travaux.webp',
        permanent: true,
      },
      {
        source: '/images/ia-devis-chiffrage-batiment-automatisation.png',
        destination: '/images/formation-ia-devis-chiffrage-btp.webp',
        permanent: true,
      },
      {
        source: '/images/ia-analyse-dce-appels-offres-btp.png',
        destination: '/images/formation-ia-analyse-dce-btp.webp',
        permanent: true,
      },
      {
        source: '/images/ia-compte-rendu-doe-pv-chantier.png',
        destination: '/images/formation-ia-compte-rendu-chantier.webp',
        permanent: true,
      },
      {
        source: '/images/laure-olivie-dirigeant-pme-formation-btp.png',
        destination: '/images/formation-ia-dirigeant-pme-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-btp-ffb-etude-cas-salle.jpg',
        destination: '/images/formation-ia-btp-ffb-salle.webp',
        permanent: true,
      },
      {
        source: '/images/bework-relais-administratif-chantier-support.png',
        destination: '/images/bework-relais-administratif-chantier-support.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-batiment-travaux-publics-catalogue.png',
        destination: '/images/formation-ia-batiment-travaux-publics.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-appels-offres-dce-btp.png',
        destination: '/images/formation-ia-appels-offres-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-conduite-travaux-chantier.png',
        destination: '/images/formation-ia-conduite-travaux-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-claude-ai-btp-maitrise-catalogue.png',
        destination: '/images/formations/carte-claude-assistants-ia-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-maitrise-oeuvre-moex-btp.png',
        destination: '/images/formation-ia-maitrise-oeuvre-btp.webp',
        permanent: true,
      },
      {
        source: '/images/logo-qualiopi-certification-formation-actions.webp',
        destination: '/images/logo-qualiopi-certifopac-actions-formation.png',
        permanent: true,
      },
      {
        source: '/images/logo-qualiopi-certification-formation-actions.png',
        destination: '/images/logo-qualiopi-certifopac-actions-formation.png',
        permanent: true,
      },
      {
        source: '/images/laure-olivie-formatrice-ia-btp-portrait.jpg',
        destination: '/images/formatrice-ia-btp-laure-olivie.webp',
        permanent: true,
      },
      {
        source: '/images/conducteur-travaux-plans-chantier-btp.png',
        destination: '/images/formation-ia-conducteur-travaux-plans.webp',
        permanent: true,
      },
      {
        source: '/images/analyse-dce-plans-architecte-btp.png',
        destination: '/images/formation-ia-analyse-plans-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-btp-intra-entreprise-presentiel.png',
        destination: '/images/formation-ia-intra-entreprise-batiment.webp',
        permanent: true,
      },
      {
        source: '/images/laure-avatar-bleu.png',
        destination: '/images/laure-avatar-bleu.webp',
        permanent: true,
      },
      {
        source: '/images/laure-portrait-header.png',
        destination: '/images/laure-avatar-bleu.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/logo-ffb-partenaire-formation-ia-btp.png',
        destination: '/images/partenaires/logo-ffb-partenaire-formation-ia-btp.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/logo-ffb-grand-paris-formation-idf.png',
        destination: '/images/partenaires/logo-ffb-grand-paris-formation-idf.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/logo-csfe-partenaire-formation-btp.png',
        destination: '/images/partenaires/logo-csfe-partenaire-formation-btp.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/logo-cnam-formation-continue-ia-btp.png',
        destination: '/images/partenaires/logo-cnam-formation-continue-ia-btp.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/logo-arfab-partenaire-formation-btp.png',
        destination: '/images/partenaires/logo-arfab-partenaire-formation-btp.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/logo-estp-formation-btp.png',
        destination: '/images/partenaires/logo-estp-formation-btp.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/logo-ifrb-77-formation-batiment.jpg',
        destination: '/images/partenaires/logo-ifrb-78-91-95-formation-batiment.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/logo-ifrb-77-formation-batiment.webp',
        destination: '/images/partenaires/logo-ifrb-78-91-95-formation-batiment.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/logo-ifrb-78-91-95-formation-batiment.jpg',
        destination: '/images/partenaires/logo-ifrb-78-91-95-formation-batiment.webp',
        permanent: true,
      },
      {
        source: '/images/rencontres-artisans-ia-ffb-btp.png',
        destination: '/images/rencontres-artisans-ia-ffb-btp.jpg',
        permanent: true,
      },
      // --- 2e passe SEO/GEO accueil (juin 2026) — 301 depuis noms intermédiaires ---
      {
        source: '/images/formation-ia-btp-laure-olivie-dashboard.webp',
        destination: '/images/formation-ia-btp-laure-olivie-ile-de-france.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-btp-atelier-salle-presentiel.webp',
        destination: '/images/formation-ia-btp-salle-laure-olivie.webp',
        permanent: true,
      },
      {
        source: '/images/ia-chantier-conducteur-travaux-tablette.webp',
        destination: '/images/formation-ia-chantier-conducteur-travaux.webp',
        permanent: true,
      },
      {
        source: '/images/ia-devis-chiffrage-batiment-automatisation.webp',
        destination: '/images/formation-ia-devis-chiffrage-btp.webp',
        permanent: true,
      },
      {
        source: '/images/ia-analyse-dce-appels-offres-btp.webp',
        destination: '/images/formation-ia-analyse-dce-btp.webp',
        permanent: true,
      },
      {
        source: '/images/ia-compte-rendu-doe-pv-chantier.webp',
        destination: '/images/formation-ia-compte-rendu-chantier.webp',
        permanent: true,
      },
      {
        source: '/images/laure-olivie-dirigeant-pme-formation-btp.webp',
        destination: '/images/formation-ia-dirigeant-pme-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-btp-ffb-etude-cas-salle.webp',
        destination: '/images/formation-ia-btp-ffb-salle.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-batiment-travaux-publics-catalogue.webp',
        destination: '/images/formation-ia-batiment-travaux-publics.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-appels-offres-dce-btp.webp',
        destination: '/images/formation-ia-appels-offres-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-conduite-travaux-chantier.webp',
        destination: '/images/formation-ia-conduite-travaux-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-claude-ai-btp-maitrise-catalogue.webp',
        destination: '/images/formations/carte-claude-assistants-ia-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-claude-ai-btp-catalogue.webp',
        destination: '/images/formations/carte-claude-assistants-ia-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-claude-ai-btp-catalogue.png',
        destination: '/images/formations/carte-claude-assistants-ia-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-maitriser-claude-ai-btp.webp',
        destination: '/images/formations/carte-claude-assistants-ia-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formations/maitriser-claude-ai-btp-hero.png',
        destination: '/images/formations/carte-claude-assistants-ia-btp.webp',
        permanent: true,
      },
      {
        source: '/images/parcours/referent-ia-btp/03-maitriser-claude-ia-btp.webp',
        destination: '/images/formations/carte-claude-assistants-ia-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-maitrise-oeuvre-moex-btp.webp',
        destination: '/images/formation-ia-maitrise-oeuvre-btp.webp',
        permanent: true,
      },
      {
        source: '/images/laure-olivie-formatrice.png',
        destination: '/images/laure-olivie-formatrice-ia-btp-qualiopi.webp',
        permanent: true,
      },
      {
        source: '/images/laure-olivie-formatrice-ia-btp-qualiopi.png',
        destination: '/images/laure-olivie-formatrice-ia-btp-qualiopi.webp',
        permanent: true,
      },
      {
        source: '/images/og-default.jpg',
        destination: '/images/og-default-formation-ia-btp.jpg',
        permanent: true,
      },
      {
        source: '/og/blog-og.png',
        destination: '/og/og-blog-formation-ia-btp.png',
        permanent: true,
      },
      {
        source: '/og/a-propos-og.png',
        destination: '/og/og-a-propos-laure-olivie-formatrice-ia-btp.png',
        permanent: true,
      },
      {
        source: '/images/partenaires/lefebvre-dalloz.png',
        destination: '/images/partenaires/logo-moniteur-les-formations.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/logo-lefebvre-dalloz-partenaire-formation-ia-btp.webp',
        destination: '/images/partenaires/logo-moniteur-les-formations.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/logo-lefebvre-dalloz-partenaire-formation-ia-btp.png',
        destination: '/images/partenaires/logo-moniteur-les-formations.webp',
        permanent: true,
      },
      {
        source: '/images/laure-olivie-circle.png',
        destination: '/images/laure-olivie-portrait-rond-fond-bleu-formation-ia-btp.webp',
        permanent: true,
      },
      {
        source: '/images/bework-logo-blueprint.png',
        destination: '/images/bework-logo-blueprint-delegation-administrative-btp.png',
        permanent: true,
      },
      {
        source: '/images/formation-ia-etancheur-btp-og.png',
        destination: '/images/formation-ia-etancheur-btp-og.webp',
        permanent: true,
      },
      {
        source: '/images/laure-olivie-ia-administratif-batiment.png',
        destination: '/images/laure-olivie-ia-administratif-batiment.webp',
        permanent: true,
      },
      {
        source: '/images/laure-olivie-ia-rentabilite-chantier.png',
        destination: '/images/laure-olivie-ia-rentabilite-chantier.webp',
        permanent: true,
      },
      {
        source: '/images/ffb-logo-moss-panneau.png',
        destination: '/images/ffb-logo-moss-mur.png',
        permanent: true,
      },
      {
        source: '/images/ffb-btp-linkedin-galerie.png',
        destination: '/images/formation-ia-btp-ffb-salle.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-btp-ile-de-france-catalogue-laure-olivie.webp',
        destination: '/images/formations-catalogue-hero-competences-btp.webp',
        permanent: true,
      },
      {
        source: '/images/og/formation-ia-charge-affaires-btp.png',
        destination: '/images/og/formation-ia-charge-affaires-btp.webp',
        permanent: true,
      },
      {
        source: '/images/og/formation-ia-assistante-gestion-btp.png',
        destination: '/images/og/formation-ia-assistante-gestion-btp.webp',
        permanent: true,
      },
      {
        source: '/images/blog/carrousel-a-presentation-formation/slide-01.png',
        destination: '/images/blog/carrousel-a-presentation-formation/formation-ia-batiment-promesse-4h.webp',
        permanent: true,
      },
      {
        source: '/images/blog/carrousel-a-presentation-formation/slide-02.png',
        destination: '/images/blog/carrousel-a-presentation-formation/formation-ia-batiment-infos-pratiques.webp',
        permanent: true,
      },
      {
        source: '/images/blog/carrousel-a-presentation-formation/slide-03.png',
        destination: '/images/blog/carrousel-a-presentation-formation/formation-ia-batiment-public-prerequis.webp',
        permanent: true,
      },
      {
        source: '/images/blog/carrousel-a-presentation-formation/slide-04.png',
        destination: '/images/blog/carrousel-a-presentation-formation/formation-ia-batiment-objectifs-pedagogiques.webp',
        permanent: true,
      },
      {
        source: '/images/blog/carrousel-a-presentation-formation/slide-05.png',
        destination: '/images/blog/carrousel-a-presentation-formation/formation-ia-batiment-quatre-modules.webp',
        permanent: true,
      },
      {
        source: '/images/blog/carrousel-a-presentation-formation/slide-06.png',
        destination: '/images/blog/carrousel-a-presentation-formation/formation-ia-batiment-livrables.webp',
        permanent: true,
      },
      {
        source: '/images/blog/carrousel-a-presentation-formation/slide-07.png',
        destination: '/images/blog/carrousel-a-presentation-formation/formation-ia-batiment-methodes.webp',
        permanent: true,
      },
      {
        source: '/images/blog/carrousel-a-presentation-formation/slide-08.png',
        destination: '/images/blog/carrousel-a-presentation-formation/formation-ia-batiment-inscriptions.webp',
        permanent: true,
      },
      {
        source: '/images/blog/guide-claude-btp-2026/slide-02.png',
        destination: '/images/blog/guide-claude-btp-2026/guide-claude-btp-programme-quatre-modules.webp',
        permanent: true,
      },
      {
        source: '/images/blog/guide-claude-btp-2026/slide-03.png',
        destination: '/images/blog/guide-claude-btp-2026/guide-claude-btp-claude-code-consigne-resultat.webp',
        permanent: true,
      },
      {
        source: '/images/blog/guide-claude-btp-2026/slide-04.png',
        destination: '/images/blog/guide-claude-btp-2026/guide-claude-btp-claude-code-installation.webp',
        permanent: true,
      },
      {
        source: '/images/blog/guide-claude-btp-2026/slide-05.png',
        destination: '/images/blog/guide-claude-btp-2026/guide-claude-btp-claude-code-exemples-btp.webp',
        permanent: true,
      },
      {
        source: '/images/blog/guide-claude-btp-2026/slide-06.png',
        destination: '/images/blog/guide-claude-btp-2026/guide-claude-btp-projects-comparatif-contexte.webp',
        permanent: true,
      },
      {
        source: '/images/blog/guide-claude-btp-2026/slide-07.png',
        destination: '/images/blog/guide-claude-btp-2026/guide-claude-btp-projects-creation-cinq-etapes.webp',
        permanent: true,
      },
      {
        source: '/images/blog/guide-claude-btp-2026/slide-08.png',
        destination: '/images/blog/guide-claude-btp-2026/guide-claude-btp-projects-modele-instructions.webp',
        permanent: true,
      },
      {
        source: '/images/blog/guide-claude-btp-2026/slide-09.png',
        destination: '/images/blog/guide-claude-btp-2026/guide-claude-btp-skills-exemples-niveaux.webp',
        permanent: true,
      },
      {
        source: '/images/blog/guide-claude-btp-2026/slide-10.png',
        destination: '/images/blog/guide-claude-btp-2026/guide-claude-btp-claude-md-identite-regles.webp',
        permanent: true,
      },
      {
        source: '/images/blog/guide-claude-btp-2026/slide-11.png',
        destination: '/images/blog/guide-claude-btp-2026/guide-claude-btp-skills-commandes-btp.webp',
        permanent: true,
      },
      {
        source: '/images/blog/guide-claude-btp-2026/slide-12.png',
        destination: '/images/blog/guide-claude-btp-2026/guide-claude-btp-mcp-schema-connecteurs.webp',
        permanent: true,
      },
      {
        source: '/images/blog/guide-claude-btp-2026/slide-13.png',
        destination: '/images/blog/guide-claude-btp-2026/guide-claude-btp-mcp-google-drive-install.webp',
        permanent: true,
      },
      {
        source: '/images/blog/guide-claude-btp-2026/slide-14.png',
        destination: '/images/blog/guide-claude-btp-2026/guide-claude-btp-mcp-exemples-btp.webp',
        permanent: true,
      },
      {
        source: '/images/blog/guide-claude-btp-2026/slide-15.png',
        destination: '/images/blog/guide-claude-btp-2026/guide-claude-btp-recapitulatif-code-projects-skills-mcp.webp',
        permanent: true,
      },
      {
        source: '/images/blog/guide-claude-btp-2026/slide-16.png',
        destination: '/images/blog/guide-claude-btp-2026/guide-claude-btp-formation-ia-btp-cta.webp',
        permanent: true,
      },
      {
        source: '/images/retours-formations/edubim-2026/carrousel/slide-01.webp',
        destination:
          '/images/retours-formations/edubim-2026/carrousel/edubim-methode-ia-chantier.webp',
        permanent: true,
      },
      {
        source: '/images/retours-formations/edubim-2026/carrousel/slide-02.webp',
        destination: '/images/retours-formations/edubim-2026/carrousel/edubim-ia-prepare.webp',
        permanent: true,
      },
      {
        source: '/images/retours-formations/edubim-2026/carrousel/slide-03.webp',
        destination: '/images/retours-formations/edubim-2026/carrousel/edubim-bon-prompt.webp',
        permanent: true,
      },
      {
        source: '/images/retours-formations/edubim-2026/carrousel/slide-04.webp',
        destination: '/images/retours-formations/edubim-2026/carrousel/edubim-hallucinations.webp',
        permanent: true,
      },
      {
        source: '/images/retours-formations/edubim-2026/carrousel/slide-05.webp',
        destination: '/images/retours-formations/edubim-2026/carrousel/edubim-projet-claude.webp',
        permanent: true,
      },
      {
        source: '/images/retours-formations/edubim-2026/carrousel/slide-06.webp',
        destination:
          '/images/retours-formations/edubim-2026/carrousel/edubim-trois-demonstrations.webp',
        permanent: true,
      },
      {
        source: '/images/retours-formations/edubim-2026/carrousel/slide-07.webp',
        destination: '/images/retours-formations/edubim-2026/carrousel/edubim-pieges-reperes.webp',
        permanent: true,
      },
      {
        source: '/images/retours-formations/edubim-2026/carrousel/slide-08.webp',
        destination: '/images/retours-formations/edubim-2026/carrousel/edubim-prompt-ou-skill.webp',
        permanent: true,
      },
      {
        source: '/images/retours-formations/edubim-2026/carrousel/slide-09.webp',
        destination:
          '/images/retours-formations/edubim-2026/carrousel/edubim-verification-humaine.webp',
        permanent: true,
      },
      {
        source: '/images/retours-formations/edubim-2026/carrousel/slide-10.webp',
        destination:
          '/images/retours-formations/edubim-2026/carrousel/edubim-gestion-chantier-ia.webp',
        permanent: true,
      },
      {
        source: '/images/laure-olivie-formatrice-ia-btp-portrait.webp',
        destination: '/images/formatrice-ia-btp-laure-olivie.webp',
        permanent: true,
      },
      {
        source: '/images/laure-linkedin-panel.png',
        destination: '/images/laure-olivie-linkedin-learning-panneau.png',
        permanent: true,
      },
      {
        source: '/images/laure-linkedin-portrait.png',
        destination: '/images/laure-olivie-linkedin-learning-portrait.png',
        permanent: true,
      },
      {
        source: '/images/laure-studio-light.png',
        destination: '/images/laure-olivie-studio-fond-clair.png',
        permanent: true,
      },
      {
        source: '/images/laure-studio-dark.png',
        destination: '/images/laure-olivie-studio-fond-sombre.png',
        permanent: true,
      },
      {
        source: '/images/conducteur-travaux-plans-chantier-btp.webp',
        destination: '/images/formation-ia-conducteur-travaux-plans.webp',
        permanent: true,
      },
      {
        source: '/images/analyse-dce-plans-architecte-btp.webp',
        destination: '/images/formation-ia-analyse-plans-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-btp-intra-entreprise-presentiel.webp',
        destination: '/images/formation-ia-intra-entreprise-batiment.webp',
        permanent: true,
      },

      // Doublons PNG/JPG archivés — canonique WebP (triage images 2026-10)
      {
        source: '/images/formation-ia-analyse-dce-btp.png',
        destination: '/images/formation-ia-analyse-dce-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-chantier-conducteur-travaux.png',
        destination: '/images/formation-ia-chantier-conducteur-travaux.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-maitrise-oeuvre-btp.png',
        destination: '/images/formation-ia-maitrise-oeuvre-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-claude-ai-btp-catalogue.png',
        destination: '/images/formations/carte-claude-assistants-ia-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-appels-offres-btp.png',
        destination: '/images/formation-ia-appels-offres-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-conduite-travaux-btp.png',
        destination: '/images/formation-ia-conduite-travaux-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-btp-salle-laure-olivie.png',
        destination: '/images/formation-ia-btp-salle-laure-olivie.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-compte-rendu-chantier.png',
        destination: '/images/formation-ia-compte-rendu-chantier.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-batiment-travaux-publics.png',
        destination: '/images/formation-ia-batiment-travaux-publics.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-btp-catalogue-hero-laure-olivie.png',
        destination: '/images/formation-ia-btp-catalogue-hero-laure-olivie.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-btp-laure-olivie-ile-de-france.png',
        destination: '/images/formation-ia-btp-laure-olivie-ile-de-france.webp',
        permanent: true,
      },
      {
        source: '/images/formation-developpement-web-ia-sans-coder/01-hero-applications-metier-btp-ia.jpg',
        destination:
          '/images/formation-developpement-web-ia-sans-coder/01-hero-applications-metier-btp-ia.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-analyse-plans-btp.png',
        destination: '/images/formation-ia-analyse-plans-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-devis-chiffrage-btp.png',
        destination: '/images/formation-ia-devis-chiffrage-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-dirigeant-pme-btp.png',
        destination: '/images/formation-ia-dirigeant-pme-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-intra-entreprise-batiment.png',
        destination: '/images/formation-ia-intra-entreprise-batiment.webp',
        permanent: true,
      },
      {
        source: '/images/formation-ia-conducteur-travaux-plans.png',
        destination: '/images/formation-ia-conducteur-travaux-plans.webp',
        permanent: true,
      },
      {
        source: '/images/laure-olivie-portrait-rond-fond-bleu-formation-ia-btp.png',
        destination: '/images/laure-olivie-portrait-rond-fond-bleu-formation-ia-btp.webp',
        permanent: true,
      },
      {
        source: '/images/formatrice-ia-btp-laure-olivie.jpg',
        destination: '/images/formatrice-ia-btp-laure-olivie.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/logo-moniteur-les-formations.png',
        destination: '/images/partenaires/logo-moniteur-les-formations.webp',
        permanent: true,
      },
      {
        source: '/images/partenaires/logo-linkedin-learning.png',
        destination: '/images/partenaires/logo-linkedin-learning.webp',
        permanent: true,
      },

      // Hub `/formation-ia/*` → pages métier / pilier (après redirections ville btp-*)
      ...formationIaHubConsolidationRedirects(),
    ];
  },
};

export default nextConfig;
