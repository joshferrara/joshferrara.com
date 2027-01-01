import type { ImageMetadata } from 'astro';
import cards from '../data/recapCards.json';

const images = import.meta.glob<ImageMetadata>('../assets/recap-cards/*.png', {
  eager: true, import: 'default',
});

export function recapCard(year?: number) {
  // A new recap can use the collection card until its photos have been chosen.
  const key = (year && Object.hasOwn(cards, year) ? year : 'index') as keyof typeof cards;
  const image = images[`../assets/recap-cards/${key}.png`];
  if (!image) throw new Error(`Missing ${key} share image. Run npm run recap:cards -- ${key}`);
  return { ...image, type: 'image/png', alt: cards[key].alt };
}
