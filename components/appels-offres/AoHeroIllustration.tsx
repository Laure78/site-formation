/** Illustration line-art grue / chantier — style maquette (bleu #377CF3). */
export function AoHeroIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Illustration chantier et grue — veille appels d'offres BTP"
    >
      <rect width="420" height="280" rx="16" fill="#EEF4FF" />
      {/* Sol */}
      <path d="M24 232h372" stroke="#377CF3" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
      {/* Immeuble échafaudé */}
      <rect x="150" y="88" width="140" height="144" rx="4" stroke="#377CF3" strokeWidth="2.5" fill="#fff" />
      <path d="M150 128h140M150 168h140M150 208h140" stroke="#377CF3" strokeWidth="1.5" opacity="0.5" />
      <path d="M185 88v144M220 88v144M255 88v144" stroke="#377CF3" strokeWidth="1.5" opacity="0.45" />
      {/* Échafaudage */}
      <rect x="138" y="100" width="12" height="132" stroke="#377CF3" strokeWidth="1.5" fill="none" opacity="0.7" />
      <rect x="290" y="100" width="12" height="132" stroke="#377CF3" strokeWidth="1.5" fill="none" opacity="0.7" />
      <path d="M138 120h164M138 160h164M138 200h164" stroke="#377CF3" strokeWidth="1.2" opacity="0.55" />
      {/* Grue */}
      <path d="M78 232V56" stroke="#377CF3" strokeWidth="3" strokeLinecap="round" />
      <path d="M78 56h210" stroke="#377CF3" strokeWidth="3" strokeLinecap="round" />
      <path d="M78 56l18 22M78 56l-14 18" stroke="#377CF3" strokeWidth="2" strokeLinecap="round" />
      <path d="M248 56v48" stroke="#377CF3" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4" />
      <rect x="236" y="104" width="24" height="16" rx="2" stroke="#377CF3" strokeWidth="2" fill="#fff" />
      {/* Contrepoids */}
      <rect x="64" y="70" width="28" height="14" rx="2" stroke="#377CF3" strokeWidth="2" fill="#fff" />
      {/* Petits éléments décoratifs */}
      <circle cx="340" cy="200" r="18" stroke="#377CF3" strokeWidth="2" fill="#fff" opacity="0.9" />
      <path d="M340 188v24M328 200h24" stroke="#377CF3" strokeWidth="1.5" opacity="0.6" />
      <path d="M48 232v-28h22v28" stroke="#377CF3" strokeWidth="2" fill="#fff" />
    </svg>
  );
}
