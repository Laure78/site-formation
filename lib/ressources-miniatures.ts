/**
 * Miniatures guides / tutos — visuels carte hub `/ressources`.
 * Fichiers : `public/images/ressources/miniatures/*.jpg`
 * Alts : description factuelle + 1 mot-clé contextuel, ≤ 125 car. (SEO/GEO).
 */
import { PHOTOS } from '@/lib/photos';

export type RessourceMiniature = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Ajustement carte hub — défaut `cover`. */
  objectFit?: 'cover' | 'contain';
  objectPosition?: string;
};

const BASE = '/images/ressources/miniatures';

export const RESSOURCES_MINIATURES = {
  prompts50: {
    src: `${BASE}/miniature-50-prompts-btp.jpg`,
    alt: 'Professionnel BTP au bureau avec classeur prompts — ChatGPT BTP, 50 prompts métier gratuits',
    width: 1200,
    height: 900,
  },
  charteIaPmeBatiment: {
    src: '/images/ressources/miniatures/charte-ia-pme-batiment-cover.jpg',
    alt: 'Couverture modèle charte IA PME bâtiment — encadrement des usages IA au bureau et sur chantier',
    width: 1191,
    height: 1684,
  },
  guideRepondreAo: {
    src: `${BASE}/miniature-guide-repondre-ao-btp.jpg`,
    alt: 'Guide : répondre à un appel d’offres BTP avec l’IA — méthode AO formation BTP',
    width: 1024,
    height: 768,
  },
  /** Hub `/ressources` — carte outil veille AO (CPV 45 + CPV 71 / MOE). */
  appelsOffresBtpMoe: {
    src: `${BASE}/miniature-appels-offres-btp-moe.jpg`,
    alt: 'Veille appels d’offres BTP et maîtrise d’œuvre — marchés publics IDF, outil gratuit',
    width: 1024,
    height: 1024,
  },
  guideClaude: {
    src: `${BASE}/miniature-guide-claude-btp.jpg`,
    alt: 'Guide Claude BTP — Projets, Skills et connecteurs, formation IA pour le BTP',
    width: 1024,
    height: 576,
  },
  /** Hub `#guides-pdf` — guide conducteur V9 Claude. */
  guideClaudeBtpConducteur: {
    src: `${BASE}/miniature-guide-claude-btp-conducteur.jpg`,
    alt: 'Conducteur de travaux au bureau de chantier avec ordinateur et plans — guide Claude BTP PDF gratuit',
    width: 1280,
    height: 720,
  },
  /** Hub `#guides-pdf` — guide ChatGPT V9 (maquette couverture 3D, alignée landing `/ressources/guide-chatgpt-btp`). */
  guideChatgptBtpConducteur: {
    src: PHOTOS.guideChatgptBtpMockupHero2026.src,
    alt: PHOTOS.guideChatgptBtpMockupHero2026.alt,
    width: PHOTOS.guideChatgptBtpMockupHero2026.width,
    height: PHOTOS.guideChatgptBtpMockupHero2026.height,
    objectFit: 'contain',
    objectPosition: 'center',
  },
  /** Hub `#guides-pdf` — guide IA BTP transversal (couverture PDF). */
  guideIaBtp: {
    src: '/guides/guide-ia-btp-couverture.webp',
    alt: "Couverture du guide L'intelligence artificielle dans le BTP — 31 prompts ChatGPT et Claude",
    width: 600,
    height: 849,
    objectFit: 'contain',
    objectPosition: 'center',
  },
  skillsClaudeBtp: {
    src: `${BASE}/miniature-skills-claude-btp.jpg`,
    alt: 'Tuto offert Skills Claude BTP — créer ses assistants métier, PDF gratuit formation IA bâtiment',
    width: 1024,
    height: 1024,
  },
  skillsChatgptBtp: {
    src: '/images/tutoriel-skills-chatgpt-btp-laure-olivie.webp',
    alt: 'Tuto offert Skills ChatGPT BTP — créer ses assistants métier, PDF gratuit formation IA bâtiment',
    width: 1024,
    height: 1024,
  },
  guideChargeAffaires: {
    src: `${BASE}/miniature-guide-charge-affaires.jpg`,
    alt: 'Chargé d’affaires BTP devant écran et plans — guide IA DCE mémoire technique ChatGPT BTP',
    width: 1200,
    height: 675,
  },
  guideChefChantier: {
    src: `${BASE}/miniature-guide-chef-chantier.jpg`,
    alt: 'Chef de chantier casque blanc bras croisés — guide IA terrain skills Claude formation BTP',
    width: 1200,
    height: 675,
  },
  guideConducteurTravaux: {
    src: `${BASE}/miniature-guide-conducteur-travaux.jpg`,
    alt: 'Conducteur de travaux casque et gilet, tablette et plans — guide IA chantier BTP',
    width: 1024,
    height: 1024,
  },
  guideDirigeant: {
    src: `${BASE}/miniature-guide-dirigeant-btp.jpg`,
    alt: 'Dirigeant BTP en costume au bureau vue chantier — guide IA pilotage PME Île-de-France',
    width: 1200,
    height: 675,
  },
  guideRh: {
    src: `${BASE}/miniature-guide-rh-btp.jpg`,
    alt: 'Guide des RH du BTP — professionnelle au bureau avec CV et laptop, formation IA BTP',
    width: 1024,
    height: 1024,
  },
  guideAssistantsTravaux: {
    src: `${BASE}/miniature-guide-assistants-travaux.jpg`,
    alt: 'Laure Olivié, Le Guide des Assistants Travaux — Claude Skills formation IA BTP',
    width: 1024,
    height: 576,
  },
  guideMoeIa: {
    src: `${BASE}/miniature-guide-moe-ia.jpg`,
    alt: 'Guide Maître d’Œuvre × IA — 12 missions à confier à Claude, formation IA BTP',
    width: 1024,
    height: 576,
  },

  nfP03001: {
    src: `${BASE}/miniature-nf-p-03-001.jpg`,
    alt: 'Schéma NF P 03-001 marchés privés de travaux — cadre admin BTP formation IA chantier',
    width: 959,
    height: 1200,
  },
  tutoAnalyseCcap: {
    src: `${BASE}/miniature-tuto-skill-analyse-ccap-ofc.jpg`,
    alt: 'Créer un skill Analyse CCAP — tuto offert PDF gratuit, formation IA pour le BTP',
    width: 1024,
    height: 1024,
  },
  tutoAnalyseCctp: {
    src: `${BASE}/miniature-tuto-analyse-cctp.jpg`,
    alt: 'Créer un skill Analyse CCTP — tuto offert PDF gratuit, formation IA pour le BTP',
    width: 1024,
    height: 1024,
  },
  memoireReclamation: {
    src: `${BASE}/miniature-memoire-reclamation.jpg`,
    alt: 'Créer un skill Mémoire de réclamation — tuto offert PDF gratuit, formation IA BTP',
    width: 1024,
    height: 1024,
  },
  tutoRecouvrementRg: {
    src: `${BASE}/miniature-tuto-skill-recouvrement-rg.jpg`,
    alt: 'Créer un skill recouvrement et RG — tuto offert Word gratuit, formation IA BTP',
    width: 1024,
    height: 1024,
  },
  tutoDiuo: {
    src: `${BASE}/miniature-tuto-skill-diuo-ofc.jpg`,
    alt: 'Tuto offert — Créer ton skill Prépa DIUO avec l’IA, Laure Olivié, formation BTP',
    width: 1024,
    height: 1024,
  },
  tutoPpsps: {
    src: `${BASE}/miniature-tuto-ppsps.jpg`,
    alt: 'Créer un skill PPSPS — tuto offert PDF gratuit, formation IA pour le BTP',
    width: 1024,
    height: 1024,
  },
  tutoLivretIntegration: {
    src: `${BASE}/miniature-tuto-livret-integration.jpg`,
    alt: 'Créer un skill livret d’intégration — tuto offert PDF gratuit, formation IA BTP',
    width: 1024,
    height: 1024,
  },
  tutoSkillPic: {
    src: `${BASE}/miniature-tuto-skill-pic.jpg`,
    alt: 'Créer un skill Claude PIC — tuto offert PDF gratuit, formation IA pour le BTP',
    width: 1024,
    height: 1024,
  },
  tutoPlanning: {
    src: `${BASE}/miniature-tuto-skill-planning-ofc.jpg`,
    alt: 'Créer un skill planning chantier — tuto offert PDF gratuit, formation IA BTP',
    width: 1024,
    height: 1024,
  },
  tutoDc4: {
    src: `${BASE}/miniature-tuto-skill-dc4-ofc.jpg`,
    alt: 'Tuto offert skill DC4 déclaration de sous-traitance — PDF gratuit, formation IA BTP',
    width: 1024,
    height: 1024,
  },
  tutoSoged: {
    src: `${BASE}/miniature-tuto-skill-soged-ofc.jpg`,
    alt: 'Créer un skill SOGED déchets chantier — tuto offert PDF gratuit, formation IA BTP',
    width: 1024,
    height: 1024,
  },
  tutoRdvClient: {
    src: `${BASE}/miniature-tuto-skill-rdv-client-ofc.jpg`,
    alt: 'Créer un skill préparation RDV client — tuto offert PDF gratuit, formation IA BTP',
    width: 1024,
    height: 1024,
  },
  tutoOs: {
    src: `${BASE}/miniature-tuto-skill-os-ofc.jpg`,
    alt: 'Créer un skill ordre de service — tuto offert PDF gratuit, formation IA BTP',
    width: 1024,
    height: 1024,
  },
  tutoSkillMetreExcel: {
    src: `${BASE}/miniature-tuto-skill-metre-excel.jpg`,
    alt: 'Créer un skill métré Excel — tuto offert PDF gratuit, formation IA pour le BTP',
    width: 1024,
    height: 1024,
  },
  tutoSkillChiffrageDevis: {
    src: `${BASE}/miniature-tuto-skill-chiffrage-devis.jpg`,
    alt: 'Créer un skill chiffrage de devis BTP — tuto offert PDF gratuit, formation IA pour le BTP',
    width: 1024,
    height: 1024,
  },
} as const satisfies Record<string, RessourceMiniature>;
