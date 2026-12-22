/**
 * Extraction d’identifiant YouTube — formats classiques, raccourcis, shorts, live, embed.
 * Aucun appel réseau : validation locale uniquement.
 */

const YT_ID = /^[a-zA-Z0-9_-]{11}$/;

export function extractYouTubeVideoId(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const input = raw.trim();
  if (!input) return null;
  if (YT_ID.test(input) && /[A-Z0-9]/.test(input)) return input;

  try {
    const url = new URL(input.startsWith('http') ? input : `https://${input}`);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0] ?? '';
      return YT_ID.test(id) ? id : null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com' || host === 'music.youtube.com') {
      const v = url.searchParams.get('v');
      if (v && YT_ID.test(v)) return v;

      const parts = url.pathname.split('/').filter(Boolean);
      const markers = ['embed', 'shorts', 'live', 'v', 'e'];
      for (let i = 0; i < parts.length - 1; i++) {
        if (markers.includes(parts[i]) && YT_ID.test(parts[i + 1])) {
          return parts[i + 1];
        }
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function youtubeNocookieEmbedUrl(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&autoplay=0`;
}

export function youtubeWatchUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

export function youtubeThumbnailUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}
