import Image from 'next/image';

type GoogleWordmarkProps = {
  className?: string;
};

/** Wordmark Google officiel (gstatic) — fichier non modifié. */
export function GoogleWordmark({ className }: GoogleWordmarkProps) {
  return (
    <Image
      src="/images/partenaires/google-wordmark.svg"
      alt=""
      width={92}
      height={30}
      className={className}
      unoptimized
    />
  );
}
