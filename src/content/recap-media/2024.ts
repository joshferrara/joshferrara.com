import type { ImageMetadata } from 'astro';
import { recapPhotos } from '../../lib/recapPhotos';

const photo = await recapPhotos(import.meta.glob<ImageMetadata>('../../assets/recaps/2024/*.webp', {
  eager: true,
  import: 'default',
}));

export const galleries = {
  bayArea: {
    title: 'Bay Area Summer',
    items: [
      photo(2474, 'A group photo on a rocky overlook in Marin'),
      photo(5045, 'Milo riding on Josh’s shoulders in Healdsburg'),
      photo(5071, 'Luca on the patio with the hills of Healdsburg behind him'),
      photo(2478, 'Josh and Milo on a hike above the bay'),
      photo(2771, 'Milo peeking over a giant log at the playground'),
      photo(3137, 'A family selfie in the theater'),
      photo(3165, 'Walking along a cliffside path above the Pacific'),
    ],
  },
  messengerCup: {
    title: 'Messenger Cup',
    items: [
      photo(1565, 'A tee shot at The Broadmoor with mountains behind the course'),
      photo(1596, 'The Broadmoor across the lake on a clear afternoon'),
      photo(1542, 'Three guests on the red carpet at the Messenger Cup'),
      photo(1577, 'A white flag on the putting green below the mountains'),
      photo(1593, 'A pint at the bar at The Broadmoor'),
    ],
  },
  secondGrade: {
    title: 'Second Grade for Luca',
    items: [
      photo(1667, 'Luca looking back on his way to the car for second grade'),
      photo(1665, 'Luca walking past the car on his first morning of school'),
      photo(1675, 'Luca heading into school with his backpack'),
    ],
  },
  lsuFootball: {
    title: 'LSU Football with Luca',
    items: [
      photo(1046, 'Josh and Luca grinning in the stands at Tiger Stadium'),
      photo(1055, 'The sun setting over Tiger Stadium during the game'),
      photo(1079, 'Luca watching the field with his hands cupped around his mouth'),
      photo(1095, 'Josh and Luca counting on their fingers in the stands'),
      photo(1119, 'Luca posing beside the bronze tiger after the game'),
      photo(1132, 'Luca leaning in for a closer look at the tiger statue'),
    ],
  },
  brad: {
    title: 'Hanging with Brad Duplechain',
    items: [
      photo(4424, 'Brad and Josh sitting together on the flight home from Dallas'),
    ],
  },
  fieldTrip: {
    title: 'Field Trip with Luca',
    items: [
      photo(1209, 'Luca smiling as he examines a stuffed animal at Knock Knock'),
      photo(1173, 'Luca building a bridge out of wooden blocks'),
      photo(1225, 'Luca making bubbles at the museum'),
      photo(1218, 'Luca exploring an interactive exhibit by a river projection'),
      photo(1275, 'Luca working on a wheel in the play garage'),
    ],
  },
  miniGolf: {
    title: 'Mini Golf with Gabi, Luca, & Milo',
    items: [
      photo(1341, 'Luca lining up a putt while Gabi and Milo watch'),
      photo(1372, 'Helping Milo putt on the miniature golf course'),
      photo(1312, 'Milo on Josh’s shoulders in the afternoon sun'),
      photo(1332, 'The boys on the green at Celebration Station'),
      photo(1352, 'Gabi and Milo on the miniature golf course'),
    ],
  },
  californiaGrill: {
    title: 'California Grill at Disney World',
    items: [
      photo(3685, 'Milo trying his first steak at California Grill'),
      photo(3688, 'A game of giant Connect Four after dinner at Disney World'),
    ],
  },
  zapi: {
    title: 'Zapi in Paris',
    items: [
      photo(4039, 'The Caesar salad at Zapi in Paris'),
      photo(2272, 'Rigatoni in red sauce at Zapi'),
      photo(4041, 'Zapi’s menu in the upstairs dining room'),
    ],
  },
  auPiedDeCochon: {
    title: 'Au Pied de Cochon in Paris',
    items: [
      photo(3847, 'Steak and greens at Au Pied de Cochon'),
      photo(2271, 'A late-night plate at Au Pied de Cochon'),
      photo(3843, 'The French menu at Au Pied de Cochon'),
    ],
  },
  marin: {
    title: 'Cooking in Marin',
    items: [
      photo(2994, 'A bowl of pasta with sliced chicken at home in Marin'),
      photo(2992, 'Chicken browning in a skillet'),
      photo(2676, 'A bowl of greens and shaved cheese at the dinner table'),
      photo(2326, 'Tacos and guacamole at home in Marin'),
      photo(2673, 'A homemade salad topped with chicken and croutons'),
    ],
  },
  smugglersCove: {
    title: 'Smuggler’s Cove in San Francisco',
    items: [
      photo(3166, 'The Boathouse bar inside Smuggler’s Cove'),
    ],
  },
  pluckers: {
    title: 'My last meal at Pluckers in Baton Rouge',
    items: [
      photo(3496, 'Josh across the table with wings at Pluckers in Baton Rouge'),
    ],
  },
  popcorn: {
    title: 'Popcorn at home',
    items: [
      photo(2116, 'A big metal bowl of popcorn on the bed'),
    ],
  },
  dumpTacos: {
    title: 'Dump tacos in San Rafael',
    items: [
      photo(2682, 'Street tacos with lime and salsa on a paper plate'),
      photo(2680, 'The taco truck parked outside the dump in San Rafael'),
    ],
  },
  gumbo: {
    title: 'Perfecting my gumbo',
    items: [
      photo(5134, 'A bowl of gumbo with a scoop of white rice'),
      photo(5133, 'Sliced sausage cooking in a pot on Thanksgiving'),
    ],
  },
};
