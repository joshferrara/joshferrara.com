import type { ImageMetadata } from 'astro';
import beach from '../assets/recaps/watercolor.webp';
import mountain from '../assets/recaps/colorado-springs.webp';
import concert from '../assets/recaps/reunion-show.webp';
import snow from '../assets/recaps/snow-day.webp';
import sunset from '../assets/recaps/broadmoor.webp';

import frame2026_1459 from '../assets/recaps/2026/1459.webp';
import frame2026_4019 from '../assets/recaps/2026/4019.webp';
import frame2026_3813 from '../assets/recaps/2026/3813.webp';
import frame2026_4220 from '../assets/recaps/2026/4220.webp';
import frame2026_6208 from '../assets/recaps/2026/6208.webp';
import frame2024_37 from '../assets/recaps/recap-2024-37.webp';
import frame2024_99 from '../assets/recaps/recap-2024-99.webp';
import frame2024_86 from '../assets/recaps/recap-2024-86.webp';
import frame2024_195 from '../assets/recaps/recap-2024-195.webp';
import frame2024_126 from '../assets/recaps/recap-2024-126.webp';
import frame2023_476 from '../assets/recaps/recap-2023-476.webp';
import frame2023_436 from '../assets/recaps/recap-2023-436.webp';
import frame2023_429 from '../assets/recaps/recap-2023-429.webp';
import frame2023_410 from '../assets/recaps/recap-2023-410.webp';
import frame2023_501 from '../assets/recaps/recap-2023-501.webp';
import frame2022_506 from '../assets/recaps/recap-2022-506.webp';
import frame2022_518 from '../assets/recaps/recap-2022-518.webp';
import frame2022_509 from '../assets/recaps/recap-2022-509.webp';
import frame2022_520 from '../assets/recaps/recap-2022-520.webp';
import frame2022_522 from '../assets/recaps/recap-2022-522.webp';

export interface Frame {
  image: ImageMetadata;
  caption: string;
  alt: string;
  story: string;
  focus: string;
  thumbFocus?: string;
  leaveRoomForTitle?: boolean;
}

