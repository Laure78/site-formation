import Link from 'next/link';

type Props = {
  href: string;
  fullName: string;
  opensHubAnchor?: boolean;
};

/** Zone cliquable carte hub — sous les liens formation / accordéon (z-index). */
export function FormateurShowcaseCardOverlayLink({
  href,
  fullName,
  opensHubAnchor = false,
}: Props) {
  return (
    <Link
      href={href}
      {...(opensHubAnchor ? { scroll: false } : {})}
      className="absolute inset-0 z-[1] rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
      aria-label={`Voir le profil de ${fullName}`}
    />
  );
}

/** Conteneur des éléments interactifs au-dessus du lien carte (accordéon, CTA). */
export function formateurShowcaseCardInteractiveClassName(): string {
  return 'relative z-[2]';
}