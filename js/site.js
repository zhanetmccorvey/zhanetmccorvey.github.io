{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const years=[
 ["2019",[["February","Gives feedback at a Maple Heights school board strategic-plan session as a ninth grader."],["May 20","Proposes S.A.F.E. (Safe And Fun Environment), a summer program for ages 10 to 18, to the Board of Education."]]],
 ["2020",[["August 26","Launches a GoFundMe for Black Lives Matter murals in Maple Heights; 96 donors give $2,810."],["August 30","FAIR is incorporated as an Ohio nonprofit; announced September 1."],["November","Unveils FAIR's Lady Justice logo and brand."]]],
 ["2021",[["April 26","Honored by the Maple Heights board after being elected Educators Rising National Student President for 2021–22."],["August 19","Quoted by Cleveland 19 on the need for Black male teachers."],["Fall","Senior class president; profiled in The Herald for founding FAIR."],["November","Guest on the Get Me Hip youth talk show."],["December","Speaks at the Metro Cleveland Alliance of Black School Educators."]]],
 ["2022",[["June","Opens the Educators Rising National Conference in Washington, D.C.; Ethical Dilemma team places 7th in the nation."],["Summer","Awards FAIR's first scholarship, the Bessie Armstrong Justice Scholarship."],["Fall","Starts at Jackson State University; joins SGA and becomes NAACP Political Action Chair."]]],
 ["2023",[["Internship","Interns in the office of Congresswoman Shontel Brown."],["2023–24","Serves as NAACP 1st Vice President at Jackson State."]]],
 ["2024",[["August","Named a White House Initiative HBCU Scholar, one of two from Jackson State."],["September","One of 70 youth leaders, from nearly 500 applicants, at the Allstate Foundation National Youth Service Summit in Chicago."]]],
 ["2025",[["March–October","Social media and communications intern for the Las Vegas HBCU Classic through the DREAM Foundation."],["Summer","TRIO debate team places 2nd at the SAEOPP regional competition."],["August","First Sean M. Boger Legacy Scholars named; FAIR5 campaign launches for FAIR's fifth year."],["2025","FAIR named an Allstate Foundation Changemaker Grantee."],["October","SGA Chief of Staff, welcomed by Mississippi's IHL board."]]],
 ["2026",[["April","Jackson State University Student Hall of Fame; completes student teaching and a B.S. in Social Science Education."],["July–August","Boger Scholarship round 2 draws applicants from 35 states and territories; two more scholars named."],["August 31","Featured in the 18th Edition of Who's Who in Black Cleveland."],["September","Begins the M.A. in Social Impact Leadership at Michigan, inaugural cohort."],["October","Named an HBCUniverse 30 Under 30 honoree in Community & Impact."],["Fall","Launches The HBCU Experience Project at JSU and NC A&T."]]]
];
{const acc=document.getElementById('tl');if(acc){
acc.innerHTML=years.slice().reverse().map(([y,items],i)=>`<details${i===0?' open':''}><summary><span class="y">${esc(y)}</span><span class="hl">${esc(items[0]?items[0][1]:'')}</span><span class="ct">${items.length} ${items.length===1?'moment':'moments'}</span></summary><ul>${items.map(([d,t])=>`<li><b>${esc(d)}</b>${esc(t)}</li>`).join('')}</ul></details>`).join('');
const all=document.getElementById('tlAll'),D=[...acc.querySelectorAll('details')];
const sync=()=>{const o=D.every(d=>d.open);all.textContent=o?'Close all':'Open all';all.setAttribute('aria-pressed',o)};
all.addEventListener('click',()=>{const o=!D.every(d=>d.open);D.forEach(d=>d.open=o);sync()});
D.forEach(d=>d.addEventListener('toggle',sync));sync();
const outer=document.getElementById('tlOuter');document.querySelectorAll('a[href="#timeline"]').forEach(l=>l.addEventListener('click',()=>{outer.open=true}));if(location.hash==='#timeline')outer.open=true}}
{const tr=document.getElementById('mtrack');if(tr){tr.insertAdjacentHTML('beforeend',tr.innerHTML.replace(/<li/g,'<li aria-hidden="true"'));const lp=document.getElementById('lpause'),lg=document.getElementById('logos');lp.addEventListener('click',()=>{const p=lg.classList.toggle('paused');lp.textContent=p?'Play':'Pause';lp.setAttribute('aria-pressed',p)})}}

const honors=[
 ["Recognition",[["HBCUniverse 30 Under 30, Community & Impact","2026"],["Who's Who in Black Cleveland, 18th Edition","2026"],["Jackson State University Student Hall of Fame","2026"],["White House HBCU Scholar","2024–25"],["Allstate Foundation Changemaker Grantee (FAIR)","2025"]]],
 ["Leadership",[["Founder & Executive Director, FAIR","2020–"],["JSU Student Government Association: Freshman Programming, Secretary of Treasury, Senator at Large, Chief of Staff","2022–26"],["NAACP 1st Vice President","2023–24"],["NAACP Political Action Chair","2022–23"],["Men of Excellence","2022–25"],["Resident Assistant","2024–26"],["Educators Rising National Student President","2021–22"]]],
 ["Academic",[["7× Dean's List Scholar",""],["TRIO Ambassador; TRIO debate team, 2nd at SAEOPP regionals","2025"],["Co-creator, Scholar Vision",""],["Writer, Blue & White Flash",""]]],
 ["Policy & Advocacy",[["Intern, Congresswoman Shontel Brown",""],["Hollis Watkins Social Justice Fellow, One Voice",""],["Education policy consultant and advocate",""],["National 250 Bureau member",""],["Treasurer, JSU College Democrats",""]]],
 ["Service & Community",[["Creator, Stop Telling Your Momma Business (STYMB), uplifting single-parent households",""],["Allstate Foundation Changemaker","2024"],["Next Gen Leadership Site Director, Greater Cleveland Neighborhood Connection",""],["People & Culture Fellow, Our Turn",""],["Host, “Balance & Boundaries” workshop",""],["Board member, Youth Advocates For Change",""]]],
 ["Speaking",[["Mississippi State Capitol",""],["United States Congress",""],["State of Black Learning Conference",""],["National speaker: Navigating the Black Student Experience in Today's America",""],["Allstate Foundation National Youth Service Summit, Chicago","2024"],["Metro Cleveland Alliance of Black School Educators","2021"]]]
];
{const el=document.getElementById('honorList');if(el)el.innerHTML=honors.map(([h,items])=>`<details><summary><h3>${esc(h)}</h3><span class="ct">${items.length}</span></summary><ul>${items.map(([t,y])=>`<li>${esc(t)}${y?` <span>· ${esc(y)}</span>`:''}</li>`).join('')}</ul></details>`).join('')}

{const sp=[...document.querySelectorAll('#honorList details')].find(s=>s.querySelector('h3').textContent==='Speaking');if(sp)sp.insertAdjacentHTML('beforeend','<a class="speak" href="https://docs.google.com/forms/d/e/1FAIpQLSdVO3hW2-AcRg24HGFS88pCKShE9Ej5pDDHADJYnJsT9L0bwg/viewform">Book me to speak →</a>')}

try{if('scrollRestoration' in history)history.scrollRestoration='manual';if(location.hash)history.replaceState(null,'',location.pathname+location.search)}catch(e){}
addEventListener('load',()=>scrollTo({top:0,behavior:'instant'}));

const press=[
 ["Aug 14, 2025","HBCU Legends on Sports Illustrated","Las Vegas HBCU Classic partners with DREAM Foundation, announces interns","https://www.si.com/college/hbcu/football/las-vegas-hbcu-classic-partners-with-dream-foundation"],
 ["Jul 10, 2025","Our Mississippi Home","Jackson State TRIO programs win seven awards at regional competition","https://ourmshome.com/jackson-state-trio-programs-win-seven-awards-at-regional-competition/"],
 ["Nov 30, 2024","Jackson Advocate","JSU's McCorvey joins nation's top changemakers at the Allstate Foundation National Youth Service Summit","https://jacksonadvocateonline.com/jsus-mccorvey-joins-nations-top-changemakers-at-the-allstate-foundation-national-youth-service-summit/"],
 ["Aug 26, 2024","Jackson Advocate","McCorvey, Johnson named JSU's 2024 HBCU White House Scholars","https://jacksonadvocateonline.com/mccorvey-johnson-named-jsus-2024-hbcu-white-house-scholars/"],
 ["Oct 2021","The Herald, Maple Heights High School","McCorvey creates non-profit","https://files-backend.assets.thrillshare.com/documents/asset/uploaded_file/3578/Mhcs/0b75145e-befe-46ac-80b7-e926eae72029/The_Herald_October_2021_Edition_.pdf"],
 ["Aug 19, 2021","Cleveland 19 (WOIO)","Black male teachers in Cleveland-area schools call for more diversity in local education system","https://www.cleveland19.com/2021/08/19/black-male-teachers-cleveland-area-schools-call-more-diversity-local-education-system/"],
 ["Apr 26, 2021","Maple Heights Board of Education","Board recognizes Zhane McCorvey as National President of Educators Rising","https://s3.amazonaws.com/scschoolfiles/2456/minutes_04-26-21_boe.pdf"],
 ["Board page","Youth Advocates For Change","Board of Directors profile","https://youthadvocatesforchange.org/board-of-directors"]
];
{const el=document.getElementById('pressList');if(el)el.innerHTML=press.map(([d,o,t,u])=>`<li><time>${esc(d)}</time><div><a href="${esc(u)}">${esc(t)}</a><p>${esc(o)}</p></div></li>`).join('')}

const vids=[
 ["FAIR5: five years of FAIR","2025 · FAIR's YouTube","https://www.youtube.com/watch?v=FjlbMvblmP8","img/mural-site.jpg"],
 ["Educators Rising National President","2021 · Ohio Department of Education","https://www.youtube.com/watch?v=osNr2xAkzmg","img/edrising.jpg"],
 ["It Only Takes One Teacher","2021 · Educators Rising","https://www.youtube.com/watch?v=iLs0hoMx-Ro","img/classroom.jpg"],
 ["Teachers Who Look Like Me","2021 · Educators Rising","https://www.youtube.com/watch?v=NvWty_T0ULk","img/students.jpg"],
 ["Get Me Hip Youth Talk Show, episode 2","2021 · my segment starts at 10:05","https://www.youtube.com/watch?v=-b37b06LnAI&t=605s","img/getmehip.jpg"],
 ["Introducing FAIR's logo and brand","November 2020","https://www.youtube.com/watch?v=jxhXwWwO0Os","img/fair-logo.jpg"]
];
{const el=document.getElementById('vidList');if(el)el.innerHTML=vids.map(([t,m,u,i])=>`<a class="vid" href="${esc(u)}"><div class="th"><img src="${esc(i)}" alt="" loading="lazy"></div><h3>${esc(t)}</h3><p>${esc(m)}</p></a>`).join('')}

const gal=[
 ["halloffame.jpg","Jackson State University Student Hall of Fame, 2026"],
 ["cap.jpg","Class of 2026, B.S. Social Science Education"],
 ["students.jpg","My student-teaching class, 6B"],
 ["umich.jpg","Inaugural Social Impact Leadership cohort, University of Michigan"],
 ["allstate.jpg","Allstate Foundation National Youth Service Summit, Chicago, 2024"],
 ["trio.jpg","Jackson State TRIO, 2nd place in debate, 2025"],
 ["selfie.jpg","Bessie Armstrong Justice Scholarship celebration"],
 ["boger-map.jpg","Where Boger Scholarship applicants come from"],
 ["map.jpg","Teaching history, 2026"],
 ["headshot.jpg","Founder & President, FAIR"]
];
{const el=document.getElementById('gal');if(el)el.innerHTML=gal.map(([f,c])=>`<figure><img src="img/${esc(f)}" alt="${esc(c)}" loading="lazy"><figcaption>${esc(c)}</figcaption></figure>`).join('')}

const scroller=(el,dir)=>{const first=el.firstElementChild;const step=first?first.getBoundingClientRect().width+16:300;el.scrollBy({left:dir*step,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>scroller(document.getElementById(b.dataset.go),+b.dataset.dir)));
['gal'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();scroller(el,1)}if(e.key==='ArrowLeft'){e.preventDefault();scroller(el,-1)}})});
}
