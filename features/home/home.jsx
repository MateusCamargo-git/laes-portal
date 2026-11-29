import React from 'react';
import { Link, useAuth } from '@laes/runtime';
import { DirectionIcon, SectionHeading, QueryMessage } from '../design-system/components.jsx';

const phaseOne = [
  'league-of-legends', 'wild-rift', 'mobile-legends', 'counter-strike-2',
  'valorant', 'free-fire', 'brawl-stars', 'ea-sports-fc',
];
const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

function Hero({ signedIn }) {
  return <section className="home-opening" aria-labelledby="laes-home-title">
    <div className="home-opening-copy">
      <p className="home-territory">Liga Alfenense de E-Sports <span>Alfenas, MG</span></p>
      <h1 id="laes-home-title">Seu primeiro jogo valendo.</h1>
      <p>Joga por diversão e quer competir? Encontre sua modalidade, monte seu perfil e jogue em equipe com gente de Alfenas e região.</p>
      <div className="home-opening-actions">
        <Link className="laes-action laes-action-light" to={signedIn ? '/painel' : '/cadastro'}>{signedIn ? 'Meu painel' : 'Criar perfil de atleta'}<DirectionIcon /></Link>
        <a className="laes-text-link" href="#primeiros-passos">Como começar</a>
      </div>
    </div>
    <figure className="home-opening-image">
      <img src="/images/home/treino-editorial-760.jpg"
        srcSet="/images/home/treino-editorial-760.jpg 760w, /images/home/treino-editorial-1440.jpg 1440w"
        sizes="(max-width: 720px) 100vw, 58vw" width="1440" height="960" fetchPriority="high"
        alt="Jogadora com headset concentrada durante treino em equipe" />
      <figcaption>Imagem ilustrativa</figcaption>
    </figure>
  </section>;
}

function FirstSteps({ signedIn }) {
  const steps = [
    ['/modalidades', 'Escolha seu jogo', 'Veja quais modalidades estão disponíveis.'],
    [signedIn ? '/painel' : '/cadastro', signedIn ? 'Abra seu painel' : 'Monte seu perfil', 'Informe suas posições e quando costuma jogar.'],
    ['/equipes', 'Encontre uma equipe', 'Explore elencos e veja onde há vagas.'],
  ];
  return <section className="laes-frame home-steps" id="primeiros-passos" aria-labelledby="laes-path-title">
    <div className="home-steps-leading"><h2 id="laes-path-title">Como entrar no competitivo</h2><p>Você pode explorar a liga antes de criar uma conta.</p></div>
    <ol>
      {steps.map(([to, title, detail], index) => <li key={to}>
        <Link to={to}><b className="home-step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</b>
          <span><strong>{title}</strong><small>{detail}</small></span><DirectionIcon />
        </Link>
      </li>)}
    </ol>
    <Link className="laes-text-link home-community-link" to="/painel">{signedIn ? 'Procurar jogadores na comunidade' : 'Entrar para encontrar jogadores'} <DirectionIcon /></Link>
  </section>;
}

function EventDate({ value }) {
  const parts = /^([0-9]{4})-([0-9]{2})-([0-9]{2})/.exec(value ?? '');
  if (!parts || !months[Number(parts[2]) - 1]) return <span>Data a confirmar</span>;
  return <time dateTime={parts[0]}><b>{parts[3]}</b> {months[Number(parts[2]) - 1]}</time>;
}

function Agenda({ query }) {
  return <section className="home-scoreboard" aria-labelledby="laes-agenda-title">
    <div className="laes-frame home-section">
      <SectionHeading id="laes-agenda-title" title="Campeonatos com inscrições abertas" to="/campeonatos" label="Ver a agenda completa" />
      <QueryMessage query={query} subject="os campeonatos" empty="Nenhum campeonato com inscrições abertas no momento." />
      {!!query.data?.length && <ul className="home-event-list">
        {query.data.map(event => <li key={event.id}>
          <Link to="/campeonatos/$id" params={{ id: event.id }}>
            <EventDate value={event.starts_at} />
            <span className="home-event-name"><strong>{event.name}</strong><small>{event.modalities?.name}</small></span>
            <span className="home-event-status">{event.is_laes ? 'Da LAES' : 'Evento externo'}</span><DirectionIcon />
          </Link>
        </li>)}
      </ul>}
    </div>
  </section>;
}

function Games({ query, ModalityLogo }) {
  const games = phaseOne.map(slug => query.data?.find(game => game.slug === slug)).filter(Boolean);
  return <section className="laes-frame home-section" aria-labelledby="phase-one-heading">
    <SectionHeading id="phase-one-heading" title="O que você joga?" to="/modalidades" label="Ver todas as modalidades" />
    <QueryMessage query={query} subject="as modalidades" empty="Nenhuma modalidade disponível no momento." />
    {!!games.length && <ul className="home-game-index">
      {games.map(game => <li key={game.id}><Link to="/modalidades/$slug" params={{ slug: game.slug }}>
        <ModalityLogo slug={game.slug} name={game.name} compact /><span>{game.name}</span>
      </Link></li>)}
    </ul>}
    {query.data?.length > 0 && !games.length && <p>Confira os jogos disponíveis no catálogo de modalidades.</p>}
  </section>;
}

export function HomePage({ mods, teams, tournaments, news, ModalityLogo, CommunityNumbers, HomeBanners, LiveSection, TeamCard, NewsCard }) {
  const { user } = useAuth();
  return <div className="laes-home">
    <Hero signedIn={!!user} />
    <FirstSteps signedIn={!!user} />
    <Agenda query={tournaments} />
    <Games query={mods} ModalityLogo={ModalityLogo} />
    <HomeBanners />

    <section className="home-clubs" aria-labelledby="laes-clubs-title">
      <div className="laes-frame home-section">
        <SectionHeading id="laes-clubs-title" title="Equipes em destaque" to="/equipes" label="Ver todos os elencos" />
        <QueryMessage query={teams} subject="as equipes" empty="Nenhuma equipe em destaque no momento." />
        {!!teams.data?.length && <div className="home-team-index">{teams.data.map(team => <TeamCard key={team.id} team={team} />)}</div>}
      </div>
    </section>

    <section className="home-city" aria-labelledby="laes-city-title">
      <div className="home-city-photo"><img src="/images/home/alfenas-territorio.jpg" width="960" height="458" loading="lazy" decoding="async" alt="Vista da cidade de Alfenas, Minas Gerais" /></div>
      <div className="home-city-copy">
        <h2 id="laes-city-title">Aqui é Alfenas.</h2>
        <p>A liga nasceu para juntar quem joga na cidade e abrir espaço para novas equipes no cenário competitivo.</p>
        <Link className="laes-text-link" to="/sobre">Conheça a história da LAES <DirectionIcon /></Link>
      </div>
    </section>

    <LiveSection />
    <section className="laes-frame home-section" aria-labelledby="laes-news-title">
      <SectionHeading id="laes-news-title" title="Últimas da liga" to="/noticias" label="Ver notícias" />
      <QueryMessage query={news} subject="as notícias" empty="Nenhuma notícia publicada no momento." />
      {!!news.data?.length && <div className="home-news-index">{news.data.map(item => <NewsCard key={item.id} n={item} />)}</div>}
    </section>
    <CommunityNumbers />
  </div>;
}
