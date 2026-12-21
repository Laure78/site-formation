'use client';

import { usePathname } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { buildBreadcrumbTrail } from '@/lib/breadcrumb-trail';
import { cn } from '@/lib/cn';
import { isAuthConnexionPage } from '@/lib/auth-connexion-chrome';
import { shouldShowPublicSiteChrome } from '@/lib/public-site-chrome';
import { LINKS } from '@/lib/internal-links';
import { isParcoursMetiersMaquetteRoute } from '@/lib/parcours-metiers-maquette-route';
import { isCatalogueFormationFichePath } from '@/lib/training-maquette-formation-route';
import { hasLocalVisualBreadcrumb } from '@/lib/local-visual-breadcrumb';

/**
 * Fil d'Ariane visuel — injecté dans `app/layout.tsx` (toutes les pages sauf l'accueil / admin).
 * Pas de JSON-LD ici : chaque page émet son `BreadcrumbList` plus précis.
 */
export function GlobalBreadcrumbs() {
  const pathname = usePathname() ?? '/';
  if (isAuthConnexionPage(pathname)) return null;
  if (!shouldShowPublicSiteChrome(pathname)) return null;
  if (isParcoursMetiersMaquetteRoute(pathname)) return null;
  const pathNorm = pathname.replace(/\/$/, '') || '/';
  /** Fil intégré au hero des fiches catalogue maquette. */
  if (isCatalogueFormationFichePath(pathNorm)) return null;
  /** Pagination blog — fil intégré au hero. Le hub `/blog` n’a plus de fil local. */
  if (pathNorm.startsWith('/blog/page/')) return null;
  /** Fiches formateurs — fil intégré au hero (évite le double fil). */
  if (/^\/formateurs\/[^/]+$/.test(pathNorm)) return null;
  /** Pages avec fil visuel local — un seul fil à l’écran. */
  if (hasLocalVisualBreadcrumb(pathNorm)) return null;
  /** Fil explicite — évite un écart d’hydratation sur le hub formateurs. */
  const items =
    pathNorm === '/formateurs'
      ? [
          { label: 'Accueil', href: '/' },
          { label: 'Formateurs', href: '/formateurs' },
        ]
      : buildBreadcrumbTrail(pathname);

  if (items.length === 0) return null;

  const isFormateursHub = pathNorm === '/formateurs';
  const isCasClientsHub = pathNorm === '/cas-clients';
  const isCompactHubBreadcrumb = isFormateursHub || isCasClientsHub;
  const isFinancementConstructys = pathNorm === LINKS.financement;

  return (
    <div
      className={cn(
        isFinancementConstructys ? 'bg-[var(--ofc-color-canvas)]' : 'bg-white',
        isCompactHubBreadcrumb || isFinancementConstructys ? 'border-b-0' : 'border-b border-slate-100',
      )}
    >
      <div
        className={cn(
          'ofc-px mx-auto max-w-[80rem]',
          isCompactHubBreadcrumb && 'pb-2 pt-3',
          isFinancementConstructys && 'pb-0 pt-1.5',
          !isCompactHubBreadcrumb && !isFinancementConstructys && 'py-3',
        )}
      >
        <Breadcrumbs items={items} omitJsonLd />
      </div>
    </div>
  );
}
