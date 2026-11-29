import React, { useEffect, useRef, useState } from 'react';
import { Link, MediaImage, supabase, useAuth } from '@laes/runtime';
import { DirectionIcon } from '../design-system/components.jsx';

const mainLinks = [
  ['/modalidades', 'Modalidades'], ['/equipes', 'Equipes'],
  ['/campeonatos', 'Campeonatos'], ['/ao-vivo', 'Ao vivo'],
];
const leagueLinks = [['/sobre', 'Sobre'], ['/noticias', 'Notícias'], ['/contato', 'Contato']];

function Chevron() {
  return <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>;
}

function MenuIcon({ open }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
    <path d={open ? 'm6 6 12 12M6 18 18 6' : 'M4 7h16M8 12h12M4 17h16'} />
  </svg>;
}

export function SiteHeader() {
  const { user, profile, isStaff } = useAuth();
  const [panel, setPanel] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const root = useRef(null);
  const mobileToggle = useRef(null);
  const leagueToggle = useRef(null);
  const close = () => setPanel(null);

  useEffect(() => {
    if (!panel) return;
    function onKey(event) {
      if (event.key !== 'Escape') return;
      setPanel(null);
      (panel === 'mobile' ? mobileToggle : leagueToggle).current?.focus();
    }
    function onOutside(event) {
      if (root.current && !root.current.contains(event.target)) setPanel(null);
    }
    function onBreakpoint() { setPanel(null); }
    const desktop = window.matchMedia('(min-width: 1040px)');
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    desktop.addEventListener('change', onBreakpoint);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
      desktop.removeEventListener('change', onBreakpoint);
    };
  }, [panel]);

  async function signOut() {
    setBusy(true);
    setError('');
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      window.location.assign('/auth');
    } catch {
      setError('Não foi possível sair. Tente novamente.');
      setBusy(false);
    }
  }

  const navLinks = links => links.map(([to, label]) =>
    <Link key={to} to={to} onClick={close} activeProps={{ 'aria-current': 'page' }}>{label}</Link>);
  const account = (className) => <div className={className}>{user ? <>
    {isStaff && <Link to="/admin" className="lh-staff" onClick={close}>Administração</Link>}
    <Link to="/painel" className="lh-panel" onClick={close}>
      <span className="lh-avatar">{profile?.avatar_url
        ? <MediaImage src={profile.avatar_url} alt="" />
        : <span aria-hidden="true">{(profile?.nick || user.user_metadata?.display_name || 'LAES').slice(0, 2).toUpperCase()}</span>}</span>
      Meu painel
    </Link>
    <button className="lh-signout" type="button" disabled={busy} onClick={signOut}>{busy ? 'Saindo…' : 'Sair'}</button>
  </> : <>
    <Link to="/auth" className="lh-login" onClick={close}>Entrar</Link>
    <Link to="/faca-parte" className="laes-action lh-join" onClick={close}>Faça parte</Link>
  </>}</div>;

  return <header className="lh-header" ref={root} onBlur={event => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
  }}>
    <div className="laes-frame lh-inner">
      <Link to="/" className="lh-brand" aria-label="LAES, página inicial" onClick={close}>
        <img src="/images/laes/logo-principal.png" width="49" height="49" alt="" />
        <span><strong>LAES</strong><small>ALFENAS E-SPORTS</small></span>
      </Link>
      <nav className="lh-nav" aria-label="Principal">
        {navLinks(mainLinks)}
        <div className="lh-league">
          <button type="button" ref={leagueToggle} aria-controls="laes-league-links" aria-expanded={panel === 'league'} onClick={() => setPanel(panel === 'league' ? null : 'league')}>
            A liga <Chevron />
          </button>
          <div className="lh-dropdown" id="laes-league-links" hidden={panel !== 'league'}>{navLinks(leagueLinks)}</div>
        </div>
      </nav>
      {account('lh-account')}
      <button ref={mobileToggle} className="lh-toggle" type="button" aria-controls="laes-header-menu" aria-expanded={panel === 'mobile'}
        aria-label={panel === 'mobile' ? 'Fechar menu' : 'Abrir menu'} onClick={() => setPanel(panel === 'mobile' ? null : 'mobile')}>
        {panel === 'mobile' ? 'Fechar' : 'Menu'} <MenuIcon open={panel === 'mobile'} />
      </button>
    </div>
    <div className="lh-mobile" id="laes-header-menu" hidden={panel !== 'mobile'}>
      <div className="laes-frame lh-mobile-inner">
        {account('lh-mobile-account')}
        <nav aria-label="Menu móvel">
          <div><p>Competir</p>{navLinks(mainLinks)}</div>
          <div><p>A liga</p>{navLinks(leagueLinks)}</div>
        </nav>
      </div>
    </div>
    {error && <p className="laes-frame lh-error" role="alert">{error}</p>}
  </header>;
}

const footerGroups = [
  { label: 'Competir', links: mainLinks },
  { label: 'Participar', links: [['/faca-parte', 'Faça parte'], ['/cadastro', 'Criar conta'], ['/painel', 'Meu painel']] },
  { label: 'A Liga', links: leagueLinks },
];

export function SiteFooter({ OfficialChannels }) {
  return <footer className="laes-footer">
    <div className="laes-frame">
      <div className="laes-footer-feature">
        <div><h2>Seu próximo time está aqui.</h2><p>Conheça as modalidades e veja como jogar pela LAES.</p></div>
        <Link className="laes-action" to="/faca-parte">Começar na liga <DirectionIcon /></Link>
      </div>
      <div className="laes-footer-index">
        <div className="laes-footer-mark">
          <Link to="/" aria-label="LAES, página inicial"><img src="/images/laes/logo-principal.png" width="74" height="74" alt="" /></Link>
          <p>Liga Alfenense de E-Sports<br />Alfenas, Minas Gerais</p>
        </div>
        {footerGroups.map(({ label, links }) => <nav key={label} aria-label={label}>
          <h3>{label}</h3>
          <ul>{links.map(([to, title]) => <li key={to}><Link to={to}>{title}</Link></li>)}</ul>
        </nav>)}
        <div className="laes-footer-channels"><h3>Canais oficiais</h3><OfficialChannels compact /></div>
      </div>
      <div className="laes-footer-legal">
        <p>© {new Date().getFullYear()} LAES</p>
        <nav aria-label="Privacidade e termos"><Link to="/privacidade">Política de Privacidade</Link><Link to="/termos">Termos de Uso</Link></nav>
      </div>
    </div>
  </footer>;
}
