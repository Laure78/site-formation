import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { Check } from 'lucide-react';
import Stripe from 'stripe';

export default async function AchatSuccesPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;
  if (!session_id || session_id.length > 200) redirect('/formations');

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/auth/connexion');

  let slug = '';
  let title = 'Formation';

  if (!process.env.STRIPE_SECRET_KEY) {
    redirect('/espace-apprenant');
  }

  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.retrieve(session_id);

    // Anti-énumération : la session doit appartenir à l’utilisateur connecté
    if (session.metadata?.userId && session.metadata.userId !== user.id) {
      redirect('/espace-apprenant');
    }
    if (session.payment_status !== 'paid' && session.status !== 'complete') {
      redirect('/formations');
    }

    const courseId = session.metadata?.courseId;
    if (courseId) {
      const { data: c } = await supabase
        .from('courses')
        .select('slug, title')
        .eq('id', courseId)
        .maybeSingle();
      if (c) {
        slug = c.slug ?? '';
        title = c.title ?? 'Formation';
      }
    }
  } catch {
    redirect('/espace-apprenant');
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
        <Check size={32} strokeWidth={2} className="text-emerald-600" />
      </div>
      <h1 className="mt-6 font-display text-2xl font-bold text-slate-900">Paiement réussi</h1>
      <p className="mt-3 text-slate-600">
        Merci pour votre achat. Vous avez maintenant accès à <strong>{title}</strong>.
      </p>
      <Link
        href={slug ? `/espace-apprenant/cours/${slug}` : '/espace-apprenant/mes-formations'}
        className="mt-8 inline-block rounded-xl bg-[var(--accent)] px-8 py-3 font-semibold text-white hover:bg-blue-700"
      >
        Accéder à ma formation
      </Link>
      <p className="mt-6">
        <Link href="/espace-apprenant" className="text-sm text-[var(--accent)] hover:underline">
          Retour au dashboard
        </Link>
      </p>
    </div>
  );
}
