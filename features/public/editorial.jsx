import React, { useState } from 'react';
import { Link, MediaImage, supabase } from '@laes/runtime';

export function RouteArrow({ external = false }) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={external ? 'M6 18 18 6M7 6h11v11' : 'M4 12h15m-6-6 6 6-6 6'} /></svg>;
}

export function RouteOpening({ label, title, children, media, className = '' }) {
  return <header className={`lpx-opening ${className}`}>
    <div className="laes-frame lpx-opening-grid">
      <div className="lpx-opening-copy">
        {label && <p className="lpx-label">{label}</p>}
        <h1>{title}</h1>
        {children && <div className="lpx-opening-body">{children}</div>}
      </div>
      {media}
    </div>
  </header>;
}

export function RouteEmpty({ children }) {
  return <p className="lpx-empty">{children}</p>;
}

function LoadingNotice({ children }) {
  return <p className="lpx-empty" role="status">{children}</p>;
}

function OfficialLink({ href, children, label }) {
  if (!href) return null;
  return <a className="lpx-link" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>{children}<RouteArrow external /></a>;
}

export function ModalitiesAtlas({ query, guides, upcoming, ModalityLogo }) {
  const [expanded, setExpanded] = useState(false);
  return <div className="lpx-view lpx-atlas">
    <RouteOpening className="lpx-ink" label="Modalidades da LAES" title="O jogo é seu.">
      <p>Escolha uma modalidade para ver elencos, vagas e campeonatos.</p>
      <nav aria-label="Fases das modalidades" className="lpx-intra"><a href="#primeira-fase">Em atividade</a><a href="#segunda-fase">Próxima fase</a></nav>
    </RouteOpening>
    <section className="laes-frame lpx-section" id="primeira-fase" aria-labelledby="lpx-current-games">
      <div className="lpx-section-head"><h2 id="lpx-current-games">Modalidades em atividade</h2>{query.data?.length > 0 && <span>{query.data.length} modalidades</span>}</div>
      {query.isLoading ? <LoadingNotice>Carregando modalidades…</LoadingNotice> : query.isError ? <RouteEmpty>Não foi possível carregar as modalidades. <button className="lpx-link" type="button" onClick={() => query.refetch()}>Tentar novamente</button></RouteEmpty> : query.data?.length ? <ul className="lpx-atlas-grid">{query.data.map(modality => {
        const guide = guides[modality.slug];
        return <li className="lpx-atlas-entry" key={modality.id}>
          <Link className="lpx-atlas-game" to="/modalidades/$slug" params={{ slug: modality.slug }}>
            <div className="lpx-atlas-mark"><ModalityLogo slug={modality.slug} name={modality.name} /></div>
            <div className="lpx-atlas-name"><h3>{modality.name}</h3>{guide?.genre && <p>{guide.genre}</p>}</div>
            <RouteArrow />
          </Link>
          {(guide?.description || modality.description || modality.categories?.length > 0 || guide?.url) && <details className="lpx-atlas-detail">
            <summary>Sobre o jogo</summary>
            {(guide?.description || modality.description) && <p>{guide?.description || modality.description}</p>}
            {modality.categories?.length > 0 && <p>Categorias: {modality.categories.join(', ')}</p>}
            <OfficialLink href={guide?.url} label={`Site oficial de ${modality.name} (nova aba)`}>Site oficial</OfficialLink>
          </details>}
        </li>;
      })}</ul> : <RouteEmpty>Nenhuma modalidade publicada no momento.</RouteEmpty>}
    </section>
    <section className="lpx-upcoming" id="segunda-fase" aria-labelledby="lpx-next-games"><div className="laes-frame lpx-section">
      <div className="lpx-section-head"><h2 id="lpx-next-games">Próxima fase</h2><span>Sem data de estreia</span></div>
      <p>Modalidades previstas para a LAES. A abertura das inscrições será anunciada nos canais oficiais.</p>
      <button className="lpx-link" type="button" aria-expanded={expanded} aria-controls="lpx-upcoming-games" onClick={() => setExpanded(value => !value)}>{expanded ? 'Ocultar modalidades previstas' : 'Ver modalidades previstas'}</button>
      <ul className="lpx-upcoming-list" id="lpx-upcoming-games" hidden={!expanded}>{upcoming.map(game => <li key={game.name}>
        <img src={game.logo} alt="" width="138" height="58" loading="lazy" decoding="async" />
        <div><h3>{game.name}</h3><p>{game.genre}</p><p>{game.description}</p><OfficialLink href={game.url} label={`Conheça ${game.name} no site oficial (nova aba)`}>Site oficial</OfficialLink></div>
      </li>)}</ul>
    </div></section>
  </div>;
}

