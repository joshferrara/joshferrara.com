import { readdirSync } from 'node:fs';

// The WordPress export still mentions photos that were never checked in.
// Leave the source intact so dropping in a recovered original repairs the post.
export function archiveMedia() {
  const files = new Set(readdirSync('public/wp-photos'));
  const photo = /<a href="https:\/\/joshferrara\.com\/wp-photos\/([\d-]+\.jpg)">\s*<img [^>]*>\s*<\/a>/gi;
  function visit(node) {
    // Inline HTML comes through remark as three separate tags.
    if (node.type === 'paragraph') {
      const parts = node.children;
      for (let i = 0; i + 2 < parts.length; i++) {
        if (parts[i].type === 'html' && parts[i].value.startsWith('<a href="https://joshferrara.com/wp-photos/')
          && parts[i+1].type === 'html' && parts[i+2].value === '</a>') {
          parts[i].value += parts[i+1].value + parts[i+2].value;
          parts.splice(i+1, 2);
        }
      }
    }
    if (node.type === 'html') {
      node.value = node.value.replace(photo, (html, name) => {
        if (!files.has(name)) return '<em class="missing-photo">[Original photo unavailable]</em>';
        const thumbnail = files.has('thumb.' + name) ? 'thumb.' + name : name;
        return html.replaceAll('https://joshferrara.com/wp-photos/', '/wp-photos/')
          .replace('thumb.' + name, thumbnail);
      });
    }
    node.children?.forEach(visit);
  }
  return (tree, file) => {
    if (file.path?.includes('/content/archive/')) visit(tree);
  };
}
