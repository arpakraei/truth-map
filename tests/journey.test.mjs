import test from 'node:test';
import assert from 'node:assert/strict';
import { STATIONS, byId, START, END, isCompletePath, step, CONFIDENCE } from '../lib/stations.mjs';
import { validateTruth } from '../lib/validate.mjs';

const MAIN = ['zoroaster', 'darius', 'plato', 'suhrawardi', 'attar', 'rumi', 'hafez', 'emerson', 'thoreau', 'gandhi'];

test('every clue points to a real station, has a source and a known confidence', () => {
  for (const s of STATIONS) {
    assert.ok(s.next.length > 0, s.id);
    for (const n of s.next) {
      assert.ok(n.to === END || byId.has(n.to), `${s.id} -> ${n.to}`);
      assert.match(n.source.url, /^https:\/\//);
      assert.ok(CONFIDENCE[n.confidence], n.confidence);
    }
  }
});

test('every station is reachable from the start', () => {
  const seen = new Set([START]);
  const q = [START];
  while (q.length) for (const n of byId.get(q.shift()).next) if (n.to !== END && !seen.has(n.to)) { seen.add(n.to); q.push(n.to); }
  assert.equal(seen.size, STATIONS.length);
});

test('the main path is a complete journey; broken ones are not', () => {
  assert.equal(isCompletePath(MAIN), true);
  assert.equal(isCompletePath(MAIN.slice(0, -1)), false);
  assert.equal(isCompletePath(['zoroaster', 'gandhi']), false);
  assert.equal(isCompletePath(MAIN.slice(1)), false);
  assert.equal(isCompletePath('zoroaster'), false);
});

test('step: follow, go back, restart, or jump', () => {
  assert.deepEqual(step([], 'zoroaster'), ['zoroaster']);
  assert.deepEqual(step(['zoroaster'], 'darius'), ['zoroaster', 'darius']);
  assert.deepEqual(step(['zoroaster', 'darius', 'plato'], 'darius'), ['zoroaster', 'darius']);
  assert.equal(step(['zoroaster'], 'hafez'), null);
  assert.deepEqual(step(['zoroaster', 'darius'], 'zoroaster'), ['zoroaster']);
});

test('truth validation keeps only city-level location', () => {
  const ok = validateTruth({ truth: 'x'.repeat(30), city: 'Aarhus', lat: 56.16294, lng: 10.20392, path: MAIN });
  assert.deepEqual(ok.errors, []);
  assert.equal(ok.value.lat, 56.2);
  const bad = validateTruth({ truth: 'short', city: '', lat: 99, lng: 0, path: ['gandhi'] });
  assert.ok(bad.errors.includes('truth') && bad.errors.includes('city') && bad.errors.includes('location') && bad.errors.includes('path'));
});