const gameColors = {
  'league-of-legends': '#5a4016', 'wild-rift': '#224458', 'mobile-legends': '#232755',
  'counter-strike-2': '#5c3919', valorant: '#721f2f', 'free-fire': '#4e331d',
  'brawl-stars': '#502969', 'ea-sports-fc': '#17423f',
};

export function ModalityEditorial({ data, ModalityLogo, TeamCard, TournamentCard, NewsCard }) {
  const { m, teams, openings, tournaments, news } = data;
  const accent = gameColors[m.slug] || 'var(--laes-red-deep)';
  return <div className="lpx-view lpx-game-page" style={{ '--lpx-game-color': accent }}>
    <RouteOpening className="lpx-game-opening" label="Modalidade" title={m.name} media={<div className="lpx-game-emblem"><ModalityLogo slug={m.slug} name={m.name} /></div>}>
      {m.description && <p>{m.description}</p>}
      {m.categories?.length > 0 && <p className="lpx-meta">Categorias: {m.categories.join(', ')}</p>}
      <nav className="lpx-intra" aria-label="Seções da modalidade"><a href="#elencos">Equipes</a><a href="#vagas">Vagas</a><a href="#disputas">Campeonatos</a><a href="#noticias">Notícias</a></nav>
    </RouteOpening>
    <div className="laes-frame lpx-section lpx-game-grid">
      <section id="elencos" aria-labelledby="lpx-rosters"><div className="lpx-section-head"><h2 id="lpx-rosters">Equipes</h2><span>{teams.length}</span></div>
        {teams.length ? <div className="lpx-team-strip">{teams.map(team => <TeamCard team={team} key={team.id} />)}</div> : <RouteEmpty>Ainda não há equipes nesta modalidade.</RouteEmpty>}
      </section>
      <section id="vagas" aria-labelledby="lpx-openings"><div className="lpx-section-head"><h2 id="lpx-openings">Vagas abertas</h2><span>{openings.length}</span></div>
        {openings.length ? <ul className="lpx-line-list">{openings.map(opening => <li key={opening.id}>
          {opening.teams?.slug ? <Link to="/equipes/$slug" params={{ slug: opening.teams.slug }}><span><strong>{opening.role_name}</strong><small>{opening.teams.name}</small></span><RouteArrow /></Link> : <Link to="/equipes"><span>{opening.role_name}</span><RouteArrow /></Link>}
        </li>)}</ul> : <RouteEmpty>Nenhuma vaga aberta no momento.</RouteEmpty>}
      </section>
      <section id="disputas" aria-labelledby="lpx-game-competitions"><div className="lpx-section-head"><h2 id="lpx-game-competitions">Campeonatos</h2></div>
        {tournaments.length ? <div className="lpx-event-list">{tournaments.map(item => <TournamentCard key={item.id} t={item} />)}</div> : <RouteEmpty>Nenhum campeonato com inscrições abertas nesta modalidade.</RouteEmpty>}
      </section>
      <section id="noticias" aria-labelledby="lpx-game-news"><div className="lpx-section-head"><h2 id="lpx-game-news">Notícias</h2></div>
        {news.length ? <div className="lpx-event-list">{news.map(item => <NewsCard n={item} key={item.id} />)}</div> : <RouteEmpty>Nenhuma notícia publicada para esta modalidade.</RouteEmpty>}
      </section>
    </div>
  </div>;
}

