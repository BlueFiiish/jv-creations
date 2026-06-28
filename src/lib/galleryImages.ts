// Eagerly map every optimized gallery photo by its slug so pages can look up
// images by `gallery.ts` slug. Keys are the bare slug (filename without ext).
import type { ImageMetadata } from 'astro';

const modules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/gallery/*.jpeg',
  { eager: true }
);

export const galleryImages: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(modules).map(([path, mod]) => {
    const slug = path.split('/').pop()!.replace('.jpeg', '');
    return [slug, mod.default];
  })
);

export function imageForSlug(slug: string): ImageMetadata {
  const img = galleryImages[slug];
  if (!img) throw new Error(`No gallery image found for slug "${slug}"`);
  return img;
}
