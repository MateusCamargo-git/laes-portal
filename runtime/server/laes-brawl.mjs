const TAG = /^#[0289PYLQGRJCUV]{3,15}$/;
const MINUTE = 60_000;
const MAX_UPSTREAM_REQUESTS = 30;
const CACHE_SIZE = 256;

export function createBrawlHandler({ env = process.env, fetcher = globalThis.fetch, now = Date.now } = {}) {
  const cache = new Map();
  const pending = new Map();
  let windowStart = now();
  let requests = 0;
  let retryAfter = 0;

  function respond(data, status = 200, headers = {}) {
    return Response.json(data, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
  }

  async function fetchPlayer(tag) {
    const upstream = await fetcher('https://api.brawlstars.com/v1/players/' + encodeURIComponent(tag), {
      headers: { Authorization: 'Bearer ' + env.BRAWL_STARS_API_TOKEN },
      signal: AbortSignal.timeout(5000),
      redirect: 'error',
    });
    if (upstream.status === 404) return { status: 404, data: { error: 'Jogador não encontrado. Confira a Player Tag.' } };
    if (!upstream.ok) {
      retryAfter = now() + (upstream.status === 429 ? MINUTE : 10_000);
      throw new Error('Brawl Stars indisponível');
    }
    const player = await upstream.json();
    const wins3v3 = player['3vs3Victories'];
    if (player.tag !== tag || typeof player.name !== 'string' ||
        ![player.trophies, player.highestTrophies, wins3v3].every(value => Number.isSafeInteger(value) && value >= 0)) {
      throw new Error('Resposta inválida');
    }
    const topBrawlers = (Array.isArray(player.brawlers) ? player.brawlers : [])
      .filter(brawler => Number.isSafeInteger(brawler?.id) && brawler.id > 0 &&
        typeof brawler.name === 'string' && Number.isSafeInteger(brawler.trophies) && brawler.trophies >= 0)
      .sort((a, b) => b.trophies - a.trophies || a.id - b.id)
      .slice(0, 3)
      .map(({ id, name, trophies }) => ({ id, name, trophies }));
    return { status: 200, data: {
      name: player.name, trophies: player.trophies, highestTrophies: player.highestTrophies,
      wins3v3, topBrawlers, checkedAt: new Date(now()).toISOString(),
    } };
  }

  return async function handleBrawlApi(request) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/brawl-stars/player') return null;
    if (request.method !== 'GET') return respond({ error: 'Método não permitido.' }, 405, { Allow: 'GET' });
    const tag = url.searchParams.get('tag')?.trim().toUpperCase();
    if (!TAG.test(tag ?? '')) return respond({ error: 'Informe uma Player Tag válida, começando com #.' }, 400);
    if (!env.BRAWL_STARS_API_TOKEN?.trim()) return respond({ error: 'A consulta ao Brawl Stars ainda está sendo configurada.' }, 503);

    let result = cache.get(tag);
    if (result?.until > now()) return respond(result.data, result.status);

    let lookup = pending.get(tag);
    if (!lookup) {
      if (now() < retryAfter) return respond({ error: 'A consulta ao Brawl Stars está temporariamente indisponível.' }, 503);
      if (now() - windowStart >= MINUTE) {
        windowStart = now();
        requests = 0;
      }
      if (requests >= MAX_UPSTREAM_REQUESTS) {
        return respond({ error: 'Muitas consultas. Tente de novo em instantes.' }, 429, {
          'Retry-After': String(Math.ceil((windowStart + MINUTE - now()) / 1000)),
        });
      }
      requests += 1;
      lookup = fetchPlayer(tag).then(entry => {
        cache.delete(tag);
        if (cache.size >= CACHE_SIZE) cache.delete(cache.keys().next().value);
        cache.set(tag, { ...entry, until: now() + (entry.status === 200 ? 5 * MINUTE : MINUTE) });
        return entry;
      }).finally(() => pending.delete(tag));
      pending.set(tag, lookup);
    }
    try {
      result = await lookup;
      return respond(result.data, result.status);
    } catch {
      return respond({ error: 'Não foi possível consultar o Brawl Stars agora. Tente novamente.' }, 503);
    }
  };
}

export const handleBrawlApi = createBrawlHandler();