export function AgendaEditorial({ tournamentQuery, modalityQuery, TournamentCard }) {
  const [game, setGame] = useState('');
  const [org, setOrg] = useState('');
  const tournaments = tournamentQuery.data || [];
  const groups = (modalityQuery.data || []).map(modality => ({
    ...modality,
    tournaments: tournaments.filter(t => t.modality_id === modality.id),
  })).sort((a, b) => b.tournaments.length - a.tournaments.length);
  const selected = groups.find(group => group.id === game);
  const filtered = (selected ? [selected] : groups).map(group => ({
    ...group,
    tournaments: group.tournaments.filter(t => !org || t.is_laes === (org === 'laes')),
  }));
  const resultCount = filtered.reduce((count, group) => count + group.tournaments.length, 0);
  const isLoading = tournamentQuery.isPending || modalityQuery.isPending;
  const isError = tournamentQuery.isError || modalityQuery.isError;
  return <div className="lpx-view lpx-agenda">
    <RouteOpening className="lpx-oxblood" title="Agenda da Liga">
      <p>Veja onde competir, até quando se inscrever e quem organiza cada campeonato.</p>
    </RouteOpening>
    <div className="laes-frame lpx-section lpx-agenda-layout">
      <aside aria-label="Filtros da agenda" className="lpx-agenda-filters">
        <div className="lpx-section-head"><h2>Filtros</h2>{(game || org) && <button type="button" className="lpx-link" onClick={() => { setGame(''); setOrg(''); }}>Limpar</button>}</div>
        <label>Organização<select value={org} onChange={event => setOrg(event.target.value)}>
          <option value="">Todas</option><option value="laes">LAES</option><option value="external">Externa</option>
        </select></label>
        {groups.length > 0 && <div className="lpx-game-filters" role="group" aria-label="Filtrar torneios por modalidade">
          {groups.map(group => <button type="button" className="agenda-game" key={group.id} aria-pressed={game === group.id} onClick={() => setGame(game === group.id ? '' : group.id)}>
            <span>{group.name}</span><span className="lpx-count" aria-label={`${group.tournaments.length} com inscrições abertas`}>{group.tournaments.length}</span>
          </button>)}
        </div>}
      </aside>
      <section className="lpx-agenda-content" aria-labelledby="lpx-agenda-results">
        <div className="lpx-section-head"><h2 id="lpx-agenda-results">{selected?.name || 'Inscrições abertas'}</h2>{!isLoading && !isError && <span aria-live="polite">{resultCount === 1 ? '1 campeonato' : `${resultCount} campeonatos`}</span>}</div>
        {isLoading ? <LoadingNotice>Carregando agenda…</LoadingNotice> : isError ? <RouteEmpty>Não foi possível carregar a agenda. <button type="button" className="lpx-link" onClick={() => { tournamentQuery.refetch(); modalityQuery.refetch(); }}>Tentar novamente</button></RouteEmpty> : <>
          {resultCount === 0 && !selected && <RouteEmpty>{org ? 'Nenhum campeonato corresponde aos filtros.' : 'Nenhum campeonato com inscrições abertas no momento.'}</RouteEmpty>}
          {filtered.filter(group => selected || group.tournaments.length > 0).map(group => <section className="agenda-group" key={group.id} aria-label={group.name}>
            {!selected && <h3>{group.name}</h3>}
            {group.tournaments.length ? <div className="lpx-event-list">{group.tournaments.map(item => <TournamentCard t={item} key={item.id} />)}</div>
              : <RouteEmpty>{org ? 'Nenhum campeonato corresponde aos filtros.' : 'Nenhum campeonato com inscrições abertas nesta modalidade.'}</RouteEmpty>}
          </section>)}
        </>}
      </section>
    </div>
  </div>;
}

