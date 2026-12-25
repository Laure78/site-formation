import { contactDevisHref } from '@/lib/contact-href';
import { SIMULATEUR_COUT_PATH } from '@/lib/simulateur-cout/copy';
import {
  libelleSimulateurActivite,
  libelleSimulateurEffectifEntreprise,
} from '@/lib/simulateur-cout/opco-activite';
import { montantOuSurDevis } from '@/lib/simulateur-cout/share';
import type { SimulateurResultat } from '@/lib/simulateur-cout/types';

export function buildSimulateurDevisMessage(resultat: SimulateurResultat): string {
  const programme = resultat.programme;
  const lignes = [
    'Demande de devis issue du simulateur de coût de formation IA BTP.',
    `Formation : ${programme?.titre ?? 'À préciser'}`,
    `Durée : ${resultat.dureeHeures != null ? `${resultat.dureeHeures} h` : 'À préciser'}`,
    `Participants : ${resultat.participants ?? 'À préciser'}`,
    `Modalité : ${
      resultat.modalite === 'intra'
        ? 'intra-entreprise'
        : resultat.modalite === 'collective'
          ? 'session collective'
          : 'à préciser'
    }.`,
    `Budget indicatif recalculé côté site : ${montantOuSurDevis(resultat)}`,
  ];
  if (resultat.activite) {
    lignes.push(`Activité : ${libelleSimulateurActivite(resultat.activite)}`);
  }
  if (resultat.effectifEntreprise) {
    lignes.push(
      `Tranche d’effectif : ${libelleSimulateurEffectifEntreprise(resultat.effectifEntreprise)}`,
    );
  }
  lignes.push('Le montant définitif sera confirmé dans le devis.');
  return lignes.join('\n');
}

export function buildSimulateurDevisPrefillMessage(opts: {
  activiteLabel?: string | null;
  effectifLabel?: string | null;
}): string | null {
  const lignes: string[] = [];
  if (opts.activiteLabel) lignes.push(`Activité : ${opts.activiteLabel}`);
  if (opts.effectifLabel) lignes.push(`Tranche d’effectif : ${opts.effectifLabel}`);
  if (lignes.length === 0) return null;
  return ['Demande de devis issue du simulateur de tarif.', ...lignes].join('\n');
}

export function buildSimulateurDevisHref(resultat: SimulateurResultat): string {
  const programme = resultat.programme;
  const base = contactDevisHref({
    formation: programme?.titre ?? null,
    src: 'simulateur-cout',
    objet: 'devis',
  });
  const [pathAndQuery, hash] = base.split('#');
  const url = new URL(pathAndQuery, 'https://www.laureolivie.fr');
  if (resultat.participants != null) {
    url.searchParams.set('participants', String(resultat.participants));
  }
  if (programme?.slug) url.searchParams.set('simulateur', programme.slug);
  if (resultat.dureeHeures != null) {
    url.searchParams.set('duree', String(resultat.dureeHeures));
  }
  if (resultat.modalite) {
    url.searchParams.set('modalite', resultat.modalite);
    url.searchParams.set('format', resultat.modalite === 'intra' ? 'intra' : 'inter');
  }
  if (resultat.activite) url.searchParams.set('activite', resultat.activite);
  if (resultat.effectifEntreprise) {
    url.searchParams.set('effectif', resultat.effectifEntreprise);
  }
  url.searchParams.set('src', 'simulateur-cout');
  url.searchParams.set('from', SIMULATEUR_COUT_PATH);
  return `${url.pathname}${url.search}${hash ? `#${hash}` : ''}`;
}
