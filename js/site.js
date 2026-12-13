/* Shared behaviour for every page. Content comes from js/data.js (window.D). */
{
const D=window.D||{};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const put=(id,html)=>{const el=$(id);if(el)el.innerHTML=html};
const group=name=>((D.honors||[]).find(([h])=>h===name)||['',[]])[1];
const item=([t,y])=>`<li>${esc(t)}${y?` <span>· ${esc(y)}</span>`:''}</li>`;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const BOOK='https://docs.google.com/forms/d/e/1FAIpQLSdVO3hW2-AcRg24HGFS88pCKShE9Ej5pDDHADJYnJsT9L0bwg/viewform';
const LI='https://www.linkedin.com/in/zhanemccorvey';
const nScholars=(D.bogerScholars||[]).length;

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

/* Gentle reveal as sections enter the page */
const rv=[...document.querySelectorAll('.rv')];
if('IntersectionObserver' in window&&!still){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  rv.forEach(el=>io.observe(el));
}else rv.forEach(el=>el.classList.add('in'));

/* Revolving logo row */
const tr=$('track');
if(tr){
  tr.insertAdjacentHTML('beforeend',tr.innerHTML.replace(/<li/g,'<li aria-hidden="true"'));
  const lp=$('lpause'),lgo=$('logos');
  if(lp)lp.addEventListener('click',()=>{const p=lgo.classList.toggle('paused');lp.textContent=p?'Play':'Pause';lp.setAttribute('aria-pressed',p)});
}
document.querySelectorAll('.bogerN').forEach(el=>el.textContent=nScholars);

/* 1. Selected Work: expandable case studies */
document.querySelectorAll('.work>button').forEach(b=>b.addEventListener('click',()=>{
  const li=b.parentElement,open=!li.hasAttribute('data-open');
  li.toggleAttribute('data-open',open);b.setAttribute('aria-expanded',open);
}));

/* 2. Impact Ledger: filterable, numbers count up */
const LEDGER=[
  ['FAIR',16,'','','Age when I founded FAIR, 2020','about.html#story','My story'],
  ['FAIR',2810,'$','','Raised from 96 donors for the 2020 mural campaign','about.html#story','My story'],
  ['Scholarship',183,'','','Applications to the Sean M. Boger Legacy Scholarship, two rounds','fair.html','FAIR'],
  ['Scholarship',35,'','','U.S. states and territories applicants came from','fair.html','FAIR'],
  ['Scholarship',nScholars,'','','Boger Legacy Scholars named: '+(D.bogerScholars||[]).join(', '),'fair.html','FAIR'],
  ['Leadership',7,'','×',"Dean's List, Jackson State University",'about.html#recognition','Honors'],
  ['Leadership',70,'','','Youth leaders at the Allstate Foundation National Youth Service Summit, 2024, myself among them','https://jacksonadvocateonline.com/jsus-mccorvey-joins-nations-top-changemakers-at-the-allstate-foundation-national-youth-service-summit/','Jackson Advocate'],
  ['Leadership',2,'','','White House HBCU Scholars named from Jackson State, 2024–25, myself among them','https://jacksonadvocateonline.com/mccorvey-johnson-named-jsus-2024-hbcu-white-house-scholars/','Jackson Advocate']
];
const fmt=(n,p,s)=>p+Math.round(n).toLocaleString('en-US')+s;
const count=el=>{
  const to=+el.dataset.to,p=el.dataset.p,s=el.dataset.s;
  if(still){el.textContent=fmt(to,p,s);return}
  const t0=performance.now(),dur=1400;
  const step=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=fmt(to*e,p,s);if(k<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
};
const lg=$('ledgerGrid');
if(lg){
  lg.innerHTML=LEDGER.map(([c,n,p,s,l,u,ln])=>`<div class="cell" data-c="${esc(c)}"><span class="cat">${esc(c)}</span><span class="num" data-to="${n}" data-p="${esc(p)}" data-s="${esc(s)}">${fmt(n,p,s)}</span><span class="lab">${esc(l)}</span><a href="${esc(u)}">Source: ${esc(ln)}</a></div>`).join('');
  const nums=[...lg.querySelectorAll('.num')];
  let seen=false;
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)&&!seen){seen=true;nums.forEach(count);io.disconnect()}},{threshold:.25});
    io.observe(lg);
  }
  const ch=$('ledgerChips');
  ch.addEventListener('click',e=>{
    const b=e.target.closest('.chip');if(!b)return;
    ch.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));
    lg.querySelectorAll('.cell').forEach(c=>{c.hidden=!(b.dataset.f==='all'||c.dataset.c===b.dataset.f);if(!c.hidden)count(c.querySelector('.num'))});
  });
  put('honorsRun',group('Recognition').map(([t,y])=>`<span>${esc(t)}${y?`, ${esc(y)}`:''}</span>`).join(''));
}

