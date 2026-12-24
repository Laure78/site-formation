import { getGoogleConnectionPublic } from '@/lib/booking/google-client';
import { loadBookingSettings } from '@/lib/booking/settings';
import { BookingAdminSettingsForm } from './BookingAdminSettingsForm';

export default async function AdminRendezVousParametresPage({
  searchParams,
}: {
  searchParams: Promise<{ google?: string }>;
}) {
  const { google: googleFlag } = await searchParams;
  const [settings, google] = await Promise.all([loadBookingSettings(), getGoogleConnectionPublic()]);

  return (
    <div className="p-4 md:p-8">
      <h1 className="font-display text-2xl font-bold text-slate-900">Paramètres des rendez-vous</h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-600">
        Connexion Google Agenda, calendriers, durées, tampons, rappels. Les horaires hebdomadaires restent
        dans Disponibilités (actuellement lundi, mardi et jeudi 10 h–12 h, sauf modification).
      </p>
      {googleFlag ? (
        <p className="mt-4 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm">
          Retour Google : {googleFlag}
        </p>
      ) : null}
      <BookingAdminSettingsForm settings={settings} google={google} />
    </div>
  );
}
