import type { FAQItem } from '@/lib/faq';
import { LINKS } from '@/lib/internal-links';
import { aoPathHub } from '@/lib/ao/routes';

export function faqVeilleAo(opts: {
  departementLabel?: string;
  majLabel?: string;
}): FAQItem[] {
  const ou = opts.departementLabel
    ? `en ${opts.departementLabel}`
    : 'en Île-de-France et en France';
  const maj = opts.majLabel || 'deux fois par jour';

  return [
    {
      q: opts.departementLabel
        ? `Où trouver les appels d'offres de travaux en ${opts.departementLabel} ?`
        : `Où trouver les appels d'offres de travaux ${ou} ?`,
      a: `Sur <a href="${aoPathHub()}">la veille appels d'offres</a>, alimentée par le BOAMP, TED et les DECP (data.gouv.fr), pour les marchés CPV 45 (travaux) et 71 (architecture / ingénierie). Seul l'avis officiel fait foi.`,
    },
    {
      q: 'Quelle différence entre BOAMP et TED ?',
      a: 'Le BOAMP publie les avis de marchés publics français. TED (Tenders Electronic Daily) publie les avis européens, y compris de nombreux marchés français au-dessus des seuils. Les deux sources sont croisées ici.',
    },
    {
      q: 'Comment analyser un DCE plus vite ?',
      a: `L'IA peut aider à extraire exigences, délais et points de vigilance d'un DCE ; la décision GO/NO GO reste humaine. Méthode : <a href="${LINKS.iaAnalyseDce}">analyser un DCE avec l'IA</a>.`,
    },
    {
      q: "L'IA peut-elle aider à rédiger un mémoire technique ?",
      a: `Oui pour structurer et relire un brouillon ; chaque engagement doit être validé par un humain. Formation dédiée : <a href="${LINKS.formationAO}">IA appels d'offres BTP</a>.`,
    },
    {
      q: 'À quelle fréquence la veille est-elle mise à jour ?',
      a: `Les avis BOAMP et TED sont importés ${maj}. Les marchés attribués (DECP) sont rafraîchis une fois par jour. Informations indicatives : seul l'avis officiel fait foi.`,
    },
  ];
}
