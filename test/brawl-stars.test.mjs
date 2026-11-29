import test from 'node:test';
import assert from 'node:assert/strict';
import { createBrawlHandler } from '../runtime/server/laes-brawl.mjs';

const request = (tag, options) => new Request('https://laes.example/api/brawl-stars/player?' + new URLSearchParams({ tag }), options);

test('validates the player tag and reports missing configuration', async () => {
  const handle = createBrawlHandler({ env: {}, fetcher: () => assert.fail('unexpected upstream call') });
  assert.equal((await handle(request('nick'))).status, 400);
  assert.equal((await handle(request('#2PYL'))).status, 503);
  assert.equal((await handle(request('#2PYL', { method: 'POST' }))).status, 405);
});

test('coalesces lookups, encodes the tag, and returns only game stats', async () => {
  let calls = 0;
  const handle = createBrawlHandler({
    env: { BRAWL_STARS_API_TOKEN: 'synthetic-token' },
    fetcher: async (url, options) => {
      calls++;
      assert.equal(url, 'https://api.brawlstars.com/v1/players/%232PYL');
      assert.equal(options.headers.Authorization, 'Bearer synthetic-token');
      return Response.json({ tag: '#2PYL', name: 'Atleta', trophies: 2100, highestTrophies: 2200, '3vs3Victories': 70, brawlers: [
        { id: 16000001, name: 'Colt', trophies: 180, power: 8 },
        { id: 16000000, name: 'Shelly', trophies: 300 },
        { id: 16000002, name: 'Bull', trophies: 120 },
        { id: 16000003, name: 'Brock', trophies: 180 },
        { id: 16000004, name: 'Rico', trophies: null },
      ] });
    },
    now: () => 0,
  });
  const responses = await Promise.all([handle(request('#2pyl')), handle(request('#2PYL'))]);
  for (const response of responses) {
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
      name: 'Atleta', trophies: 2100, highestTrophies: 2200, wins3v3: 70, topBrawlers: [
        { id: 16000000, name: 'Shelly', trophies: 300 },
        { id: 16000001, name: 'Colt', trophies: 180 },
        { id: 16000003, name: 'Brock', trophies: 180 },
      ], checkedAt: '1970-01-01T00:00:00.000Z',
    });
  }
  assert.equal((await handle(request('#2PYL'))).status, 200);
  assert.equal(calls, 1);
});
