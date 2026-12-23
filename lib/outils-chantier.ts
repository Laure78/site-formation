// Données et logique des outils MCP « Conducteur de travaux augmenté » — organisme de formation Laure Olivié
// Outils en lecture seule : aucune donnée n'est stockée, aucun appel externe.

const norm = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

// ---------------------------------------------------------------- Glossaire
export const GLOSSAIRE: Record<string, { nom: string; definition: string }> = {
  dce: { nom: "DCE — Dossier de consultation des entreprises", definition: "Ensemble des pièces remises aux entreprises pour qu'elles répondent à un appel d'offres : RC, AE, CCAP, CCTP, DPGF ou BPU/DQE, plans." },
  rc: { nom: "RC — Règlement de la consultation", definition: "Document qui fixe les règles de l'appel d'offres : date limite, pièces à fournir, critères de jugement des offres, variantes autorisées ou non." },
  ae: { nom: "AE — Acte d'engagement", definition: "Pièce signée par l'entreprise dans laquelle elle s'engage sur son prix et son délai. Une fois signé par l'acheteur, il forme le marché." },
  ccap: { nom: "CCAP — Cahier des clauses administratives particulières", definition: "Clauses administratives et financières propres au marché : délais, pénalités de retard, avances, retenue de garantie, modalités de paiement et de réception." },
  cctp: { nom: "CCTP — Cahier des clauses techniques particulières", definition: "Description technique des ouvrages à réaliser : matériaux, mise en œuvre, performances attendues, normes et DTU applicables." },
  ccag: { nom: "CCAG Travaux — Cahier des clauses administratives générales", definition: "Clauses types applicables aux marchés publics de travaux lorsqu'il y est fait référence. Le CCAP précise ou déroge à certaines de ses règles." },
  dpgf: { nom: "DPGF — Décomposition du prix global et forfaitaire", definition: "Tableau qui détaille un prix forfaitaire poste par poste. Les quantités sont indicatives : le prix global reste ferme." },
  bpu: { nom: "BPU — Bordereau des prix unitaires", definition: "Liste des prix unitaires de chaque ouvrage. Le montant payé dépend des quantités réellement exécutées." },
  dqe: { nom: "DQE — Détail quantitatif estimatif", definition: "Tableau qui applique les prix du BPU à des quantités estimées pour comparer les offres." },
  dtu: { nom: "DTU — Document technique unifié", definition: "Règles de l'art pour la mise en œuvre d'un type d'ouvrage (ex. DTU 43.1 étanchéité des toitures-terrasses). Ce sont des normes NF publiées par l'AFNOR." },
  moa: { nom: "MOA — Maître d'ouvrage", definition: "Le client, pour le compte duquel l'ouvrage est construit et qui le paie." },
  moe: { nom: "MOE — Maître d'œuvre", definition: "Professionnel chargé par le maître d'ouvrage de concevoir le projet et/ou de diriger et contrôler les travaux." },
  opc: { nom: "OPC — Ordonnancement, pilotage et coordination", definition: "Mission qui organise l'enchaînement des interventions des différents lots et suit le planning général du chantier." },
  os: { nom: "OS — Ordre de service", definition: "Décision écrite du maître d'œuvre ou du maître d'ouvrage notifiée à l'entreprise : démarrage des travaux, modification, arrêt, etc." },
  dt: { nom: "DT — Déclaration de projet de travaux", definition: "Déclaration faite par le responsable du projet auprès des exploitants de réseaux avant des travaux à proximité de réseaux." },
  dict: { nom: "DICT — Déclaration d'intention de commencement de travaux", definition: "Déclaration faite par l'entreprise qui exécute les travaux auprès des exploitants de réseaux (gaz, électricité, eau…) avant de démarrer." },
  ppsps: { nom: "PPSPS — Plan particulier de sécurité et de protection de la santé", definition: "Document de l'entreprise qui décrit, pour son chantier, l'organisation, les modes opératoires, les risques et les mesures de prévention. Il est remis au coordonnateur SPS." },
  pgc: { nom: "PGCSPS — Plan général de coordination", definition: "Document du coordonnateur SPS qui fixe les règles communes de sécurité du chantier, sur lequel s'appuient les PPSPS des entreprises." },
  csps: { nom: "CSPS — Coordonnateur sécurité et protection de la santé", definition: "Personne désignée par le maître d'ouvrage pour prévenir les risques liés à la présence simultanée de plusieurs entreprises sur le chantier." },
  opr: { nom: "OPR — Opérations préalables à la réception", definition: "Visite contradictoire avant la réception qui sert à constater les ouvrages exécutés et à lister les défauts ou travaux restant à faire." },
  reception: { nom: "Réception des travaux", definition: "Acte par lequel le maître d'ouvrage accepte l'ouvrage, avec ou sans réserves. Elle fait partir les garanties (parfait achèvement, biennale, décennale)." },
  reserves: { nom: "Réserves", definition: "Défauts ou non-conformités notés à la réception. L'entreprise doit les reprendre ; leur levée est constatée par écrit." },
  gpa: { nom: "GPA — Garantie de parfait achèvement", definition: "Garantie d'un an à compter de la réception : l'entreprise répare les désordres signalés à la réception ou pendant l'année qui suit." },
  doe: { nom: "DOE — Dossier des ouvrages exécutés", definition: "Dossier remis en fin de chantier : plans conformes à l'exécution, fiches techniques et PV des matériaux, notices d'entretien, attestations." },
  diuo: { nom: "DIUO — Dossier d'intervention ultérieure sur l'ouvrage", definition: "Dossier établi par le coordonnateur SPS pour faciliter et sécuriser les futurs travaux d'entretien ou de maintenance sur l'ouvrage." },
  dgd: { nom: "DGD — Décompte général et définitif", definition: "Arrêté final des sommes dues à l'entreprise au titre du marché, après le décompte final. Une fois devenu définitif, il est difficile à contester." },
  situation: { nom: "Situation de travaux", definition: "Relevé périodique (souvent mensuel) des travaux réalisés, qui sert de base aux acomptes versés à l'entreprise." },
  avenant: { nom: "Avenant", definition: "Accord écrit signé par les deux parties qui modifie le marché initial (prix, délai, contenu des travaux)." },
  retenue: { nom: "Retenue de garantie", definition: "Somme retenue sur les paiements (5 % maximum) pour garantir la levée des réserves. Elle peut être remplacée par une caution bancaire." },
  penalites: { nom: "Pénalités de retard", definition: "Sommes déduites des paiements de l'entreprise en cas de dépassement du délai contractuel, selon le montant prévu au CCAP." },
};

