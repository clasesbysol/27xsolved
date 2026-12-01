// Procesos y Operaciones Químicas · Termoquímica (Ley de Hess).
// Va después de la Unidad 4 (primer principio, ΔU) y antes de la Unidad 5 (entropía).
// Contenido: content/procesos/4to/termoquimica-hess.md. Árbol de accesos: nodo 'hess' en access-tree.js.
(function(){
'use strict';
if(new URLSearchParams(location.search).get('subject')!=='procesos-operaciones-4')return;
const VERSION='2.0.0';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inline=s=>esc(s).replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\*(.*?)\*/g,'<em>$1</em>');
function parse(md){
  const lines=md.split(/\r?\n/),out=[];let inMath=false,tex=[],table=[],list=[],quote=[];
  const flushList=()=>{if(list.length){out.push('<ul>'+list.map(s=>'<li>'+inline(s)+'</li>').join('')+'</ul>');list=[]}};
  const flushQuote=()=>{if(quote.length){out.push('<section class="u6-statement"><h4>Consigna</h4><div class="u6-original-text">'+quote.map(esc).join('\n')+'</div></section>');quote=[]}};
  const flushTable=()=>{if(table.length){out.push('<div class="u6-table-scroll"><table>'+table.filter(x=>!x.every(c=>/^[-:\s]+$/.test(c))).map((row,i)=>'<tr>'+row.map(c=>'<'+(i?'td':'th')+'>'+inline(c)+'</'+(i?'td':'th')+'>').join('')+'</tr>').join('')+'</table></div>');table=[]}};
  const flushAll=()=>{flushList();flushTable();flushQuote()};
  for(const raw of lines){const t=raw.trim();
    if(t==='\\['){flushAll();inMath=true;tex=[];continue}
    if(t==='\\]'){out.push('<div class="u6-equation" data-hess-tex="'+encodeURIComponent(tex.join('\n'))+'"></div>');inMath=false;continue}
    if(inMath){tex.push(t);continue}
    if(t.startsWith('> ')){flushList();flushTable();quote.push(t.slice(2));continue}
    flushQuote();
    if(t.startsWith('|')){flushList();table.push(t.split('|').slice(1,-1).map(x=>x.trim()));continue}
    flushTable();
    if(t.startsWith('- ')){list.push(t.slice(2));continue}
    flushList();
    if(!t)continue;
    if(t==='---'){out.push('<hr>');continue}
    if(t.startsWith('→ ')){out.push('<p class="hess-why"><b>¿Por qué?</b> '+inline(t.slice(2))+'</p>');continue}
    const m=t.match(/^(#{1,4})\s+(.+)$/);
    if(m){const level=Math.min(4,m[1].length+1);out.push('<h'+level+'>'+inline(m[2])+'</h'+level+'>');continue}
    out.push('<p>'+inline(t)+'</p>');
  }
  flushAll();return out.join('');
}
function between(md,start,end){const a=md.indexOf(start);if(a<0)return'';const b=end?md.indexOf(end,a+start.length):-1;return md.slice(a+start.length,b<0?undefined:b)}
// Cada «#### título» se dibuja como una tarjeta de paso (o de ejemplo) dentro de su bloque.
function steps(md){
  const parts=md.split(/^#### /m);
  const lead=parts.shift();
  return parse(lead)+parts.map(part=>{const nl=part.indexOf('\n');const title=nl<0?part:part.slice(0,nl);const body=nl<0?'':part.slice(nl+1);
    const ex=/^Ejemplo/i.test(title);return '<div class="hess-step'+(ex?' hess-example':'')+'"><h4>'+inline(title.trim())+'</h4>'+parse(body)+'</div>'}).join('');
}
// Teoría: cada «### título» es una tarjeta.
function renderCards(md){
  return md.split(/^### /m).filter(x=>x.trim()).map(chunk=>{const nl=chunk.indexOf('\n');return '<article class="hess-card"><h3>'+inline(chunk.slice(0,nl).trim())+'</h3>'+steps(chunk.slice(nl+1))+'</article>'}).join('');
}
// Ejercicios: «### Ejercicio 3a — título» o «### Práctica 4 — título».
const EX_RE=/^### (Ejercicio|Práctica) (\d+[a-z]?)\s*[—-]\s*(.+)$/m;
function renderExercises(md,prefix,label){
  const chunks=md.split(/(?=^### (?:Ejercicio|Práctica) \d)/m);
  const lead=EX_RE.test(chunks[0])?'':chunks.shift();
  return parse(lead)+chunks.map(chunk=>{
    const head=chunk.match(EX_RE);const n=head[2];
    const body=chunk.replace(/^### [^\n]+\n/,'');
    const lines=body.split(/\r?\n/);
    const statement=lines.filter(l=>l.trim().startsWith('> ')).join('\n');
    const solution=lines.filter(l=>!l.trim().startsWith('> ')).join('\n');
    return '<article class="u6-exercise" id="'+prefix+n+'"><header><small>'+label+' '+n.toUpperCase()+'</small><h3>'+inline(head[3])+'</h3></header>'+parse(statement).replace('<h4>Consigna</h4>','<h4>'+(prefix==='hess-ej-'?'Consigna original de la guía':'Consigna')+'</h4>')+'<details class="u6-solution hess-solution"><summary>Ver resolución paso a paso</summary><div class="u6-solution-body"><div class="u6-reading">'+steps(solution)+'</div></div></details></article>';
  }).join('');
}
const ids=(md,prefix)=>[...md.matchAll(/^### (?:Ejercicio|Práctica) (\d+[a-z]?)/gm)].map(m=>m[1]);
function renderMath(root){
  if(!window.katex){setTimeout(()=>renderMath(root),250);return}
  root.querySelectorAll('[data-hess-tex]:not([data-ready])').forEach(n=>{try{const tex=decodeURIComponent(n.dataset.hessTex);window.katex.render(tex.includes('\\begin{array}')?'\\def\\arraystretch{1.6}'+tex:tex,n,{displayMode:true,throwOnError:true,strict:'ignore'});n.dataset.ready='1'}catch(e){n.textContent='Error de fórmula: '+decodeURIComponent(n.dataset.hessTex);console.error('Fórmula Hess inválida:',e)}});
}
const TITLE='<div class="section-title"><div><small>PROCESOS · TERMOQUÍMICA</small><h2>Ley de Hess</h2></div></div>';
function addNav(guide,practice){
  const index=document.querySelector('.subject-index.po-unit-index');
  if(!index||index.querySelector('[data-po-unit="hess"]'))return;
  const nav=document.createElement('details');nav.className='po-unit';nav.dataset.poUnit='hess';
  const sub=(pre,lab)=>n=>'<a class="po-sub" href="#'+pre+n+'">'+lab+' '+n+'</a>';
  nav.innerHTML='<summary><span>Termoquímica · Ley de Hess</span></summary><div class="po-unit-body"><a href="#hess-teoria">Teoría</a><a href="#hess-ejercicios">Ejercicios de la guía</a>'+guide.map(sub('hess-ej-','Ejercicio')).join('')+'<a href="#hess-practica">Ejercicios de práctica</a>'+practice.map(sub('hess-pr-','Práctica')).join('')+'<a href="#hess-errores">Antes de entregar</a></div>';
  index.insertBefore(nav,index.querySelector('[data-po-unit="5"]'));
}
function addFormulas(){
  const sheet=document.querySelector('#formulaSheet .po-formula-groups');if(!sheet||sheet.querySelector('.hess-formula-unit'))return;
  const items=[['Entalpía','H=U+pV'],['Calor a p constante','q_p=\\Delta H'],['ΔH y ΔU','\\Delta H=\\Delta U+\\Delta n_{gas}RT'],['Con formaciones','\\Delta H_r^\\circ=\\sum\\nu\\Delta H_f^\\circ(\\text{prod})-\\sum\\nu\\Delta H_f^\\circ(\\text{reac})'],['Ley de Hess','\\Delta H_{global}=\\sum c_i\\Delta H_i'],['Con combustiones','\\Delta H_r=\\sum\\nu\\Delta H_c(\\text{reac})-\\sum\\nu\\Delta H_c(\\text{prod})'],['Calor de una cantidad','q=n\\,\\Delta H']];
  const d=document.createElement('details');d.className='po-formula-unit hess-formula-unit';
  d.innerHTML='<summary>Termoquímica · Ley de Hess</summary>'+items.map(([l,t])=>'<div class="po-formula-item"><b>'+esc(l)+'</b><div data-hess-tex="'+encodeURIComponent(t)+'"></div></div>').join('');
  const units=[...sheet.querySelectorAll(':scope > details.po-formula-unit')];
  const fifth=units.find(x=>/Unidad 5/.test(x.querySelector('summary')?.textContent||''));
  sheet.insertBefore(d,fifth||null);renderMath(d);
}
async function mount(){
  const main=document.querySelector('.subject-main');if(!main||document.getElementById('hess-termoquimica'))return;
  const unit=document.createElement('section');unit.id='hess-termoquimica';unit.className='subject-section u5-unit u6-unit';unit.dataset.searchable='';
  unit.innerHTML=TITLE+'<p>Cargando teoría y ejercicios resueltos…</p>';
  main.insertBefore(unit,document.getElementById('u5-entropia')||document.getElementById('emptySearch'));
  try{
    const res=await fetch('./content/procesos/4to/termoquimica-hess.md?v='+VERSION,{cache:'no-store'});if(!res.ok)throw Error('HTTP '+res.status);
    const md=await res.text();
    const intro=between(md,'**Procesos y Operaciones Químicas · 4.º año · Teoría y ejercitación resuelta**','## Teoría').trim();
    const theory=between(md,'## Teoría','## Ejercicios resueltos'),guide=between(md,'## Ejercicios resueltos','## Ejercicios de práctica'),practice=between(md,'## Ejercicios de práctica','## Antes de entregar'),checks=between(md,'## Antes de entregar','');
    const g=ids(guide),pr=ids(practice);
    unit.innerHTML=TITLE+'<p class="u6-lead">Después del primer principio (ΔU) y antes de la entropía. Qué es la Ley de Hess, qué se hace con cada reacción y la guía completa resuelta paso a paso, más '+pr.length+' ejercicios de práctica.</p><div class="u6-reading"><p><small>'+inline(intro)+'</small></p></div>'
      +'<section class="u5-subsection" id="hess-teoria"><h2>Teoría</h2><div class="hess-cards">'+renderCards(theory)+'</div></section>'
      +'<section class="u5-subsection" id="hess-ejercicios"><h2>Ejercicios de la guía</h2><div class="u6-reading">'+renderExercises(guide,'hess-ej-','GUÍA · EJERCICIO')+'</div></section>'
      +'<section class="u5-subsection" id="hess-practica"><h2>Ejercicios de práctica</h2><div class="u6-reading">'+renderExercises(practice,'hess-pr-','PRÁCTICA')+'</div></section>'
      +'<section class="u5-subsection" id="hess-errores"><h2>Antes de entregar</h2><div class="u6-reading">'+parse(checks)+'</div></section>';
    renderMath(unit);unit.addEventListener('toggle',()=>renderMath(unit),true);
    addNav(g,pr);addFormulas();
    const hero=document.querySelector('.subject-hero-card p');if(hero)hero.textContent='Teoría · Unidad 4: Primer principio · Termoquímica: Ley de Hess · Unidad 5: Entropía · Unidad 6: Tercer principio y Gibbs.';
    // La Unidad 5 puede reconstruir el índice y la hoja de fórmulas después de montar: se vuelven a agregar.
    let n=0;const keep=setInterval(()=>{addNav(g,pr);addFormulas();if(++n>20)clearInterval(keep)},500);
    if(location.hash.startsWith('#hess-'))document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }catch(e){unit.innerHTML=TITLE+'<p>No se pudo cargar el contenido. Actualizá la página.</p>';console.error('Hess:',e)}
}
let tries=0;const timer=setInterval(()=>{if(tries>=6&&document.getElementById('u5-entropia')&&document.querySelector('.subject-main')){clearInterval(timer);mount()}else if(++tries>70)clearInterval(timer)},150);
})();
