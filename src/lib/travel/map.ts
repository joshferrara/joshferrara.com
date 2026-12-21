import type { Map as TravelMap, StyleSpecification } from 'maplibre-gl';
import { createVisits, northing } from './visits';
import { camera } from './camera.js';
import { mapStyle } from './style.js';

type Guide = {
  id: string;
  title: string;
  center: [number, number];
  radiusKm: number;
  aspect: number;
  angle: number;
};
type Group = { x: number; y: number; guides: Guide[] };
type View = { center: [number, number]; zoom: number };

// Use the same projection for pins on the initial WebP and the interactive tiles.
function groupsFor(guides: Guide[], view: View, width: number, height: number, topTools: boolean) {
  const size = 512 * 2 ** view.zoom;
  const groups: Group[] = [];
  for (const guide of guides) {
    const dx = (guide.center[0] - view.center[0]) / 360;
    const x = width / 2 + size * (dx - Math.round(dx));
    const y = height / 2 + size * (northing(view.center[1]) - northing(guide.center[1]));
    if (x < 12 || x > width - 12 || y < 28 || y > height - 8) continue;
    // Keep links clear of the controls and attribution.
    if (topTools) {
      if (x > width - 146 && y < 78) continue;
    } else if (x > width - 65 && Math.abs(y - 17 - height / 2) < 82) continue;
    if (y > height - 39 && (x < 48 || x > width - 162)) continue;
    const group = groups.find((g) => Math.hypot(g.x - x, g.y - y) < 42);
    if (!group) groups.push({ x, y, guides: [guide] });
    else {
      group.guides.push(guide);
      group.x += (x - group.x) / group.guides.length;
      group.y += (y - group.y) / group.guides.length;
    }
  }
  return groups;
}

function createRing() {
  const ns = 'http://www.w3.org/2000/svg';
  const ring = document.createElementNS(ns, 'svg');
  ring.setAttribute('aria-hidden', 'true');
  ring.setAttribute('class', 'ring');
  ring.setAttribute('viewBox', '-100 -100 200 200');
  ring.setAttribute('preserveAspectRatio', 'none');
  const stroke = document.createElementNS(ns, 'path');
  stroke.setAttribute('d', 'M-56 -84C-118 -54 -118 51 -55 86S78 101 99 26C121 -61 39 -126 -64 -80');
  const accent = document.createElementNS(ns, 'path');
  accent.setAttribute('stroke-width', '1.3');
  accent.setAttribute('d', 'M-78 -67Q-51 -98 -8 -99M72 70Q100 46 105 13');
  ring.append(stroke, accent);
  return ring;
}

class TravelHero extends HTMLElement {
  private dispose?: () => void;

  connectedCallback() {
    const guides: Guide[] = JSON.parse(this.dataset.guides!);
    const current = guides.find((g) => g.id === this.dataset.current);
    const pins = this.querySelector<HTMLElement>('.pins')!;
    const tools = this.querySelector<HTMLElement>('.tools')!;
    const container = this.querySelector<HTMLElement>('.live')!;
    const preview = this.querySelector<HTMLImageElement>('.preview')!;
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 520;
    const phone = matchMedia('(max-width:480px)');
    const credits = this.querySelector<HTMLDetailsElement>('.credit')!;
    const compact = () => this.setAttribute('data-compact', '');
    const collapse = () => {
      compact();
      credits.open = false;
    };
    const interact = (event: Event) => {
      if (credits.contains(event.target as Node)) compact();
      else collapse();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && credits.open) {
        collapse();
        credits.querySelector('summary')!.focus();
      }
    };
    const timer = window.setTimeout(compact, 5000);
    this.addEventListener('click', interact);
    this.addEventListener('keydown', escape);
    const home = () => camera(current, this.clientWidth, this.clientHeight) as View;
    const waves = [
      [-153, 34],
      [-124, 0],
      [-141, -24],
      [-101, -37],
      [-45, 29],
      [-30, 5],
      [-18, -27],
      [64, -17],
      [87, 4],
      [160, 22],
      [174, -15],
    ];
    const ripples = waves.map(() => {
      const el = document.createElement('i');
      el.className = 'wave';
      pins.append(el);
      return el;
    });
    const markers = new Map<string, HTMLElement>();
    const rings = new Map<string, SVGSVGElement>();
    let map: TravelMap | undefined;
    let disposed = false;
    let unavailable = false;
    let atHome = true;
    const visits = createVisits(this, () => this.hasAttribute('data-ready') ? map : undefined, duration);

