import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {testSupabase} from '../scripts/supabase-config.mjs';
import {isolatedContext} from './browser-isolation.mjs';
import {publicFixture} from './public-fixtures.mjs';
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3023';
const browser=await chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.PLAYWRIGHT_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_EXECUTABLE_PATH}:{})});
try{
 const context=await isolatedContext(browser,base,{viewport:{width:1365,height:1000}});
 let showTournament=false;
 const openTournament={
  id:'7a6092ce-7f83-4e2f-a72a-502e70cae72d',name:'Copa de teste para equipes com um nome de competição excepcionalmente longo',status:'inscricoes_abertas',
  published:true,modality_id:'wild-rift',modalities:{name:'Wild Rift'},registration_deadline:'2099-01-26',starts_at:'2099-01-30'
 };
 await context.route(`${testSupabase.url}/**`,route=>{
  const request=route.request();
  const url=new URL(request.url());
  const readsTeamMembers=request.method()==='POST'&&url.pathname==='/rest/v1/rpc/get_team_card_members';
  if(request.method()!=='GET'&&!readsTeamMembers)return route.abort('blockedbyclient');
  if(showTournament&&url.pathname==='/rest/v1/tournaments')return route.fulfill({json:[openTournament]});
  return route.fulfill({json:publicFixture(url,request.headers().accept)});
 });
 const p=await context.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(base,{waitUntil:'networkidle'});await p.locator('.home-game-index a').first().waitFor();assert.equal(await p.locator('.home-game-index a').count(),8);
 await p.getByRole('heading',{level:1,name:'Seu primeiro jogo valendo.'}).waitFor();
 const entryPaths=p.getByRole('region',{name:'Como entrar no competitivo'}).getByRole('link');
 assert.deepEqual(await entryPaths.evaluateAll(items=>items.map(item=>item.getAttribute('href'))),['/modalidades','/cadastro','/equipes','/painel']);
 assert.equal(await p.getByRole('region',{name:'Equipes em destaque'}).locator('a[href^="/equipes/"]').count(),6);
 await p.getByText('Nenhum campeonato com inscrições abertas no momento.').waitFor();
 showTournament=true;
 await p.reload({waitUntil:'networkidle'});
 const tournamentLink=p.getByRole('region',{name:'Campeonatos com inscrições abertas'}).getByRole('link',{name:/Copa de teste/});
 await tournamentLink.waitFor();
 assert.equal(await tournamentLink.getAttribute('href'),'/campeonatos/'+openTournament.id);
 await p.setViewportSize({width:320,height:844});
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 await p.setViewportSize({width:1365,height:1000});
 showTournament=false;
 for(const [path,label] of [['/sobre','Sobre'],['/modalidades','Modalidades'],['/equipes','Equipes'],['/campeonatos','Campeonatos'],['/noticias','Notícias'],['/ao-vivo','Ao vivo'],['/contato','Contato']]){
  const nav=p.getByRole('navigation',{name:'Principal',exact:true});
  if(['/sobre','/noticias','/contato'].includes(path)) await nav.getByRole('button',{name:'A liga',exact:true}).click();
  await nav.getByRole('link',{name:label,exact:true}).click();await p.waitForURL(base+path);await p.waitForLoadState('networkidle');assert((await p.locator('main').innerText()).length>80,path);
  if(path==='/equipes'){await p.locator('.lt-team-card').first().waitFor();assert.equal(await p.locator('.lt-team-card').count(),6);}
  if(path==='/campeonatos'){await p.locator('.agenda-game').first().waitFor();assert.equal(await p.locator('.agenda-game').count(),8);await p.getByRole('button',{name:/Wild Rift/}).click();assert.equal(await p.locator('.agenda-group').count(),1);}
 }
 for(const path of ['/modalidades/wild-rift','/equipes/laes-red-line','/auth','/cadastro','/recuperar-senha','/painel','/admin']){const response=await p.goto(base+path,{waitUntil:'networkidle'});assert.equal(response.status(),200,path);assert((await p.locator('main').innerText()).length>20,path);}
 for(const width of [320,390,1280]){
  await p.setViewportSize({width,height:844});await p.goto(base,{waitUntil:'networkidle'});
  await p.getByRole('heading',{level:1,name:'Seu primeiro jogo valendo.'}).waitFor();
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,width);
  assert(await p.evaluate(async()=>{await document.fonts.ready;return [...document.fonts].some(font=>font.family==='LAES Chakra Petch'&&font.status==='loaded')}));
  if(width===1280){
   await p.getByRole('navigation',{name:'Principal',exact:true}).getByRole('link',{name:'Campeonatos',exact:true}).waitFor();
  }else{
   const toggle=p.getByRole('button',{name:'Abrir menu',exact:true});
   await toggle.focus();await p.keyboard.press('Enter');
   const menu=p.getByRole('navigation',{name:'Menu móvel'});
   await menu.getByRole('link',{name:'Campeonatos',exact:true}).waitFor();
   await p.keyboard.press('Escape');
   assert(await toggle.evaluate(el=>el===document.activeElement));
  }
 }
 await p.setViewportSize({width:390,height:844});await p.goto(base+'/equipes',{waitUntil:'networkidle'});await p.locator('.lt-team-card').first().waitFor();assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 assert.deepEqual(errors,[]);console.log('Public navigation, athlete pathways, game index, agenda states and anonymous access gates: passed.');
}finally{await browser.close()}
