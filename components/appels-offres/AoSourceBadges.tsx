const BADGES = [
  { id: 'boamp', label: 'BOAMP' },
  { id: 'ted', label: 'TED (UE)' },
  { id: 'decp', label: 'DECP' },
] as const;

export function AoSourceBadges() {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      <p className="text-xs font-medium text-ofc-ink-subtle">Veille multi-sources</p>
      <ul className="flex flex-wrap gap-2" aria-label="Sources de la veille">
        {BADGES.map((b) => (
          <li
            key={b.id}
            className="inline-flex items-center rounded-full border border-ofc-border bg-white px-3 py-1 text-xs font-semibold text-ofc-ink-muted shadow-ofc-sm"
          >
            {b.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
