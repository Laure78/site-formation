const LINKS = [
  { href: '#bibliotheque', label: 'Bibliothèque' },
  { href: '#creer-skill-claude', label: 'Créer sur Claude' },
  { href: '#creer-skill-chatgpt', label: 'Créer sur ChatGPT' },
  { href: '#generateur-skill', label: 'Générateur' },
  { href: '#faq', label: 'FAQ' },
] as const;

export function BibliothequeSkillsNav() {
  return (
    <nav
      aria-label="Navigation de la bibliothèque"
      className="sticky top-[var(--site-header-height)] z-20 border-y border-slate-200 bg-white/95 backdrop-blur"
    >
      <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3">
        {LINKS.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="inline-flex whitespace-nowrap rounded-full border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-[#377CF3]/40"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