// The story IDs come from the corresponding MDX headings, including the
// double hyphens where an ampersand is removed from the heading.
export const cameraRolls: Partial<Record<number, Frame[]>> = {
  2026: [
    {
      image: frame2026_1459, caption: 'Disney World',
      alt: 'The four of us with friends in front of a Minnie Van after a day at EPCOT',
      story: 'back-to-disney-world-with-josh--alyssa', focus: '50% 24%', leaveRoomForTitle: true,
    },
    {
      image: frame2026_4019, caption: 'Swimming with Luca',
      alt: 'Luca swimming underwater with his arms outstretched',
      story: 'swimming-with-luca', focus: '50% 70%', thumbFocus: '50% 60%',
    },
    {
      image: frame2026_3813, caption: 'The Broadmoor',
      alt: 'Mountains reflected in the lake at The Broadmoor',
      story: 'messenger-cup', focus: '50% 48%',
    },
    {
      image: frame2026_4220, caption: 'Audubon Aquarium',
      alt: 'Looking up through the glass aquarium tunnel',
      story: 'the-aquarium-and-insectarium-with-the-boys', focus: '50% 75%', thumbFocus: '50% 75%',
    },
    {
      image: frame2026_6208, caption: 'Luca the artist',
      alt: 'Luca beaming in front of the art display',
      story: 'luca-the-artist', focus: '50% 6%', thumbFocus: '50% 6%',
    },
  ],
  2024: [
    {
      image: frame2024_37, caption: 'Magic Kingdom',
      alt: 'Cinderella Castle at the end of Main Street',
      story: 'walt-disney-world-with-gabi-luca-milo-josh--alyssa', focus: '50% 43%',
    },
    {
      image: frame2024_99, caption: 'Paris with friends',
      alt: 'The four of us under the Eiffel Tower at sunset',
      story: 'paris--the-eras-tour--disneyland-paris-with-gabi-josh--alyssa', focus: '50% 62%',
    },
    {
      image: frame2024_86, caption: 'The Eras Tour',
      alt: 'Taylor Swift on the big screen in Paris',
      story: 'paris--the-eras-tour--disneyland-paris-with-gabi-josh--alyssa', focus: '40% 45%',
    },
    {
      image: frame2024_195, caption: 'LSU baseball with Milo',
      alt: 'Milo holding up a hot dog in the stands',
      story: 'lsu-baseball-with-milo', focus: '50% 46%',
    },
    {
      image: frame2024_126, caption: 'Versailles',
      alt: 'Gabi and Josh in the Hall of Mirrors',
      story: 'paris--the-eras-tour--disneyland-paris-with-gabi-josh--alyssa', focus: '50% 40%',
    },
  ],
  2023: [
    {
      image: frame2023_476, caption: 'Pebble Beach',
      alt: 'On the golf course overlooking the Pacific',
      story: 'playing-golf-at-pebble-beach', focus: '50% 50%',
    },
    {
      image: frame2023_436, caption: 'Tiger Stadium',
      alt: 'Josh and Luca in the stands at an LSU game',
      story: 'lsu-football-with-luca', focus: '50% 43%',
    },
    {
      image: frame2023_429, caption: 'Colorado Springs',
      alt: 'Josh and Gabi by the lake at the Broadmoor',
      story: 'messenger-cup-with-gabi', focus: '50% 52%',
    },
    {
      image: frame2023_410, caption: 'Kindergarten graduation',
      alt: 'Luca in a green cap and gown at graduation',
      story: 'lucas-kindergarten-graduation', focus: '50% 46%',
    },
    {
      image: frame2023_501, caption: 'Better Than Ezra',
      alt: 'The band on stage under purple lights',
      story: 'better-than-ezra-at-lauberge', focus: '50% 68%',
    },
  ],
  2022: [
    {
      image: frame2022_506, caption: 'New Orleans',
      alt: 'Looking out the hotel window over the Mississippi River',
      story: 'new-orleans-w-the-boys', focus: '50% 44%',
    },
    {
      image: frame2022_518, caption: 'At the aquarium',
      alt: 'A little silhouette against a round aquarium window',
      story: 'new-orleans-w-the-boys', focus: '50% 50%',
    },
    {
      image: frame2022_509, caption: 'French Quarter',
      alt: 'Crossing the street in the French Quarter',
      story: 'new-orleans-w-the-boys', focus: '50% 60%',
    },
    {
      image: frame2022_520, caption: 'Underwater views',
      alt: 'The boys looking into a blue aquarium tank',
      story: 'new-orleans-w-the-boys', focus: '50% 50%',
    },
    {
      image: frame2022_522, caption: 'Milo turns 3',
      alt: 'Milo blowing out his birthday candle',
      story: 'milos-birthday', focus: '50% 55%',
    },
  ],
  2025: [
    {
      image: beach, caption: 'WaterColor, Florida',
      alt: 'The boys on a glowing bench by the beach at dusk',
      story: 'beach-trip-with-josh--alyssa', focus: '30% 24%',
    },
    {
      image: mountain, caption: 'Colorado Springs',
      alt: 'A mountain reflected in the lake at Colorado Springs',
      story: 'messenger-cup-with-gabi', focus: '50% 45%',
    },
    {
      image: concert, caption: 'As Cities Burn & Emery',
      alt: 'The reunion show under red and blue stage lights',
      story: 'concert-with-john-david--justin', focus: '50% 46%',
    },
    {
      image: snow, caption: 'Snow in Baton Rouge',
      alt: 'A dog running across the snow in Baton Rouge',
      story: 'snow-in-baton-rouge', focus: '45% 52%',
    },
    {
      image: sunset, caption: 'The Broadmoor',
      alt: 'The Broadmoor at sunset across the lake',
      story: 'messenger-cup-with-gabi', focus: '50% 45%',
    },
  ],
};

export const highlights: Partial<Record<number, string>> = {
  2025: 'Snow in Baton Rouge, Formula 1, and Saturday mornings in the kitchen.',
  2024: 'Disney World, the Eras Tour in Paris, and LSU baseball with Milo.',
  2023: 'Luca’s graduation, grocery mornings with Milo, and golf at Pebble Beach.',
  2022: 'New Orleans with the boys, John Mayer at the Garden, and a crawfish boil.',
};
