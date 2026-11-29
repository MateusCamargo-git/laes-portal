import React,{useState,useEffect,useRef,useCallback} from 'react';
import {MediaImage} from '@laes/runtime';
function LiveArrow(){return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>}
function useLiveFeed(){
 const [state,setState]=useState({status:'loading',streams:[],checked_at:null,registered_channels:0}),[loading,setLoading]=useState(true),[revision,setRevision]=useState(0);
 useEffect(()=>{let active=true,controller=null;async function refresh(){if(document.hidden)return;controller?.abort();controller=new AbortController();if(active)setLoading(true);try{const r=await fetch('/api/laes-live',{signal:controller.signal,cache:'no-store',credentials:'omit'});if(!r.ok)throw Error('unavailable');const next=await r.json();if(!Array.isArray(next.streams))throw Error('invalid');if(active)setState(next)}catch(e){if(active&&e.name!=='AbortError')setState({status:'unavailable',streams:[],checked_at:null,registered_channels:0})}finally{if(active)setLoading(false)}}refresh();const timer=setInterval(refresh,45000),visible=()=>{if(!document.hidden)refresh()};document.addEventListener('visibilitychange',visible);return()=>{active=false;clearInterval(timer);controller?.abort();document.removeEventListener('visibilitychange',visible)}},[revision]);
 return {...state,loading,retry:()=>setRevision(r=>r+1)};
}
function StreamCard({stream}){
 const [imageFailed,setImageFailed]=useState(false);
 return <article className="lv-card"><a className="lv-poster" href={stream.url} target="_blank" rel="noopener noreferrer" aria-label={`Assistir ${stream.nick} na Twitch — ${stream.title}`}>{stream.thumbnail_url&&!imageFailed?<img src={stream.thumbnail_url} alt={`Transmissão de ${stream.nick}`} loading="lazy" onError={()=>setImageFailed(true)}/>:<div className="lv-poster-fallback"><svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M8 5v14l11-7-11-7Z"/></svg><span>Assistir na Twitch</span></div>}<span className="lv-onair"><i/>AO VIVO</span>{stream.mature&&<span className="lv-mature">18+</span>}<span className="lv-viewers"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>{Number(stream.viewer_count||0).toLocaleString('pt-BR')} {Number(stream.viewer_count)===1?'espectador':'espectadores'}</span><span className="lv-play" aria-hidden="true">▶</span></a><div className="lv-card-body"><div className="lv-player"><MediaImage src={stream.avatar_url} alt="" className="lv-avatar"/><div><a href={stream.profile_url} className="lv-nick">{stream.nick}</a><span>@{stream.channel_login}</span></div><svg className="lv-twitch" width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-label="Twitch"><path d="M4 2 2 6v15h5v3l4-3h5l6-6V2H4Zm16 12-4 4h-6l-3 3v-3H4V4h16v10Zm-5-7h2v6h-2V7Zm-5 0h2v6h-2V7Z"/></svg></div><h3><a href={stream.url} target="_blank" rel="noopener noreferrer">{stream.title||'Transmissão ao vivo'}</a></h3><div className="lv-card-footer"><span>{stream.game_name||'Ao vivo na Twitch'}</span><a href={stream.url} target="_blank" rel="noopener noreferrer">Assistir <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg></a></div></div></article>;
}
function EmptyLive({feed,compact=false}){
 const unavailable=feed.status==='unavailable'||feed.status==='setup_required';
 return <div className={`lv-empty ${compact?'lv-empty-compact':''}`} role="status"><div className="lv-empty-icon" aria-hidden="true"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="3" y="4" width="18" height="13" rx="3"/><path d="m10 8 5 3-5 3V8Zm-3 13h10m-5-4v4"/></svg></div><div><h3>{feed.status==='loading'?'Conectando a nossa comunidade…':unavailable?'Vamos atualizar as transmissões em instantes.':feed.registered_channels?'A próxima live pode começar a qualquer momento.':'A próxima live da LAES pode ser a sua.'}</h3><p>{feed.status==='loading'?'Consultando as transmissões da comunidade.':unavailable?'Não foi possível consultar quem está ao vivo agora. Tente novamente daqui a pouco.':feed.registered_channels?'Nenhum canal cadastrado está ao vivo agora. Quando a transmissão começar, ela aparece aqui automaticamente.':'Adicione seu canal Twitch no Cadastro de atleta, em Configurações. Suas transmissões poderão aparecer por aqui.'}</p></div>{unavailable?<button className="lv-button lv-secondary" onClick={feed.retry} disabled={feed.loading}>Tentar novamente</button>:feed.status!=='loading'&&<a className="lv-button" href="/painel">Cadastrar meu canal <LiveArrow/></a>}</div>;
}
export function LiveSection(){const feed=useLiveFeed();return <section className="lv-home"><div className="lv-container"><header className="lv-section-heading"><div><p className="lv-eyebrow"><span/>Da nossa comunidade para a sua tela</p><h2>LAES <em>AO VIVO</em></h2><p>Torça, acompanhe e fortaleça quem joga com a gente.</p></div><a className="lv-link" href="/ao-vivo">Ver todas as transmissões <LiveArrow/></a></header>{feed.streams.length?<div className="lv-grid">{feed.streams.slice(0,3).map(s=><StreamCard key={s.channel_login} stream={s}/>)}</div>:<EmptyLive feed={feed} compact/>}</div></section>}

export function LivePage() {
 const feed = useLiveFeed();
 const [search, setSearch] = useState('');
 const [game, setGame] = useState('');
 const games = [...new Set(feed.streams.map(stream => stream.game_name).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
 const term = search.trim().toLocaleLowerCase('pt-BR');
 const streams = feed.streams.filter(stream => (!game || stream.game_name === game)
  && (!term || [stream.nick, stream.channel_login, stream.title, stream.game_name].some(value => (value || '').toLocaleLowerCase('pt-BR').includes(term))));
 const time = feed.checked_at ? new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' }).format(new Date(feed.checked_at)) : null;

 return <div className="laes-broadcast">
  <header className="laes-broadcast-head"><div className="laes-frame">
   <h1>Ao vivo</h1><p>Assista aos jogadores da LAES diretamente na Twitch.</p>
   {feed.status === 'ready' && <p className="laes-broadcast-count">{feed.streams.length} {feed.streams.length === 1 ? 'canal em transmissão' : 'canais em transmissão'}</p>}
  </div></header>
  <section className="laes-frame laes-broadcast-main" aria-labelledby="transmissoes">
   <div className="laes-broadcast-toolbar">
    <h2 id="transmissoes">Transmissões da comunidade</h2>
    <div className="laes-broadcast-refresh">
     <span role="status">{feed.loading ? 'Atualizando…' : time ? `Atualizado às ${time}` : 'Atualização automática'}</span>
     <button type="button" onClick={feed.retry} disabled={feed.loading}>Atualizar</button>
    </div>
   </div>
   {feed.streams.length > 0 && <div className="lv-filters">
    <label><span>Encontrar transmissão</span><input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Atleta, canal ou título" /></label>
    <label><span>Jogo ou categoria</span><select value={game} onChange={event => setGame(event.target.value)}>
     <option value="">Todas as categorias</option>{games.map(category => <option key={category}>{category}</option>)}
    </select></label>
   </div>}
   {feed.streams.length ? streams.length
    ? <div className="lv-grid">{streams.map(stream => <StreamCard key={stream.channel_login} stream={stream} />)}</div>
    : <p className="laes-state" role="status">Nenhuma transmissão corresponde à busca. <button type="button" onClick={() => { setSearch(''); setGame(''); }}>Limpar filtros</button></p>
    : <EmptyLive feed={feed} />}
   <aside className="laes-broadcast-join"><div>
    <h2>Transmite pela Twitch?</h2><p>No painel, abra Configurações e adicione seu canal à ficha de atleta. Quando você entrar ao vivo, sua transmissão poderá aparecer aqui.</p>
   </div><a className="laes-action" href="/painel">Adicionar meu canal <LiveArrow /></a></aside>
  </section>
 </div>;
}
