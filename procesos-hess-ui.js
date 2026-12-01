// Procesos y Operaciones Químicas · Termoquímica (Ley de Hess).
// Va después de la Unidad 4 (primer principio, ΔU) y antes de la Unidad 5 (entropía).
// Contenido: content/procesos/4to/termoquimica-hess.md. Árbol de accesos: nodo 'hess' en access-tree.js.
(function(){
'use strict';
if(new URLSearchParams(location.search).get('subject')!=='procesos-operaciones-4')return;
const VERSION='1.0.0';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inline=s=>esc(s).replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\*(.*?)\*/g,'<em>$1</em>');
function parse(md){
  const lines=md.split(/\r?\n/),out=[];let inMath=false,tex=[],table=[],list=[],quote=[];
  const flushList=()=>{if(list.length){out.push('<ul>'+list.map(s=>'<li>'+inline(s)+'</li>').join('')+'</ul>');list=[]}};
  const flushQuote=()=>{if(quote.length){out.push('<section class="u6-statement"><h4>Consigna original de la guía</h4><div class="u6-original-text">'+quote.map(esc).join('\n')+'</div></section>');quote=[]}};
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
    const m=t.match(/^(#{1,4})\s+(.+)$/);
    if(m){const level=Math.min(4,m[1].length+1);out.push('<h'+level+'>'+inline(m[2])+'</h'+level+'>');continue}
    out.push('<p>'+inline(t)+'</p>');
  }
  flushAll();return out.join('');
}
function between(md,start,end){const a=md.indexOf(start);if(a<0)return'';const b=end?md.indexOf(end,a+start.length):-1;return md.slice(a+start.length,b<0?undefined:b)}
function renderExercises(md){
  const chunks=md.split(/(?=^### Ejercicio \d+\s*[—-])/m).filter(x=>/^### Ejercicio \d+/.test(x.trim()));
  return chunks.map(chunk=>{
    const head=chunk.match(/^### Ejercicio (\d+)\s*[—-]\s*(.+)$/m);const n=head[1];
    const body=chunk.replace(/^### Ejercicio [^\n]+\n/,'');
    const statement=body.split(/\r?\n/).filter(l=>l.trim().startsWith('> ')).join('\n');
    const solution=body.split(/\r?\n/).filter(l=>!l.trim().startsWith('> ')).join('\n');
    return '<article class="u6-exercise" id="hess-ej-'+n+'"><header><small>TERMOQUÍMICA · EJERCICIO '+n+'</small><h3>'+inline(head[2])+'</h3></header>'+parse(statement)+'<details class="u6-solution"><summary>Ver resolución completa paso a paso</summary><div class="u6-solution-body"><div class="u6-reading">'+parse(solution)+'</div></div></details></article>';
  }).join('');
}
function renderMath(root){
  if(!window.katex){setTimeout(()=>renderMath(root),250);return}
  root.querySelectorAll('[data-hess-tex]:not([data-ready])').forEach(n=>{try{window.katex.render(decodeURIComponent(n.dataset.hessTex),n,{displayMode:true,throwOnError:true,strict:'ignore'});n.dataset.ready='1'}catch(e){n.textContent='Error de fórmula: '+decodeURIComponent(n.dataset.hessTex);console.error('Fórmula Hess inválida:',e)}});
}
const TITLE='<div class="section-title"><div><small>PROCESOS · TERMOQUÍMICA</small><h2>Ley de Hess</h2></div></div>';
function addNav(count){
  const index=document.querySelector('.subject-index.po-unit-index');
  if(!index||index.querySelector('[data-po-unit="hess"]'))return;
  const nav=document.createElement('details');nav.className='po-unit';nav.dataset.poUnit='hess';
  nav.innerHTML='<summary><span>Termoquímica · Ley de Hess</span></summary><div class="po-unit-body"><a href="#hess-teoria">Teoría</a><a href="#hess-ejercicios">Ejercicios 1 a '+count+'</a>'+Array.from({length:count},(_,i)=>'<a class="po-sub" href="#hess-ej-'+(i+1)+'">Ejercicio '+(i+1)+'</a>').join('')+'<a href="#hess-errores">Antes de entregar</a></div>';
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
    const theory=between(md,'## Teoría','## Ejercicios resueltos'),exercises=between(md,'## Ejercicios resueltos','## Antes de entregar'),checks=between(md,'## Antes de entregar','');
    const count=(exercises.match(/^### Ejercicio \d+/gm)||[]).length;
    unit.innerHTML=TITLE+'<p class="u6-lead">Después del primer principio (ΔU): entalpía, entalpías de formación, Ley de Hess y calores de combustión. Los '+count+' ejercicios de la guía resueltos paso por paso.</p><div class="u6-reading"><p><small>'+inline(intro)+'</small></p></div>'
      +'<section class="u5-subsection" id="hess-teoria"><h2>Teoría</h2><div class="u6-reading">'+parse(theory)+'</div></section>'
      +'<section class="u5-subsection" id="hess-ejercicios"><h2>Ejercicios de la guía</h2><div class="u6-reading">'+renderExercises(exercises)+'</div></section>'
      +'<section class="u5-subsection" id="hess-errores"><h2>Antes de entregar</h2><div class="u6-reading">'+parse(checks)+'</div></section>';
    renderMath(unit);unit.addEventListener('toggle',()=>renderMath(unit),true);
    addNav(count);addFormulas();
    const hero=document.querySelector('.subject-hero-card p');if(hero)hero.textContent='Teoría · Unidad 4: Primer principio · Termoquímica: Ley de Hess · Unidad 5: Entropía · Unidad 6: Tercer principio y Gibbs.';
    // La Unidad 5 puede reconstruir el índice y la hoja de fórmulas después de montar: se vuelven a agregar.
    let n=0;const keep=setInterval(()=>{addNav(count);addFormulas();if(++n>20)clearInterval(keep)},500);
    if(location.hash.startsWith('#hess-'))document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }catch(e){unit.innerHTML=TITLE+'<p>No se pudo cargar el contenido. Actualizá la página.</p>';console.error('Hess:',e)}
}
let tries=0;const timer=setInterval(()=>{if(tries>=6&&document.getElementById('u5-entropia')&&document.querySelector('.subject-main')){clearInterval(timer);mount()}else if(++tries>70)clearInterval(timer)},150);
})();
