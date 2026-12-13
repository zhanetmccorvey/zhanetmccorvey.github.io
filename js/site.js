/* Shared behaviour for every page. Content comes from js/data.js (window.D). */
{
const D=window.D||{};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const put=(id,html)=>{const el=$(id);if(el)el.innerHTML=html};
const group=name=>((D.honors||[]).find(([h])=>h===name)||['',[]])[1];
const item=([t,y])=>`<li>${esc(t)}${y?` <span>· ${esc(y)}</span>`:''}</li>`;

/* Open at the top when arriving from another site; keep the section when moving between these pages. */
try{
  const local=document.referrer&&new URL(document.referrer).origin===location.origin;
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  if(location.hash&&!local)history.replaceState(null,'',location.pathname+location.search);
  if(!location.hash)addEventListener('load',()=>scrollTo({top:0,behavior:'instant'}));
}catch(e){}

/* Menu on small screens */
const mb=$('menuBtn'),nl=$('navLinks');
if(mb&&nl){
  mb.addEventListener('click',()=>{const o=nl.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
  nl.addEventListener('click',e=>{if(e.target.closest('a')){nl.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
}

/* Revolving logo row */
const tr=$('track');
if(tr){
  tr.insertAdjacentHTML('beforeend',tr.innerHTML.replace(/<li/g,'<li aria-hidden="true"'));
  const lp=$('lpause'),lg=$('logos');
  if(lp)lp.addEventListener('click',()=>{const p=lg.classList.toggle('paused');lp.textContent=p?'Play':'Pause';lp.setAttribute('aria-pressed',p)});
}

/* Homepage: impact figures */
const n=(D.bogerScholars||[]).length;
put('statList',[
  ['16','Age I founded FAIR'],
  ['$2,810','Raised from 96 donors, 2020'],
  ['183','Scholarship applications'],
  ['35','States and territories reached'],
  [String(n),'Boger Legacy Scholars named'],
  ['7×',"Dean's List, Jackson State"]
].map(([b,s])=>`<div><strong>${esc(b)}</strong><span>${esc(s)}</span></div>`).join(''));

/* Homepage: journey, one year at a time */
const tabs=$('jTabs'),panel=$('jPanel'),J=D.journey||[];
if(tabs&&panel&&J.length){
  tabs.innerHTML=J.map(([y],i)=>`<button type="button" role="tab" id="jt${i}" aria-controls="jPanel" aria-selected="false" tabindex="-1">${esc(y)}</button>`).join('');
  const show=i=>{
    const [y,t,img,alt]=J[i];
    tabs.querySelectorAll('button').forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});
    panel.setAttribute('aria-labelledby','jt'+i);
    panel.innerHTML=`<div><div class="yr">${esc(y)}</div><p>${esc(t)}</p><div class="steps"><button type="button" data-d="-1" aria-label="Previous year">←</button><button type="button" data-d="1" aria-label="Next year">→</button></div></div>`+(img?`<img src="${esc(img)}" alt="${esc(alt)}">`:`<div class="noimg">${esc(y)}</div>`);
    cur=i;
  };
  let cur=J.length-1;
  tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show([...tabs.children].indexOf(b))});
  tabs.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();show((cur+d+J.length)%J.length);tabs.children[cur].focus()}});
  panel.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b)show((cur+ +b.dataset.d+J.length)%J.length)});
  show(cur);
}

/* Homepage: recognition and press, compact */
put('recogList',group('Recognition').map(([t,y])=>`<li><b>${esc(t)}</b><span>${esc(y)}</span></li>`).join(''));
put('pressMini',(D.press||[]).filter(([d,o],i,A)=>/\d{4}/.test(d)&&A.findIndex(x=>x[1]===o)===i).map(([d,o,t,u])=>`<a href="${esc(u)}" title="${esc(t)}">${esc(o.replace(/ \(.*\)$/,''))}</a>`).join(''));
put('venueList',group('Speaking').slice(0,4).map(([t])=>`<li>${esc(t)}</li>`).join(''));
put('gal',(D.gal||[]).map(([f,c])=>`<figure><img src="img/${esc(f)}" alt="${esc(c)}" loading="lazy"><figcaption>${esc(c)}</figcaption></figure>`).join(''));

/* About page */
put('roleList',(D.roles||[]).map(([o,r,y])=>`<li><b>${esc(o)}</b><span>${esc(r)}</span>${y?`<time>${esc(y)}</time>`:''}</li>`).join(''));
put('viewList',(D.views||[]).map(([t,p,ls])=>{const ext=ls.filter(([,u])=>/^https?:/.test(u));return `<article><h3>${esc(t)}</h3><p>${esc(p)}</p>${ext.length?`<p class="src">${ext.map(([l,u])=>`<a href="${esc(u)}">${esc(l)}</a>`).join(' · ')}</p>`:''}</article>`}).join(''));
put('roleLine',(D.roles||[]).map(([o,r,y])=>`<li><time>${esc(y||'')}</time><div><b>${esc(o)}</b><span>${esc(r)}</span></div></li>`).join(''));
put('talkList',group('Speaking').map(([t,y])=>`<li>${esc(t)}${y?` <span style="color:var(--sub);font:400 13px var(--sans)">· ${esc(y)}</span>`:''}</li>`).join(''));
put('postList',(D.writing||[]).map(([d,t,s,u])=>`<li><time>${esc(d)}</time><div><a href="${esc(u)}">${esc(t)}</a>${s?`<p>${esc(s)}</p>`:''}</div></li>`).join(''));
put('honorList',(D.honors||[]).map(([h,items])=>`<section><h4>${esc(h)}</h4><ul>${items.map(item).join('')}</ul></section>`).join(''));
put('chronList',(D.years||[]).slice().reverse().map(([y,items])=>`<div class="y"><h4>${esc(y)}</h4><ul>${items.map(([d,t])=>`<li><b>${esc(d)}</b>${esc(t)}</li>`).join('')}</ul></div>`).join(''));
put('pressShort',(D.press||[]).filter(([d])=>/\d{4}/.test(d)).map(([d,o,t,u])=>`<li><a href="${esc(u)}" style="text-decoration:none">${esc(t)}</a><span style="display:block;font:400 13px var(--sans);color:var(--sub);margin-top:4px">${esc(o)} · ${esc(d.slice(-4))}</span></li>`).join(''));
put('pressList',(D.press||[]).map(([d,o,t,u])=>`<li><time>${esc(d)}</time><div><a href="${esc(u)}">${esc(t)}</a><p>${esc(o)}</p></div></li>`).join(''));
put('vidList',(D.vids||[]).map(([t,m,u,i])=>`<a class="vid" href="${esc(u)}"><div class="th"><img src="${esc(i)}" alt="" loading="lazy"></div><h4>${esc(t)}</h4><p>${esc(m)}</p></a>`).join(''));

/* FAIR page */
put('bogerCount',esc(n));
put('bogerNames',esc((D.bogerScholars||[]).join(', ')));
}
