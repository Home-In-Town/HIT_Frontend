// node --test src/lib/plotStatusCounts.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { plotStatusCounts } from './plotStatusCounts.mjs';

test('uses payload counts', () => {
  assert.deepEqual(plotStatusCounts({ counts: { plots: 41, available: 41, booked: 0 }, plots: [] }), { total: 41, available: 41 });
  assert.deepEqual(plotStatusCounts({ counts: { plots: 10, available: 4, booked: 6 } }), { total: 10, available: 4 });
});
test('falls back to counting plot-kind plots, ignoring roads and CP', () => {
  const plots = [{ kind: 'plot', status: 'available' }, { kind: 'plot', status: 'booked' }, { kind: 'road' }, { kind: 'cp' }];
  assert.deepEqual(plotStatusCounts({ plots }), { total: 2, available: 1 });
});
test('nothing to show -> null', () => {
  assert.equal(plotStatusCounts(null), null);
  assert.equal(plotStatusCounts({ counts: { plots: 0, available: 0, booked: 0 }, plots: [] }), null);
});