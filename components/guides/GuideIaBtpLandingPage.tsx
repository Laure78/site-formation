import Link from 'next/link';
import { CtaVisio } from '@/components/CtaVisio';
import { GuideIaBtpDownloadBlock } from '@/components/guides/GuideIaBtpDownloadBlock';
import { SommaireAncre } from '@/components/readability/SommaireAncre';
import {
  GUIDE_IA_BTP,
  GUIDE_IA_BTP_BODY_LINKS,
  GUIDE_IA_BTP_CHAPO,
  GUIDE_IA_BTP_FAQ,
  GUIDE_IA_BTP_H1,
  GUIDE_IA_BTP_SOMMAIRE,
} from '@/lib/guide-ia-btp';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';

const PROSE =
  'text-base leading-relaxed text-slate-700 [&_strong]:font-semibold [&_strong]:text-slate-900';

export function GuideIaBtpLandingPage() {
  return (
    <main className="bg-white">
      <article className="ofc-section-inner mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
        <header>
          <h1 className="font-display text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
            {GUIDE_IA_BTP_H1}
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            Mis à jour le{' '}
            <time dateTime={GUIDE_IA_BTP.dateModified}>15 décembre 2026</time>
            {' · '}
            Par Laure Olivié, formatrice IA spécialisée BTP · Lecture du guide : 25 min
          </p>
        </header>

        <p className={`mt-8 ${PROSE}`}>{GUIDE_IA_BTP_CHAPO}</p>

        <GuideIaBtpDownloadBlock position="haut" className="mt-10" />

        <div className="mt-10">
          <SommaireAncre
            items={[...GUIDE_IA_BTP_SOMMAIRE]}
            instanceId="guide-ia-btp"
            heading="Sommaire"
          />
        </div>

        <section id="pourquoi-ia-documents-btp" className="scroll-mt-24 mt-14">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Pourquoi utiliser l&apos;IA pour les documents du BTP ?
          </h2>
          <p className={`mt-4 ${PROSE}`}>
            Les premiers usages de l&apos;IA dans le BTP concernent le bureau plus que le chantier.
            Selon l&apos;Observatoire des métiers du BTP (étude 2026), 89 % des usages constatés
            touchent les fonctions support et l&apos;administratif. Le Baromètre France Num 2026
            indique que 30 % des entreprises du bâtiment utilisent l&apos;IA, deux fois plus qu&apos;un
            an plus tôt.
          </p>
          <p className={`mt-4 ${PROSE}`}>
            Les documents de chantier se prêtent bien à un premier essai pour trois raisons : leur
            structure change peu d&apos;un chantier à l&apos;autre, la matière existe déjà (notes,
            photos, pièces du marché), et vous connaissez le sujet, donc une erreur se repère à la
            relecture.
          </p>
        </section>

        <section id="contenu-guide-ia-btp" className="scroll-mt-24 mt-14">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Que contient le guide IA BTP ?
          </h2>
          <p className={`mt-4 ${PROSE}`}>
            Le guide compte 27 pages et dix parties. Il part de la méthode, passe par les cas
            pratiques et finit par les précautions et les aides publiques.
          </p>
          <ul className={`mt-4 list-disc space-y-3 pl-5 ${PROSE}`}>
            <li>
              <strong>La méthode pour écrire une consigne efficace</strong> : contexte, rôle,
              action, format, ton, plus une règle à ajouter à chaque demande : « N&apos;invente
              rien. Si une information manque, écris-le. »
            </li>
            <li>
              <strong>9 cas pratiques</strong>, chacun avec ce que vous fournissez, ce que vous
              demandez, ce que vous vérifiez et la consigne à copier.
            </li>
            <li>
              <strong>3 tutoriels</strong> : décider de répondre à un appel d&apos;offres avec une
              grille go / no go sur 100, créer un assistant dédié à un type de document, construire
              un tableau de suivi Excel.
            </li>
            <li>
              <strong>21 consignes supplémentaires</strong> classées par métier : conducteur de
              travaux, chef de chantier, chargé d&apos;études, assistant(e) travaux, maîtrise
              d&apos;œuvre, service après-vente.
            </li>
            <li>
              <strong>Les outils du marché</strong>, les projets d&apos;IA des grands groupes du
              BTP, les précautions à prendre et le cadre de l&apos;AI Act.
            </li>
          </ul>
        </section>

        <section id="documents-chantier-ia" className="scroll-mt-24 mt-14">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Quels documents de chantier l&apos;IA peut-elle préparer ?
          </h2>
          <p className={`mt-4 ${PROSE}`}>
            Les 9 cas pratiques du guide couvrent le cycle d&apos;une affaire, de l&apos;appel
            d&apos;offres à la clôture :
          </p>
          <ol className={`mt-4 list-decimal space-y-3 pl-5 ${PROSE}`}>
            <li>
              <strong>Analyser un DCE en une page</strong> : objet, lot, date limite, visite
              obligatoire, critères et pondération, pénalités, avec la page d&apos;origine de
              chaque information. Voir aussi notre page{' '}
              <Link href={GUIDE_IA_BTP_BODY_LINKS.analyseDce} className={OFC_LINK}>
                analyse de DCE avec l&apos;IA
              </Link>
              .
            </li>
            <li>
              <strong>Rédiger un compte rendu de chantier</strong> à partir de notes dictées, avec
              un tableau par lot et la liste des points ambigus. Détails sur notre page{' '}
              <Link href={GUIDE_IA_BTP_BODY_LINKS.compteRendu} className={OFC_LINK}>
                compte rendu de chantier avec l&apos;IA
              </Link>
              .
            </li>
            <li>
              <strong>Structurer un mémoire technique</strong> calé sur les critères de jugement,
              à partir de vos seules références.
            </li>
            <li>
              <strong>Adapter un PPSPS</strong> à un chantier et repérer les exigences du plan
              général de coordination encore sans réponse.
            </li>
            <li>
              <strong>Constituer le DOE et préparer la réception</strong> avec un tableau de suivi
              pièce par pièce.
            </li>
            <li>
              <strong>Rédiger un rapport d&apos;intervention</strong> ou de visite d&apos;entretien
              pour un gestionnaire d&apos;immeuble.
            </li>
            <li>
              <strong>Relancer un devis resté sans réponse</strong> en trois relances progressives.
              Pour aller plus loin :{' '}
              <Link href={GUIDE_IA_BTP_BODY_LINKS.devisBatiment} className={OFC_LINK}>
                devis de bâtiment avec l&apos;IA
              </Link>
              .
            </li>
            <li>
              <strong>Rédiger un ordre de service</strong> avec toutes ses mentions obligatoires.
            </li>
            <li>
              <strong>Rédiger le rapport de fin de chantier</strong> : écarts de délai et de coût,
              réserves, enseignements.
            </li>
          </ol>

          <aside className="mt-8 rounded-xl border-l-4 border-[#377CF3] bg-[#F2F2F2] p-5">
            <p className={`font-semibold text-slate-900`}>Aller plus loin ?</p>
            <p className={`mt-2 ${PROSE}`}>
              Les cas du guide viennent de formations menées dans des entreprises du BTP et de la
              maîtrise d&apos;œuvre.
            </p>
            <div className="mt-4">
              <CtaVisio src={GUIDE_IA_BTP.ctaSrc} />
            </div>
          </aside>
        </section>

        <section id="bon-prompt-btp" className="scroll-mt-24 mt-14">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Comment écrire un bon prompt pour le BTP ?
          </h2>
          <p className={`mt-4 ${PROSE}`}>
            Une consigne efficace précise cinq éléments : le contexte (votre entreprise, le
            chantier, le document), le rôle à adopter (par exemple, conducteur de travaux
            expérimenté), l&apos;action attendue, le format du résultat (un tableau par lot, une
            fiche d&apos;une page) et le ton. Elle se termine par une règle simple : ne rien inventer
            et signaler ce qui manque.
          </p>
          <p className={`mt-4 ${PROSE}`}>
            La différence se voit vite. En formation, la consigne « Résume ce DCE » a produit trois
            paragraphes plats, sans qualification exigée ni pondération. Sur le même dossier, une
            consigne cadrée a fait ressortir les cinq pièges du marché, dont une visite obligatoire
            condition de recevabilité et une qualification Qualibat éliminatoire.
          </p>
        </section>

        <section id="precautions-ia-btp" className="scroll-mt-24 mt-14">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Quelles précautions prendre avec l&apos;IA dans une entreprise du BTP ?
          </h2>
          <p className={`mt-4 ${PROSE}`}>
            L&apos;IA produit un brouillon : vous restez responsable du document que vous signez. Le
            guide retient quatre règles :
          </p>
          <ul className={`mt-4 list-disc space-y-3 pl-5 ${PROSE}`}>
            <li>
              <strong>Protéger les données</strong> : ni données personnelles inutiles, ni documents
              confidentiels d&apos;un client sans son accord.
            </li>
            <li>
              <strong>Tout relire</strong> : un assistant d&apos;IA peut inventer un chiffre, une
              date ou une référence.
            </li>
            <li>
              <strong>Contrôler chiffres et normes sur la source</strong> : quantités, prix, délais,
              références techniques.
            </li>
            <li>
              <strong>Fixer une règle interne d&apos;une page</strong> : qui utilise l&apos;IA, pour
              quels documents, quelles données sont interdites, qui relit.
            </li>
          </ul>
          <p className={`mt-4 ${PROSE}`}>
            Côté réglementation, l&apos;obligation de maîtrise de l&apos;IA prévue par l&apos;article
            4 du règlement européen sur l&apos;IA s&apos;applique depuis le 2 février 2025. Le
            règlement (UE) 2026/1744, entré en vigueur le 27 juillet 2026, demande aux entreprises
            de prendre des mesures pour la favoriser, par exemple en informant et en formant les
            personnes qui utilisent l&apos;IA.
          </p>
        </section>

        <section id="auteur-guide" className="scroll-mt-24 mt-14">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Qui a écrit ce guide ?
          </h2>
          <p className={`mt-4 ${PROSE}`}>
            Le guide est signé Laure Olivié, fondatrice d&apos;OFC Création d&apos;Entreprise,
            organisme de formation certifié Qualiopi. Elle a passé sept ans dans le BTP, dont la
            direction d&apos;une entreprise de travaux publics en Île-de-France, où elle a commencé
            à utiliser l&apos;IA pour produire les documents de l&apos;entreprise. Elle est
            l&apos;auteure de deux formations publiées sur LinkedIn Learning et Activatrice France
            Num. Elle anime les formations avec une{' '}
            <Link href={GUIDE_IA_BTP_BODY_LINKS.formateurs} className={OFC_LINK}>
              équipe de formateurs
            </Link>{' '}
            issus du BTP.
          </p>
        </section>

        <section id="former-equipes-ia-btp" className="scroll-mt-24 mt-14">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Comment former vos équipes à l&apos;IA dans le BTP ?
          </h2>
          <p className={`mt-4 ${PROSE}`}>
            Le guide donne la méthode ; la pratique s&apos;acquiert sur vos propres documents. Les
            formations d&apos;OFC Création d&apos;Entreprise se déroulent en présentiel et en groupe
            : en intra dans vos locaux ou en inter-entreprises en Île-de-France, et en intra sur
            demande à Bordeaux, Lyon, Nantes et Rennes. Trois niveaux sont proposés : Débutant (4
            h), Avancé (7 h) et Approfondi (14 h). Consultez le{' '}
            <Link href={GUIDE_IA_BTP_BODY_LINKS.formations} className={OFC_LINK}>
              catalogue des formations
            </Link>{' '}
            ou la formation{' '}
            <Link href={GUIDE_IA_BTP_BODY_LINKS.formationNiv01} className={OFC_LINK}>
              IA pour le bâtiment et les travaux publics
            </Link>
            .
          </p>
          <p className={`mt-4 ${PROSE}`}>
            La prise en charge par l&apos;OPCO est possible selon éligibilité : Constructys pour les
            entreprises du BTP, OPCO Atlas pour les bureaux d&apos;études et la maîtrise d&apos;œuvre.
          </p>

          <GuideIaBtpDownloadBlock position="bas" className="mt-10" showCover={false} />
        </section>

        <section id="faq-guide-ia-btp" className="scroll-mt-24 mt-14">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Questions fréquentes
          </h2>
          <div className="mt-8 space-y-8">
            {GUIDE_IA_BTP_FAQ.map((item) => (
              <div key={item.question}>
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {item.question}
                </h3>
                <p className={`mt-2 ${PROSE}`}>{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="a-propos-auteure"
          className="scroll-mt-24 mt-14 rounded-2xl border border-slate-200 bg-[#F2F2F2] p-6"
          aria-labelledby="encart-auteure-guide-ia-btp"
        >
          <h2
            id="encart-auteure-guide-ia-btp"
            className="font-display text-lg font-bold text-slate-900"
          >
            À propos de l&apos;auteure
          </h2>
          <p className={`mt-3 ${PROSE}`}>
            Laure Olivié, fondatrice de l&apos;organisme de formation OFC Création d&apos;Entreprise
            (certifié Qualiopi), sept ans dans le BTP, instructrice LinkedIn Learning. Formations
            IA pour les PME du BTP, en présentiel en Île-de-France.{' '}
            <Link href={GUIDE_IA_BTP_BODY_LINKS.aPropos} className={OFC_LINK}>
              En savoir plus
            </Link>
          </p>
          <div className="mt-6">
            <CtaVisio src={GUIDE_IA_BTP.ctaSrc} />
          </div>
        </section>
      </article>
    </main>
  );
}
