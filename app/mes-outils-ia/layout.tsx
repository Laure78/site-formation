import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';

export const metadata: Metadata = {
  title: 'Mes outils IA pour le BTP',
  description:
    'Plateforme privée de présentation des outils numériques et applications IA BTP de Laure Olivié.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    nosnippet: true,
    noarchive: true,
    googleBot: {
      index: false,
      follow: false,
      nocache: true,
      nosnippet: true,
      noarchive: true,
    },
  },
  alternates: {
    canonical: undefined,
  },
};

export default function MesOutilsIaLayout({ children }: { children: ReactNode }) {
  return children;
}
