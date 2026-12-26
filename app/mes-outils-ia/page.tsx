import { MesOutilsIaShell } from '@/components/mes-outils-ia/MesOutilsIaShell';
import { requireMesOutilsIaOwner } from '@/lib/mes-outils-ia/require-owner';
import { listActiveMesOutilsIa } from '@/lib/mes-outils-ia/store';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function MesOutilsIaPage() {
  await requireMesOutilsIaOwner();
  const outils = await listActiveMesOutilsIa();
  return <MesOutilsIaShell outils={outils} />;
}
