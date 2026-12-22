"""Synthetic data only. Run with python3 -B scripts/test_travel_import.py."""
import json
from pathlib import Path
import tempfile
import unittest

import travel_visits as tv


def event(uid, place='a', **changes):
    return dict({'type': 'checkin', 'id': uid, 'venue': {'id': place, 'name': 'Bakery'},
                 'createdAt': '2024-01-01 01:00:00', 'timeZoneOffset': -360,
                 'lat': 32.123456, 'lng': -96.654321, 'shout': 'private note'}, **changes)


location = dict(name='Bakery', area='Town', lat=30.12345, lng=-90.98765,
                reference='a', method='Exact ID', source='FSQ OS Places fixture')


class ImportTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.state = dict(places={'a': location}, approved={'old': ['a', '2023-12']}, held=['skip'])
        self.export([event('old'), event('skip'), event('note', type='shout'),
                     event('empty', venue=None), event('guess', inferred=True)])

    def export(self, rows, n=1):
        tv.write(self.root / f'checkins{n}.json', {'items': rows})

    def test_repeat(self):
        self.export([event('old'), event('new', createdAt='2024-06-01 12:34:56')], 10)
        changes, _ = tv.additions(self.state, self.root)
        self.assertEqual(list(changes), ['new'])
        decisions = dict(visits=changes, places={})
        with self.assertRaises(ValueError):
            tv.apply_review(self.state, self.root, decisions)
        changes['new']['decision'] = 'include'
        tv.apply_review(self.state, self.root, decisions)
        self.assertEqual(tv.render(self.state, {}), [['Bakery', 'Town', -90.98765, 30.12345, 'December 2023 – June 2024', 2]])
        self.assertEqual(tv.additions(self.state, self.root)[0], {})

    def test_month_precision(self):
        self.assertEqual(tv.date_span(['2020-10', '2020-10']), 'October 2020')
        self.assertEqual(tv.date_span(['2020-11', '2020-03', '2020-07']), 'March – November 2020')
        self.assertEqual(tv.date_span(['2020', '2020-05']), '2020')
        self.assertEqual(tv.date_span(['2018-10', '2020', '2020-01']), 'October 2018 – 2020')
        for value in ['2020-00', '2020-13', '2020-02-03', '2020-02T10:30', 'unknown', 2020]:
            with self.assertRaises(ValueError):
                tv.date_span([value])

    def test_month_change_invalidates_approval(self):
        self.export([event('old', createdAt='2023-11-30 12:00:00')])
        with self.assertRaises(ValueError):
            tv.additions(self.state, self.root)

    def test_manual_repeats_reuse_reviewed_pin(self):
        earlier = dict(swarm_venue='a', dates=['2009', '2010-02'], count=4, source='Personal notes',
                       precision='Venue', approved=True)
        manual = {'first': earlier, 'next': dict(earlier, dates=['2011-05'], count=1),
                  'pending': dict(earlier, approved=False)}
        expected = [['Bakery', 'Town', -90.98765, 30.12345, '2009 – December 2023', 6]]
        for _ in range(2):
            self.assertEqual(tv.render(self.state, manual), expected)
        self.assertEqual(self.state['approved'], {'old': ['a', '2023-12']})
        for invalid in [dict(swarm_venue='b'), dict(lng=12), dict(count=-1),
                        dict(dates=[]), dict(dates=['1899']), dict(source='')]:
            with self.assertRaises(ValueError):
                tv.render(self.state, {'bad': dict(earlier, **invalid)})

    def test_restrictions_and_removal(self):
        for x in [event('old', private=True), event('old', visibility='friends'),
                  event('renumbered'), event('old', 'different')]:
            self.export([x])
            with self.assertRaises(ValueError):
                tv.additions(self.state, self.root)
        self.export([event('private', 'b', private=True)], 2)
        self.export([event('old')])
        changes, _ = tv.additions(self.state, self.root)
        self.assertEqual(changes['private']['decision'], 'hold')
        changes['private']['decision'] = 'include'
        with self.assertRaises(ValueError):
            tv.apply_review(self.state, self.root, dict(visits=changes, places={'b': location}))

    def test_mixed_visibility_at_one_place(self):
        self.export([event('close', visibility='closeFriends'), event('hidden', visibility='private'),
                     event('unknown', visibility='new-mode'), event('flagged', private=True,
                     visibility='closeFriends'), event('regular', visibility='public')], 2)
        changes, blocked = tv.additions(self.state, self.root)
        self.assertEqual(blocked, {'hidden', 'flagged', 'unknown'})
        self.assertEqual(changes['close']['visibility'], 'closeFriends')
        for uid in ['close', 'regular']:
            self.assertEqual(changes[uid]['decision'], 'review')
            changes[uid]['decision'] = 'include'
        tv.apply_review(self.state, self.root, dict(visits=changes, places={}))
        self.assertEqual(set(self.state['approved']), {'old', 'close', 'regular'})
        self.assertEqual(tv.render(self.state, {})[0][-1], 3)
        self.assertEqual(tv.additions(self.state, self.root)[0], {})

    def test_private_approval_is_limited_to_the_reviewed_record(self):
        old = event('old', private=True, visibility='private')
        later = event('later', private=True, visibility='private')
        self.export([old, later])
        with self.assertRaises(ValueError):
            tv.additions(self.state, self.root)
        self.state['private_approvals'] = {'old': ['a', '2023-12']}
        changes, blocked = tv.additions(self.state, self.root)
        self.assertEqual(blocked, {'later'})
        self.assertEqual(changes['later']['decision'], 'hold')
        changes['later']['decision'] = 'include'
        with self.assertRaises(ValueError):
            tv.apply_review(self.state, self.root, dict(visits=changes, places={}))
        for changed in [dict(old, visibility='new-mode'), dict(old, private=False),
                        dict(old, venue={'id': 'b'}), dict(old, createdAt='2025-04-03 01:00:00')]:
            self.export([changed])
            with self.assertRaises(ValueError):
                tv.additions(self.state, self.root)
        self.assertEqual(tv.swarm(self.root, {'old': ['a', '2023-12']})[1], {'old'})

    def test_precise_nearby_venues(self):
        state = dict(approved={'one': ['a', '2023-12'], 'two': ['b', '2024-01']}, held=[],
                     places={'a': location, 'b': dict(location, lng=-90.987651234567)})
        rows = tv.render(state, {})
        self.assertEqual([row[2] for row in rows], [-90.98765, -90.987651234567])

    def test_manual(self):
        place = dict(location, name='Museum', precision='city', dates=['1998'], count=2, approved=True)
        manual = {'stop-1': place, 'uncertain': {'approved': False}}
        rows = tv.render(self.state, manual)
        self.assertEqual(rows[1], ['Museum', 'Town', -90.98765, 30.12345, '1998', 2])
        self.assertNotIn('source', json.dumps(rows))
        with self.assertRaises(ValueError):
            tv.render(self.state, dict(manual, duplicate=place))
        with self.assertRaises(ValueError):
            tv.render(self.state, {'bad': dict(place, lat=91)})

    def test_open_match(self):
        try:
            import pyarrow as pa
            import pyarrow.parquet as pq
        except ImportError:
            self.skipTest('Optional PyArrow unavailable')
        self.export([event('second', 'b')], 2)
        visits, _ = tv.additions(self.state, self.root)
        pending = dict(places={'b': {}}, visits=visits)
        tv.write(self.root / 'pending.json', pending)
        path = self.root / 'places.parquet'
        pq.write_table(pa.table(dict(fsq_place_id=['b', 'c'], name=['Cafe', 'Other'],
                      longitude=[-90.4, -95.1], latitude=[30.1, 30.2], locality=['Town']*2,
                      region=['LA']*2, country=['US']*2)), path)
        tv.suggest(self.root, path, '2025-01-10')
        self.assertEqual(tv.read(self.root / 'pending.json'), pending)
        pending['places'] = tv.read(self.root / 'matches.json')
        self.assertEqual(list(pending['places']), ['b'])
        visits['second']['decision'] = 'include'
        tv.apply_review(self.state, self.root, pending)
        self.assertEqual(tv.render(self.state, {})[1], ['Cafe', 'Town, LA, US', -90.4, 30.1, 'December 2023', 1])


if __name__ == '__main__':
    unittest.main()
