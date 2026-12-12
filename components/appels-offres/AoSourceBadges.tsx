const BADGES = [
  { id: 'boamp', label: 'BOAMP', flag: '🇫🇷' },
  { id: 'ted', label: 'TED (UE)', flag: '🇪🇺' },
  { id: 'decp', label: 'DECP', flag: '🇫🇷' },
] as const;

export function AoSourceBadges() {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      <p className="text-xs font-medium text-slate-500">Veille multi-sources :</p>
      <ul className="flex flex-wrap gap-2" aria-label="Sources de la veille">
        {BADGES.map((b) => (
          <li
            key={b.id}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F2F5F9] px-3 py-1.5 text-xs font-medium text-slate-700"
          >
            <span aria-hidden>{b.flag}</span>
            {b.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
