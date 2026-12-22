import Link from 'next/link';
import { requireAdminAccess } from '@/lib/admin-access';
import { loadAdminActionsQueue } from '@/lib/training-ops/admin-actions-queue';

export default async function AdminActionsPage() {
  const access = await requireAdminAccess();
  if (!access.ok) return null;
  const queue = await loadAdminActionsQueue();

  return (
    <div className="p-4 md:p-8">
      <h1 className="font-display text-2xl font-bold text-slate-900">Actions à réaliser</h1>
      <p className="mt-1 text-sm text-slate-600">
        Une action disparaît lorsque la donnée correspondante est renseignée.
      </p>
      {!queue.available ? (
        <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm">
          Les actions ne peuvent pas être calculées : module sessions indisponible.
        </p>
      ) : queue.items.length === 0 ? (
        <p className="mt-6 rounded-xl border border-slate-200 bg-white px-4 py-8 text-center text-sm text-slate-500">
          Aucune action en attente.
        </p>
      ) : (
        <ul className="mt-6 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
          {queue.items.map((item) => (
            <li key={item.id} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                <p className="text-xs text-slate-500">
                  Priorité {item.priority}
                  {item.due ? ` · échéance ${item.due}` : ''}
                  {` · ${item.sessionLabel}`}
                  {item.personLabel !== '—' ? ` · ${item.personLabel}` : ''}
                </p>
              </div>
              <Link
                href={item.href}
                className="inline-flex rounded-xl bg-[#377CF3] px-3 py-2 text-sm font-semibold text-white"
              >
                Ouvrir
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