const ALIAS: Record<string, string> = {
  'dossier de consultation': 'dce', 'reglement de consultation': 'rc', "acte d engagement": 'ae',
  'cahier des clauses administratives particulieres': 'ccap', 'cahier des clauses techniques particulieres': 'cctp',
  'ccag travaux': 'ccag', "maitre d ouvrage": 'moa', "maitre d oeuvre": 'moe', 'ordre de service': 'os',
  pgcsps: 'pgc', 'coordonnateur sps': 'csps', sps: 'csps', 'dossier des ouvrages executes': 'doe',
  'decompte general et definitif': 'dgd', 'garantie de parfait achevement': 'gpa', 'levee des reserves': 'reserves',
  reserve: 'reserves', penalite: 'penalites', 'penalites de retard': 'penalites', 'retenue de garantie': 'retenue',
  'situation de travaux': 'situation', 'parfait achevement': 'gpa',
};

export function glossaire(terme: string): string {
  const t = norm(terme);
  const cle = GLOSSAIRE[t.replace(/ /g, '')]
    ? t.replace(/ /g, '')
    : ALIAS[t] ?? Object.keys(GLOSSAIRE).find((k) => norm(GLOSSAIRE[k].nom).includes(t));
  if (!cle) {
    return `Terme « ${terme} » absent du glossaire. Termes disponibles : ${Object.keys(GLOSSAIRE).map((k) => k.toUpperCase()).join(', ')}.`;
  }
  const g = GLOSSAIRE[cle];
  return `${g.nom}\n\n${g.definition}\n\nDéfinition simplifiée : se référer aux textes officiels et aux pièces du marché, qui font foi.`;
}

