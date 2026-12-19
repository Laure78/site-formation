import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { AdminSidebar } from '@/components/AdminSidebar';
import { canAccessOrganisation, requireAdminAccess } from '@/lib/admin-access';
import { PATHNAME_HEADER } from '@/lib/middleware/pathname-header';

export default async function AdminLayout({
  children,
}: { children: React.ReactNode }) {
  const access = await requireAdminAccess();
  if (!access.ok) {
    if (access.reason === 'unauthenticated') {
      const headerStore = await headers();
      const pathname = headerStore.get(PATHNAME_HEADER) || '/admin';
      const next = pathname.startsWith('/admin') ? pathname : '/admin';
      redirect(`/auth/connexion?next=${encodeURIComponent(next)}`);
    }
    redirect('/espace-apprenant?admin=denied');
  }

  const showOrganisation = canAccessOrganisation(access.profile, access.email);

  return (
    <div className="flex min-h-screen bg-[#F7F9FC]">
      <AdminSidebar showOrganisation={showOrganisation} />
      <main className="min-h-screen min-w-0 flex-1 overflow-x-hidden pt-16 lg:pt-0">
        {children}
      </main>
    </div>
  );
}
