/**
 * Verrou fichier pour empêcher deux imports AO simultanés (cron + manuel).
 * Ne touche pas à la production DB hors upserts normaux.
 */
import { mkdir, open, readFile, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';

const LOCK_DIR = path.resolve('tmp/veille-ao');
const LOCK_FILE = path.join(LOCK_DIR, 'import.lock');
const STALE_MS = 2 * 60 * 60 * 1000; // 2 h

export async function acquireAoImportLock(owner: string): Promise<() => Promise<void>> {
  await mkdir(LOCK_DIR, { recursive: true });
  try {
    const existing = await readFile(LOCK_FILE, 'utf8');
    const parsed = JSON.parse(existing) as { pid?: number; at?: string; owner?: string };
    const at = parsed.at ? Date.parse(parsed.at) : 0;
    if (Number.isFinite(at) && Date.now() - at < STALE_MS) {
      throw new Error(
        `Import AO déjà en cours (owner=${parsed.owner || '?'} pid=${parsed.pid || '?'}). Relancer plus tard.`
      );
    }
    await unlink(LOCK_FILE).catch(() => undefined);
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== 'ENOENT') {
      if (err instanceof Error && err.message.startsWith('Import AO')) throw err;
    }
  }

  const handle = await open(LOCK_FILE, 'wx');
  await handle.writeFile(
    JSON.stringify({ owner, pid: process.pid, at: new Date().toISOString() }, null, 2)
  );
  await handle.close();

  return async () => {
    try {
      await unlink(LOCK_FILE);
    } catch {
      // ignore
    }
  };
}

export async function writeSyncRunMarker(detail: Record<string, unknown>): Promise<void> {
  await mkdir(LOCK_DIR, { recursive: true });
  const file = path.join(
    LOCK_DIR,
    `sync-run-${new Date().toISOString().replace(/[:.]/g, '-')}.json`
  );
  await writeFile(file, JSON.stringify(detail, null, 2));
}
