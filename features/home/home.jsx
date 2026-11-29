import React from 'react';
import { Link } from '@laes/runtime';

const steps = [
  { to: '/modalidades', title: 'Escolha sua modalidade', detail: 'Conheça os jogos da liga' },
  { to: '/cadastro', title: 'Crie seu perfil de atleta', detail: 'Apresente seu jogo e sua posição' },
  { to: '/equipes', title: 'Encontre uma equipe', detail: 'Conheça os elencos e as vagas' },
];

function HomeArrow() {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>;
}

function HomeHeading({ id, title, to, label }) {
  return <div className="laes-home-heading">
    <h2 id={id}>{title}</h2>
    {to && <Link className="laes-home-link" to={to}>{label}<HomeArrow /></Link>}
  </div>;
}

function Agenda({ query, TournamentCard }) {
  return <section className="laes-home-agenda" aria-labelledby="laes-agenda-title">
    <div className="laes-frame laes-home-section">
      <HomeHeading id="laes-agenda-title" title="Campeonatos com inscrições abertas" to="/campeonatos" label="Ver agenda" />
      {query.isPending ? <p role="status">Carregando campeonatos…</p>
        : query.isError ? <p role="status">A agenda está indisponível no momento. <button type="button" onClick={() => query.refetch()}>Tentar novamente</button></p>
        : query.data?.length ? <div className="laes-home-events">{query.data.map(item => <TournamentCard key={item.id} t={item} />)}</div>
        : <p className="laes-home-empty">Nenhum campeonato com inscrições abertas no momento.</p>}
    </div>
  </section>;
}

export function HomePage({ mods, teams, tournaments, news, GamesStrip, CommunityNumbers, HomeBanners, LiveSection, TeamCard, TournamentCard, NewsCard }) {
  return <div className="laes-home">
    <section className="laes-frame laes-home-hero" aria-labelledby="laes-home-title">
      <div className="laes-home-intro">
        <p className="laes-home-place">Liga Alfenense de E-Sports <span aria-hidden="true">/</span> Alfenas, MG</p>
        <h1 id="laes-home-title">Do casual ao <span>competitivo.</span></h1>
        <p className="laes-home-lead">Encontre pessoas que jogam como você, monte seu perfil de atleta e dê o primeiro passo para competir.</p>
        <div className="laes-home-actions">
          <Link className="laes-action" to="/faca-parte">Começar na LAES <HomeArrow /></Link>
          <Link className="laes-home-link" to="/modalidades">Ver modalidades</Link>
        </div>
      </div>
      <section className="laes-home-path" aria-labelledby="laes-path-title">
        <div className="laes-home-path-head">
          <h2 id="laes-path-title">Seu próximo passo</h2>
          <img src="/images/home/leao-laes-hero.png" width="70" height="78" decoding="async" fetchPriority="low" alt="" />
        </div>
        <ol>
          {steps.map((step, index) => <li key={step.to}>
            <Link to={step.to}>
              <span className="laes-home-step" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <span><strong>{step.title}</strong><small>{step.detail}</small></span>
              <HomeArrow />
            </Link>
          </li>)}
        </ol>
      </section>
    </section>

    <Agenda query={tournaments} TournamentCard={TournamentCard} />

    <section className="laes-frame laes-home-section" aria-labelledby="phase-one-heading">
      <HomeHeading id="phase-one-heading" title="Encontre seu jogo" to="/modalidades" label="Todas as modalidades" />
      {mods.isError ? <p role="status">Não foi possível carregar os jogos. <button type="button" onClick={() => mods.refetch()}>Tentar novamente</button></p>
        : mods.isPending ? <p role="status">Carregando modalidades…</p>
        : mods.data?.length ? <GamesStrip modalities={mods.data} />
        : <p>Nenhuma modalidade disponível no momento.</p>}
    </section>

    <HomeBanners />

    <section className="laes-home-clubs" aria-labelledby="laes-clubs-title">
      <div className="laes-frame laes-home-section">
        <HomeHeading id="laes-clubs-title" title="Equipes em destaque" to="/equipes" label="Todas as equipes" />
        {teams.isError ? <p role="status">Não foi possível carregar as equipes. <button type="button" onClick={() => teams.refetch()}>Tentar novamente</button></p>
          : teams.isPending ? <p role="status">Carregando equipes…</p>
          : teams.data?.length ? <div className="laes-home-team-grid">{teams.data.map(item => <TeamCard key={item.id} team={item} />)}</div>
          : <p>Nenhuma equipe em destaque no momento.</p>}
      </div>
    </section>

    <section className="laes-frame laes-home-section laes-home-city" aria-labelledby="laes-city-title">
      <figure>
        <img src="/images/about/alfenas.jpg" width="1700" height="780" loading="lazy" alt="Vista da cidade de Alfenas, Minas Gerais" />
        <figcaption>Alfenas, Sul de Minas</figcaption>
      </figure>
      <div>
        <h2 id="laes-city-title">O jogo reúne Alfenas.</h2>
        <p>A LAES aproxima quem joga na cidade e na região. Conheça a história da liga e encontre um time para jogar junto.</p>
        <Link className="laes-home-link" to="/sobre">Conhecer a liga <HomeArrow /></Link>
      </div>
    </section>

    <CommunityNumbers />
    <LiveSection />

    <section className="laes-frame laes-home-section" aria-labelledby="laes-news-title">
      <HomeHeading id="laes-news-title" title="Últimas da liga" to="/noticias" label="Ver notícias" />
      {news.isError ? <p role="status">Não foi possível carregar as notícias. <button type="button" onClick={() => news.refetch()}>Tentar novamente</button></p>
        : news.isPending ? <p role="status">Carregando notícias…</p>
        : news.data?.length ? <div className="laes-home-news">{news.data.map(item => <NewsCard key={item.id} n={item} />)}</div>
        : <p>Nenhuma notícia publicada no momento.</p>}
    </section>
  </div>;
}