// ---------------------------------------------------------------- Listes de contrôle
export const CHECKLISTS: Record<string, { titre: string; points: string[] }> = {
  demarrage_chantier: { titre: 'Démarrage de chantier', points: [
    'Ordre de service de démarrage reçu et date notée',
    'Marché, CCAP, CCTP, plans d\'exécution à jour disponibles',
    'DICT envoyées et réponses des exploitants de réseaux reçues',
    'PGCSPS reçu, PPSPS établi et transmis au coordonnateur SPS',
    'Inspection commune avec le coordonnateur SPS réalisée si requise',
    'Autorisations de voirie / d\'occupation du domaine public obtenues',
    'Installation de chantier et base vie prévues (PIC)',
    'Planning d\'exécution validé et diffusé',
    'Sous-traitants déclarés et agréés (DC4 en marché public)',
    'Attestations d\'assurance (RC, décennale) à jour',
    'Accueil sécurité des compagnons organisé',
  ] },
  compte_rendu: { titre: "Contenu d'un compte rendu de chantier", points: [
    'Date, numéro du CR, lieu, objet de la réunion',
    'Présents, absents, excusés, diffusion',
    'Avancement par lot et écart avec le planning',
    'Décisions prises',
    'Actions : qui, quoi, pour quand',
    'Points sécurité et environnement',
    'Documents attendus (plans, fiches techniques, échantillons)',
    'Date de la prochaine réunion',
    'Mention de délai pour faire des observations sur le CR',
  ] },
  doe: { titre: 'Dossier des ouvrages exécutés (DOE)', points: [
    "Plans conformes à l'exécution par lot",
    'Fiches techniques et avis techniques des produits posés',
    "PV d'essais et de contrôles (étanchéité, réseaux, électricité…)",
    "Notices de fonctionnement et d'entretien",
    'Garanties fabricants',
    'Attestations et certificats (Consuel, classement au feu…)',
    'Liste des sous-traitants et fournisseurs',
    'Format et nombre d\'exemplaires demandés par le CCAP',
  ] },
  reception_opr: { titre: 'Préparation des OPR et de la réception', points: [
    "Demande de réception adressée par écrit au maître d'œuvre / maître d'ouvrage",
    'Date des OPR fixée et participants convoqués',
    'Autocontrôle réalisé lot par lot avant la visite',
    'Essais et mises en service effectués, PV disponibles',
    'Nettoyage et repli des installations prévus',
    'Tableau des réserves prêt (localisation, description, lot, délai)',
    'DOE remis ou planifié selon le CCAP',
  ] },
  levee_reserves: { titre: 'Levée des réserves', points: [
    'Chaque réserve a un responsable et une date de reprise',
    'Reprise réalisée et photographiée',
    'Constat contradictoire de levée signé',
    'PV de levée partielle ou totale établi',
    'Demande de restitution de la retenue de garantie ou de mainlevée de caution',
  ] },
  ppsps: { titre: "Rubriques usuelles d'un PPSPS (à vérifier selon le Code du travail et le PGCSPS)", points: [
    'Renseignements généraux : entreprise, chantier, effectifs, horaires, responsable',
    'Sous-traitants et travailleurs indépendants intervenant',
    'Organisation des secours, premiers secours, consignes d\'urgence',
    'Hygiène et conditions de vie : base vie, sanitaires, vestiaires, réfectoire',
    'Mesures de coordination prévues par le PGCSPS',
    'Analyse des risques par phase de travaux et modes opératoires',
    'Mesures de prévention collectives puis individuelles',
    'Matériels, engins et habilitations / autorisations de conduite',
    "Risques liés à la coactivité et à l'environnement du chantier",
  ] },
  constat_retard: { titre: "Avant d'envoyer un constat ou un courrier de retard", points: [
    'Délai contractuel et date de démarrage (OS) vérifiés',
    'Clause de prolongation et de pénalités du CCAP relue',
    'Chronologie factuelle et datée des événements',
    'Preuves : CR de chantier, photos, échanges écrits, relevés météo',
    "Cause du retard qualifiée (fait du maître d'ouvrage, d'un autre lot, intempéries, force majeure)",
    'Forme et délai de notification prévus par le marché respectés',
    'Relecture par la direction ou un conseil avant envoi',
  ] },
};

