"""Offline review and generation. See docs/travel-history.md before use."""
import argparse
import datetime as dt
import gzip
import json
import math
import os
from pathlib import Path
import re
import tempfile

PROJECT = Path(__file__).resolve().parents[1]
DEFAULT = Path.home() / 'Library/Application Support/joshferrara.com/travel'


def check(ok, message):
    if not ok:
        raise ValueError(message)


def unique(pairs):
    data = dict(pairs)
    check(len(data) == len(pairs), 'Duplicate JSON key. Review the input.')
    return data


def read(path):
    return json.loads(path.read_text(encoding='utf-8-sig'), object_pairs_hook=unique)


def write(path, value, compact=False):
    opts = {'separators': (',', ':')} if compact else {'indent': 2}
    data = json.dumps(value, ensure_ascii=False, allow_nan=False, **opts).encode()
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as f:
        f.write(data)
    os.replace(f.name, path)
    return len(gzip.compress(data, compresslevel=6))


def swarm(folder, private_approvals=None):
    """Use the export's local calendar month. Never use device coordinates."""
    files = sorted(p for p in folder.glob('checkins*.json') if re.fullmatch(r'checkins\d*\.json', p.name))
    check(files, 'No checkins*.json files in the export folder.')
    events, restricted, labels = {}, set(), {}
    for path in files:
        for x in read(path)['items']:
            venue = x.get('venue') or {}
            key = venue.get('id')
            if x['type'] != 'checkin' or not key or x.get('inferred') or x.get('isInferred'):
                continue
            when = dt.datetime.fromisoformat(x['createdAt'])
            month = (when + dt.timedelta(minutes=x['timeZoneOffset'])).strftime('%Y-%m')
            event = [key, month]
            # An explicit exception binds one reviewed private check-in to its
            # venue and month. Never extend it to another visit or sharing mode.
            visibility = x.get('visibility')
            if x.get('private') or visibility not in (None, '', 'public', 'closeFriends'):
                reviewed = (visibility == 'private' and x.get('private') is True
                            and (private_approvals or {}).get(x['id']) == event)
                if not reviewed:
                    restricted.add(x['id'])
            check(x['id'] and events.setdefault(x['id'], event) == event, 'Conflicting check-in IDs.')
            labels[x['id']] = (venue.get('name', ''), x.get('visibility') or 'unspecified')
    check(events, 'No venue check-ins found.')
    return events, restricted, labels


def additions(state, folder):
    events, restricted, labels = swarm(folder, state.get('private_approvals'))
    approved = state['approved']
    check(not set(approved).intersection(state['held']), 'Contradictory decisions.')
    conflicts = sum(events.get(uid) != event or uid in restricted for uid, event in approved.items())
    check(not conflicts, f'{conflicts} approved visits missing, changed or restricted. Reconcile privately first.')
    new = {}
    for uid in sorted(events.keys() - approved.keys() - set(state['held'])):
        key, month = events[uid]
        label, visibility = labels[uid]
        new[uid] = dict(venue=key, month=month, label=label, visibility=visibility,
                        decision='hold' if uid in restricted else 'review')
    return new, restricted


def apply_review(state, folder, decisions):
    new, restricted = additions(state, folder)
    check(new.keys() == decisions['visits'].keys(), 'Stale review. Regenerate against this export.')
    for uid, event in new.items():
        edited = decisions['visits'][uid]
        check(event['venue'] == edited['venue'] and event['month'] == edited['month'], 'Changed review identity.')
        if edited['decision'] == 'hold':
            state['held'].append(uid)
            continue
        check(edited['decision'] == 'include', 'Every new visit needs an include or hold decision.')
        key = event['venue']
        check(uid not in restricted, 'Restricted check-in. Keep it out of the map.')
        if key not in state['places']:
            place = decisions['places'].get(key)
            check(place and place.get('source') and place.get('method') and place.get('reference'),
                  'New place needs a reviewed open source, method and reference.')
            state['places'][key] = place
        state['approved'][uid] = [key, event['month']]


def date_span(dates):
    """Show only the outer local months, preserving year-only recollections."""
    check(isinstance(dates, list) and dates, 'Missing visit dates.')
    for value in dates:
        check(isinstance(value, str) and re.fullmatch(r'[0-9]{4}(?:-(?:0[1-9]|1[0-2]))?', value)
              and 1900 <= int(value[:4]) <= dt.date.today().year, 'Expected YYYY-MM or YYYY.')
    first, last = min(dates), max(dates)
    # An undated visit in a boundary year could fall outside its known months.
    if last[:4] in dates:
        last = last[:4]

    def label(value, fmt='%B %Y'):
        return dt.date.fromisoformat(value + '-01').strftime(fmt) if len(value) == 7 else value

    if first == last:
        return label(first)
    if first[:4] == last[:4]:
        return f"{label(first, '%B')} – {label(last)}"
    return f'{label(first)} – {label(last)}'


