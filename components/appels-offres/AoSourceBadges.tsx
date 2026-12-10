const BADGES = [
  { id: 'boamp', label: 'BOAMP', flag: '🇫🇷' },
  { id: 'ted', label: 'TED (UE)', flag: '🇪🇺' },
  { id: 'decp', label: 'DECP', flag: '🇫🇷' },
] as const;

export function AoSourceBadges() {
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Sources de la veille">
      {BADGES.map((b) => (
        <li
          key={b.id}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#377CF3]/20 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm"
        >
          <span aria-hidden>{b.flag}</span>
          {b.label}
        </li>
      ))}
    </ul>
  );
}
