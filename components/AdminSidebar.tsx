'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Menu,
  X,
  TrendingUp,
  ShieldCheck,
  Clock,
  ExternalLink,
  LogOut,
  CalendarDays,
  Home,
  Target,
  ClipboardList,
  Search,
  Star,
  UserPlus,
  UserSearch,
  Library,
  Mail,
  Smartphone,
  FolderOpen,
  Sparkles,
  Building2,
} from 'lucide-react';
import { LINKS } from '@/lib/internal-links';
import { adminSignOutAction } from '@/app/admin/actions';
import { PlateformeBrandLogo } from '@/components/plateforme/PlateformeBrandLogo';

const NAV_PILOTAGE = [
  { href: '/admin', label: 'Tableau de bord', icon: LayoutDashboard, exact: true },
  { href: LINKS.adminSessionsDashboard, label: 'Planning', icon: CalendarDays, exact: false },
  { href: '/admin/actions', label: 'Actions à réaliser', icon: ClipboardList, exact: false },
  { href: '/admin/recherche', label: 'Recherche', icon: Search, exact: false },
] as const;

const NAV_CONTENUS = [
  { href: '/admin/formations', label: 'Catalogue', icon: BookOpen },
  { href: LINKS.adminSessions, label: 'Sessions', icon: ClipboardList },
  { href: '/admin/mediatheque', label: 'Bibliothèque pédagogique', icon: FolderOpen },
  { href: '/admin/prompts', label: 'Exercices et prompts', icon: Sparkles },
  { href: LINKS.adminKitsFormateurs, label: 'Kits formateurs', icon: Library },
] as const;

const NAV_USERS = [
  { href: '/admin/apprenants', label: 'Apprenants', icon: Users },
  { href: LINKS.adminFormateurs, label: 'Formateurs', icon: ShieldCheck },
  { href: LINKS.adminSessionsEntreprises, label: 'Entreprises', icon: Building2 },
  { href: LINKS.adminInvitations, label: 'Invitations et accès', icon: Mail },
] as const;

const NAV_SUIVI = [
  { href: '/admin/progression', label: 'Progression', icon: TrendingUp },
  { href: LINKS.adminSatisfaction, label: 'Satisfaction', icon: Star },
  { href: '/admin/qualite', label: 'Qualité', icon: ShieldCheck },
  { href: '/admin/qualite/emargement', label: 'Présences', icon: ClipboardList },
] as const;

const NAV_COMM = [
  { href: LINKS.adminInvitationsHistorique, label: 'Historique des envois', icon: Mail },
  { href: '/admin/satisfaction/emails', label: 'Modèles d’e-mails', icon: Mail },
] as const;

const NAV_ORG = [
  { href: LINKS.adminMonEspace, label: 'Organisation', icon: CalendarDays, exact: false },
  { href: LINKS.adminProspection, label: 'Prospection', icon: Target, exact: false },
  { href: LINKS.adminCandidatures, label: 'Candidatures', icon: UserPlus, exact: false },
  { href: LINKS.adminRecrutementCandidats, label: 'Recrutement formateurs', icon: UserSearch, exact: false },
] as const;

const NAV_SETTINGS = [
  { href: '/admin/rendez-vous', label: 'Rendez-vous', icon: CalendarDays },
  { href: '/admin/disponibilites', label: 'Disponibilités', icon: Clock },
  { href: LINKS.adminMfa, label: 'Sécurité / MFA', icon: Smartphone },
] as const;

function isActive(pathname: string, href: string, exact?: boolean) {
  if (exact || href === '/admin') return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLink({
  href,
  label,
  icon: Icon,
  active,
  onNavigate,
}: {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  active: boolean;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-[background-color,color,box-shadow] ${
        active
          ? 'bg-[#377CF3] text-white shadow-sm shadow-blue-500/20'
          : 'text-slate-600 hover:bg-white hover:text-slate-900 hover:shadow-sm'
      }`}
    >
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
          active
            ? 'bg-white/15 text-white'
            : 'bg-white text-slate-500 shadow-sm ring-1 ring-slate-200/80 group-hover:text-[#377CF3]'
        }`}
      >
        <Icon size={16} strokeWidth={1.75} aria-hidden />
      </span>
      <span className="truncate">{label}</span>
    </Link>
  );
}

export function AdminSidebar({
  showOrganisation = false,
}: {
  /** Section Organisation + Prospection : admin allowlist uniquement. */
  showOrganisation?: boolean;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const orgItems = showOrganisation ? NAV_ORG : [];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-30 flex h-14 items-center gap-2 border-b border-slate-200/80 bg-white/95 px-3 backdrop-blur lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-700 shadow-sm"
          aria-label="Ouvrir le menu admin"
          aria-expanded={open}
        >
          <Menu size={20} strokeWidth={1.75} />
        </button>
        <Link href="/admin" className="flex min-w-0 items-center gap-2" title="Espace admin">
          <PlateformeBrandLogo
            priority
            className="h-8 w-auto max-w-[8.75rem] object-contain object-left"
          />
          <span className="text-[11px] font-medium tracking-wide text-slate-500">Admin</span>
        </Link>
      </header>

      {open ? (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[2px] lg:hidden"
          onClick={close}
          aria-hidden
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[280px] shrink-0 flex-col border-r border-slate-200/80 bg-[#F4F6F8] transition-transform duration-200 lg:static lg:z-0 lg:h-auto lg:min-h-screen lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200/70 px-4">
          <Link href="/admin" className="flex min-w-0 items-center gap-2.5" onClick={close} title="Espace admin">
            <PlateformeBrandLogo
              priority
              className="h-8 w-auto max-w-[8.75rem] object-contain object-left"
            />
            <span className="text-[11px] font-medium tracking-wide text-slate-500">
              Admin
            </span>
          </Link>
          <button
            type="button"
            onClick={close}
            className="rounded-lg p-2 text-slate-500 hover:bg-white lg:hidden"
            aria-label="Fermer"
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5" aria-label="Navigation admin">
          {(
            [
              ['Pilotage', NAV_PILOTAGE],
              ['Formations', NAV_CONTENUS],
              ['Utilisateurs', NAV_USERS],
              ['Qualité', NAV_SUIVI],
              ['Paramètres e-mails', NAV_COMM],
              ['Organisation', orgItems],
              ['Paramètres', NAV_SETTINGS],
            ] as const
          ).map(([title, items]) =>
            items.length === 0 ? null : (
              <div key={title} className="mb-6">
                <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
                  {title}
                </p>
                <ul className="space-y-1">
                  {items.map((item) => (
                    <li key={`${title}-${item.href}`}>
                      <NavLink
                        href={item.href}
                        label={item.label}
                        icon={item.icon}
                        active={isActive(pathname, item.href, 'exact' in item ? Boolean(item.exact) : false)}
                        onNavigate={close}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            )
          )}
        </nav>

        <div className="shrink-0 space-y-1 border-t border-slate-200/70 bg-[#EEF1F4]/80 p-3">
          <a
            href={LINKS.formations}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-slate-600 hover:bg-white hover:text-slate-900"
            onClick={close}
          >
            <ExternalLink size={16} strokeWidth={1.75} aria-hidden />
            Catalogue public
          </a>
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-slate-600 hover:bg-white hover:text-slate-900"
            onClick={close}
          >
            <Home size={16} strokeWidth={1.75} aria-hidden />
            Retour au site
          </Link>
          <form action={adminSignOutAction}>
            <button
              type="submit"
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-white hover:text-rose-600"
              onClick={close}
            >
              <LogOut size={16} strokeWidth={1.75} aria-hidden />
              Se déconnecter
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}
