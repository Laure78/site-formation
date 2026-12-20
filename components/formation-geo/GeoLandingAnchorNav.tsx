const ANCHORS = [
  { href: '#formations', label: 'Formations' },
  { href: '#cas-usage', label: 'Cas d’usage' },
  { href: '#formateurs', label: 'Formateurs' },
  { href: '#organisation', label: 'Organisation' },
  { href: '#financement', label: 'Financement' },
  { href: '#faq', label: 'FAQ' },
] as const;

export function GeoLandingAnchorNav() {
  return (
    <nav
      aria-label="Sommaire de la page"
      className="border-b border-[#DCE4EF] bg-white"
    >
      <div className="ofc-section-inner py-3">
        <ul className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {ANCHORS.map((item) => (
            <li key={item.href} className="shrink-0">
              <a
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-[8px] border border-[#DAE3F0] bg-[#F7F9FC] px-3.5 py-2 text-sm font-semibold text-[#0B1220] hover:border-[#377CF3]/50 hover:text-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
