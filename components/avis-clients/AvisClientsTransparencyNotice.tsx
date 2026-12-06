import { ExternalLink } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import {
  formatGoogleConsultationDateFr,
  GOOGLE_PROFILE_PUBLIC_CONSULTATION,
} from '@/lib/avis-clients-google-public';
import { SCHEMA_GOOGLE_REVIEWS_VIEW_URL } from '@/lib/schema-constants';
import { OFC_SEC, OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

type AvisClientsTransparencyNoticeProps = {
  selectionCount: number;
  googleUrl?: string;
};

export function AvisClientsTransparencyNotice({
  selectionCount,
  googleUrl = SCHEMA_GOOGLE_REVIEWS_VIEW_URL,
}: AvisClientsTransparencyNoticeProps) {
  const collectedFr = formatGoogleConsultationDateFr(GOOGLE_PROFILE_PUBLIC_CONSULTATION.consultedAtIso);

  return (
    <section className={`${OFC_SEC.muted} border-y border-slate-200/80`} aria-labelledby="transparence-avis-title">
      <div className={`${OFC_SECTION_INNER} max-w-4xl`}>
        <Reveal>
          <h2 id="transparence-avis-title" className="font-display text-lg font-bold text-slate-900 md:text-xl">
            Transparence sur cette sélection
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 md:text-base">
            <p>
              Cette page ne reprend pas l&apos;intégralité des avis publiés sur Google. Nous y mettons en
              avant jusqu&apos;à 12 témoignages représentatifs des formations IA BTP (ChatGPT, Claude,
              métiers du bâtiment et des travaux publics), lorsque leur republication est autorisée.
              {selectionCount > 0
                ? ` ${selectionCount} témoignage${selectionCount > 1 ? 's' : ''} affiché${selectionCount > 1 ? 's' : ''} à ce jour.`
                : ' Aucun extrait détaillé n’est publié ici tant que les droits de republication ou l’accès technique aux avis ne sont pas confirmés.'}
            </p>
            <p>
              Critères de sélection : pertinence avec l&apos;offre actuelle (formation IA BTP en présentiel),
              diversité des métiers, retours détaillés et récents lorsque possible — sans privilégier
              uniquement les meilleures notes.
            </p>
            <p>
              Source des avis : fiche Google Business Profile OFC / Laure Olivié (extraits cités
              fidèlement, consultés via agrégat public centre.contact le {collectedFr}). Date de collecte
              documentée pour la note agrégée : {collectedFr}. Nous n&apos;utilisons pas la mention « avis
              vérifiés » sans dispositif de contrôle documenté.
            </p>
            <p>
              <a
                href={googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)] hover:underline"
              >
                Lire l&apos;ensemble des avis sur Google
                <ExternalLink size={14} aria-hidden />
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}