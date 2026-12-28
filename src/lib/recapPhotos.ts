import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

export async function recapPhotos(originals: Record<string, ImageMetadata>) {
  const images = new Map(await Promise.all(
    Object.entries(originals).map(async ([path, image]) => {
      const id = Number(path.split('/').pop()!.replace('.webp', ''));
      const thumb = await getImage({ src: image, width: 720, format: 'webp', quality: 82 });
      return [id, { src: image.src, thumb: thumb.src, width: image.width, height: image.height }] as const;
    }),
  ));

  return (id: number, alt: string) => {
    const image = images.get(id);
    if (!image) throw new Error(`Missing recap photo ${id}`);
    return { ...image, alt };
  };
}