export function checklist(type: string): string {
  const c = CHECKLISTS[type];
  if (!c) return `Liste inconnue. Disponibles : ${Object.keys(CHECKLISTS).join(', ')}.`;
  return `${c.titre}\n\n${c.points.map((p) => `☐ ${p}`).join('\n')}\n\nListe indicative : à adapter au marché et à la réglementation applicable.`;
}

// ---------------------------------------------------------------- Trames de documents
export const TRAMES: Record<string, { titre: string; trame: string }> = {
  compte_rendu: { titre: 'Trame de compte rendu de chantier', trame:
`COMPTE RENDU DE CHANTIER N° [..]
Chantier : [nom, adresse] — Réunion du [date] à [heure]
Rédacteur : [nom]

1. PRÉSENTS / ABSENTS / DIFFUSION
| Société | Lot | Nom | Présent | Diffusion |

2. AVANCEMENT
| Lot | Travaux réalisés | Écart planning |

3. DÉCISIONS
- [décision]

4. ACTIONS
| N° | Action | Responsable | Échéance | État |

5. SÉCURITÉ / ENVIRONNEMENT
- [observations]

6. DOCUMENTS ATTENDUS
| Document | Émetteur | Date attendue |

Prochaine réunion : [date, heure]
Sans observation écrite sous [x] jours, le présent compte rendu est réputé accepté.` },
  constat_retard: { titre: 'Trame de constat de retard', trame:
`CONSTAT DE RETARD — Chantier [nom] — Lot [..]
Marché n° [..] du [date] — Délai contractuel : [..] à compter de l'OS du [date]

1. Faits constatés (datés)
| Date | Événement | Preuve (CR, photo, courrier) |

2. Incidence sur le planning
- Tâches impactées : [..]
- Décalage estimé : [..] jours [calendaires / ouvrés]

3. Cause du retard
[fait du maître d'ouvrage / autre lot / intempéries / autre — à qualifier]

4. Références contractuelles
[articles du CCAP / CCAG à vérifier]

5. Demande / mesures proposées
[prolongation de délai, mesures de rattrapage]

Fait à [lieu], le [date] — Signature
Projet à faire valider avant envoi.` },
  tableau_reserves: { titre: 'Trame de tableau de suivi des réserves', trame:
`SUIVI DES RÉSERVES — Chantier [nom] — Réception du [date]
| N° | Localisation | Description | Lot / Entreprise | Délai de reprise | Date de reprise | Levée constatée le | Visa |` },
  pv_levee_reserves: { titre: 'Trame de PV de levée de réserves', trame:
`PROCÈS-VERBAL DE LEVÉE DE RÉSERVES [PARTIELLE / TOTALE]
Chantier : [nom] — Marché n° [..] — Lot : [..]
Réception prononcée le [date] avec réserves listées au PV du [date]

Après visite contradictoire du [date], en présence de : [noms, qualités]
Les réserves suivantes sont levées : [n°]
Réserves restant à lever : [n° — délai]

Fait à [lieu], le [date]
Le maître d'ouvrage — Le maître d'œuvre — L'entreprise` },
};

export function trame(type: string): string {
  const t = TRAMES[type];
  if (!t) return `Trame inconnue. Disponibles : ${Object.keys(TRAMES).join(', ')}.`;
  return `${t.titre}\n\n${t.trame}`;
}

