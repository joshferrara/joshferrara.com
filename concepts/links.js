// In the file-based demo, open site destinations in the existing Astro build.
if (location.protocol === 'file:') {
  document.addEventListener('click', event => {
    const link = event.target.closest('a')
    const path = link?.getAttribute('href')
    if (event.defaultPrevented || !path?.startsWith('/')) return
    event.preventDefault()
    const url = new URL('../../dist/client' + path, location.href)
    if (url.pathname.endsWith('/')) url.pathname += 'index.html'
    window.open(url.href, '_blank', 'noopener')
  })
}
