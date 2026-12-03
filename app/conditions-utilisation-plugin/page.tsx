import Link from 'next/link';
import { OFC_IDENTITE, QUALIOPI_CONTACTS } from '@/lib/qualiopi-info';
import {
  MARQUE_COMMERCIALE,
  MENTION_MARQUE_EXPLOITANTE,
  ORGANISME_FORMATION_QUALIOPI,
} from '@/lib/marque-identite';
import { createPageMetadata } from '@/lib/seo';
import { LINKS } from '@/lib/internal-links';
import { siteIdentifiantsOrganismeLine } from '@/lib/site-config';

export const revalidate = 3600;
export const metadata = createPageMetadata({
  title: 'Conditions d\'utilisation du plugin ChatGPT | Laure Olivié',
  description:
    "Conditions du plugin Conducteur de travaux augmenté (OFC) : outils MCP en lecture seule, validation humaine des livrables et limites de responsabilité.",
  path: '/conditions-utilisation-plugin',
  keywords: [
    'plugin ChatGPT BTP',
    'conditions utilisation plugin',
    'Conducteur de travaux augmenté',
  ],
});

export default function ConditionsUtilisationPluginPage() {
  return (
    <div className="ofc-page-article ofc-editorial">
      <h1 className="font-display text-2xl font-bold text-slate-900 md:text-[1.75rem]">
        Conditions d&apos;utilisation du plugin « Conducteur de travaux augmenté »
      </h1>
      <p className="mt-2 font-medium text-[var(--accent)]">Mis à jour le : 1er décembre 2026</p>

      <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
        <p>
          <strong className="text-slate-900">En bref.</strong> Le plugin « Conducteur de travaux
          augmenté » est édité par {ORGANISME_FORMATION_QUALIOPI} ({MARQUE_COMMERCIALE}).{' '}
          {MENTION_MARQUE_EXPLOITANTE} Il propose des compétences et des outils d&apos;aide à la
          rédaction pour le pilotage de chantier BTP ; tout livrable doit être relu et validé par un
          professionnel avant diffusion.
        </p>
      </div>

      <article className="mt-12 space-y-12 text-slate-600">
        <section>
          <h2 className="font-display text-xl font-bold text-slate-900">1. Éditeur</h2>
          <p className="mt-4 font-semibold text-slate-900">{ORGANISME_FORMATION_QUALIOPI}</p>
          <p className="mt-2">Marque : {MARQUE_COMMERCIALE}</p>
          <p className="mt-2">{QUALIOPI_CONTACTS.adresse}</p>
          <p className="mt-2">{siteIdentifiantsOrganismeLine()}</p>
          <p className="mt-2">
            Contact :{' '}
            <a href="mailto:contact@laureolivie.fr" className="text-[var(--accent)] hover:underline">
              contact@laureolivie.fr
            </a>
          </p>
          <p className="mt-2">Représentant légal : Laure OLIVIÉ</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-slate-900">2. Objet du plugin</h2>
          <p className="mt-4">
            Le plugin « Conducteur de travaux augmenté » (ci-après le « Plugin ») est une extension
            pour l&apos;interface ChatGPT d&apos;OpenAI. Il vise les professionnels du bâtiment et
            des travaux publics : comptes rendus de chantier, analyse de pièces contractuelles (DCE,
            CCTP, CCAP), planning, retards, réserves, DOE, PPSPS, ainsi que des outils de référence
            (glossaire, listes de contrôle, trames, calcul de délais).
          </p>
          <p className="mt-4">
            Le Plugin ne remplace ni un conducteur de travaux, ni un bureau d&apos;études, ni un
            conseil juridique. Il ne constitue pas un logiciel de gestion de chantier et ne se
            substitue pas aux pièces contractuelles, aux normes, DTU ou textes réglementaires
            applicables.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-slate-900">3. Conditions d&apos;accès</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>
              L&apos;utilisation du Plugin suppose un compte ChatGPT éligible aux extensions
              proposées par OpenAI, selon leurs conditions.
            </li>
            <li>
              L&apos;accès au serveur MCP associé ({' '}
              <code className="rounded bg-slate-100 px-1 text-sm">https://www.laureolivie.fr/api/mcp</code>
              ) est public, sans authentification dédiée : les outils MCP exposés sont strictement en
              lecture seule et ne permettent ni paiement, ni modification de données côté OFC.
            </li>
            <li>
              L&apos;utilisateur reste responsable de la conformité de son usage aux règles internes
              de son employeur ou de son maître d&apos;ouvrage (secret des affaires, confidentialité
              des marchés, charte informatique).
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-slate-900">
            4. Fonctionnement technique
          </h2>
          <p className="mt-4">
            Le Plugin s&apos;appuie sur des compétences (skills) embarquées et, le cas échéant, sur le
            serveur MCP d&apos;OFC décrit ci-dessus. Les contenus générés par le modèle conversationnel
            ChatGPT relèvent d&apos;OpenAI ; les réponses des outils MCP (glossaire, listes,
            trames, dates) sont calculées côté serveur OFC à partir de données de référence internes,
            sans stockage des documents que vous saisissez dans la conversation.
          </p>
          <p className="mt-4">
            Le serveur MCP n&apos;accepte pas de dépôt de fichiers chantier : ne transmettez pas de
            données personnelles ou confidentielles au-delà de ce qui est nécessaire à votre
            questionnement.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-slate-900">
            5. Limites des résultats générés par l&apos;IA
          </h2>
          <p className="mt-4">
            Les textes produits par ChatGPT ou complétés via les outils MCP peuvent être inexacts,
            incomplets ou non adaptés à votre marché précis. Les calculs de délais suivent une
            convention documentée (jours fériés France métropolitaine, hors Alsace-Moselle) qui peut
            différer des règles contractuelles (CCAP, CCAG, report de délais).
          </p>
          <p className="mt-4 font-medium text-slate-800">
            Validation humaine obligatoire : tout compte rendu, constat, PPSPS, DOE, courrier ou
            analyse issu du Plugin doit être relu, corrigé et validé par un professionnel habilité
            avant envoi, signature ou diffusion sur chantier.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-slate-900">
            6. Absence de garantie de conformité
          </h2>
          <p className="mt-4">
            organisme de formation Laure Olivié ne garantit pas que les contenus générés soient conformes à
            un marché, à la réglementation du travail, à la sécurité chantier, aux marchés publics
            ou aux obligations contractuelles de l&apos;utilisateur. En cas de doute, consultez les
            pièces du dossier, votre direction juridique ou les textes officiels.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-slate-900">
            7. Confidentialité des documents de chantier
          </h2>
          <p className="mt-4">
            Les échanges que vous menez dans ChatGPT peuvent être traités par OpenAI selon leurs
            paramètres de compte et leur politique de confidentialité. OFC n&apos;a pas accès au
            contenu de vos conversations ChatGPT, sauf si vous nous contactez volontairement par un
            autre canal (email, formulaire).
          </p>
          <p className="mt-4">
            Pour le traitement des données par OFC (site web, serveur MCP, formulaires), voir la{' '}
            <Link href={LINKS.politiqueConfidentialite} className="text-[var(--accent)] hover:underline">
              politique de confidentialité
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-slate-900">
            8. Propriété intellectuelle
          </h2>
          <p className="mt-4">
            Les compétences, trames, listes et contenus de référence du Plugin restent la propriété
            d&apos;organisme de formation Laure Olivié ou de ses ayants droit. L&apos;utilisateur conserve
            la propriété des données qu&apos;il saisit et des documents qu&apos;il produit après
            relecture ; il est seul responsable de leur exploitation.
          </p>
          <p className="mt-4">
            La marque {MARQUE_COMMERCIALE}, le site laureolivie.fr et les supports de formation OFC ne
            peuvent être utilisés sans autorisation écrite préalable, hors liens vers les pages
            publiques déjà indiquées dans le Plugin.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-slate-900">9. Responsabilité</h2>
          <p className="mt-4">
            Dans les limites autorisées par la loi, organisme de formation Laure Olivié ne pourra être tenue
            responsable des dommages indirects, pertes d&apos;exploitation, sanctions contractuelles ou
            préjudices résultant de l&apos;usage du Plugin ou de la diffusion de livrables non
            relus. La responsabilité d&apos;OFC, si elle devait être engagée, ne pourra excéder, pour
            les dommages directs prouvés, le montant de zéro euro au titre d&apos;un service gratuit
            d&apos;assistance par IA.
          </p>
          <p className="mt-4">
            L&apos;outil catalogue de formations n&apos;est déclenché que si l&apos;utilisateur demande
            explicitement une formation ; il ne constitue pas une offre contractuelle.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-slate-900">
            10. Évolution et disponibilité
          </h2>
          <p className="mt-4">
            OFC peut faire évoluer les compétences, les outils MCP ou suspendre le service pour
            maintenance, sécurité ou conformité. Les présentes conditions peuvent être mises à jour ;
            la date en tête de page fait foi.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-slate-900">11. Contact et assistance</h2>
          <p className="mt-4">
            Questions sur le Plugin ou signalement d&apos;un dysfonctionnement du serveur MCP :{' '}
            <a href="mailto:contact@laureolivie.fr" className="text-[var(--accent)] hover:underline">
              contact@laureolivie.fr
            </a>{' '}
            ou{' '}
            <Link href={LINKS.contact} className="text-[var(--accent)] hover:underline">
              formulaire de contact
            </Link>
            . Pour les demandes commerciales de formation IA BTP en présentiel (Île-de-France), même
            canal ou visio découverte via le site.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-slate-900">12. Droit applicable</h2>
          <p className="mt-4">
            Sauf dispositions impératives contraires, les présentes conditions sont soumises au droit
            français. En cas de litige, et à défaut de résolution amiable, les tribunaux compétents
            du ressort du siège social d&apos;organisme de formation Laure Olivié pourront être saisis.
          </p>
        </section>
      </article>

      <div className="mt-12 border-t border-slate-200 pt-8">
        <Link href="/" className="font-medium text-[var(--accent)] hover:underline">
          ← Retour à l&apos;accueil
        </Link>
      </div>
    </div>
  );
}