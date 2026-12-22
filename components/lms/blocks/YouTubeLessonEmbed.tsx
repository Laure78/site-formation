'use client';

import { useState } from 'react';
import {
  extractYouTubeVideoId,
  youtubeNocookieEmbedUrl,
  youtubeThumbnailUrl,
  youtubeWatchUrl,
} from '@/lib/lms/youtube';

export function YouTubeLessonEmbed({
  url,
  title,
  description,
}: {
  url: string;
  title?: string;
  description?: string;
}) {
  const id = extractYouTubeVideoId(url);
  const [play, setPlay] = useState(false);

  if (!id) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
        Vidéo YouTube non reconnue. Vérifiez l’URL (youtube.com, youtu.be, shorts ou live).
        {url ? (
          <a href={url} target="_blank" rel="noopener noreferrer" className="mt-2 block text-[#377CF3] underline">
            Ouvrir le lien
          </a>
        ) : null}
      </div>
    );
  }

  return (
    <figure className="space-y-2">
      {title ? <figcaption className="text-sm font-semibold text-slate-900">{title}</figcaption> : null}
      <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-black">
        {play ? (
          <iframe
            src={youtubeNocookieEmbedUrl(id)}
            title={title || 'Vidéo YouTube'}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlay(true)}
            className="relative flex h-full w-full items-center justify-center"
            aria-label="Lire la vidéo YouTube"
          >
            {/* Miniature publique YouTube — chargement du lecteur uniquement après clic */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={youtubeThumbnailUrl(id)} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <span className="relative rounded-full bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white">
              Lire la vidéo
            </span>
          </button>
        )}
      </div>
      {description ? <p className="text-sm text-slate-600">{description}</p> : null}
      <a
        href={youtubeWatchUrl(id)}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-[#377CF3] hover:underline"
      >
        Ouvrir sur YouTube
      </a>
    </figure>
  );
}
