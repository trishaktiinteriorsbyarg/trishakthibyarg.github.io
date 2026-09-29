import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

// Drafts render in `astro dev`, and in a preview build with PUBLIC_SHOW_DRAFTS=true.
// They never reach a normal production build.
export const showDrafts = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === 'true';

export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => showDrafts || !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || (b.data.year ?? 0) - (a.data.year ?? 0));
}

export async function getFeaturedProjects(limit = 3): Promise<Project[]> {
  const projects = await getProjects();
  const featured = projects.filter((p) => p.data.featured);
  return (featured.length ? featured : projects).slice(0, limit);
}

export const projectHref = (p: Project) => `/work/${p.id}/`;

/** "Residence · Kokapet", or just the subtype while the place is unconfirmed. */
export const projectMeta = (p: Project) => [p.data.subtype, p.data.location].filter(Boolean).join(' · ');

/** Stable, CSS-safe view-transition name for a project's cover image. */
export const coverTransition = (p: Project) => `cover-${p.id}`;

/** Drawing-sheet number for a project, by its position in getProjects(): 01.01, 01.02 ... */
export const sheetNo = (index: number) => `01.${String(index + 1).padStart(2, '0')}`;

export type Photo = Project['data']['gallery'][number];

/** Gallery grouped into rooms, in the order each room first appears. */
export function roomsOf(p: Project): { room: string; photos: Photo[] }[] {
  const name = (g: Photo) => g.room ?? 'The house';
  return [...new Set(p.data.gallery.map(name))].map((room) => ({
    room,
    photos: p.data.gallery.filter((g) => name(g) === room),
  }));
}

/**
 * Figure numbers in project-page order (room by room), keyed by image path, so
 * the same photo carries the same number wherever it appears. Written the way a
 * drawing set cites a detail, number over sheet: "3/01.01" is figure 3 on sheet
 * 01.01, which cannot be mistaken for a Process sub-sheet like 02.1.
 */
export function figureNumbers(p: Project, index: number): Map<string, string> {
  const sheet = sheetNo(index);
  const map = new Map<string, string>();
  let n = 0;
  for (const { photos } of roomsOf(p)) for (const photo of photos) map.set(photo.src.src, `${++n}/${sheet}`);
  return map;
}
