/** Calendar dates in content must not move to the preceding day in local time. */
export function formatDate(date: Date, options: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric', year: 'numeric' }) {
  return date.toLocaleDateString('en-US', { ...options, timeZone: 'UTC' });
}

export function isDiscoverable(entry: { id: string; data: { visibility?: string } }) {
  return !entry.id.startsWith('_') && (entry.data.visibility ?? 'public') === 'public';
}

export function readingTime(body = '') {
  return Math.max(1, Math.round(body.trim().split(/\s+/).filter(Boolean).length / 200));
}

export function excerpt(body = '', length = 180) {
  const plain = body.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]*>/g, '').replace(/[#*_`~]/g, '').replace(/\s+/g, ' ').trim();
  return plain.length > length ? `${plain.slice(0, length).replace(/\s+\S*$/, '')}…` : plain;
}

export const contactHref = 'mailto:joshferrara@gmail.com';

export const selectedWriting = [
  { id: 'ai-that-actually-works', description: 'What useful AI workflows have in common—and how to build your own.' },
  { id: 'a-little-late-to-country-music', description: 'On changing your mind, finding your taste, and finally hearing what you were missing.' },
  { id: 'sharp-tools-and-interesting-problems', description: 'The tools matter. So does giving good people a problem worth solving.' },
];

export const snowPhoto = 'https://images.joshferrara.com/recaps/2025/moments/snow-in-baton-rouge/007-img-4413.jpeg';

/** Original photographs stay remote; Cloudflare serves appropriately sized versions. */
export function photoUrl(src: string, width = 1000) {
  const prefix = 'https://images.joshferrara.com/';
  return src.startsWith(prefix) && !src.includes('/cdn-cgi/image/')
    ? `${prefix}cdn-cgi/image/width=${width},quality=82,format=auto/${src.slice(prefix.length)}`
    : src;
}

export function chapterId(title: string) {
  return title.toLowerCase().replace(/&amp;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
