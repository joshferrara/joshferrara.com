import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(({ url, redirect }, next) => {
  // Redirect /blog/[slug]/ to /writing/[slug]/
  const blogMatch = url.pathname.match(/^\/blog\/(.+?)\/?\s*$/);
  if (blogMatch) {
    return redirect(`/writing/${blogMatch[1]}/`, 301);
  }

  // Preserve the short links to the recaps now hosted on this site.
  const recap = url.pathname.match(/^\/(2022|2023|2024|2025)\/?$/);
  if (recap) return redirect(`/recaps/${recap[1]}/`, 301);

  return next();
});