/* 3. The Chronicle: interactive timeline */
const tabs=$('jTabs'),panel=$('jPanel'),J=D.journey||[];
if(tabs&&panel&&J.length){
  tabs.innerHTML='<span class="fill" aria-hidden="true"></span>'+J.map(([y],i)=>`<button type="button" role="tab" id="jt${i}" aria-controls="jPanel" aria-selected="false" tabindex="-1"><span>${esc(y)}</span></button>`).join('');
  const btns=[...tabs.querySelectorAll('button')],fill=tabs.querySelector('.fill');
  let cur=J.length-1;
  const show=i=>{
    cur=i;const [y,t,img,alt]=J[i];
    btns.forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});
    const b=btns[i];fill.style.width=(b.offsetLeft+b.offsetWidth/2)+'px';
    tabs.scrollLeft=b.offsetLeft-tabs.clientWidth/2+b.offsetWidth/2;
    panel.setAttribute('aria-labelledby','jt'+i);
    panel.innerHTML=`<div><div class="yr">${esc(y)}</div><p>${esc(t)}</p><div class="ctl"><button type="button" data-d="-1" aria-label="Previous year">←</button><button type="button" data-d="1" aria-label="Next year">→</button><small>${i+1} of ${J.length}</small></div></div>`+(img?`<img src="${esc(img)}" alt="${esc(alt)}" loading="lazy">`:`<div class="ph" role="img" aria-label="Photograph placeholder"><div><b>Photograph to come</b>${esc(y)}</div></div>`);
  };
  tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(btns.indexOf(b))});
  tabs.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();show((cur+d+J.length)%J.length);btns[cur].focus()}});
  panel.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b)show((cur+ +b.dataset.d+J.length)%J.length)});
  addEventListener('resize',()=>{const b=btns[cur];fill.style.width=(b.offsetLeft+b.offsetWidth/2)+'px'});
  show(cur);
}

/* 4. The Journal: searchable and filterable */
const jl=$('jList');
if(jl){
  const ext=u=>/^https?:/.test(u);
  const E=[
    ...(D.writing||[]).map(([d,t,s,u])=>({type:'Writing',date:d,title:t,text:s,url:u})),
    ...(D.views||[]).map(([t,p,ls])=>{const l=ls.find(([,u])=>ext(u));return{type:'Commentary',date:'',title:t,text:p,url:l?l[1]:'about.html#perspectives'}}),
    ...(D.press||[]).filter(([d])=>/\d{4}/.test(d)).map(([d,o,t,u])=>({type:'Press',date:d,title:t,text:o,url:u})),
    ...group('Speaking').map(([t,y])=>({type:'Speaking',date:y,title:t,text:'',url:''})),
    ...(D.vids||[]).map(([t,m,u])=>({type:'Video',date:'',title:t,text:m,url:u}))
  ];
  const types=['All',...new Set(E.map(e=>e.type))];
  const jc=$('jChips'),q=$('jq'),more=$('jMore'),cnt=$('jCount');
  jc.innerHTML=types.map((t,i)=>`<button class="chip" type="button" data-t="${esc(t)}" aria-pressed="${i===0}">${esc(t)}</button>`).join('');
  let type='All',limit=8;
  const hi=(s,w)=>{s=esc(s);if(!w)return s;const re=new RegExp('('+esc(w).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi');return s.replace(re,'<mark>$1</mark>')};
  const render=()=>{
    const w=q.value.trim();
    const hits=E.filter(e=>(type==='All'||e.type===type)&&(!w||(e.title+' '+e.text+' '+e.type+' '+e.date).toLowerCase().includes(w.toLowerCase())));
    cnt.textContent=hits.length?`${hits.length} ${hits.length===1?'entry':'entries'}`:'No entries match. Try another word.';
    jl.innerHTML=hits.slice(0,limit).map(e=>`<li class="entry"><span class="t">${esc(e.type)}</span><div><h3>${e.url?`<a href="${esc(e.url)}">${hi(e.title,w)}</a>`:hi(e.title,w)}</h3>${e.text?`<p>${hi(e.text,w)}</p>`:''}</div><span class="d">${esc(e.date)}</span></li>`).join('');
    more.hidden=hits.length<=limit;
  };
  jc.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;type=b.dataset.t;limit=8;jc.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));render()});
  q.addEventListener('input',()=>{limit=8;render()});
  more.addEventListener('click',()=>{limit+=8;render()});
  render();
}

