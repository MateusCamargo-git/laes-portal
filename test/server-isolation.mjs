import { testSupabase } from '../scripts/supabase-config.mjs';
import { publicFixture } from './public-fixtures.mjs';

globalThis.fetch = async (resource, options) => {
  const request = new Request(resource, options);
  const url = new URL(request.url);
  if (url.origin !== testSupabase.url || !['GET', 'HEAD'].includes(request.method)) {
    throw new Error(`Outbound SSR request blocked during tests: ${request.method} ${url.origin}`);
  }
  const json = publicFixture(url, request.headers.get('accept') || '');
  return request.method === 'HEAD' ? new Response(null) : Response.json(json);
};
