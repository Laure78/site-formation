import { SITE, siteAdresseLigne } from '@/lib/site-config';

/** Identité organisme pour les pieds d’e-mail — jamais recoder SIRET / adresse / NDA. */
export function orgEmailIdentity() {
  return {
    marque: SITE.marque,
    raisonSociale: SITE.raisonSociale,
    siret: SITE.siretSiege,
    nda: SITE.nda,
    adresse: siteAdresseLigne(),
    email: SITE.contact.email,
    qualiopiNumero: SITE.qualiopi.numero,
    qualiopiCertificateur: SITE.qualiopi.certificateur,
    site: 'https://www.laureolivie.fr',
  };
}

export function orgEmailLegalFooter(): string {
  const org = orgEmailIdentity();
  return [
    org.raisonSociale,
    `Certification Qualiopi n° ${org.qualiopiNumero} (${org.qualiopiCertificateur}, actions de formation)`,
    `SIRET ${org.siret}`,
    `NDA ${org.nda}`,
    org.adresse,
    org.email,
    'www.laureolivie.fr',
    "Cet enregistrement ne vaut pas agrément de l'État",
  ].join(' · ');
}
