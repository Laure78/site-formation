import type { FAQItem } from '@/lib/faq';
import { aoPathHub } from '@/lib/ao/routes';

export function faqVeilleAo(opts: {
  departementLabel?: string;
  majLabel?: string;
}): FAQItem[] {
  const ou = opts.departementLabel
    ? `en ${opts.departementLabel}`
    : 'en Île-de-France et en France';
  const maj = opts.majLabel || 'deux fois par jour';
  const hubAnswer = opts.departementLabel
    ? `Sur <a href="${aoPathHub()}">la veille appels d'offres</a>, alimentée par le BOAMP, TED et les DECP (data.gouv.fr), pour les marchés CPV 45 (travaux) et 71 (architecture / ingénierie). Seul l'avis officiel fait foi.`
    : `Sur cette veille, alimentée par le BOAMP, TED et les DECP (data.gouv.fr), pour les marchés CPV 45 (travaux) et 71 (architecture / ingénierie). Seul l'avis officiel fait foi.`;

  return [
    {
      q: opts.departementLabel
        ? `Où trouver les appels d'offres de travaux en ${opts.departementLabel} ?`
        : `Où trouver les appels d'offres de travaux ${ou} ?`,
      a: hubAnswer,
    },
    {
      q: 'Quelle différence entre BOAMP et TED ?',
      a: 'Le BOAMP publie les avis de marchés publics français. TED (Tenders Electronic Daily) publie les avis européens, y compris de nombreux marchés français au-dessus des seuils. Les deux sources sont croisées ici.',
    },
    {
      q: 'Comment analyser un DCE plus vite ?',
      a: "L'IA peut aider à extraire exigences, délais et points de vigilance d'un DCE ; la décision GO/NO GO reste humaine.",
    },
    {
      q: "L'IA peut-elle aider à rédiger un mémoire technique ?",
      a: "Oui pour structurer et relire un brouillon ; chaque engagement doit être validé par un humain.",
    },
    {
      q: 'À quelle fréquence la veille est-elle mise à jour ?',
      a: `Les avis BOAMP et TED sont importés ${maj}. Les marchés attribués (DECP) sont rafraîchis une fois par jour. Informations indicatives : seul l'avis officiel fait foi.`,
    },
    {
      q: 'Quelle différence entre une consultation ouverte et un marché attribué ?',
      a: 'Une consultation ouverte (BOAMP/TED) est un avis en cours auquel une entreprise peut encore répondre si l’échéance le permet. Un marché attribué (souvent via les DECP) décrit un contrat déjà notifié : ce n’est pas une nouvelle consultation. Les DECP ne sont jamais présentés ici comme des appels d’offres ouverts.',
    },
    {
      q: 'Quelles sont les limites de cette veille ?',
      a: 'Le périmètre couvre surtout les CPV 45 (travaux) et 71 (architecture / ingénierie). Un même marché publié au BOAMP et sur TED n’apparaît qu’une fois dans la liste. Les lieux d’exécution manquants ne sont pas inventés à partir du siège acheteur. Les catégories métiers sont estimées (non officielles). Consultez toujours l’avis et le profil acheteur avant de répondre.',
    },
  ];
}
