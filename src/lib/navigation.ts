export const sections = [
  { title: 'About Josh', links: [
    ['About me', '/about/'], ['Now', '/now/'], ['Lists', '/lists/'], ['Travel', '/travel/'], ['Annual recaps', '/recaps/'],
  ] },
  { title: 'Writing & work', links: [
    ['Writing', '/writing/'], ['Building', '/projects/'], ['Guides', '/guides/'], ['Talks', '/talks/'],
  ] },
  { title: 'On the shelves', links: [
    ['Reading', '/reading/'], ['Watching', '/watching/'], ['Listening', '/listening/'],
    ['Podcasts', '/podcasts/'], ['Favorites', '/favorites/'],
  ] },
] as const;

export const archives = { title: 'From the archive', links: [
  ['Blog archive', '/archive/'], ['Tweets', '/tweets/'],
] } as const;

export const illustrated = [
  { topic: 'Writing', icon: 'pen' },
  { topic: 'Projects', icon: 'computer' },
  { topic: 'Listening', icon: 'record' },
  { topic: 'Watching', icon: 'television' },
  { topic: 'Reading', icon: 'books' },
  { topic: 'Recaps', icon: 'camera' },
] as const;
