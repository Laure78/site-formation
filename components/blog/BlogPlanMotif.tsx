/** Motif « plan BTP » — lignes de cotes + trame de calepinage (blanc 12 %). */

export function BlogPlanMotif({
  className,
  patternId = 'blog-plan-grid',
}: {
  className?: string;
  /** Id unique pour le pattern SVG (plusieurs motifs sur la même page). */
  patternId?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 200"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={patternId} width="24" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M24 0H0V24"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="400" height="200" fill={`url(#${patternId})`} />
      <g stroke="rgba(255,255,255,0.12)" strokeWidth="1.25" fill="none">
        <path d="M40 48 H360" />
        <path d="M40 48 L48 42 M40 48 L48 54" />
        <path d="M360 48 L352 42 M360 48 L352 54" />
        <path d="M40 152 H280" />
        <path d="M40 152 L48 146 M40 152 L48 158" />
        <path d="M280 152 L272 146 M280 152 L272 158" />
        <path d="M72 28 V172" />
        <path d="M72 28 L66 36 M72 28 L78 36" />
        <path d="M72 172 L66 164 M72 172 L78 164" />
        <path d="M320 40 V160" />
        <path d="M320 40 L314 48 M320 40 L326 48" />
        <path d="M320 160 L314 152 M320 160 L326 152" />
        <path d="M120 80 H200 V140 H120 Z" />
        <path d="M120 80 L200 140 M200 80 L120 140" />
        <path d="M220 70 H300 V120" />
        <path d="M220 95 H300" />
      </g>
    </svg>
  );
}
