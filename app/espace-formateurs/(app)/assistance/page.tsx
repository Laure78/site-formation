import { CONTACT } from '@/lib/constants';

export default function EspaceFormateursAssistancePage() {
  return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl font-bold text-slate-900">Assistance</h1>
      <p className="text-sm text-slate-600">
        Pour une question pédagogique, un accès ou un document de session, contactez l’organisme.
      </p>
      <ul className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-700">
        <li>E-mail : {CONTACT.email}</li>
        <li className="mt-2">Téléphone : {CONTACT.phoneDisplay}</li>
      </ul>
    </div>
  );
}