    // The preview and live map share the same coordinates. Even without
    // WebGL, a tap on the illustration can open a place or a local list.
    container.onclick = event => {
      if (this.hasAttribute('data-ready')) return;
      const rect = container.getBoundingClientRect();
      visits.tap(event.clientX - rect.left, event.clientY - rect.top);
    };

    function markerFor(group: Group) {
      const guide = group.guides[0];
      const key = group.guides.map((g) => g.id).join(',');
      let marker = markers.get(key);
      if (marker) return marker;
      if (group.guides.length > 1) {
        const button = document.createElement('button');
        button.type = 'button';
        button.disabled = unavailable;
        button.dataset.count = String(group.guides.length);
        button.setAttribute(
          'aria-label',
          'Zoom to guides for ' + group.guides.map((g) => g.title).join(', '),
        );
        button.onclick = async () => {
          const active = await load();
          if (!active || unavailable || disposed) return;
          const bounds = group.guides.map((g) => g.center);
          const lng = bounds.map((c) => c[0]),
            lat = bounds.map((c) => c[1]);
          active.fitBounds(
            [
              [Math.min(...lng), Math.min(...lat)],
              [Math.max(...lng), Math.max(...lat)],
            ],
            { padding: 64, maxZoom: active.getZoom() + 4, duration },
          );
          active.getCanvas().focus({ preventScroll: true });
        };
        marker = button;
      } else {
        if (guide === current) {
          marker = document.createElement('span');
          marker.setAttribute('aria-current', 'page');
        } else {
          const link = document.createElement('a');
          link.href = '/travel/' + guide.id + '/';
          link.setAttribute('aria-label', guide.title + ' travel guide');
          marker = link;
        }
        const label = document.createElement('span');
        label.textContent = guide.title;
        marker.append(label);
      }
      marker.title = group.guides.map((g) => g.title).join(' · ');
      marker.className = 'marker';
      markers.set(key, marker);
      pins.append(marker);
      return marker;
    }

    const draw = () => {
      const view =
        map && this.hasAttribute('data-ready')
          ? { center: map.getCenter().toArray(), zoom: map.getZoom() }
          : home();
      const width = this.clientWidth,
        height = this.clientHeight;
      visits.draw(view, width, height);
      // Keep the zoom buttons clear of East Asia on narrow world maps.
      const overview = view.zoom < 1.25;
      this.toggleAttribute('data-overview', overview);
      const groups = groupsFor(
        current && atHome ? [current] : guides, view, width, height, overview && phone.matches,
      );
      if (view.zoom < 4) {
        const size = 512 * 2 ** view.zoom;
        waves.forEach(([lon, lat], i) => {
          const dx = (lon - view.center[0]) / 360;
          const x = width / 2 + size * (dx - Math.round(dx));
          const y = height / 2 + size * (northing(view.center[1]) - northing(lat));
          ripples[i].style.transform = `translate(${x - 8}px,${y}px)`;
        });
      }
      pins.style.setProperty('--wave-opacity', String(Math.max(0, Math.min(1, 4 - view.zoom))));
      const visible = new Set<Element>();
      for (const group of groups) {
        const { x, y } = group;
        const marker = markerFor(group);
        marker.style.transform = `translate(${x - 22}px,${y - 39}px)`;
        visible.add(marker);
        if (group.guides.length !== 1) continue;
        const guide = group.guides[0];
        const label = marker.firstElementChild as HTMLElement;
        const edge = guide.title.length * 4.5;
        label.hidden =
          (guide !== current && view.zoom < 6) ||
          x < edge ||
          x > width - edge ||
          y > height - 38 ||
          (guide !== current &&
            groups.some((g) => g !== group && Math.abs(g.x - x) < edge + 35 && Math.abs(g.y - y) < 60));
        if (current && guide !== current) continue;
        const radius =
          (guide.radiusKm * 512 * 2 ** view.zoom) / (40075 * Math.cos((guide.center[1] * Math.PI) / 180));
        if (radius < 16 || radius > width * 1.6) continue;
        let ring = rings.get(guide.id);
        if (!ring) {
          ring = createRing();
          rings.set(guide.id, ring);
          pins.prepend(ring);
        }
        const rx = radius * guide.aspect;
        ring.style.width = 2 * rx + 'px';
        ring.style.height = 2 * radius + 'px';
        ring.style.transform = `translate(${x - rx}px,${y - radius}px) rotate(${guide.angle}deg)`;
        ring.style.opacity = String(Math.min(1, (radius - 16) / 18));
        visible.add(ring);
      }
      for (const [id, marker] of markers) {
        if (!visible.has(marker)) {
          marker.remove();
          markers.delete(id);
        }
      }
      for (const [id, ring] of rings) {
        if (!visible.has(ring)) {
          ring.remove();
          rings.delete(id);
        }
      }
    };

