import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';

export type Project = CollectionEntry<'projects'>;

export interface ProjectView {
  id: string;
  data: Project['data'];
  desktop?: ImageMetadata;
  mobile?: ImageMetadata;
}

// Screenshots are found by filename, so adding one never needs a code change.
const shots = import.meta.glob<ImageMetadata>(
  '/src/content/projects/*/{desktop,mobile}.{webp,png,jpg,jpeg}',
  { eager: true, import: 'default' },
);

function findShot(id: string, kind: 'desktop' | 'mobile'): ImageMetadata | undefined {
  const prefix = `/src/content/projects/${id}/${kind}.`;
  const key = Object.keys(shots).find((k) => k.startsWith(prefix));
  return key ? shots[key] : undefined;
}

/** All projects in page order, with their screenshots. */
export async function getProjects(): Promise<ProjectView[]> {
  const all = await getCollection('projects');
  return all
    .sort((a, b) => a.data.order - b.data.order)
    .map(({ id, data }) => ({ id, data, desktop: findShot(id, 'desktop'), mobile: findShot(id, 'mobile') }));
}
