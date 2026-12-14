/**
 * Appelle POST /api/revalidate-avis après upsert (invalide tag Next `avis`).
 */
export async function revalidateAvisCache(): Promise<{ ok: boolean; detail: string }> {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
    process.env.SITE_URL?.replace(/\/$/, '') ||
    'https://www.laureolivie.fr';
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) {
    return { ok: false, detail: 'CRON_SECRET manquant — revalidateTag non appelé' };
  }
  try {
    const res = await fetch(`${base}/api/revalidate-avis`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secret}`,
        Accept: 'application/json',
      },
    });
    const body = await res.text();
    if (!res.ok) {
      return { ok: false, detail: `HTTP ${res.status} ${body.slice(0, 200)}` };
    }
    return { ok: true, detail: body.slice(0, 200) };
  } catch (e) {
    return {
      ok: false,
      detail: e instanceof Error ? e.message : String(e),
    };
  }
}
