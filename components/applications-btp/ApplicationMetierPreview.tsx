import type { ApplicationMetierBtpId } from '@/lib/applications-metier-btp';

type Props = {
  id: ApplicationMetierBtpId;
  alt: string;
};

/** Illustrations SVG — pas des captures d’écran. Données fictives. */
export function ApplicationMetierPreview({ id, alt }: Props) {
  return (
    <div
      className="overflow-hidden rounded-xl border border-ofc-border bg-[#F7F9FC]"
      role="img"
      aria-label={alt}
    >
      {id === 'releve_heures' ? <RelevePreview /> : null}
      {id === 'planning' ? <PlanningPreview /> : null}
      {id === 'devis' ? <DevisPreview /> : null}
      {id === 'analyse_documents' ? <AnalysePreview /> : null}
    </div>
  );
}

function RelevePreview() {
  return (
    <svg viewBox="0 0 320 140" className="h-auto w-full" aria-hidden>
      <rect width="320" height="140" fill="#F7F9FC" />
      <rect x="16" y="16" width="288" height="28" rx="6" fill="#FFFFFF" stroke="#DAE3F0" />
      <rect x="28" y="26" width="72" height="8" rx="2" fill="#377CF3" />
      <rect x="16" y="54" width="288" height="22" rx="5" fill="#FFFFFF" stroke="#DAE3F0" />
      <rect x="16" y="82" width="288" height="22" rx="5" fill="#FFFFFF" stroke="#DAE3F0" />
      <rect x="16" y="110" width="288" height="16" rx="4" fill="#EFF6FF" />
      <circle cx="36" cy="65" r="5" fill="#377CF3" />
      <circle cx="36" cy="93" r="5" fill="#93C5FD" />
      <rect x="50" y="62" width="90" height="6" rx="2" fill="#0B1220" opacity="0.55" />
      <rect x="50" y="90" width="78" height="6" rx="2" fill="#0B1220" opacity="0.45" />
      <rect x="250" y="62" width="36" height="6" rx="2" fill="#377CF3" />
      <rect x="250" y="90" width="28" height="6" rx="2" fill="#377CF3" />
    </svg>
  );
}

function PlanningPreview() {
  return (
    <svg viewBox="0 0 320 140" className="h-auto w-full" aria-hidden>
      <rect width="320" height="140" fill="#F7F9FC" />
      {[0, 1, 2, 3, 4].map((col) => (
        <rect
          key={col}
          x={16 + col * 58}
          y="16"
          width="52"
          height="108"
          rx="6"
          fill="#FFFFFF"
          stroke="#DAE3F0"
        />
      ))}
      <rect x="22" y="36" width="40" height="28" rx="4" fill="#EFF6FF" />
      <rect x="80" y="52" width="40" height="36" rx="4" fill="#DBEAFE" />
      <rect x="138" y="40" width="40" height="24" rx="4" fill="#EFF6FF" />
      <rect x="196" y="64" width="40" height="32" rx="4" fill="#DBEAFE" />
      <rect x="254" y="44" width="40" height="20" rx="4" fill="#EFF6FF" />
    </svg>
  );
}

function DevisPreview() {
  return (
    <svg viewBox="0 0 320 140" className="h-auto w-full" aria-hidden>
      <rect width="320" height="140" fill="#F7F9FC" />
      <rect x="20" y="16" width="280" height="108" rx="8" fill="#FFFFFF" stroke="#DAE3F0" />
      <rect x="32" y="28" width="120" height="8" rx="2" fill="#0B1220" opacity="0.55" />
      <rect x="32" y="50" width="256" height="1" fill="#DAE3F0" />
      <rect x="32" y="62" width="140" height="6" rx="2" fill="#42526B" opacity="0.45" />
      <rect x="230" y="62" width="46" height="6" rx="2" fill="#377CF3" />
      <rect x="32" y="80" width="128" height="6" rx="2" fill="#42526B" opacity="0.45" />
      <rect x="230" y="80" width="46" height="6" rx="2" fill="#377CF3" />
      <rect x="32" y="102" width="90" height="8" rx="2" fill="#0B1220" opacity="0.7" />
      <rect x="214" y="100" width="62" height="12" rx="3" fill="#EFF6FF" />
    </svg>
  );
}

function AnalysePreview() {
  return (
    <svg viewBox="0 0 320 140" className="h-auto w-full" aria-hidden>
      <rect width="320" height="140" fill="#F7F9FC" />
      <rect x="16" y="16" width="140" height="108" rx="8" fill="#FFFFFF" stroke="#DAE3F0" />
      <rect x="28" y="30" width="116" height="6" rx="2" fill="#0B1220" opacity="0.45" />
      <rect x="28" y="44" width="100" height="6" rx="2" fill="#42526B" opacity="0.35" />
      <rect x="28" y="58" width="108" height="6" rx="2" fill="#42526B" opacity="0.35" />
      <rect x="28" y="72" width="88" height="6" rx="2" fill="#42526B" opacity="0.35" />
      <rect x="164" y="16" width="140" height="108" rx="8" fill="#FFFFFF" stroke="#DAE3F0" />
      <rect x="176" y="32" width="18" height="18" rx="4" fill="#EFF6FF" />
      <rect x="202" y="36" width="86" height="6" rx="2" fill="#377CF3" />
      <rect x="176" y="60" width="18" height="18" rx="4" fill="#EFF6FF" />
      <rect x="202" y="64" width="74" height="6" rx="2" fill="#0B1220" opacity="0.45" />
      <rect x="176" y="88" width="18" height="18" rx="4" fill="#EFF6FF" />
      <rect x="202" y="92" width="80" height="6" rx="2" fill="#0B1220" opacity="0.45" />
    </svg>
  );
}
