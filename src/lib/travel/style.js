// Shared by the live map and the offline preview renderer.
const zoom = (...stops) => ['interpolate', ['linear'], ['zoom'], ...stops];
const is = (...classes) => ['in', 'class', ...classes];
const ink = '#154d39';
const paper = '#fffaf0';
const water = '#d3e9dd';
const geometry = (id, sourceLayer, type, paint, filter, minzoom = 0) => ({
  id,
  source: 'earth',
  'source-layer': sourceLayer,
  type,
  paint,
  ...(filter && { filter }),
  minzoom,
  ...(type === 'line' && { layout: { 'line-cap': 'round', 'line-join': 'round' } }),
});
function labels(name, classes, minzoom, size, bold = false, maxzoom = 20) {
  return {
    id: name,
    type: 'symbol',
    source: 'earth',
    'source-layer': 'place',
    minzoom,
    maxzoom,
    filter: is(...classes),
    layout: {
      'text-field': ['coalesce', ['get', 'name:en'], ['get', 'name:latin'], ['get', 'name']],
      'text-font': [bold ? 'Noto Sans Bold' : 'Noto Sans Regular'],
      'text-size': size,
      'text-max-width': 8,
      'text-padding': 8,
      'text-letter-spacing': 0.03,
      'symbol-sort-key': ['coalesce', ['get', 'rank'], 10],
    },
    paint: {
      'text-color': '#436251',
      'text-halo-color': paper,
      'text-halo-width': 1.8,
      'text-opacity': zoom(minzoom, 0, minzoom + 0.8, 0.96, maxzoom - 1, 0.96, maxzoom, 0),
    },
  };
}
export function mapStyle(hiddenNames) {
  const style = {
    version: 8,
    sources: { earth: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' } },
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    layers: [
      { id: 'land', type: 'background', paint: { 'background-color': paper } },
      geometry(
        'parks',
        'landcover',
        'fill',
        { 'fill-color': '#bcdab6', 'fill-opacity': zoom(6.5, 0, 8.5, 0.45, 11, 0.84, 14, 0.9) },
        is('wood', 'grass', 'park', 'forest'),
        6.5,
      ),
      geometry(
        'greens',
        'landuse',
        'fill',
        { 'fill-color': '#b7d7ae', 'fill-opacity': zoom(9, 0, 12, 0.72) },
        is('park', 'recreation_ground', 'grass', 'garden'),
        9,
      ),
      geometry('water', 'water', 'fill', { 'fill-color': water, 'fill-antialias': false }),
      geometry('shore', 'water', 'line', {
        'line-color': ink,
        'line-width': zoom(0, 1, 3, 1.5, 7, 1.2, 14, 1.8),
        'line-opacity': 0.92,
      }),
      geometry(
        'rivers',
        'waterway',
        'line',
        { 'line-color': '#91baa8', 'line-opacity': zoom(7, 0, 11, 1), 'line-width': zoom(7, 1, 15, 3) },
        is('river', 'canal'),
        7,
      ),
      geometry(
        'country',
        'boundary',
        'line',
        {
          'line-color': '#618470',
          'line-width': zoom(1, 0.65, 6, 1.4),
          'line-opacity': zoom(0, 0.28, 4, 0.8),
        },
        ['all', ['==', 'admin_level', 2], ['!=', 'maritime', 1]],
      ),
      geometry(
        'state',
        'boundary',
        'line',
        {
          'line-color': '#809381',
          'line-width': 1,
          'line-dasharray': [3, 3],
          'line-opacity': zoom(2.75, 0, 4, 0.8, 9, 0.4),
        },
        ['all', ['==', 'admin_level', 4], ['!=', 'maritime', 1]],
        2.75,
      ),
      geometry(
        'side roads',
        'transportation',
        'line',
        {
          'line-color': '#e1daca',
          'line-width': zoom(13, 0.6, 16, 1.7),
          'line-opacity': zoom(13, 0, 15, 0.75),
        },
        is('minor', 'tertiary'),
        13,
      ),
      geometry(
        'roads',
        'transportation',
        'line',
        {
          'line-color': '#c4bca4',
          'line-width': zoom(6, 0.75, 10, 1.05, 13, 1.5, 16, 3),
          'line-opacity': zoom(6, 0, 8, 0.67, 11, 0.9),
        },
        is('motorway', 'trunk', 'primary', 'secondary'),
        6,
      ),
      geometry(
        'bridges',
        'transportation',
        'line',
        { 'line-color': '#49725c', 'line-width': zoom(9, 1, 14, 3), 'line-opacity': zoom(9, 0, 11, 0.85) },
        ['all', ['==', 'brunnel', 'bridge'], is('motorway', 'trunk', 'primary', 'secondary')],
        9,
      ),
      labels('countries', ['country'], 2, 13, true, 6),
      labels('states', ['state'], 3.5, 12, false, 8),
      labels('cities', ['city'], 5, 13, true, 13),
      labels('towns', ['town'], 7.25, 12, false, 14),
      labels('neighborhoods', ['suburb', 'neighbourhood', 'quarter', 'borough'], 10, 11),
    ],
  };
  const city = style.layers.find((layer) => layer.id === 'cities');
  if (hiddenNames.length) city.filter = ['all', city.filter, ['!in', 'name', ...hiddenNames]];
  return style;
}