    const fallback = () => {
      if (disposed || unavailable) return;
      unavailable = true;
      tools.hidden = true;
      this.removeAttribute('data-ready');
      map?.remove();
      map = undefined;
      atHome = true;
      draw();
      // Single pins are still ordinary links. The full list is below the map.
      for (const button of pins.querySelectorAll('button')) {
        button.disabled = true;
        button.title = 'Map unavailable. Browse the guides below.';
      }
    };

    const start = async () => {
      const [gl] = await Promise.all([import('maplibre-gl'), import('maplibre-gl/dist/maplibre-gl.css')]);
      if (disposed) return;
      const active = new gl.Map({
        container,
        ...home(),
        style: mapStyle(guides.map((g) => g.title)) as StyleSpecification,
        minZoom: Math.log2(this.clientWidth / 512),
        maxZoom: 16,
        maxPitch: 0,
        dragRotate: false,
        touchPitch: false,
        pitchWithRotate: false,
        cooperativeGestures: true,
        attributionControl: false,
        trackResize: false,
      });
      map = active;
      active.touchZoomRotate.disableRotation();
      active.on('click', e => {
        if (this.hasAttribute('data-ready')) visits.tap(e.point.x, e.point.y);
      });
      active.on('mousemove', e => {
        active.getCanvas().style.cursor = visits.nearest(e.point.x, e.point.y) ? 'pointer' : '';
      });
      active.on('movestart', () => {
        collapse();
        visits.dismiss();
        atHome = false;
      });
      active.on('move', draw);
      active.on('load', () => {
        if (disposed || unavailable) return;
        this.setAttribute('data-ready', '');
        tools.hidden = false;
        draw();
      });
      active.on('error', () => {
        // A failed TileJSON request can still be followed by a load event.
        if (!this.hasAttribute('data-ready')) queueMicrotask(fallback);
      });
      return active;
    };

    let starting: ReturnType<typeof start> | undefined;
    function load() {
      return (starting ??= start().catch((error) => {
        fallback();
        console.warn('Travel map unavailable', error);
        return undefined;
      }));
    }
    tools.querySelector<HTMLButtonElement>('[data-in]')!.onclick = () =>
      map?.zoomIn({ duration: duration / 2 });
    tools.querySelector<HTMLButtonElement>('[data-out]')!.onclick = () =>
      map?.zoomOut({ duration: duration / 2 });
    tools.querySelector<HTMLButtonElement>('[data-reset]')!.onclick = () => {
      map?.easeTo({ ...home(), duration });
      atHome = true;
      draw();
    };
    const resize = new ResizeObserver(() => {
      const reset = atHome;
      if (map) {
        map.resize();
        map.setMinZoom(Math.log2(this.clientWidth / 512));
        if (reset) {
          map.jumpTo(home());
          atHome = true;
        }
      }
      draw();
    });
    resize.observe(this);
    draw();
    // Paint the local illustration first; no map library on non-travel routes.
    preview
      .decode()
      .catch(() => {})
      .then(() => {
        if (!disposed)
          requestAnimationFrame(() => {
            if (!disposed) {
              void load();
              void visits.load(draw);
            }
          });
      });
    this.dispose = () => {
      disposed = true;
      resize.disconnect();
      window.clearTimeout(timer);
      this.removeEventListener('click', interact);
      this.removeEventListener('keydown', escape);
      this.removeAttribute('data-compact');
      container.onclick = null;
      visits.dispose();
      map?.remove();
      pins.replaceChildren();
      tools.hidden = true;
      this.removeAttribute('data-ready');
    };
  }

  disconnectedCallback() {
    this.dispose?.();
  }
}

if (!customElements.get('travel-map')) customElements.define('travel-map', TravelHero);
