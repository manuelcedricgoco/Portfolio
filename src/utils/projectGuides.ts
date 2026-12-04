/**
 * How-to videos are discovered automatically: put numbered MP4 files (and optional posters) in
 *   src/assets/videos/guides/<project-slug>/01-create-an-event.mp4
 *   src/assets/videos/guides/<project-slug>/01-create-an-event-poster.webp
 * They appear in the "How to use" section of the case study, ordered by file name.
 * The title is built from the file name, and a double dash becomes a colon:
 * "02-admin--verify-and-monitor-survival.mp4" → "Admin: verify and monitor survival".
 */
const videos = import.meta.glob<string>('/src/assets/videos/guides/*/*.mp4', { query: '?url', import: 'default', eager: true });
const posters = import.meta.glob<string>('/src/assets/videos/guides/*/*-poster.{webp,png,jpg}', {
  query: '?url',
  import: 'default',
  eager: true,
});

export type ProjectGuide = {
  src: string;
  poster?: string;
  title: string;
  file: string;
};

/** Words that read better in their usual casing inside titles. */
const CASING: Record<string, string> = { dpwh: 'DPWH', qr: 'QR', pdf: 'PDF', csv: 'CSV' };

function titleFromFile(file: string): string {
  const text = file
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[-_.\s]*/, '')
    .replace(/--+/g, ':-')
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => {
      const colon = word.endsWith(':') ? ':' : '';
      const bare = colon ? word.slice(0, -1) : word;
      return (CASING[bare.toLowerCase()] ?? bare) + colon;
    })
    .join(' ');
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : 'How-to video';
}

const posterByBase = new Map<string, string>();
for (const [path, url] of Object.entries(posters)) {
  posterByBase.set(path.replace(/-poster\.[^.]+$/, ''), url);
}

const bySlug = new Map<string, ProjectGuide[]>();
for (const [path, src] of Object.entries(videos)) {
  const match = path.match(/guides\/([^/]+)\/([^/]+)$/);
  if (!match) continue;
  const [, slug, file] = match;
  const list = bySlug.get(slug) ?? [];
  list.push({ src, file, title: titleFromFile(file), poster: posterByBase.get(path.replace(/\.mp4$/, '')) });
  bySlug.set(slug, list);
}
for (const list of bySlug.values()) {
  list.sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }));
}

export function getProjectGuides(project: { slug: string }): ProjectGuide[] {
  return bySlug.get(project.slug) ?? [];
}
