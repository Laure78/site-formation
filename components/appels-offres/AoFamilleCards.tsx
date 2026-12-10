import Image from 'next/image';
import Link from 'next/link';
import { PHOTOS } from '@/lib/photos';
import { aoPathFamille } from '@/lib/ao/routes';

const CARDS = [
  {
    href: aoPathFamille('travaux'),
    title: 'AO travaux BTP',
    blurb: 'Marchés de travaux (CPV 45) en cours — chantier, rénovation, ouvrages.',
    photo: PHOTOS.veilleAoTravaux2026,
  },
  {
    href: aoPathFamille('archi_inge'),
    title: 'AO architecture / ingénierie',
    blurb: 'Maîtrise d’œuvre et ingénierie (CPV 71) — études, plans, missions.',
    photo: PHOTOS.veilleAoArchiInge2026,
  },
] as const;

/** Cartes illustrées hub → familles (interaction = lien, pas de carte décorative seule). */
export function AoFamilleCards() {
  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-2">
      {CARDS.map((card) => (
        <li key={card.href}>
          <Link
            href={card.href}
            className="group block overflow-hidden rounded-[8px] border border-slate-200 bg-white transition-colors hover:border-[#377CF3]/50"
          >
            <Image
              src={card.photo.src}
              alt={card.photo.alt}
              width={card.photo.width}
              height={card.photo.height}
              className="aspect-[16/9] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              sizes="(max-width: 640px) 100vw, 360px"
              quality={70}
            />
            <div className="px-4 py-3">
              <p className="font-semibold text-slate-900 group-hover:text-[#377CF3]">{card.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{card.blurb}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
