import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';

const release = JSON.parse(readFileSync('.output/release.json', 'utf8'));
assert.equal(release.environment, 'test', 'Build with LAES_ENV=test before running browser tests');
const suites = ['browser-smoke.mjs', 'browser-auth.mjs', 'browser-internal.mjs'];
const selected = process.argv[2] ? [process.argv[2]] : suites;
assert(selected.every(file => suites.includes(file)), 'Unknown browser test suite');
const base = 'http://127.0.0.1:3023';
const env = {
  ...process.env,
  HOST: '127.0.0.1',
  PORT: '3023',
  TEST_BASE_URL: base,
  TWITCH_CLIENT_ID: '',
  TWITCH_CLIENT_SECRET: '',
  NODE_OPTIONS: '',
};
const server = spawn(process.execPath, ['--import', './test/server-isolation.mjs', '.output/server/index.mjs'],
  { env, stdio: 'inherit' });
const stopped = once(server, 'exit');
try {
  let ready = false;
  for (let attempt = 0; attempt < 30 && server.exitCode === null; attempt++) {
    try {
      const response = await fetch(`${base}/auth`, { signal: AbortSignal.timeout(1000) });
      ready = response.ok && response.headers.get('content-security-policy')?.includes('https://laes-test.invalid');
      if (ready) break;
    } catch {}
    await delay(250);
  }
  assert(ready && server.exitCode === null, 'Isolated test server did not start');
  for (const file of selected) {
    const child = spawn(process.execPath, [`test/${file}`], { env, stdio: 'inherit' });
    const [code] = await once(child, 'exit');
    assert.equal(code, 0, file);
  }
} finally {
  if (server.exitCode === null && server.signalCode === null) server.kill();
  await stopped;
}
