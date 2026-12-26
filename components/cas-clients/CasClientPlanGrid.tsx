/** Grille de plan discrète — décorative, jamais derrière un paragraphe. */
export function CasClientPlanGrid({ idPrefix }: { idPrefix: string }) {
  const patternId = `${idPrefix}-grid`;
  const fadeId = `${idPrefix}-fade`;
  const maskId = `${idPrefix}-mask`;

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden
      focusable="false"
    >
      <defs>
        <pattern id={patternId} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="#377CF3" strokeWidth="1" />
        </pattern>
        <radialGradient id={fadeId} cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={maskId}>
          <rect width="100%" height="100%" fill={`url(#${fadeId})`} />
        </mask>
      </defs>
      <rect
        width="100%"
        height="100%"
        fill={`url(#${patternId})`}
        opacity="0.04"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}
