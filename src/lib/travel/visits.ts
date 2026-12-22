import type { Map as TravelMap } from 'maplibre-gl';

// No device positions, source identifiers, timestamps, or notes in this feed.
type Row = [name: string, area: string, lng: number, lat: number, dateSpan: string, count: number];
type Place = { name: string; area: string; lng: number; lat: number; detail: string; x: number; y: number };
type View = { center: [number, number]; zoom: number };

export function northing(lat: number) {
  return Math.asinh(Math.tan((lat * Math.PI) / 180)) / (2 * Math.PI);
}

function place([name, area, lng, lat, dateSpan, count]: Row): Place {
  const detail = dateSpan + ' · ' + count + (count === 1 ? ' visit' : ' visits');
  return { name, area, lng, lat, detail, x: lng / 360, y: northing(lat) };
}

let pending: Promise<Place[]> | undefined;
function loadPlaces() {
  // Share one request across Astro navigations. Keep the hero image and map higher priority.
  return pending ??= fetch('/data/travel-visits.json', { priority: 'low' })
    .then(async response => {
      if (!response.ok) throw new Error('Visit feed unavailable');
      const rows: Row[] = await response.json();
      return rows.map(place);
    })
    .catch(() => {
      pending = undefined;
      return [];
    });
}

function normalize(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function createVisits(root: HTMLElement, getMap: () => TravelMap | undefined, duration: number) {
  const canvas = root.querySelector<HTMLCanvasElement>('.visit-layer')!;
  const browse = root.querySelector<HTMLButtonElement>('[data-browse]')!;
  const dialog = root.querySelector<HTMLDialogElement>('.visit-list')!;
  const heading = dialog.querySelector('h2')!;
  const input = dialog.querySelector('input')!;
  const scope = dialog.querySelector<HTMLButtonElement>('[data-scope]')!;
  const results = dialog.querySelector<HTMLElement>('.results')!;
  const status = dialog.querySelector<HTMLElement>('[role=status]')!;
  const card = root.querySelector<HTMLElement>('.visit-card')!;
  const ctx = canvas.getContext('2d');
  let places: Place[] = [];
  let dots: Place[] = [];
  let dotLevel = -Infinity;
  const dot = document.createElement('canvas');
  let dotRadius = 0;
  let dotRatio = 0;
  let scale = 0, cx = 0, cy = 0, width = 0, height = 0;
  let selected: Place | undefined;
  let disposed = false;
  let subset: Place[] = [];
  let worldwide = false;

  function projectX(x: number) {
    const delta = x - cx;
    return width / 2 + (delta - Math.round(delta)) * scale;
  }
  function projectY(y: number) {
    return height / 2 + (cy - y) * scale;
  }

  // Stamp a single solid dot at each actual location. Only the tap targets
  // are grouped, so nearby countries never get averaged into the ocean.
  function makeDot(radius: number, ratio: number) {
    if (radius === dotRadius && ratio === dotRatio) return;
    dotRadius = radius;
    dotRatio = ratio;
    const size = 12;
    dot.width = dot.height = Math.round(size * ratio);
    const brush = dot.getContext('2d')!;
    brush.scale(dot.width / size, dot.height / size);
    brush.beginPath();
    brush.ellipse(6, 6, radius, radius * 0.97, 0.25, 0, Math.PI * 2);
    brush.lineWidth = 1.4;
    brush.strokeStyle = '#fffaf0';
    brush.stroke();
    brush.fillStyle = '#52665f';
    brush.fill();
  }

  function paint() {
    if (!ctx || !places.length) return;
    ctx.clearRect(0, 0, width, height);
    for (const p of dots) {
      const x = projectX(p.x), y = projectY(p.y);
      if (x < -6 || y < -6 || x > width + 6 || y > height + 6) continue;
      ctx.drawImage(dot, x - 6, y - 6, 12, 12);
    }
    if (selected) {
      const x = projectX(selected.x), y = projectY(selected.y);
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#fffaf0';
      ctx.fillStyle = '#164936';
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      card.toggleAttribute('data-bottom', y < height / 2);
    }
  }

  function draw(view: View, w: number, h: number) {
    width = w;
    height = h;
    scale = 512 * 2 ** view.zoom;
    cx = view.center[0] / 360;
    cy = northing(view.center[1]);
    if (!places.length) return;
    // Skip redundant paint calls for dots less than a pixel apart.
    // Keep a real location for every mark and all records for hit testing.
    const level = Math.ceil(view.zoom);
    if (dotLevel !== level) {
      dotLevel = level;
      const pixels = 512 * 2 ** level;
      const seen = new Set<string>();
      dots = places.filter(p => {
        const key = Math.floor(p.x * pixels) + ',' + Math.floor(p.y * pixels);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }
    const ratio = Math.min(2, window.devicePixelRatio);
    if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    makeDot(2.35 + Math.min(1.65, Math.max(0, view.zoom - 2) * 0.15), ratio);
    paint();
  }

  function dismiss() {
    if (!selected) return;
    selected = undefined;
    card.hidden = true;
    paint();
  }

  function show(p: Place, locate = false) {
    dialog.close();
    const map = getMap();
    if (locate && map) {
      map.easeTo({ center: [p.lng, p.lat], zoom: Math.max(map.getZoom(), 12), duration });
    }
    selected = p;
    card.querySelector('strong')!.textContent = p.name;
    card.querySelector('span')!.textContent = p.area;
    card.querySelector('small')!.textContent = p.detail;
    card.hidden = false;
    paint();
    if (locate) card.focus({ preventScroll: true });
  }

  function search() {
    const query = normalize(input.value.trim());
    const pool = worldwide ? places : subset;
    const matches = query ? pool.filter(p => normalize(p.name + ' ' + p.area).includes(query)) : pool;
    status.textContent = matches.length.toLocaleString() + (matches.length === 1 ? ' place' : ' places');
    scope.textContent = worldwide ? 'Back to selection' : 'Search worldwide';
    results.replaceChildren();
    results.scrollTop = 0;
    let offset = 0;
    function more() {
      for (const p of matches.slice(offset, offset + 40)) {
        const row = document.createElement('button');
        const detail = document.createElement('span');
        row.type = 'button';
        row.textContent = p.name;
        detail.textContent = [p.area, p.detail].filter(Boolean).join(' · ');
        row.append(detail);
        row.onclick = () => show(p, true);
        results.append(row);
      }
      offset += 40;
      if (offset < matches.length) {
        const next = document.createElement('button');
        next.type = 'button';
        next.textContent = 'Show more';
        next.onclick = () => {
          more();
          next.nextElementSibling?.scrollIntoView({ block: 'nearest' });
          (next.nextElementSibling as HTMLElement)?.focus();
          next.remove();
        };
        results.append(next);
      }
    }
    more();
  }

  function openList(items: Place[], nearby = false) {
    dismiss();
    heading.textContent = nearby ? 'Places near this spot' : 'Places visited';
    subset = items;
    worldwide = false;
    scope.hidden = items.length === places.length;
    input.value = '';
    search();
    dialog.showModal();
  }

  function nearest(x: number, y: number) {
    let hit: Place | undefined;
    let best = 20 ** 2;
    for (const p of places) {
      const dx = projectX(p.x) - x;
      if (Math.abs(dx) > 20) continue;
      const distance = dx * dx + (projectY(p.y) - y) ** 2;
      if (distance < best) {
        best = distance;
        hit = p;
      }
    }
    return hit;
  }

  function tap(x: number, y: number) {
    const hit = nearest(x, y);
    if (!hit) return dismiss();
    const px = projectX(hit.x), py = projectY(hit.y);
    const nearby = places.filter(p =>
      (projectX(p.x) - px) ** 2 + (projectY(p.y) - py) ** 2 <= 9 ** 2
    );
    if (nearby.length === 1) show(hit);
    else openList(nearby, true);
  }

  browse.onclick = () => openList(places.filter(p => {
    const x = projectX(p.x), y = projectY(p.y);
    return x >= 0 && x <= width && y >= 0 && y <= height;
  }));
  input.oninput = search;
  scope.onclick = () => { worldwide = !worldwide; search(); };
  dialog.querySelector<HTMLButtonElement>('header button')!.onclick = () => dialog.close();
  dialog.onclose = () => results.replaceChildren();
  const close = () => { dismiss(); browse.focus({ preventScroll: true }); };
  card.querySelector('button')!.onclick = close;
  root.onkeydown = e => {
    if (e.key === 'Escape' && selected) close();
  };
  return {
    async load(redraw: () => void) {
      const data = await loadPlaces();
      if (disposed || !data.length) return;
      places = data;
      canvas.hidden = browse.hidden = false;
      redraw();
    },
    draw, tap, dismiss, nearest,
    dispose() {
      disposed = true;
      root.onkeydown = null;
      dialog.close();
      canvas.hidden = browse.hidden = card.hidden = true;
    },
  };
}
