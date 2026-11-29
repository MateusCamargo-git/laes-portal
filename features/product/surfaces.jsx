import React, { useEffect, useState } from "react";
import { Link } from "@laes/runtime";

const sections = [
  { id: "home", label: "Início", title: "Painel do atleta", detail: "Acompanhe seus convites, suas modalidades e os avisos da Liga." },
  { id: "team", label: "Minha equipe", title: "Minha equipe", detail: "Veja seus vínculos, suas posições e as vagas da Liga." },
  { id: "invites", label: "Convites", title: "Convites", detail: "Consulte e responda aos convites para entrar em uma equipe." },
  { id: "community", label: "Comunidade", title: "Comunidade", detail: "Encontre atletas pelos jogos e posições que vocês têm em comum." },
  { id: "activity", label: "Atividade", title: "Atividade", detail: "Acompanhe candidaturas e pedidos de vaga." },
  { id: "profile", label: "Meu perfil", title: "Meu perfil", detail: "Veja como sua ficha representa você na comunidade." },
  { id: "games", label: "Meus jogos", title: "Meus jogos", detail: "Atualize suas modalidades e posições." },
  { id: "account", label: "Configurações", title: "Configurações", detail: "Gerencie a visibilidade do perfil e o acesso à sua conta." },
];

export function useAthleteNavigationOrientation() {
  const [orientation, setOrientation] = useState("horizontal");
  useEffect(() => {
    const layout = window.matchMedia("(min-width: 960px)");
    const update = () => setOrientation(layout.matches ? "vertical" : "horizontal");
    update();
    layout.addEventListener("change", update);
    return () => layout.removeEventListener("change", update);
  }, []);
  return orientation;
}

export function AthleteNavigation({ List, Trigger, pendingInvites, isStaff }) {
  return <aside className="laes-athlete-rail">
    <p className="laes-product-rail-label">Área do atleta</p>
    <List className="laes-athlete-tabs" aria-label="Navegação do painel">
      {sections.map(({ id, label }) => <Trigger key={id} value={id} className="laes-athlete-tab">
        {label}
        {id === "invites" && pendingInvites > 0 && <span className="laes-athlete-tab-count">{pendingInvites}</span>}
      </Trigger>)}
    </List>
    {isStaff && <Link className="laes-athlete-admin-link" to="/admin">Administração <Direction /></Link>}
  </aside>;
}

export function AthleteHeading({ active, avatar: Avatar, name }) {
  const section = sections.find(item => item.id === active) || sections[0];
  return <header className="laes-athlete-masthead">
    <div>
      <p className="laes-product-kicker">LAES <span aria-hidden="true">/</span> Área do atleta</p>
      <h1>{section.title}</h1>
      <p>{section.detail}</p>
    </div>
    <div className="laes-athlete-identity">
      <Avatar className="laes-athlete-avatar !size-12 shrink-0" />
      <span>{name}</span>
    </div>
  </header>;
}

export function AthleteDashboardHome({ data, games, registered, select, community, formatDate, memberLabel }) {
  const pendingInvites = data.invites.filter(invite => invite.status === "pendente").length;
  const gameCount = games.isError ? "—" : games.isPending ? "…" : new Set(games.data?.map(game => game.modality_id)).size;
  const status = [
    ["Minhas equipes", data.teams.length, "team"],
    ["Convites pendentes", pendingInvites, "invites"],
    ["Meus jogos", gameCount, "games"],
  ];
  const complete = !registered || gameCount === 0;

  return <div className="laes-athlete-overview">
    <section className="laes-athlete-next" aria-labelledby="laes-athlete-next-title">
      <div>
        <p className="laes-product-kicker">Seu próximo passo</p>
        <h2 id="laes-athlete-next-title">{complete ? "Monte sua ficha de jogo." : pendingInvites ? "Responda seus convites." : "Encontre com quem jogar."}</h2>
        <p>{complete ? "Adicione modalidades e posições para que outros atletas encontrem você." : pendingInvites
          ? "Veja os elencos que querem contar com você." : "Conheça outros atletas da LAES e encontre quem joga as mesmas modalidades."}</p>
      </div>
      <button className="laes-action" type="button" onClick={() => select(complete ? "games" : pendingInvites ? "invites" : "community")}>
        {complete ? "Adicionar modalidades" : pendingInvites ? "Ver convites" : "Abrir comunidade"} <Direction />
      </button>
    </section>

    <nav className="laes-athlete-status" aria-label="Resumo da atividade">
      {status.map(([label, value, target]) => <button key={target} type="button" onClick={() => select(target)}>
        <span>{label}</span><strong>{value}</strong><Direction />
      </button>)}
    </nav>

    <div className="laes-athlete-desk">
      <section className="laes-athlete-notices" aria-labelledby="laes-athlete-notices-title">
        <header className="laes-athlete-section-head"><h2 id="laes-athlete-notices-title">Últimos avisos</h2></header>
        {data.notices.length ? data.notices.slice(0, 3).map(notice => <article key={notice.id}>
          <time dateTime={notice.created_at}>{formatDate(notice.created_at)}</time>
          <h3>{notice.title}</h3><p>{notice.body}</p>
        </article>) : <p className="laes-athlete-empty">Os próximos comunicados da Liga aparecem aqui.</p>}
      </section>
      <section className="laes-athlete-memberships" aria-labelledby="laes-athlete-teams-title">
        <header className="laes-athlete-section-head"><h2 id="laes-athlete-teams-title">Minha equipe</h2></header>
        {data.teams.length ? data.teams.map(member => <div className="laes-athlete-membership" key={member.id}>
          <div><h3>{member.teams?.name || "Equipe"}</h3><p>{memberLabel[member.member_type]}{member.is_captain ? " · Capitão" : ""}</p></div>
          <button type="button" className="laes-product-link" onClick={() => select("team")}>Ver vínculo</button>
        </div>) : <div className="laes-athlete-empty">
          <p>Você ainda não faz parte de uma equipe.</p>
          <Link to="/equipes" className="laes-product-link">Explorar vagas <Direction /></Link>
        </div>}
      </section>
    </div>
    {community}
  </div>;
}

function Direction({ back = false }) {
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
    <path d={back ? "M20 12H4m7-7-7 7 7 7" : "M4 12h16m-7-7 7 7-7 7"} />
  </svg>;
}

export function ProductAuthLayout({ Logo, children }) {
  return <div className="laes-auth-layout">
    <header className="laes-auth-masthead">
      <Logo />
      <Link to="/" className="laes-auth-back"><Direction back /> Voltar ao portal</Link>
    </header>
    <div className="laes-auth-body">
      <div className="laes-auth-form">{children}</div>
    </div>
    <aside className="laes-auth-territory" aria-label="Alfenas, Minas Gerais">
      <div className="laes-auth-territory-copy">
        <p className="laes-product-kicker">Alfenas, Minas Gerais</p>
        <p>O competitivo<br />começa em casa.</p>
      </div>
      <figure><figcaption>Vista de Alfenas</figcaption></figure>
    </aside>
  </div>;
}
