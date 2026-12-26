import { DiagnosticIABTPWizard } from '@/components/diagnostic/DiagnosticIABTPWizard';
import { MesOutilsIaShell } from '@/components/mes-outils-ia/MesOutilsIaShell';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function MesOutilsIaDiagnosticPage() {
  return (
    <MesOutilsIaShell>
      <div className="mx-auto max-w-3xl">
        <DiagnosticIABTPWizard embedded />
      </div>
    </MesOutilsIaShell>
  );
}
