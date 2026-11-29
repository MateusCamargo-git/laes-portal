const DEVELOPMENT_PROJECT_REF = 'rjqdgkwslkerhfqlrhis';
const PRODUCTION_PROJECT_REF = 'txwxodscfnbsgltmrfjz';
export const productionSupabase = {
  projectRef: PRODUCTION_PROJECT_REF,
  url: `https://${PRODUCTION_PROJECT_REF}.supabase.co`,
  key: 'sb_publishable_oweYXPxsQfXywyzsGOJBVg_-8tUjtQ7',
};
export const testSupabase = {
  projectRef: 'laes-test',
  url: 'https://laes-test.invalid',
  key: 'sb_publishable_laes_test',
};

function projectRefFromUrl(url) {
  return new URL(url).hostname.split('.')[0];
}

export function readSupabaseConfig(env = process.env) {
  const mode = env.LAES_ENV || 'production';
  if (mode === 'test') return { mode, ...testSupabase };
  if (!['development', 'production'].includes(mode)) {
    throw new Error('LAES_ENV must be development, production or test.');
  }

  const defaults = mode === 'production' ? productionSupabase : {};
  const url = String(env.LAES_SUPABASE_URL ?? defaults.url ?? '').trim().replace(/\/$/, '');
  const key = String(env.LAES_SUPABASE_PUBLISHABLE_KEY ?? defaults.key ?? '').trim();
  if (!url) throw new Error('LAES_SUPABASE_URL is required.');
  if (!key) throw new Error('LAES_SUPABASE_PUBLISHABLE_KEY is required.');

  let projectRef;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:' || parsed.pathname !== '/' || parsed.search || parsed.hash || parsed.username || parsed.password || parsed.port) throw new Error('invalid URL shape');
    projectRef = projectRefFromUrl(url);
    if (!/^[a-z0-9]{20}$/.test(projectRef) || parsed.hostname !== `${projectRef}.supabase.co`) throw new Error('invalid Supabase hostname');
  } catch {
    throw new Error('LAES_SUPABASE_URL must be an https://<project-ref>.supabase.co URL.');
  }
  if (!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key)) {
    throw new Error('LAES_SUPABASE_PUBLISHABLE_KEY must be a Supabase publishable key.');
  }

  const expectedRef = mode === 'development' ? DEVELOPMENT_PROJECT_REF : PRODUCTION_PROJECT_REF;
  if (projectRef !== expectedRef) {
    throw new Error(`The ${mode} build must use Supabase project ${expectedRef}; received ${projectRef}.`);
  }
  return { mode, url, key, projectRef };
}

export const supabaseProjectRefs = {
  development: DEVELOPMENT_PROJECT_REF,
  production: PRODUCTION_PROJECT_REF,
};
