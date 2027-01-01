import type { ImageMetadata } from 'astro';
import { recapPhotos } from '../../lib/recapPhotos';

const photo = await recapPhotos(import.meta.glob<ImageMetadata>('../../assets/recaps/2026/*.webp', {
  eager: true,
  import: 'default',
}));

export const galleries = {
  miami: {
    title: 'Miami',
    items: [
      photo(480, 'The leadership team on the sand in South Beach'),
      photo(389, 'The pool and palm trees overlooking the water in Miami at night'),
      photo(457, 'The team under a neon sign at Puttshack'),
      photo(470, 'Riding bikes along the beach in Miami'),
    ],
  },
  lodge: {
    title: 'Back to Disney World',
    items: [
      photo(1131, 'Our group in front of a Minnie Van after a day at EPCOT'),
      photo(1385, 'Josh and the boys overlooking the Wilderness Lodge lobby'),
      photo(883, 'Milo curled up by the fireplace at Wilderness Lodge'),
      photo(888, 'Boat ride across the lake with the boys'),
      photo(616, 'On the escalator with the boys at the Orlando airport'),
    ],
  },
  animalKingdom: {
    title: 'Animal Kingdom',
    items: [
      photo(838, 'Bundled up in a poncho for Kali River Rapids'),
      photo(797, 'A selfie with Milo at Animal Kingdom'),
      photo(847, 'A gorilla in a sunny clearing at Animal Kingdom'),
    ],
  },
  epcot: {
    title: 'EPCOT',
    items: [
      photo(1060, 'A portrait under the glass roof of the Living with the Land greenhouse'),
      photo(1125, 'Fireworks over World Showcase Lagoon'),
      photo(1019, 'Walking through the EPCOT greenhouses on the Behind the Seeds tour'),
      photo(1067, 'Watching a model train wind through the miniature village at EPCOT'),
      photo(1133, 'A photo with Fraser at EPCOT'),
    ],
  },
  birthday: {
    title: 'Josh’s birthday',
    items: [
      photo(1138, 'Ready to try indoor skydiving in red flight suits'),
      photo(1162, 'Sharing a drink under the blue lights at Trader Sam’s'),
      photo(1173, 'Floating in the wind tunnel at iFLY'),
      photo(1167, 'Dinner at California Grill'),
    ],
  },
  disneySprings: {
    title: 'Disney Springs',
    items: [
      photo(1184, 'Pasta at Maria & Enzo’s in Disney Springs'),
      photo(1182, 'The boys bundled up on the bus'),
    ],
  },
  hollywoodStudios: {
    title: 'Hollywood Studios',
    items: [
      photo(1202, 'Posing in front of the Millennium Falcon in Galaxy’s Edge'),
      photo(694, 'A drink at Oga’s Cantina in Galaxy’s Edge'),
      photo(728, 'Hands up on Rock ’n’ Roller Coaster'),
      photo(1227, 'Galaxy’s Edge lit up at night'),
    ],
  },
  magicKingdom: {
    title: 'Magic Kingdom',
    items: [
      photo(899, 'Gabi and Milo in his yellow raincoat at Tiana’s Bayou Adventure'),
      photo(1298, 'A big grin at the end of the PeopleMover ride'),
      photo(909, 'Our log going over the drop on Tiana’s Bayou Adventure'),
      photo(1273, 'Walking toward Cinderella Castle together'),
      photo(1323, 'Watching the Magic Kingdom fireworks together'),
      photo(1348, 'The view from the boat back to Wilderness Lodge at night'),
    ],
  },
  zoo: {
    title: 'Baton Rouge Zoo',
    items: [
      photo(1565, 'Both boys riding together in the wagon at the zoo'),
      photo(1559, 'Stopping by an animal enclosure at the Baton Rouge Zoo'),
    ],
  },
  gala: {
    title: 'Growing Agape Gala',
    items: [
      photo(1667, 'Gabi and Josh in the Growing Agape Gala photo booth'),
      photo(1672, 'The decorated auditorium and stage at the gala'),
    ],
  },
  samIAm: {
    title: 'Sam-I-Am',
    items: [
      photo(1735, 'Luca in a tall red hat and yellow shirt with his green eggs and ham'),
    ],
  },
  crawfete: {
    title: 'Crawfête',
    items: [
      photo(1973, 'Four group pictures from the Crawfête photo booth'),
      photo(1957, 'Crawfish on a red gingham table at Crawfête'),
    ],
  },
  museum: {
    title: 'LSU Rural Life Museum with Luca',
    items: [
      photo(2488, 'Luca’s class outside one of the museum’s historic buildings'),
      photo(2473, 'Exploring the grounds of the LSU Rural Life Museum'),
    ],
  },
  wedding: {
    title: 'Andy’s wedding in Austin',
    items: [
      photo(2550, 'Andy and his bride walking in together'),
      photo(2529, 'A selfie at Butler Pitch & Putt before the wedding'),
      photo(2534, 'A sunny afternoon on the pitch and putt course in Austin'),
    ],
  },
  boys: {
    title: 'A couple of days with the boys',
    items: [
      photo(2666, 'Milo on the levee at sunset with the bridge behind him'),
      photo(2939, 'A family photo after Luca’s school ceremony'),
      photo(2680, 'Milo running across the grass by the river'),
      photo(2929, 'Luca holding his certificate at the end of the school year'),
    ],
  },
  newOrleans: {
    title: 'An afternoon in New Orleans',
    items: [
      photo(1606, 'A group photo outside in New Orleans'),
      photo(1602, 'Out on a walk with the boys in New Orleans'),
    ],
  },
  swagat: {
    title: 'Swagat with Dillon',
    items: [
      photo(3168, 'Sitting by the window at Swagat'),
      photo(3170, 'A plate of naan and curries at dinner with Dillon'),
    ],
  },
  concert: {
    title: 'Underoath at Chelsea’s Live',
    items: [
      photo(3581, 'Underoath onstage under purple lights at Chelsea’s Live'),
      photo(3572, 'Justin and John David at dinner before the show'),
      photo(3595, 'The illuminated Chelsea’s Live sign after the concert'),
    ],
  },
  messengerCup: {
    title: 'Messenger Cup',
    items: [
      photo(3690, 'A selfie on the golf course at The Broadmoor'),
      photo(3813, 'Mountains reflected in the lake at The Broadmoor'),
      photo(3755, 'The flag on a green with the mountains in the background'),
      photo(3784, 'Closest-to-the-pin results on the screen at Messenger Cup'),
      photo(3747, 'All dressed up for Messenger Cup'),
    ],
  },
  swimming: {
    title: 'Swimming with Luca',
    items: [
      photo(4019, 'Luca swimming underwater with his arms outstretched'),
      photo(4003, 'Luca coming up for air with his goggles on'),
      photo(4746, 'A family selfie at the edge of the pool'),
    ],
  },
  movies: {
    title: 'Luca’s end-of-summer list',
    items: [
      photo(3958, 'The boys watching Minions & Monsters in the theater'),
      photo(3964, 'Taking a seat in a big blue theater chair'),
    ],
  },
  aquarium: {
    title: 'Audubon Aquarium and Insectarium',
    items: [
      photo(4275, 'Posing inside a giant set of shark jaws at Audubon Aquarium'),
      photo(4220, 'Looking up through the glass aquarium tunnel'),
      photo(4255, 'Watching jellyfish drift through a blue tank'),
      photo(4185, 'Milo looking into an exhibit at the Audubon Insectarium'),
      photo(4210, 'A selfie in front of the aquarium tank'),
    ],
  },
  fourthGrade: {
    title: 'Fourth grade',
    items: [
      photo(4045, 'Luca holding his first day of fourth grade sign'),
    ],
  },
  artist: {
    title: 'Luca the artist',
    items: [
      photo(6208, 'Luca beaming in front of the art display'),
    ],
  },
  golf: {
    title: 'Golf with the team in Fort Worth',
    items: [
      photo(4931, 'Lining up a golf shot as the sun sets in Fort Worth'),
      photo(4929, 'A shot out of the bunker in Fort Worth'),
    ],
  },
  science: {
    title: 'Louisiana Art & Science Museum',
    items: [
      photo(5718, 'Luca looking back at Milo on the museum stairs'),
      photo(4973, 'Josh and Milo in the museum’s art gallery'),
      photo(4992, 'Milo in his tie-dye shirt climbing the museum stairs'),
    ],
  },
  cardiology: {
    title: 'Good news for Milo',
    items: [
      photo(5272, 'Sitting together in the waiting room before Milo’s appointment'),
    ],
  },
  poem: {
    title: 'Luca’s poem',
    items: [
      photo(5315, 'Luca reading his poem into the microphone'),
      photo(5314, 'The audience gathered for the class poetry reading'),
    ],
  },
  f1: {
    title: 'Formula 1 with Gabi and friends',
    items: [
      photo(5417, 'The matching Kimi Antonelli shirts laid out together'),
      photo(5641, 'A cutout of Kimi Antonelli in his Mercedes cap'),
    ],
  },
  movieNight: {
    title: 'Movies with Luca',
    items: [
      photo(5944, 'Josh and Luca outside on their movie outing'),
      photo(5947, 'Luca settling into his seat for The Cat in the Hat'),
    ],
  },
  thanksgiving: {
    title: 'Thanksgiving',
    items: [
      photo(5926, 'Everyone gathered around the table for an early Thanksgiving dinner'),
      photo(5978, 'A family moment around the kitchen counter on Thanksgiving'),
    ],
  },
  birthdayLunch: {
    title: 'Birthday lunch and tacos',
    items: [
      photo(2718, 'Birthday lunch with Justin and Brent'),
      photo(2715, 'A tray of chargrilled oysters at Mike Anderson’s'),
      photo(2735, 'Tacos and chips at an outdoor table at Barracuda'),
    ],
  },
  goldenBee: {
    title: 'The Golden Bee',
    items: [
      photo(3669, 'Fish and chips and a Black & Tan at The Golden Bee'),
    ],
  },
  pizza: {
    title: 'Prince Street Pizza',
    items: [
      photo(5170, 'A whole pepperoni pizza from Prince Street Pizza'),
      photo(5169, 'A slice of pepperoni pizza in a Prince Street Pizza box'),
    ],
  },
  beakAndBarrel: {
    title: 'The Beak and Barrel',
    items: [
      photo(1256, 'A room full of pirates and guests at The Beak and Barrel'),
      photo(1261, 'The parrot behind the bar at The Beak and Barrel'),
    ],
  },
  pluckers: {
    title: 'Pluckers',
    items: [
      photo(2558, 'A close-up of the wings at Pluckers in Austin'),
    ],
  },
  christmas: {
    title: 'Christmas',
    items: [
      photo(7581, 'A Christmas hug in front of the tree'),
      photo(7550, 'Milo surrounded by gifts on the couch'),
      photo(7524, 'Milo stretched out beside a glowing toy on Christmas morning'),
      photo(7543, 'Luca trying out the new swing'),
      photo(7571, 'Luca showing off his waffle fry pillow'),
      photo(7593, 'A sampler of four soups at Soupmus'),
      photo(7596, 'The family opening gifts in the living room'),
      photo(7603, 'Opening a gift during the Golden Elephant'),
      photo(7607, 'Presenting the Golden Elephant awards'),
      photo(6447, 'Milo in a red Christmas shirt in front of the tree'),
      photo(6227, 'Admiring the lights on the Christmas tree'),
      photo(6213, 'A handmade ornament hanging on the Christmas tree'),
    ],
  },
  louisianaLights: {
    title: 'Christmas lights at Burden',
    items: [
      photo(7701, 'All five of us in front of the big red letters at Louisiana Lights'),
      photo(7707, 'Luca and Milo sharing a glowing yellow swing'),
      photo(7702, 'White birds made of lights in the branches of a live oak'),
      photo(7703, 'Josh and Milo under a tunnel of twinkling lights'),
      photo(7705, 'Milo stepping across circles of colored light'),
      photo(7706, 'Luca curled up in a glowing green swing'),
      photo(7708, 'Walking together under the blue and green lights in the trees'),
      photo(7704, 'A selfie in the middle of the blue and purple lights'),
      photo(7709, 'Gabi and Milo hugging under the lights'),
    ],
  },
};
