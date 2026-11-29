import React from "react";

export const adminPages = [
  { id: "overview", hash: "inicio", label: "Início", title: "Administração da LAES" },
  { id: "admin", hash: "equipes", label: "Equipes e capitães", title: "Equipes e capitães", detail: "Cadastre uma equipe ou revise pedidos de capitania.", action: "Criar equipe" },
  { id: "manage", hash: "elencos", label: "Gerenciar elencos", title: "Elencos e páginas de equipes", detail: "Atualize escudos e apresentações, envie convites e gerencie vagas.", action: "Editar equipes e elencos" },
  { id: "tournaments", hash: "campeonatos", label: "Campeonatos", title: "Campeonatos", detail: "Cadastre um evento, acompanhe rascunhos e publique na agenda.", action: "Gerenciar campeonatos" },
  { id: "access", hash: "acessos", label: "Pessoas e acessos", title: "Pessoas e acessos", detail: "Libere ou retire o acesso de gestores por modalidade.", action: "Gerenciar acessos" },
  { id: "legacy", hash: "conteudo", label: "Conteúdo do portal", title: "Conteúdo do portal", detail: "Encontre notícias, banners, parceiros e configurações." },
  { id: "community", hash: "comunidade", label: "Comunidade", title: "Comunidade", detail: "Busque atletas e convide jogadores para uma equipe." },
  { id: "badges", hash: "insignias", label: "Insígnias", title: "Insígnias", detail: "Gerencie conquistas e reconhecimentos da Liga." },
];

const navigationGroups = [
  { label: "Operação", ids: ["overview", "admin", "manage", "tournaments"] },
  { label: "Pessoas", ids: ["access", "community", "badges"] },
  { label: "Comunicação", ids: ["legacy"] },
];

function openSection(event, section, navigate) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  navigate(section);
}

function Arrow() {
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
    <path d="M4 12h16m-7-7 7 7-7 7" />
  </svg>;
}

export function readAdminSection() {
  return adminPages.find(page => "#" + page.hash === location.hash)?.id || "overview";
}

export function AdminNavigation({ section, navigate, children }) {
  const current = adminPages.find(page => page.id === section) || adminPages[0];
  return <div className="lt-admin-layout">
    <nav className="lt-admin-nav" aria-label="Administração da Liga">
      {navigationGroups.map(({ label, ids }) => <div className="laes-admin-nav-group" key={label}>
        <p>{label}</p>
        {ids.map(id => {
          const page = adminPages.find(item => item.id === id);
          return <a key={page.id} href={`/admin#${page.hash}`} aria-current={page.id === section ? "page" : undefined}
            onClick={event => openSection(event, page.id, navigate)}>{page.label}</a>;
        })}
      </div>)}
    </nav>
    <div className="lt-admin-content">
      <header className="lt-admin-heading laes-admin-masthead">
        <p className="laes-product-kicker">LAES <span aria-hidden="true">/</span> Central de operações</p>
        <h1 id="laes-admin-section" tabIndex={-1}>{current.title}</h1>
        {current.detail && <p>{current.detail}</p>}
      </header>
      {children}
    </div>
  </div>;
}

export function AdminOverview({ navigate, pending, activeTeams }) {
  return <div className="laes-admin-overview">
    <section aria-labelledby="laes-admin-actions">
      <h2 id="laes-admin-actions">Fluxos de trabalho</h2>
      <ul className="laes-admin-task-list">
        {adminPages.slice(1).map(page => <li key={page.id}>
          <a href={`/admin#${page.hash}`} onClick={event => openSection(event, page.id, navigate)}>
            <span><strong>{page.action || page.label}</strong><small>{page.detail}</small></span><Arrow />
          </a>
        </li>)}
      </ul>
    </section>
    <aside className="laes-admin-queue" aria-labelledby="laes-admin-queue-title">
      <h2 id="laes-admin-queue-title">Acompanhamento</h2>
      <dl>
        <div><dt>Equipes ativas</dt><dd>{activeTeams}</dd></div>
        <div><dt>Capitanias pendentes</dt><dd>{pending ?? "…"}</dd></div>
      </dl>
      <a href="/admin#equipes" className="laes-product-link" onClick={event => openSection(event, "admin", navigate)}>
        Conferir pedidos de capitania <Arrow />
      </a>
    </aside>
  </div>;
}
