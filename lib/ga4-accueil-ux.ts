/**
 * Événements GA4 accueil / démonstrateurs / cas clients.
 * Aucune donnée personnelle.
 */
import { getPagePath, sendGa4Event } from '@/lib/ga4-analytics';

export function trackClicFormation(href: string, src: string): void {
  sendGa4Event('clic_formation', {
    formation_path: href,
    src,
    page_path: getPagePath(),
  });
}

export function trackClicCasClient(slug: string, src: string): void {
  sendGa4Event('clic_cas_client', {
    cas_slug: slug,
    src,
    page_path: getPagePath(),
  });
}

export function trackDemonstrateur(action: 'select' | 'afficher' | 'reset', demoId: string): void {
  sendGa4Event('demonstrateur_ia', {
    demo_id: demoId,
    demo_action: action,
    page_path: getPagePath(),
  });
}

export function trackParcoursMontee(etapeId: string): void {
  sendGa4Event('parcours_montee_click', {
    etape_id: etapeId,
    page_path: getPagePath(),
  });
}

export function trackOutilGratuit(outilId: string): void {
  sendGa4Event('outil_gratuit_click', {
    outil_id: outilId,
    page_path: getPagePath(),
  });
}
