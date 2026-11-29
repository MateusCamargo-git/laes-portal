import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readSupabaseConfig, testSupabase } from '../scripts/supabase-config.mjs';

const key = 'sb_publishable_test';

test('CI uses only the synthetic target even when environment variables are configured', () => {
  assert.deepEqual(readSupabaseConfig({
    LAES_ENV: 'test',
    LAES_SUPABASE_URL: 'https://txwxodscfnbsgltmrfjz.supabase.co',
    LAES_SUPABASE_PUBLISHABLE_KEY: 'sb_secret_fake',
  }), { mode: 'test', ...testSupabase });
});

test('Hostinger default is production and rejects secret keys and JWTs', () => {
  assert.equal(readSupabaseConfig({}).mode, 'production');
  for (const key of ['sb_secret_fake', 'eyJhbGciOiJIUzI1NiJ9.fake.token']) {
    assert.throws(() => readSupabaseConfig({ LAES_SUPABASE_PUBLISHABLE_KEY: key }), /publishable key/);
  }
});

test('development configuration accepts only the development project', () => {
  assert.equal(readSupabaseConfig({
    LAES_ENV: 'development',
    LAES_SUPABASE_URL: 'https://rjqdgkwslkerhfqlrhis.supabase.co',
    LAES_SUPABASE_PUBLISHABLE_KEY: key,
  }).projectRef, 'rjqdgkwslkerhfqlrhis');
  assert.throws(() => readSupabaseConfig({
    LAES_ENV: 'development',
    LAES_SUPABASE_URL: 'https://txwxodscfnbsgltmrfjz.supabase.co',
    LAES_SUPABASE_PUBLISHABLE_KEY: key,
  }), /development build must use Supabase project/);
});

test('production configuration requires the production project', () => {
  assert.equal(readSupabaseConfig({
    LAES_ENV: 'production',
    LAES_SUPABASE_URL: 'https://txwxodscfnbsgltmrfjz.supabase.co',
    LAES_SUPABASE_PUBLISHABLE_KEY: key,
  }).projectRef, 'txwxodscfnbsgltmrfjz');
  assert.throws(() => readSupabaseConfig({
    LAES_ENV: 'production',
    LAES_SUPABASE_URL: 'https://rjqdgkwslkerhfqlrhis.supabase.co',
    LAES_SUPABASE_PUBLISHABLE_KEY: key,
  }), /production build must use Supabase project/);
});
