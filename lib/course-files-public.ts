/**
 * Fichiers encore servis sans connexion sous `/formations/…`.
 * Programmes catalogue, ressources blog déjà publiées, images de pages.
 * Tout le reste des supports de cours est privé.
 * Liste générée par `scripts/privatize-course-files.mjs`.
 */
export const PUBLIC_COURSE_SITE_FILES = new Set<string>([
  "/formations/application-metier-btp-niveau-1/programme-application-metier-btp-niveau-1-ofc.pdf",
  "/formations/application-metier-btp-niveau-2/programme-application-metier-btp-niveau-2-ofc.pdf",
  "/formations/application-metier-btp-niveau-3/programme-application-metier-btp-niveau-3-ofc.pdf",
  "/formations/carrousels/Carrousel_A_Presentation_Formation.pdf",
  "/formations/developpement-web-ia-sans-coder/programme_OFC_NIV-10_Applications_metier_BTP_IA_20261017.pdf",
  "/formations/formation-claude-ia-btp/programme_OFC_IA_BTP_4h.pdf",
  "/formations/ia-appels-offre-btp/Kit_IA_AO_BTP_7_prompts.html",
  "/formations/ia-appels-offre-btp/Support_complementaire_AO_BTP.pdf",
  "/formations/ia-maitrise-oeuvre-cctp-dpgf/programme_OFC_NIV-12_IA_MOE_CCTP_DPGF_20261104.pdf",
  "/formations/ia-pdf-btp-administratif-chantier/08-synthese-session.pdf",
  "/formations/lsr/module1-analyse-dce-claude-lsr.pdf",
  "/formations/lsr/module1-analyse-dce-notebooklm-ofc.pdf",
  "/formations/lsr/module2-go-no-go-ia-btp-ofc.pdf",
  "/formations/lsr/module3-memoire-technique-ia-btp-ofc.pdf",
  "/formations/lsr/module4-chiffrage-ia-btp-ofc.pdf",
]);

export function isPublicCourseSiteFile(sitePath: string): boolean {
  const path = sitePath.split('?')[0]?.split('#')[0] ?? '';
  return PUBLIC_COURSE_SITE_FILES.has(path);
}
