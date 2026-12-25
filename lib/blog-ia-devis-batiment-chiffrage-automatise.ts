/**
 * Article blog — IA devis bâtiment, chiffrage automatisé (cluster cas d'usage).
 */
import type { BlogArticle } from '@/lib/blog';
import { LINKS } from '@/lib/internal-links';
import { formatProsFormesEtNoteQualiopi } from '@/lib/data/indicateurs-resultats-helpers';

export const blogArticleIaDevisBatimentChiffrageAutomatise: BlogArticle = {
  slug: 'ia-devis-batiment-chiffrage-automatise',
  title: 'IA et devis bâtiment : automatiser le chiffrage BTP sans page blanche',
  seoTitle: "Devis BTP avec l'IA : méthode en 5 étapes",
  description:
    "Rédiger un devis BTP avec l'IA en 5 étapes : métré, bibliothèque de prix, prompts ChatGPT et Claude testés en formation. Formation IA BTP par Laure Olivié.",
  date: '2026-04-27',
  readingTime: '12 min',
  keywords: [
    'ia devis batiment',
    'chatgpt devis btp',
    'ia chiffrage batiment',
    'devis automatique btp',
    'formation IA pour le BTP',
    'Constructys 2026',
    'devis bâtiment',
    'chiffrage BTP',
  ],
  relatedSlugs: [
    'chatgpt-devis-btp-methode-2026',
    'devis-btp-chatgpt-20-minutes',
    'formation-ia-btp-guide-complet-2026',
    'guide-skill-ia-conducteur-travaux-btp',
  ],
  coverImage: '/images/laure-olivie-formatrice-ia-btp-qualiopi.webp',
  faq: [
    {
      question: "Quel logiciel permet de créer des devis BTP rapidement avec l'IA ?",
      answer:
        "Aucun logiciel unique ne remplace à lui seul votre outil de devis : on combine le logiciel métier habituel (Batigest, Codial, Mediabat, Excel, etc.) avec un assistant IA généraliste (ChatGPT, Claude) pour le métré, la rédaction des libellés et la vérification. L'IA prépare la trame ; le logiciel conserve bibliothèque de prix, totaux, suivi commercial et facturation.",
    },
    {
      question: "L'IA peut-elle chiffrer un devis toute seule ?",
      answer:
        "Non. L'IA structure le devis (lots, libellés, quantités proposées, checklist d'oublis), mais les prix unitaires, la marge et le chiffrage définitif restent ceux de l'entreprise. Vous validez toujours avant envoi client.",
    },
    {
      question: 'Comment structurer un devis avec ChatGPT ?',
      answer:
        "Briefer le chantier en langage naturel, charger votre trame (colonnes et lots), demander une décomposition poste par poste avec colonnes de prix vides, faire contrôler les oublis, puis coller le résultat dans votre logiciel pour saisir vos PU et finaliser. La méthode en 5 étapes est détaillée dans le corps de cet article.",
    },
    {
      question: "Mes données client sont-elles confidentielles si j'utilise ChatGPT ?",
      answer:
        "Oui avec les bons réglages et les bonnes offres. Pour les dossiers sensibles, privilégiez une offre professionnelle et évitez d'envoyer des données nominatives inutiles.",
    },
    {
      question: "Combien de temps faut-il pour devenir autonome sur l'IA pour les devis ?",
      answer:
        "En pratique, 4 heures de formation suffisent pour prendre en main une méthode fiable sur les devis courants.",
    },
    {
      question: 'La formation IA devis bâtiment est-elle financement possible selon éligibilité ?',
      answer:
        "Oui. organisme de formation Laure Olivié est certifiée Qualiopi et les actions peuvent être financées selon les règles Constructys en vigueur.",
    },
    {
      question: "Que faire si l'IA invente des prix ou des références produits ?",
      answer:
        "Demandez systématiquement de laisser les colonnes de prix vides et vérifiez toujours les références techniques dans vos sources métier.",
    },
    {
      question: "L'IA devis bâtiment fonctionne-t-elle pour les marchés publics ?",
      answer:
        "Oui, mais elle doit être intégrée à une méthode plus large avec CCTP, RC, CCAP et mémoire technique.",
    },
  ],
  sections: [
    {
      type: 'paragraph',
      content: "Par Laure Olivié — Formatrice IA pour le BTP, organisme de formation Laure Olivié · 12 min de lecture",
    },
    {
      type: 'list',
      title: 'En bref',
      content: [
        'Un premier devis structuré en moins d\'une heure, contre une demi-journée en routine — selon la complexité du chantier.',
        "L'IA ne remplace ni votre bibliothèque de prix ni votre validation métier : elle structure, rédige et sécurise la trame.",
        'La méthode terrain tient en 5 étapes : brief, trame, décomposition poste par poste, contrôle anti-oubli, mise en forme.',
        "Trois prompts couvrent 90 % des devis courants : tous corps d'état, électricité, vérification anti-oublis.",
        `Le module peut être financé selon éligibilité Constructys (barèmes sur la page financement du site). Indicateurs publiés : ${formatProsFormesEtNoteQualiopi()}.`,
      ],
    },
    {
      type: 'html',
      title: "Qu'est-ce qu'un devis bâtiment généré par IA ?",
      content: `
<p>L'<strong>IA devis bâtiment</strong> consiste à utiliser un assistant IA (ChatGPT, Claude, Mistral) pour transformer un brief chantier, un échange client ou un CCTP en devis structuré ligne par ligne.</p>
<p>L'IA excelle sur trois points : la décomposition par lots, la rédaction de libellés techniques et la mise en forme selon votre trame. En revanche, elle ne remplace ni vos quantités terrain, ni vos déboursés, ni votre marge. Le pas-à-pas prompts est dans <a href="${LINKS.blogChatgptDevisBtpMethode2026}" class="font-medium text-[var(--accent)] underline hover:no-underline">ChatGPT pour générer un devis BTP</a>.</p>
<ul class="list-disc space-y-2 pl-5">
  <li>Elle structure le devis pour gagner du temps.</li>
  <li>Elle homogénéise le vocabulaire technique et les unités.</li>
  <li>Elle aide à vérifier les oublis avant envoi client.</li>
</ul>`,
    },
    {
      type: 'html',
      title: 'Le problème terrain : pourquoi un devis prend 3 heures sans IA',
      content: `
<p>Sur le terrain, la majorité du temps est absorbée par la reprise de trames, la reformulation des postes et la vérification manuelle. Le risque principal n'est pas seulement la perte de temps : c'est le retard d'envoi et la perte commerciale.</p>
<p>Quand un devis part trop tard, le client signe souvent ailleurs. Accélérer la rédaction sans dégrader la qualité devient donc un levier direct de chiffre d'affaires.</p>`,
    },
    {
      type: 'html',
      title: 'La méthode en 5 étapes pour un devis bâtiment en 15 minutes',
      content: `
<h3 class="font-display text-lg font-semibold text-slate-900">Étape 1 — Briefer le projet en langage naturel (3 min)</h3>
<p>Décrivez le chantier en français courant : surface, prestations, contraintes, délai, contexte client.</p>
<h3 class="font-display mt-6 text-lg font-semibold text-slate-900">Étape 2 — Charger votre trame de devis (2 min)</h3>
<p>Copiez la structure de votre modèle pour que l'IA respecte vos colonnes, vos lots et vos mentions.</p>
<h3 class="font-display mt-6 text-lg font-semibold text-slate-900">Étape 3 — Décomposer poste par poste (5 min)</h3>
<p>Demandez une sortie détaillée avec libellé, unité, quantité et colonnes de prix vides.</p>
<h3 class="font-display mt-6 text-lg font-semibold text-slate-900">Étape 4 — Contrôler les oublis (3 min)</h3>
<p>Faites relire le devis à l'IA pour détecter postes manquants, incohérences et conditions absentes.</p>
<h3 class="font-display mt-6 text-lg font-semibold text-slate-900">Étape 5 — Mettre en forme et exporter (2 min)</h3>
<p>Exportez proprement, intégrez vos prix unitaires, puis validez totaux, conditions et conformité.</p>`,
    },
    {
      type: 'prompts',
      title: "Trois prompts prêts à l'emploi pour vos devis bâtiment",
      content: [
        {
          titre: "Prompt 1 — Devis tous corps d'état (rénovation logement)",
          prompt: `Tu es un assistant chiffrage pour une entreprise de BTP en France, spécialisée en rénovation tous corps d'état.

À partir du brief client ci-dessous, génère un devis structuré en tableau Markdown avec ces colonnes :
Lot · Désignation · Unité · Quantité · Prix unitaire HT (laisse vide) · Total HT (laisse vide).

Décompose en lots normalisés FFB : 1. Dépose / Démolition · 2. Gros œuvre · 3. Second œuvre · 4. Plomberie · 5. Électricité · 6. Finitions.
Ajoute en fin de tableau une ligne "Postes potentiellement oubliés".

Brief client : [coller le brief ici]`,
        },
        {
          titre: 'Prompt 2 — Devis spécialisé électricité (TGBT, courants forts/faibles)',
          prompt: `Tu es un assistant chiffrage pour une entreprise d'électricité bâtiment, certifiée Qualifelec.

Génère un devis structuré conforme à la NF C 15-100 en distinguant courants forts et courants faibles.
Colonnes : Désignation · Référence type · Unité · Quantité · Prix unitaire HT (vide) · Total HT (vide).

Inclus systématiquement : tableau principal, protections différentielles 30 mA, points lumineux, prises 16 A/20 A, mise à la terre, contrôle Consuel.

Projet : [décrire ici en 3-4 phrases]`,
        },
        {
          titre: 'Prompt 3 — Vérification anti-oublis sur un devis existant',
          prompt: `Tu es un contrôleur qualité de devis pour une entreprise de BTP.

Voici le devis à contrôler :
[coller le devis ligne par ligne]

Type de chantier : [ex : rénovation salle de bain 6 m²]

Liste-moi en tableau :
1. Postes probablement oubliés (libellé + raison)
2. Postes incohérents en quantité ou unité
3. Conditions de vente manquantes
4. Mentions légales obligatoires manquantes

Ne réécris pas le devis, signale uniquement les manques.`,
        },
      ],
    },
    {
      type: 'html',
      title: 'Repères de temps — rédaction devis (formation OFC)',
      content: `
<div class="mt-4 overflow-x-auto rounded-xl border border-slate-200">
<table class="min-w-full text-left text-sm text-slate-700">
<thead class="bg-slate-100"><tr><th class="px-3 py-2">Tâche de chiffrage</th><th class="px-3 py-2">Sans IA (ordre de grandeur)</th><th class="px-3 py-2">Avec IA (ordre de grandeur)</th></tr></thead>
<tbody>
<tr class="border-t border-slate-200"><td class="px-3 py-2">Devis rénovation salle de bain</td><td class="px-3 py-2">Demi-journée en routine</td><td class="px-3 py-2">Premier jet structuré en moins d'une heure</td></tr>
<tr class="border-t border-slate-200"><td class="px-3 py-2">Devis tous corps d'état (T3)</td><td class="px-3 py-2">Demi-journée à une journée</td><td class="px-3 py-2">Trame structurée, relecture métier</td></tr>
<tr class="border-t border-slate-200"><td class="px-3 py-2">Devis spécialisé électricité</td><td class="px-3 py-2">Demi-journée en routine</td><td class="px-3 py-2">Moins d'une heure selon complexité</td></tr>
<tr class="border-t border-slate-200"><td class="px-3 py-2">Vérification anti-oublis</td><td class="px-3 py-2">Relecture manuelle longue</td><td class="px-3 py-2">Check-list assistée + validation</td></tr>
<tr class="border-t border-slate-200"><td class="px-3 py-2">Mise en forme finale</td><td class="px-3 py-2">Reformattage manuel</td><td class="px-3 py-2">Trame homogène réutilisable</td></tr>
</tbody>
</table>
</div>
<p class="mt-4">Un premier devis structuré en moins d'une heure, contre une demi-journée en routine — selon la complexité du chantier. Les gains varient selon l'organisation, les outils en place et le niveau de pratique.</p>`,
    },
    {
      type: 'html',
      title: 'Outils recommandés pour le chiffrage IA en BTP',
      content: `
<div class="mt-4 overflow-x-auto rounded-xl border border-slate-200">
<table class="min-w-full text-left text-sm text-slate-700">
<thead class="bg-slate-100"><tr><th class="px-3 py-2">Outil</th><th class="px-3 py-2">Force principale</th><th class="px-3 py-2">Faiblesse</th><th class="px-3 py-2">Tarif</th></tr></thead>
<tbody>
<tr class="border-t border-slate-200"><td class="px-3 py-2 font-medium">ChatGPT Plus</td><td class="px-3 py-2">Vitesse, vocabulaire BTP</td><td class="px-3 py-2">Confidentialité hors UE</td><td class="px-3 py-2">22 €/mois</td></tr>
<tr class="border-t border-slate-200"><td class="px-3 py-2 font-medium">Claude Pro</td><td class="px-3 py-2">Excellente rédaction</td><td class="px-3 py-2">Moins de références produits</td><td class="px-3 py-2">18 €/mois</td></tr>
<tr class="border-t border-slate-200"><td class="px-3 py-2 font-medium">Mistral Le Chat Pro</td><td class="px-3 py-2">Hébergement européen</td><td class="px-3 py-2">Moins polyvalent</td><td class="px-3 py-2">14,99 €/mois</td></tr>
<tr class="border-t border-slate-200"><td class="px-3 py-2 font-medium">NotebookLM</td><td class="px-3 py-2">Synthèse multi-documents</td><td class="px-3 py-2">Pas orienté tableau de devis</td><td class="px-3 py-2">Gratuit</td></tr>
</tbody>
</table>
</div>
<p class="mt-4">Pour démarrer, un seul outil bien maîtrisé suffit : ChatGPT Plus ou Claude Pro.</p>
<p class="mt-2">Pour approfondir selon vos besoins métier, consultez <a href="${LINKS.chatgptArtisans}" class="font-medium text-[var(--accent)] underline hover:no-underline">ChatGPT pour entreprises BTP</a> et <a href="${LINKS.formationConducteurTravaux}" class="font-medium text-[var(--accent)] underline hover:no-underline">IA pour conducteur de travaux</a>.</p>`,
    },
    {
      type: 'html',
      title: 'FAQ',
      content: `
<h3 class="font-display text-lg font-semibold text-slate-900">Quel logiciel permet de créer des devis BTP rapidement avec l'IA ?</h3>
<p class="mt-2">Aucun logiciel unique ne remplace à lui seul votre outil de devis : on combine le logiciel métier habituel avec un assistant IA généraliste (ChatGPT, Claude) pour le métré, la rédaction des libellés et la vérification. L'IA prépare la trame ; le logiciel conserve bibliothèque de prix, totaux, suivi commercial et facturation.</p>
<div class="mt-4 overflow-x-auto rounded-xl border border-slate-200">
<table class="min-w-full text-left text-sm text-slate-700">
<thead class="bg-slate-100"><tr><th class="px-3 py-2">Outil</th><th class="px-3 py-2">Usage dans le devis</th><th class="px-3 py-2">Point de vigilance</th></tr></thead>
<tbody>
<tr class="border-t border-slate-200"><td class="px-3 py-2 font-medium">Logiciel de devis BTP (Batigest, Codial, Mediabat, etc.)</td><td class="px-3 py-2">Bibliothèque de prix, totaux, export client, suivi commercial et facturation</td><td class="px-3 py-2">Reste le référentiel chiffré de l'entreprise ; ne pas le remplacer par un chat IA</td></tr>
<tr class="border-t border-slate-200"><td class="px-3 py-2 font-medium">ChatGPT</td><td class="px-3 py-2">Trame de postes, libellés techniques, variantes, checklist anti-oublis</td><td class="px-3 py-2">Laisser les colonnes de prix vides ; relecture métier obligatoire</td></tr>
<tr class="border-t border-slate-200"><td class="px-3 py-2 font-medium">Claude</td><td class="px-3 py-2">Même usage : structuration, rédaction longue, contrôle de cohérence</td><td class="px-3 py-2">Idem : pas de PU inventés ; valider quantités et références</td></tr>
<tr class="border-t border-slate-200"><td class="px-3 py-2 font-medium">Tableur (Excel / Sheets)</td><td class="px-3 py-2">Métré intermédiaire, imports de lignes avant bascule dans le logiciel</td><td class="px-3 py-2">Risque d'erreurs de formules ; contrôler unités et totaux</td></tr>
</tbody>
</table>
</div>
<h3 class="font-display mt-8 text-lg font-semibold text-slate-900">L'IA peut-elle chiffrer un devis toute seule ?</h3>
<p class="mt-2">Non. Elle structure le devis — lots, libellés, propositions de quantités, points à vérifier — mais le prix reste celui de l'entreprise. Vous saisissez vos prix unitaires et votre marge dans votre logiciel avant envoi client.</p>
<p class="mt-2">Demander à l'IA de « inventer » des PU expose à des écarts et à des engagements non maîtrisés. Le bon réflexe : colonnes de prix vides + grille tarifaire interne.</p>
<h3 class="font-display mt-8 text-lg font-semibold text-slate-900">Comment structurer un devis avec ChatGPT ?</h3>
<p class="mt-2">Briefer le chantier en français courant, coller votre trame (colonnes et lots), demander une décomposition poste par poste avec prix vides, puis faire une passe anti-oublis avant export.</p>
<p class="mt-2">Ensuite, reportez les lignes dans votre logiciel de devis, renseignez vos PU, vérifiez TVA et conditions, et validez. Les 5 étapes et les prompts prêts à l'emploi sont plus haut dans cet article.</p>`,
    },
    {
      type: 'html',
      title: "Se former à l'IA devis bâtiment avec organisme de formation Laure Olivié",
      content: `
<p>Le module chiffrage est intégré à la formation IA pour les pros du BTP de 4 heures : méthode en 5 étapes, prompts prêts à l'emploi, vérification anti-oubli et intégration à vos outils.</p>
<p>Sessions exclusivement en présentiel. Sessions collectives au 61 rue de Lyon, 75012 Paris ; intra dans vos locaux en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux. Financement possible via Constructys selon barèmes en vigueur.</p>
<p>Références : FFB Grand Paris, FFB Île-de-France, CSFE, Le Moniteur Formations — ${formatProsFormesEtNoteQualiopi()}</p>
<p class="mt-4">Pour aller plus loin : <a href="${LINKS.formations}" class="font-medium text-[var(--accent)] underline hover:no-underline">catalogue des formations IA appliquées au bâtiment</a>, <a href="${LINKS.financement}" class="font-medium text-[var(--accent)] underline hover:no-underline">financement Constructys formation IA appliquée au bâtiment</a>, ou <a href="${LINKS.prendreRdv}" class="font-medium text-[var(--accent)] underline hover:no-underline">diagnostic IA BTP gratuit</a>.</p>`,
    },
    {
      type: 'html',
      content: `
<p class="text-sm text-slate-600">Laure Olivié — Formatrice IA pour les pros du BTP, organisme de formation Laure Olivié<br/>
Organisme certifié Qualiopi · SIREN 905 244 281 · RCS Paris 905 244 281 · NDA 11788515078<br/>
<a href="mailto:contact@laureolivie.fr" class="text-[var(--accent)] underline">contact@laureolivie.fr</a> · www.laureolivie.fr</p>
<p class="mt-4"><a href="/prendre-rdv">Prendre RDV</a></p>`,
    },
  ],
};
