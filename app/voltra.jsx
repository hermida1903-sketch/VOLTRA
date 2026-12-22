'use client';
import {useState, useEffect, memo} from 'react';
import {Icon} from './graphics';
import './voltra.css';

function Mark(){return <svg viewBox="0 0 44 40" aria-hidden="true"><path d="M1 4h10l11 21L33 4h10L24 38h-4Z" fill="currentColor"/><path d="M16 4h12l-6 11Z" fill="currentColor" opacity=".55"/></svg>}
function Brand(){return <span className="vt-brand"><Mark/><b>VOLTRA</b></span>}
const markets=[
 {name:'Solana',symbol:'SOL',price:142.68,change:4.82,color:'#7189ff',seed:2},
 {name:'Ethereum',symbol:'ETH',price:3284.12,change:2.36,color:'#a9b6ff',seed:5},
 {name:'Bitcoin',symbol:'BTC',price:67420.50,change:1.94,color:'#f5b66b',seed:8}
];
const ranges=['15m','1h','4h','1d'];
function money(n){return n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}
function curve(seed,range=0){
 return Array.from({length:75},(_,i)=>{
  const v=72-i*.68+Math.sin(i*.22+seed+range)*9+Math.sin(i*1.32+seed)*3+Math.cos(i*.51+range)*4;
  return [i*8,v];
 });
}
function Chart({seed=2,range=0,compact=false}){
 const pts=curve(seed,range);
 const d=pts.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ');
 return <svg className={compact?'vt-spark':'vt-chart'} viewBox="0 0 592 100" preserveAspectRatio="none" role="img" aria-label="Gráfica de precios de ejemplo">
 <defs><linearGradient id={compact?'vt-spark-fill':'vt-chart-fill'} x1="0" x2="0" y1="0" y2="1"><stop stopColor="#7189ff" stopOpacity=".26"/><stop offset="1" stopColor="#7189ff" stopOpacity="0"/></linearGradient></defs>
 {!compact&&Array.from({length:5},(_,i)=><path key={i} d={'M0 '+(i*24+3)+' H592'} stroke="#333b51" strokeWidth=".6"/>)}
 {!compact&&Array.from({length:9},(_,i)=><path key={i} d={'M'+(i*74)+' 0 V100'} stroke="#333b51" strokeWidth=".6"/>)}
 <path d={d+' L592 100 L0 100Z'} fill={'url(#'+(compact?'vt-spark-fill':'vt-chart-fill')+')'}/>
 <path d={d} stroke="#91a5ff" strokeWidth={compact?3:1.7} fill="none" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>
 </svg>
}
// Project a torus knot into a shaded, finely ruled surface.
const Orbit=memo(function Orbit(){
 const N=180,M=18;
 const project=(t,v)=>{
  const r=2+.72*Math.cos(3*t);
  const c=[r*Math.cos(2*t),r*Math.sin(2*t),.72*Math.sin(3*t)];
  const tangent=[-2*r*Math.sin(2*t)-2.16*Math.sin(3*t)*Math.cos(2*t),2*r*Math.cos(2*t)-2.16*Math.sin(3*t)*Math.sin(2*t),2.16*Math.cos(3*t)];
  const len=Math.hypot(...tangent);const u=tangent.map(n=>n/len);
  let a=[u[1],-u[0],0];let al=Math.hypot(...a);a=a.map(n=>n/al);
  const b=[u[1]*a[2]-u[2]*a[1],u[2]*a[0]-u[0]*a[2],u[0]*a[1]-u[1]*a[0]];
  let p=c.map((n,k)=>n+.38*(Math.cos(v)*a[k]+Math.sin(v)*b[k]));
  let x=p[0],y=p[1]*.79-p[2]*.61,z=p[1]*.61+p[2]*.79;
  const xx=x*.93-y*.37,yy=x*.37+y*.93;
  const scale=1/(1-z*.045);
  return [310+xx*92*scale,264+yy*92*scale,z];
 };
 const grid=Array.from({length:N},(_,i)=>Array.from({length:M},(_,j)=>project(i/N*Math.PI*2,j/M*Math.PI*2)));
 const faces=[];
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){
  const p=[grid[i][j],grid[(i+1)%N][j],grid[(i+1)%N][(j+1)%M],grid[i][(j+1)%M]];
  const z=p.reduce((s,q)=>s+q[2],0)/4;
  const light=Math.max(0,Math.min(1,.46+.34*Math.cos(j/M*2*Math.PI-.7)+.16*z));
  const color='rgb('+Math.round(38+light*155)+','+Math.round(48+light*164)+','+Math.round(94+light*161)+')';
  faces.push({z,d:p.map(([x,y],k)=>(k?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)).join(' ')+'Z',color});
 }
 faces.sort((a,b)=>a.z-b.z);
 return <svg className="vt-orbit" viewBox="0 0 620 530" aria-hidden="true">
 <defs><radialGradient id="vt-halo"><stop stopColor="#7189ff" stopOpacity=".17"/><stop offset="1" stopColor="#7189ff" stopOpacity="0"/></radialGradient></defs>
 <ellipse cx="310" cy="265" rx="305" ry="244" fill="url(#vt-halo)"/>
 <g fill="none" stroke="#91a5cb" strokeWidth=".7" opacity=".27"><ellipse cx="310" cy="265" rx="287" ry="216" transform="rotate(-20 310 265)" strokeDasharray="3 7"/><path d="M28 265H592M310 24V504" strokeDasharray="3 9"/></g>
 {faces.map((f,i)=><path key={i} d={f.d} fill={f.color} stroke="#293a65" strokeWidth=".34" strokeLinejoin="round"/>)}
 <g fill="#7189ff"><circle cx="61" cy="301" r="3"/><circle cx="536" cy="175" r="3"/></g>
 </svg>
});
function Header(){
 const [menu,setMenu]=useState(false);
 return <header className="vt-header"><div className="vt-shell vt-header-inner"><a href="/" aria-label="VOLTRA inicio"><Brand/></a>
 <nav className={menu?'open':''} aria-label="Navegación">{[['Producto','#producto'],['Mercados','#mercados'],['Cómo funciona','#como-funciona']].map(([n,h])=><a key={h} href={h} onClick={()=>setMenu(false)}>{n}</a>)}</nav>
 <div className="vt-header-actions"><a className="vt-header-link" href="/terminal">Abrir terminal <span>↗</span></a><button className="vt-menu" aria-label="Menú" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?'×':'☰'}</button></div></div></header>
}
function MarketBadge({market}){return <span className="vt-coin" style={{'--coin':market.color}}>{market.symbol==='SOL'?'≋':market.symbol==='ETH'?'♦':'₿'}</span>}
export default function Voltra(){
 const [selected,setSelected]=useState(0),[range,setRange]=useState(1),[saved,setSaved]=useState([]);
 useEffect(()=>{try{setSaved(JSON.parse(localStorage.getItem('voltra-preview-saved')||'[]'))}catch{}},[]);
 const m=markets[selected];
 const toggle=()=>setSaved(v=>{const next=v.includes(selected)?v.filter(x=>x!==selected):[...v,selected];try{localStorage.setItem('voltra-preview-saved',JSON.stringify(next))}catch{}return next});
 return <div className="vt-site"><Header/><main>
 <section className="vt-hero"><div className="vt-shell vt-hero-grid">
 <div className="vt-hero-copy"><div className="vt-kicker"><i/> Terminal de mercados</div>
 <h1>El mercado se mueve.<br/><span>Tú marcas el ritmo.</span></h1>
 <p>Descubre activos, analiza movimientos y sigue tus mercados desde un terminal diseñado para tomar perspectiva.</p>
 <div className="vt-actions"><a className="vt-cta" href="/terminal">Explorar terminal <span>↗</span></a><a className="vt-ghost" href="#producto">Ver el producto <span>↓</span></a></div>
 </div>
 <div className="vt-art"><div className="vt-art-grid"/><Orbit/><div className="vt-art-label" aria-hidden="true">FIG. 01</div>
 <div className="vt-float"><MarketBadge market={m}/><div><small>{m.symbol} / USD</small><strong>${money(m.price)}</strong></div><Chart seed={m.seed} range={range} compact/><b>+{m.change}%</b></div></div>
 </div></section>
 <div className="vt-ticker"><div className="vt-shell vt-ticker-inner"><span className="vt-ticker-label"><i/> Mercados de ejemplo</span>{markets.map((a,i)=><button key={a.symbol} onClick={()=>{setSelected(i);document.getElementById('mercados')?.scrollIntoView({behavior:'smooth'})}}><MarketBadge market={a}/><strong>{a.symbol}</strong><span>${money(a.price)}</span><b>+{a.change}%</b></button>)}</div></div>
 <section id="producto" className="vt-light"><div className="vt-shell vt-product">
 <div className="vt-section-intro"><div><div className="vt-index">01 / PRODUCTO</div><h2>Una vista completa.<br/>Una decisión informada.</h2></div><p>La información importante, organizada para que puedas pasar de descubrir un activo a estudiar su movimiento.</p></div>
 <div className="vt-workspace" id="mercados"><div className="vt-ws-top"><Brand/><span>Vista de mercado</span><span className="vt-demo"><i/> Datos de ejemplo</span></div>
 <div className="vt-ws-body"><div className="vt-chart-panel"><div className="vt-chart-head"><div className="vt-asset-title"><MarketBadge market={m}/><div><strong>{m.name}</strong><small>{m.symbol} / USD</small></div></div><button className={'vt-save '+(saved.includes(selected)?'on':'')} onClick={toggle} aria-label={saved.includes(selected)?'Quitar de favoritos':'Guardar en favoritos'} aria-pressed={saved.includes(selected)}><Icon name="star" size={21}/></button></div>
 <div className="vt-price"><strong>${money(m.price)}</strong><span>+{m.change}%</span></div>
 <div className="vt-ranges">{ranges.map((r,i)=><button className={i===range?'active':''} key={r} onClick={()=>setRange(i)} aria-pressed={i===range}>{r}</button>)}</div>
 <Chart seed={m.seed} range={range}/></div>
 <div className="vt-market-list"><h3>Activos</h3>{markets.map((a,i)=><button key={a.symbol} className={selected===i?'active':''} onClick={()=>setSelected(i)}><MarketBadge market={a}/><span><strong>{a.name}</strong><small>{a.symbol}</small></span><b>+{a.change}%</b></button>)}<p>{saved.length? saved.length+' activo(s) guardado(s)':'Guarda activos con la estrella.'}</p></div></div></div>
 </div></section>
 <section className="vt-how" id="como-funciona"><div className="vt-shell"><div className="vt-index">02 / FLUJO DE TRABAJO</div><h2>De la señal al análisis.</h2><div className="vt-steps">
 {[[ 'compass','Descubre','Explora activos y compara sus movimientos desde una misma vista.'],['chart','Analiza','Cambia el intervalo y observa la evolución del precio.'],['star','Sigue','Guarda tus activos favoritos en la vista de ejemplo.']].map(([icon,title,desc],i)=><article key={title}><span className="vt-step-icon"><Icon name={icon} size={26}/></span><span className="vt-step-num">0{i+1}</span><h3>{title}</h3><p>{desc}</p></article>)}
 </div></div></section>
 <ToolExplorer/>
 <section className="vt-faq"><div className="vt-shell vt-faq-grid"><div><div className="vt-index">04 / PREGUNTAS</div><h2>Antes de empezar.</h2></div>
 <div>{[['¿Los precios son en directo?','Esta vista utiliza precios de ejemplo para mostrar cómo funciona el terminal.'],['¿Puedo guardar activos?','Sí. Pulsa la estrella en la vista de mercado. Tu selección se conserva en este navegador.'],['¿Puedo operar con dinero real?','El terminal disponible aquí es una demostración local. No ejecuta operaciones reales.']].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
 <section className="vt-end"><div className="vt-shell vt-end-inner"><div><h2>Tu próxima perspectiva empieza aquí.</h2><p>Abre el terminal de demostración y explora sus herramientas.</p></div><a className="vt-cta" href="/terminal">Abrir terminal <span>↗</span></a></div></section>
 </main><footer className="vt-footer"><div className="vt-shell"><a href="/"><Brand/></a><span>© 2026 VOLTRA</span><a href="#producto">Producto ↑</a></div></footer></div>
}

function ToolExplorer(){
 const [tab,setTab]=useState(0);
 const tools=[['Discover','Explora activos por actividad y compara sus datos.','compass'],['Pulse','Sigue los movimientos del mercado desde una vista de actividad.','bolt'],['Trackers','Organiza los activos que quieres observar.','star']];
 return <section className="vt-tools"><div className="vt-shell vt-tools-grid"><div><div className="vt-index">03 / HERRAMIENTAS</div><h2>Un terminal, distintas perspectivas.</h2><p>Selecciona una herramienta para conocer su vista de trabajo.</p>
 <div className="vt-tool-tabs">{tools.map(([n,,icon],i)=><button key={n} onClick={()=>setTab(i)} aria-pressed={tab===i} className={tab===i?'active':''}><Icon name={icon} size={19}/>{n}</button>)}</div></div>
 <div className="vt-tool-panel"><div className="vt-tool-panel-head"><Brand/><span>Vista de ejemplo</span></div><div className="vt-tool-content"><h3>{tools[tab][0]}</h3><p>{tools[tab][1]}</p>
 {markets.map((a,i)=><div className="vt-tool-row" key={a.symbol}><MarketBadge market={a}/><span><strong>{a.name}</strong><small>{tab===1?'Actividad de mercado':tab===2?'Seguimiento':'USD / '+a.symbol}</small></span><Chart seed={a.seed} range={tab} compact/><b>+{a.change}%</b></div>)}</div></div>
 </div></section>
}