export function CompetitionEditorial({ tournament, teams, status, date, TeamLogo, ExternalLink, TeamCard }) {
  const t = tournament;
  const details = [
    ['Início', t.starts_at ? date(t.starts_at) : 'A definir'],
    ['Inscrições até', t.until_full ? 'Até as vagas esgotarem' : t.registration_deadline ? date(t.registration_deadline) : 'A definir'],
    ['Taxa', t.fee || 'A confirmar'],
    ['Plataforma', t.platform || 'Não informada'],
    ['Organizador', t.organizer || 'A definir'],
    ['Premiação', t.prize || 'A confirmar'],
  ];
  const participants = teams.flatMap(item => item.teams ? [item.teams] : []);
  return <div className="lpx-view lpx-competition">
    <RouteOpening className="lpx-ink" label={t.modalities?.name || 'Campeonato'} title={t.name} media={<div className="lpx-competition-mark"><TeamLogo url={t.logo_url} name={t.name} className="tc-logo-detail" /></div>}>
      <p>{status[t.status]} · {t.is_laes ? 'Organizado pela LAES' : 'Campeonato externo'}</p>
      <Link to="/campeonatos" className="lpx-link">Ver toda a agenda<RouteArrow /></Link>
    </RouteOpening>
    <div className="laes-frame lpx-section lpx-competition-body">
      <section aria-labelledby="lpx-competition-facts"><div className="lpx-section-head"><h2 id="lpx-competition-facts">Informações do evento</h2></div>
        <dl className="lpx-facts">{details.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
      </section>
      <section aria-labelledby="lpx-competition-register" className="lpx-competition-register"><h2 id="lpx-competition-register">Como participar</h2>
        {t.rules && <p>{t.rules}</p>}
        <div className="lpx-competition-links"><ExternalLink href={t.external_url}>Página oficial / inscrições</ExternalLink><ExternalLink href={t.rules_url}>Regulamento</ExternalLink></div>
      </section>
      <section className="lpx-competition-rosters" aria-labelledby="lpx-comp-teams"><div className="lpx-section-head"><h2 id="lpx-comp-teams">Equipes participantes da LAES</h2></div>
        {participants.length ? <div className="lpx-team-strip">{participants.map(team => <TeamCard team={team} key={team.id} />)}</div> : <RouteEmpty>Participações serão anunciadas em breve.</RouteEmpty>}
      </section>
    </div>
  </div>;
}

export function AboutOpening() {
  return <header className="lpx-about-opening">
    <div className="laes-frame lpx-about-opening-grid">
      <div className="lpx-about-opening-copy">
        <p className="lpx-label">Alfenas · Sul de Minas</p>
        <h1>Alfenas também joga.</h1>
        <p>A Liga Alfenense de E-Sports nasceu para aproximar quem já jogava na cidade e abrir espaço para quem quer começar.</p>
        <a className="lpx-link" href="#nossas-raizes">Conheça a nossa história<RouteArrow /></a>
      </div>
      <figure>
        <img src="/images/about/alfenas-panorama.jpg" alt="Panorama de Alfenas ao entardecer, visto a partir do aeroporto" width="1600" height="900" fetchPriority="high" decoding="async" />
        <figcaption>Foto de <a href="https://commons.wikimedia.org/wiki/File:Alfenas_vista_a_partir_do_aeroporto._-_panoramio.jpg" target="_blank" rel="noreferrer">JP Negri / Wikimedia Commons</a> sob <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer">CC BY-SA 3.0</a>. Enquadramento adaptado.</figcaption>
      </figure>
    </div>
  </header>;
}

function storyCover(src) {
  return src === '/images/news/primeiro-retrato.svg' ? '/images/news/primeiro-retrato-editorial.png' : src;
}

const newsDate = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'medium', timeZone: 'America/Sao_Paulo' });
function StoryDate({ value }) {
  if (!value || !Number.isFinite(Date.parse(value))) return null;
  return <time dateTime={value}>{newsDate.format(new Date(value))}</time>;
}

