import assert from 'node:assert/strict';
import test from 'node:test';
import { hasZenithRecord } from '../src/utils/zenith.ts';

const best = { altitude: 0, global_rank: null, play_at: new Date('2026-01-01T00:00:00Z') };
const week = { ...best, country_rank: null };

test('hides missing and empty quick play modes', () => {
    assert.equal(hasZenithRecord(null), false);
    assert.equal(hasZenithRecord({ week: null, best: null }), false);
});

test('keeps a quick play mode with a weekly or personal-best record', () => {
    assert.equal(hasZenithRecord({ week, best: null }), true);
    assert.equal(hasZenithRecord({ week: null, best }), true);
    assert.equal(hasZenithRecord({ week, best }), true);
});
