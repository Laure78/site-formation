'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ListChecks,
  FileText,
  ScrollText,
  ShieldCheck,
  FolderOpen,
  Library,
  LogOut,
  CalendarDays,
  Clock,
  ClipboardList,
  UserRound,
  LifeBuoy,
  Home,
} from 'lucide-react';
import { LINKS } from '@/lib/internal-links';
import { signOutExtranetAction } from '@/app/espace-formateurs/actions';
import { PlateformeBrandLogo } from '@/components/plateforme/PlateformeBrandLogo';

const NAV = [
  { href: LINKS.espaceFormateurs, label: 'Accueil', icon: Home },
  { href: LINKS.espaceFormateursAgenda, label: 'Planning', icon: CalendarDays },
  { href: LINKS.espaceFormateursInterventions, label: 'Mes interventions', icon: ListChecks },
  { href: '/espace-formateurs/disponibilites', label: 'Mes disponibilités', icon: Clock },
  { href: LINKS.espaceFormateursSupports, label: 'Ressources pédagogiques', icon: FolderOpen },
  { href: LINKS.espaceFormateursDocuments, label: 'Mes documents', icon: FileText },
  { href: '/espace-formateurs/bilans', label: 'Mes bilans', icon: ClipboardList },
  { href: LINKS.espaceFormateursProfil, label: 'Mon profil', icon: UserRound },
  { href: '/espace-formateurs/assistance', label: 'Assistance', icon: LifeBuoy },
] as const;

const NAV_SECONDARY = [
  { href: LINKS.espaceFormateursCharte, label: 'Charte du formateur', icon: ScrollText },
  { href: LINKS.espaceFormateursConformite, label: 'Conformité Qualiopi', icon: ShieldCheck },
  { href: LINKS.espaceFormateursKits, label: 'Kits métiers', icon: Library },
  { href: LINKS.espaceFormateursQualite, label: 'Qualité', icon: ShieldCheck },
] as const;

function navActive(pathname: string, href: string): boolean {
  if (href === LINKS.espaceFormateurs) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

const focusRing =
  'outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#377CF3]';

export function FormateurShell({
  displayName,
  children,
}: {
  displayName: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#F2F2F2]">
      <header className="sticky top-0 z-30 border-b border-[#E5E5E5] bg-white">
        <div className="mx-auto flex h-14 max-w-[960px] items-center justify-between gap-3 px-4 lg:max-w-[1200px] lg:px-6">
          <Link
            href={LINKS.espaceFormateurs}
            className={`flex min-w-0 items-center gap-2.5 rounded-lg ${focusRing}`}
            title="Espace formateurs"
          >
            <PlateformeBrandLogo priority />
            <span className="hidden truncate text-sm font-semibold text-slate-600 sm:inline">
              Espace formateurs
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <p className="hidden text-sm text-slate-600 sm:block lg:hidden">{displayName}</p>
            <form action={signOutExtranetAction} className="lg:hidden">
              <button
                type="submit"
                className={`rounded-lg p-2 text-slate-600 hover:bg-[#F2F2F2] ${focusRing}`}
                aria-label="Déconnexion"
              >
                <LogOut size={18} strokeWidth={1.75} aria-hidden />
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1200px] lg:gap-8 lg:px-6">
        <aside className="hidden w-[260px] shrink-0 flex-col py-6 lg:flex lg:min-h-[calc(100vh-3.5rem)]">
          <div className="mb-4 rounded-[12px] border border-[#E5E5E5] bg-white px-4 py-3 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Formateur</p>
            <p className="mt-0.5 text-sm font-semibold text-slate-900">{displayName}</p>
          </div>

          <nav className="flex flex-1 flex-col" aria-label="Navigation espace formateurs">
            <ul className="space-y-0.5">
              {NAV.map((item) => {
                const { href, label, icon: Icon } = item;
                const active = navActive(pathname, href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${focusRing} ${
                        active
                          ? 'bg-[#377CF3] text-white'
                          : 'text-slate-700 hover:bg-[#F2F2F2]'
                      }`}
                    >
                      <Icon size={18} strokeWidth={1.75} aria-hidden />
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 px-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Dossier
            </p>
            <ul className="mt-1 space-y-0.5">
              {NAV_SECONDARY.map((item) => {
                const { href, label, icon: Icon } = item;
                const active = navActive(pathname, href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${focusRing} ${
                        active ? 'bg-[#377CF3] text-white' : 'text-slate-700 hover:bg-[#F2F2F2]'
                      }`}
                    >
                      <Icon size={18} strokeWidth={1.75} aria-hidden />
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-auto border-t border-[#E5E5E5] pt-3">
              <form action={signOutExtranetAction}>
                <button
                  type="submit"
                  className={`flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-[#F2F2F2] ${focusRing}`}
                >
                  <LogOut size={18} strokeWidth={1.75} aria-hidden />
                  Déconnexion
                </button>
              </form>
            </div>
          </nav>
        </aside>

        <div className="min-w-0 flex-1 px-4 py-6 pb-24 md:px-6 md:py-8 lg:max-w-[960px] lg:px-0 lg:pb-8">
          {children}
        </div>
      </div>

      <nav
        className="fixed inset-x-0 bottom-0 z-30 overflow-x-auto border-t border-[#E5E5E5] bg-white lg:hidden"
        aria-label="Navigation mobile espace formateurs"
      >
        <ul className="flex min-w-max">
          {NAV.map((item) => {
            const { href, label, icon: Icon } = item;
            const active = navActive(pathname, href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  aria-label={label}
                  className={`flex min-w-[72px] flex-col items-center gap-0.5 px-2 py-2.5 text-[10px] font-medium leading-tight ${focusRing} ${
                    active ? 'bg-[#377CF3] text-white' : 'text-slate-600 hover:bg-[#F2F2F2]'
                  }`}
                >
                  <Icon size={20} strokeWidth={1.75} aria-hidden />
                  <span className="max-w-[72px] truncate px-0.5 text-center">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