// ---------------------------------------------------------------- Calcul de délais
function paques(annee: number): Date {
  const a = annee % 19; const b = Math.floor(annee / 100); const c = annee % 100; const d = Math.floor(b / 4); const e = b % 4;
  const f = Math.floor((b + 8) / 25); const g = Math.floor((b - f + 1) / 3); const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4); const k = c % 4; const l = (32 + 2 * e + 2 * i - h - k) % 7; const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mois = Math.floor((h + l - 7 * m + 114) / 31); const jour = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(annee, mois - 1, jour));
}
const iso = (d: Date) => d.toISOString().slice(0, 10);
const ajout = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

export function joursFeries(annee: number): Set<string> {
  const p = paques(annee);
  return new Set([
    `${annee}-01-01`, `${annee}-05-01`, `${annee}-05-08`, `${annee}-07-14`,
    `${annee}-08-15`, `${annee}-11-01`, `${annee}-11-11`, `${annee}-12-25`,
    iso(ajout(p, 1)), iso(ajout(p, 39)), iso(ajout(p, 50)),
  ]);
}
const ferie = (d: Date) => joursFeries(d.getUTCFullYear()).has(iso(d));

export type Unite = 'calendaires' | 'ouvres' | 'ouvrables';
function compte(d: Date, unite: Unite): boolean {
  if (unite === 'calendaires') return true;
  const j = d.getUTCDay();
  if (j === 0) return false;
  if (unite === 'ouvres' && j === 6) return false;
  return !ferie(d);
}
export function parseDate(s: string): Date {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new Error(`Date invalide « ${s} » : format attendu AAAA-MM-JJ.`);
  const d = new Date(`${s}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || iso(d) !== s) throw new Error(`Date invalide « ${s} ».`);
  return d;
}
const fr = (d: Date) => d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const LIB: Record<Unite, string> = { calendaires: 'jours calendaires', ouvres: 'jours ouvrés (lundi-vendredi hors fériés)', ouvrables: 'jours ouvrables (lundi-samedi hors fériés)' };

export function dateFin(debut: string, duree: number, unite: Unite): string {
  if (!Number.isInteger(duree) || duree < 1 || duree > 3650) throw new Error('La durée doit être un entier entre 1 et 3650.');
  let d = parseDate(debut); let n = 0;
  while (n < duree) { d = ajout(d, 1); if (compte(d, unite)) n++; }
  return `Point de départ : ${fr(parseDate(debut))}
Durée : ${duree} ${LIB[unite]}
Dernier jour du délai : ${fr(d)} (${iso(d)})

Convention : le décompte commence le lendemain du point de départ ; jours fériés nationaux de France métropolitaine (hors Alsace-Moselle). Vérifier les règles de décompte et de report prévues par le marché (CCAP, CCAG) avant tout usage contractuel.`;
}

export function compterJours(debut: string, fin: string, unite: Unite): string {
  const a = parseDate(debut); const b = parseDate(fin);
  if (b < a) throw new Error('La date de fin doit être postérieure ou égale à la date de début.');
  if ((b.getTime() - a.getTime()) / 86400000 > 3650) throw new Error('Écart limité à 10 ans.');
  let n = 0;
  for (let d = ajout(a, 1); d <= b; d = ajout(d, 1)) if (compte(d, unite)) n++;
  return `Du ${fr(a)} au ${fr(b)} : ${n} ${LIB[unite]}.

Convention : le jour de début est exclu et le jour de fin inclus ; jours fériés nationaux de France métropolitaine (hors Alsace-Moselle). À vérifier selon les règles du marché.`;
}

// ---------------------------------------------------------------- Catalogue
export function catalogue(): string {
  return `Formations IA pour les professionnels du BTP — organisme de formation Laure Olivié (organisme certifié Qualiopi)
Présentiel en Île-de-France, en intra-entreprise ou en sessions collectives.

Trois niveaux pour monter en compétences :
• Débutant — 4 h
• Avancé — 7 h
• Approfondi — 14 h
Le contenu détaillé de chaque niveau figure sur le catalogue en ligne.

Prise en charge OPCO (Atlas, Constructys, OPCO EP) selon éligibilité.
Tarifs et programmes à jour : https://www.laureolivie.fr/formations
Contact : contact@laureolivie.fr · 06 95 66 18 18`;
}