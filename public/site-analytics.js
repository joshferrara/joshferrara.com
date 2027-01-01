(() => {
  // Isolate this site's tag from dataLayer events in archived third-party pages.
  if (location.hostname !== 'joshferrara.com' || window.siteDataLayer) return;

  const measurementId = 'G-V53KH0QYEB';
  const projectId = document.currentScript.dataset.projectId;
  window.siteDataLayer = [];
  function gtag() { window.siteDataLayer.push(arguments); }

  gtag('js', new Date());
  gtag('set', { allow_google_signals: false, allow_ad_personalization_signals: false });
  gtag('config', measurementId);
  if (projectId) gtag('config', projectId);

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId + '&l=siteDataLayer';
  document.head.appendChild(tag);

  // The stream counts full loads automatically. Its history tracking is off.
  let previous = location.href;
  document.addEventListener('astro:page-load', () => {
    if (location.href === previous) return;
    gtag('event', 'page_view', {
      send_to: measurementId,
      page_location: location.href,
      page_title: document.title,
      page_referrer: previous,
    });
    previous = location.href;
  });
})();