def display(place, dates, count):
    name, area = place['name'], place['area']
    for text in (name, area):
        check(isinstance(text, str) and text.isprintable() and len(text) <= 180
              and not re.search(r'https?://|[0-9a-fA-F]{24}|\d{4}-\d\d-\d\d', text),
              'Check the public label for private fields.')
    check(name.strip() and type(count) is int and count > 0, 'Invalid label or count.')
    x, y = place['lng'], place['lat']
    check(all(type(n) in (float, int) and math.isfinite(n) for n in (x, y))
          and -180 <= x <= 180 and -85 <= y <= 85 and (x, y) != (0, 0), 'Invalid map point.')
    return [name, area, x, y, date_span(dates), count]


def render(state, manual):
    groups = {}
    for key, month in state['approved'].values():
        groups.setdefault(key, []).append(month)
    check(groups and not set(state['approved']).intersection(state['held']), 'Invalid approvals.')
    counts = {key: len(dates) for key, dates in groups.items()}
    standalone = []
    for p in manual.values():
        if p.get('approved') is True:
            check(p.get('source') and p.get('precision'), 'Missing manual evidence or precision.')
            dates = p['dates']
            check(isinstance(dates, list) and dates and type(p['count']) is int
                  and p['count'] > 0, 'Manual stop needs a count and dates.')
            if 'swarm_venue' in p:
                key = p['swarm_venue']
                check(key in groups, 'Manual repeat needs an approved Swarm venue.')
                check(not {'name', 'area', 'lat', 'lng'}.intersection(p),
                      'Use the existing venue for a manual repeat.')
                groups[key].extend(dates)
                counts[key] += p['count']
            else:
                standalone.append(display(p, dates, p['count']))
    rows = [display(state['places'][k], dates, counts[k])
            for k, dates in sorted(groups.items())] + standalone
    check(len({(r[0].casefold(), r[2], r[3]) for r in rows}) == len(rows),
          'Duplicate name and location. Resolve overlapping records privately.')
    return sorted(rows, key=lambda r: r[0].casefold())


def suggest(store, folder, release):
    """Read local Foursquare OS Places Parquet. Suggestions never approve a visit."""
    import pyarrow.dataset as ds

    wanted = list(read(store / 'pending.json')['places'])
    check(wanted, 'No new places to match.')
    check(not (store / 'matches.json').exists(), 'Archive matches.json first.')
    table = ds.dataset(str(folder), format='parquet')
    fields = ['fsq_place_id', 'name', 'longitude', 'latitude', 'locality', 'region', 'country']
    matches = {}
    for batch in table.to_batches(columns=fields, filter=ds.field('fsq_place_id').isin(wanted),
                                  batch_size=32768, use_threads=False):
        for r in batch.to_pylist():
            key = r['fsq_place_id']
            check(key not in matches, 'Conflicting place records. Use one release at a time.')
            matches[key] = dict(name=r['name'], lng=r['longitude'], lat=r['latitude'],
                                 area=', '.join(filter(None, (r['locality'], r['region'], r['country']))),
                                 source='FSQ OS Places ' + release, method='Exact ID', reference=key)
    write(store / 'matches.json', matches)
    print(len(matches), 'of', len(wanted), 'IDs found. Verify names, areas and coordinates privately.')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--store', type=Path, default=DEFAULT)
    sub = parser.add_subparsers(dest='command', required=True)
    sub.add_parser('review').add_argument('export', type=Path)
    match = sub.add_parser('match')
    match.add_argument('parquet', type=Path)
    match.add_argument('release', type=dt.date.fromisoformat)
    sub.add_parser('build').add_argument('--export', type=Path)
    args = parser.parse_args()
    store = args.store.expanduser().resolve()
    check(not store.is_relative_to(PROJECT), 'Keep private history outside the project.')
    if args.command == 'match':
        suggest(store, args.parquet, args.release.isoformat())
        return
    state = read(store / 'history.json')
    if args.command == 'review':
        visits, _ = additions(state, args.export)
        places = {r['venue']: {} for r in visits.values()
                  if r['venue'] not in state['places'] and r['decision'] == 'review'}
        check(not (store / 'pending.json').exists(), 'Archive the previous pending.json first.')
        write(store / 'pending.json', dict(visits=visits, places=places))
        print(len(visits), 'new check-ins,', len(places), 'new locations to review')
        return
    if args.export:
        apply_review(state, args.export, read(store / 'pending.json'))
    rows = render(state, read(store / 'manual.json'))
    size = write(store / 'candidate.json', rows, compact=True)
    if args.export:
        write(store / 'history.next.json', state)
    print(len(rows), 'pins,', sum(r[-1] for r in rows), 'visits,', size, 'bytes gzip')


if __name__ == '__main__':
    os.umask(0o077)
    main()
