import { createAdminClient } from '@/lib/supabase/admin';

export type AdminSearchHit = {
  category: 'apprenant' | 'formateur' | 'entreprise' | 'formation' | 'session' | 'document';
  id: string;
  title: string;
  subtitle: string;
  href: string;
};

export async function searchAdminEntities(q: string): Promise<AdminSearchHit[]> {
  const term = q.trim();
  if (term.length < 2) return [];
  const supabase = createAdminClient();
  const like = `%${term}%`;
  const hits: AdminSearchHit[] = [];

  const learners = await supabase
    .from('profiles')
    .select('id, full_name, email')
    .eq('role', 'apprenant')
    .or(`full_name.ilike.${like},email.ilike.${like}`)
    .limit(8);
  for (const row of learners.data ?? []) {
    hits.push({
      category: 'apprenant',
      id: row.id,
      title: row.full_name || row.email || 'Apprenant',
      subtitle: row.email ?? '',
      href: `/admin/apprenants/${row.id}`,
    });
  }

  const trainers = await supabase
    .from('extranet_trainers')
    .select('id, first_name, last_name, email')
    .or(`first_name.ilike.${like},last_name.ilike.${like},email.ilike.${like}`)
    .limit(8);
  for (const row of trainers.data ?? []) {
    hits.push({
      category: 'formateur',
      id: row.id,
      title: [row.first_name, row.last_name].filter(Boolean).join(' ') || row.email,
      subtitle: row.email ?? '',
      href: `/admin/formateurs/${row.id}`,
    });
  }

  const companies = await supabase
    .from('training_companies')
    .select('id, name, city, contact_email')
    .or(`name.ilike.${like},city.ilike.${like},contact_email.ilike.${like}`)
    .limit(8);
  if (!companies.error) {
    for (const row of companies.data ?? []) {
      hits.push({
        category: 'entreprise',
        id: row.id,
        title: row.name,
        subtitle: [row.city, row.contact_email].filter(Boolean).join(' · '),
        href: `/admin/sessions/entreprises/${row.id}`,
      });
    }
  }

  const courses = await supabase
    .from('courses')
    .select('id, title, slug')
    .ilike('title', like)
    .limit(8);
  for (const row of courses.data ?? []) {
    hits.push({
      category: 'formation',
      id: row.id,
      title: row.title,
      subtitle: row.slug ?? '',
      href: `/admin/formations/${row.id}`,
    });
  }

  const sessions = await supabase
    .from('training_sessions')
    .select('id, name, reference, starts_on, status')
    .or(`name.ilike.${like},reference.ilike.${like}`)
    .limit(8);
  if (!sessions.error) {
    for (const row of sessions.data ?? []) {
      hits.push({
        category: 'session',
        id: row.id,
        title: row.name || row.reference,
        subtitle: [row.reference, row.starts_on, row.status].filter(Boolean).join(' · '),
        href: `/admin/sessions/${row.id}`,
      });
    }
  }

  const documents = await supabase
    .from('training_session_documents')
    .select('id, title, category, session_id')
    .ilike('title', like)
    .limit(8);
  if (!documents.error) {
    for (const row of documents.data ?? []) {
      hits.push({
        category: 'document',
        id: row.id,
        title: row.title,
        subtitle: row.category ?? '',
        href: `/admin/sessions/${row.session_id}?tab=documents`,
      });
    }
  }

  return hits;
}
