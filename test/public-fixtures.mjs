const modalities = [
  ['league-of-legends', 'League of Legends'], ['wild-rift', 'Wild Rift'],
  ['mobile-legends', 'Mobile Legends'], ['counter-strike-2', 'Counter-Strike 2'],
  ['valorant', 'Valorant'], ['free-fire', 'Free Fire'],
  ['brawl-stars', 'Brawl Stars'], ['ea-sports-fc', 'EA Sports FC'],
].map(([slug, name], sort) => ({ id: slug, slug, name, sort, active: true, categories: ['Misto'] }));

const teams = modalities.slice(0, 6).map((modality, sort) => ({
  id: `qa-team-${sort}`,
  slug: sort === 0 ? 'laes-red-line' : `equipe-qa-${sort}`,
  name: `Equipe QA ${sort + 1}`,
  category: 'Misto', sort, active: true, featured: true,
  logo_url: '/images/laes/logo-principal.png',
  modality_id: modality.id, modality_name: modality.name,
  modality_slug: modality.slug, modalities: modality,
  starter_slots: 5, reserve_slots: 2, starter_vacancies: 5, reserve_vacancies: 2,
  starters_filled: 0, reserves_filled: 0,
}));

export function publicFixture(url, accept = '') {
  const table = url.pathname.split('/').at(-1);
  const rows = { modalities, teams, team_roster_status: teams }[table] ?? [];
  const slug = url.searchParams.get('slug');
  const matched = slug?.startsWith('eq.') ? rows.filter(row => row.slug === slug.slice(3)) : rows;
  return accept.includes('vnd.pgrst.object') ? matched[0] ?? null : matched;
}
