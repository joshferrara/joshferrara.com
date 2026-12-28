import type { ImageMetadata } from 'astro';
import { recapPhotos } from '../../lib/recapPhotos';

const photo = await recapPhotos(import.meta.glob<ImageMetadata>('../../assets/recaps/2025/*.webp', {
  eager: true,
  import: 'default',
}));

export const galleries = {
  cioppino: {
    title: 'Cioppino at The Preacher’s Son in Bentonville',
    items: [
      photo(4394, 'A bowl of cioppino with mussels and a long slice of toast'),
      photo(4391, 'The vaulted ceiling and dining room at The Preacher’s Son'),
    ],
  },
  ruthsChris: {
    title: 'Ruth’s Chris with the boys',
    items: [
      photo(4516, 'Five friends around the table at Ruth’s Chris in December'),
      photo(4510, 'A candlelit table before dinner at Ruth’s Chris'),
      photo(4472, 'Steak at Ruth’s Chris before the September concert'),
    ],
  },
  gumbo: {
    title: 'Making gumbo at home',
    items: [
      photo(5224, 'Sausage simmering in a pot of gumbo'),
      photo(5220, 'Stirring the roux for a late-night batch of gumbo'),
    ],
  },
  ramen: {
    title: 'Ramen all year',
    items: [
      photo(2210, 'Ramen topped with sliced steak'),
      photo(2199, 'A bowl of ramen with fried eggs'),
      photo(2204, 'Ramen with a fried egg and slices of meat'),
      photo(2225, 'A bag of MìLà frozen noodles'),
    ],
  },
  pluckers: {
    title: 'Pluckers in Southlake with Andrew',
    items: [
      photo(4169, 'Andrew unpacking Pluckers wings at the hotel'),
      photo(4167, 'Outside Pluckers in Southlake at night'),
    ],
  },
  daytrader: {
    title: 'The Daytrader in Seaside',
    items: [
      photo(4216, 'A seaside selfie on the way to dinner'),
      photo(3552, 'Dinner on the patio at The Daytrader'),
    ],
  },
};