/* 5. In Pictures: gallery with a full-screen viewer */
const gg=$('galGrid'),lb=$('lb');
if(gg&&lb){
  const G=[...(D.gal||[]),['umich.jpg','University of Michigan, inaugural M.A. cohort'],['edrising.jpg','Educators Rising, National Student President']];
  gg.innerHTML=G.map(([f,c],i)=>`<button type="button" class="g${i}" data-i="${i}" aria-label="Enlarge: ${esc(c)}"><img src="img/${esc(f)}" alt="${esc(c)}" loading="lazy"><span>${esc(c)}</span></button>`).join('');
  let at=0;
  const img=$('lbImg'),cap=$('lbCap'),n=$('lbN');
  const open=i=>{at=(i+G.length)%G.length;img.src='img/'+G[at][0];img.alt=G[at][1];cap.textContent=G[at][1];n.textContent=`${at+1} / ${G.length}`};
  gg.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;open(+b.dataset.i);lb.showModal();$('lbClose').focus()});
  $('lbPrev').addEventListener('click',()=>open(at-1));
  $('lbNext').addEventListener('click',()=>open(at+1));
  $('lbClose').addEventListener('click',()=>lb.close());
  lb.addEventListener('click',e=>{if(e.target===lb||e.target.tagName==='FIGURE')lb.close()});
  lb.addEventListener('keydown',e=>{if(e.key==='ArrowRight')open(at+1);if(e.key==='ArrowLeft')open(at-1)});
  lb.addEventListener('close',()=>{const b=gg.querySelector(`[data-i="${at}"]`);if(b)b.focus()});
}

/* 6. Correspondence: route each inquiry to the right channel */
const inq=$('inq'),rep=$('inqReply');
if(inq&&rep){
  const R={
    partner:['For companies, foundations and organizations aligning resources around students and communities.','Message me on LinkedIn',LI],
    speak:['Keynotes, panels and workshops. Past rooms include the Mississippi State Capitol and the United States Congress.','Request a speaking engagement',BOOK],
    advise:['Strategy for social impact initiatives, scholarship programs and student-facing work.','Message me on LinkedIn',LI],
    inst:['Universities and institutions building opportunity for students, including at HBCUs.','Message me on LinkedIn',LI]
  };
  const draw=()=>{const v=inq.querySelector('input:checked').value,[t,l,u]=R[v];rep.innerHTML=`<p>${esc(t)}</p><div class="btns"><a class="btn solid" href="${esc(u)}">${esc(l)}</a></div><div class="social" style="justify-content:flex-start;margin-top:22px"><a href="https://www.instagram.com/zhanemccorvey/">Instagram</a><a href="https://zhanemccorvey.substack.com">Substack</a><a href="https://www.fairfoward.org/">fairfoward.org</a></div>`};
  inq.addEventListener('change',draw);draw();
}

/* About page */
put('roleLine',(D.roles||[]).map(([o,r,y])=>`<li><time>${esc(y||'')}</time><div><b>${esc(o)}</b><span>${esc(r)}</span></div></li>`).join(''));
put('viewList',(D.views||[]).map(([t,p,ls])=>{const ext=ls.filter(([,u])=>/^https?:/.test(u));return `<article><h3>${esc(t)}</h3><p>${esc(p)}</p>${ext.length?`<p class="src">${ext.map(([l,u])=>`<a href="${esc(u)}">${esc(l)}</a>`).join(' · ')}</p>`:''}</article>`}).join(''));
put('talkList',group('Speaking').map(([t,y])=>`<li>${esc(t)}${y?` <span style="color:var(--sub);font:400 13px var(--sans)">· ${esc(y)}</span>`:''}</li>`).join(''));
put('postList',(D.writing||[]).map(([d,t,s,u])=>`<li><time>${esc(d)}</time><div><a href="${esc(u)}">${esc(t)}</a>${s?`<p>${esc(s)}</p>`:''}</div></li>`).join(''));
put('honorList',(D.honors||[]).map(([h,items])=>`<section><h4>${esc(h)}</h4><ul>${items.map(item).join('')}</ul></section>`).join(''));
put('chronList',(D.years||[]).slice().reverse().map(([y,items])=>`<div class="y"><h4>${esc(y)}</h4><ul>${items.map(([d,t])=>`<li><b>${esc(d)}</b>${esc(t)}</li>`).join('')}</ul></div>`).join(''));
put('pressShort',(D.press||[]).filter(([d])=>/\d{4}/.test(d)).map(([d,o,t,u])=>`<li><a href="${esc(u)}" style="text-decoration:none">${esc(t)}</a><span style="display:block;font:400 13px var(--sans);color:var(--sub);margin-top:4px">${esc(o)} · ${esc(d.slice(-4))}</span></li>`).join(''));
put('vidList',(D.vids||[]).map(([t,m,u,i])=>`<a class="vid" href="${esc(u)}"><div class="th"><img src="${esc(i)}" alt="" loading="lazy"></div><h4>${esc(t)}</h4><p>${esc(m)}</p></a>`).join(''));

/* FAIR page */
put('bogerCount',esc(nScholars));
}
