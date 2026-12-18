'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Download, FileSpreadsheet, FileText, FolderArchive } from 'lucide-react';
import {
  formatSupportSize,
  lmsSupportsLibraryHref,
  supportKindLabel,
  type LmsSupportItem,
} from '@/lib/lms-supports-display';

type Preview =
  | { kind: 'pdf' }
  | { kind: 'html'; html: string }
  | { kind: 'table'; sheetName: string; rows: string[][] }
  | { kind: 'archive'; files: { name: string; size: number }[] }
  | { kind: 'none'; message: string };

export function SupportViewer({ item }: { item: LmsSupportItem }) {
  const fileUrl = `/api/lms-supports/${item.id}`;
  const downloadUrl = `${fileUrl}?download=1`;
  const [preview, setPreview] = useState<Preview | null>(
    item.ext === 'pdf' ? { kind: 'pdf' } : null
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (item.ext === 'pdf') return;
    let cancelled = false;
    fetch(`/api/lms-supports/${item.id}/preview`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? 'Aperçu indisponible');
        if (!cancelled) setPreview(data.preview as Preview);
      })
      .catch((e: unknown) => {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Aperçu indisponible');
      });
    return () => {
      cancelled = true;
    };
  }, [item.ext, item.id]);

  const Icon =
    item.ext === 'xlsx' ? FileSpreadsheet : item.ext === 'zip' || item.ext === 'plugin' ? FolderArchive : FileText;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Link
            href={lmsSupportsLibraryHref()}
            className="text-sm font-medium text-[#377CF3] hover:underline"
          >
            ← Tous les supports
          </Link>
          <h1 className="mt-2 font-display text-xl font-bold text-slate-900">{item.title}</h1>
          <p className="mt-1 text-sm text-slate-500">
            {supportKindLabel(item.ext)} · {formatSupportSize(item.size)}
          </p>
        </div>
        <a
          href={downloadUrl}
          className="inline-flex items-center gap-2 rounded-lg bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2A6BD9]"
        >
          <Download size={16} strokeWidth={1.75} />
          Télécharger
        </a>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50 px-4 py-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#377CF3] ring-1 ring-slate-200">
            <Icon size={18} strokeWidth={1.75} />
          </span>
          <p className="text-sm font-medium text-slate-800">Visionneuse</p>
        </div>

        {item.ext === 'pdf' ? (
          <iframe
            src={`${fileUrl}#view=FitH`}
            title={`Aperçu PDF — ${item.title}`}
            className="h-[min(75vh,820px)] w-full min-h-[420px] border-0 bg-white"
            style={{ height: 'min(75vh, 820px)', minHeight: 420 }}
          />
        ) : error ? (
          <p className="px-5 py-10 text-center text-sm text-slate-600">{error}</p>
        ) : !preview ? (
          <p className="px-5 py-10 text-center text-sm text-slate-500">Chargement de l’aperçu…</p>
        ) : preview.kind === 'html' ? (
          <div
            className="prose prose-slate max-w-none px-5 py-6"
            dangerouslySetInnerHTML={{ __html: preview.html }}
          />
        ) : preview.kind === 'table' ? (
          <div className="overflow-auto">
            <table className="min-w-full border-collapse text-left text-sm">
              <tbody>
                {preview.rows.map((row, i) => (
                  <tr key={i} className={i === 0 ? 'bg-slate-50 font-semibold' : 'odd:bg-white even:bg-slate-50/60'}>
                    {row.map((cell, j) => (
                      <td key={j} className="max-w-[320px] whitespace-pre-wrap break-words border-b border-slate-100 px-3 py-2 text-slate-700">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : preview.kind === 'archive' ? (
          <ul className="divide-y divide-slate-100">
            {preview.files.map((f, index) => (
              <li key={`${f.name}-${index}`} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
                <span className="truncate text-slate-800">{f.name}</span>
                <span className="shrink-0 text-xs text-slate-500">{formatSupportSize(f.size)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-5 py-10 text-center text-sm text-slate-600">
            {preview.kind === 'none' ? preview.message : 'Aperçu indisponible.'}
          </p>
        )}
      </div>
    </div>
  );
}
