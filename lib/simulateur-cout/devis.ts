import { contactDevisHref } from '@/lib/contact-href';
import { SIMULATEUR_COUT_PATH } from '@/lib/simulateur-cout/copy';
import { montantOuSurDevis } from '@/lib/simulateur-cout/share';
import type { SimulateurResultat } from '@/lib/simulateur-cout/types';

export function buildSimulateurDevisMessage(resultat: SimulateurResultat): string {
  const programme = resultat.programme;
  const lignes = [
    'Demande de devis issue du simulateur de coût de formation IA BTP.',
    `Formation : ${programme?.titre ?? 'À préciser'}`,
    `Durée : ${resultat.dureeHeures != null ? `${resultat.dureeHeures} h` : 'À préciser'}`,
    `Participants : ${resultat.participants ?? 'À préciser'}`,
    'Modalité : à préciser (intra-entreprise ou session collective).',
    `Budget indicatif recalculé côté site : ${montantOuSurDevis(resultat)}`,
  ];
  if (resultat.repartition) {
    lignes.push(
      `Organisation envisagée : ${resultat.repartition.groupes} groupe(s) minimum.`,
    );
  }
  lignes.push('Le montant définitif sera confirmé dans le devis.');
  return lignes.join('\n');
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
  url.searchParams.set('src', 'simulateur-cout');
  url.searchParams.set('from', SIMULATEUR_COUT_PATH);
  return `${url.pathname}${url.search}${hash ? `#${hash}` : ''}`;
}