export function NewsEditorial({ query, categories }) {
  const [category, setCategory] = useState('');
  const [headline, ...stories] = (query.data || []).filter(story => !category || story.category === category);
  return <div className="lpx-view lpx-news-index">
    <RouteOpening className="lpx-ink" title="Notícias da Liga"><p>Anúncios, equipes, campeonatos e histórias de quem joga em Alfenas.</p></RouteOpening>
    <div className="laes-frame lpx-section">
      <label className="lpx-news-filter"><span>Categoria</span><select value={category} onChange={event => setCategory(event.target.value)}>
        <option value="">Todas</option>{Object.entries(categories).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
      </select></label>
      {query.isError ? <RouteEmpty>Não foi possível carregar as notícias. <button className="lpx-link" type="button" onClick={() => query.refetch()}>Tentar novamente</button></RouteEmpty>
        : query.isPending ? <LoadingNotice>Carregando notícias…</LoadingNotice> : headline ? <>
          <article className={`lpx-news-lead${headline.cover_url ? ' has-cover' : ''}`}>
            <div className="lpx-news-lead-body">
              <p className="lpx-news-meta"><span>{categories[headline.category]}</span><StoryDate value={headline.published_at} /></p>
              <h2><Link to="/noticias/$slug" params={{ slug: headline.slug }}>{headline.title}</Link></h2>
              {headline.excerpt && <p>{headline.excerpt}</p>}
              <Link className="lpx-link" to="/noticias/$slug" params={{ slug: headline.slug }} aria-label={`Ler ${headline.title}`}>Ler notícia<RouteArrow /></Link>
            </div>
            {headline.cover_url && <MediaImage src={storyCover(headline.cover_url)} alt="" className="lpx-news-cover" />}
          </article>
          {stories.length > 0 && <ul className="lpx-news-stream">{stories.map(story => <li key={story.id}>
            <p className="lpx-news-meta"><span>{categories[story.category]}</span><StoryDate value={story.published_at} /></p>
            <Link to="/noticias/$slug" params={{ slug: story.slug }}><h3>{story.title}</h3><RouteArrow /></Link>
            {story.excerpt && <p>{story.excerpt}</p>}
          </li>)}</ul>}
        </> : <RouteEmpty>Nenhuma notícia publicada nesta seleção.</RouteEmpty>}
    </div>
  </div>;
}

export function ArticleEditorial({ story, categories, SurveyHighlights }) {
  const body = typeof story.body === 'string' ? story.body.split(/\r?\n\r?\n/) : [];
  return <div className="lpx-view lpx-article">
    <RouteOpening className="lpx-oxblood" label={categories[story.category]} title={story.title}>
      {story.excerpt && <p>{story.excerpt}</p>}
      <p className="lpx-article-date"><StoryDate value={story.published_at} /></p>
    </RouteOpening>
    <div className="laes-frame lpx-section lpx-article-body">
      <Link to="/noticias" className="lpx-link">Todas as notícias<RouteArrow /></Link>
      {story.cover_url && <MediaImage src={storyCover(story.cover_url)} alt="" className="lpx-article-cover" />}
      <article>{body.map((paragraph, index) => paragraph.startsWith('## ') ? <h2 key={index}>{paragraph.slice(3)}</h2> : <p key={index}>{paragraph}</p>)}</article>
      {story.slug === 'alfenas-ja-estava-em-jogo' && <SurveyHighlights />}
    </div>
  </div>;
}

const contactFields = [
  { name: 'name', label: 'Seu nome', autoComplete: 'name', required: true, maxLength: 120 },
  { name: 'company', label: 'Empresa ou projeto', autoComplete: 'organization' },
  { name: 'email', label: 'E-mail', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Telefone', type: 'tel', autoComplete: 'tel' },
];

export function ContactEditorial({ OfficialChannels }) {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  async function send(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (form.get('website')) return;
    const value = name => String(form.get(name)).trim();
    setBusy(true);
    setError(false);
    try {
      const { error } = await supabase.from('partnership_requests').insert({
        name: value('name'), email: value('email'), company: value('company') || null,
        phone: value('phone') || null, message: value('message'),
      });
      if (error) throw error;
      setSent(true);
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  return <div className="lpx-view lpx-contact">
    <RouteOpening className="lpx-ink" title="Fale com a Liga.">
      <p>Encontre os canais oficiais da LAES ou envie uma proposta de parceria.</p>
    </RouteOpening>
    <div className="laes-frame lpx-section lpx-contact-grid">
      <section className="lpx-contact-channels" aria-labelledby="lpx-channels-title">
        <div className="lpx-section-head"><h2 id="lpx-channels-title">Canais oficiais</h2></div>
        <p>Acompanhe novidades e encontre a comunidade nos nossos canais.</p>
        <OfficialChannels />
      </section>
      <section className="lpx-contact-proposal" aria-labelledby="lpx-contact-title">
        <div className="lpx-section-head"><h2 id="lpx-contact-title">Propor parceria</h2></div>
        {sent ? <p className="lpx-contact-sent" role="status">Proposta enviada. A equipe da LAES entrará em contato.</p>
          : <form onSubmit={send} aria-busy={busy} className="lpx-contact-form">
            <p>Conte como sua marca, projeto ou espaço pode apoiar o cenário local.</p>
            <label hidden>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
            {contactFields.map(({ name, label, type = 'text', autoComplete, required, maxLength = 255 }) => <label key={name}>
              <span>{label}{!required && <small>opcional</small>}</span>
              <input name={name} type={type} autoComplete={autoComplete} required={required} minLength={required ? 2 : undefined} maxLength={maxLength} />
            </label>)}
            <label className="lpx-contact-wide"><span>Sua proposta</span><textarea name="message" required minLength={5} maxLength={3000} rows={5} /></label>
            <p className="lpx-contact-wide">A LAES usa esses dados para responder à solicitação.</p>
            {error && <p className="lpx-contact-wide" role="alert">Não foi possível enviar a proposta. Os campos foram mantidos. Tente novamente.</p>}
            <button type="submit" className="laes-action" disabled={busy}>{busy ? 'Enviando…' : 'Enviar proposta'}<RouteArrow /></button>
          </form>}
      </section>
    </div>
  </div>;
}
