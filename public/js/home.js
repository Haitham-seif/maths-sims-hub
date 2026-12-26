/* Home page, topic pages, search, and moving between pages. */
{const pr=document.title,q=$('#q'),V={home:$('#home-view'),topic:$('#topic-view'),sim:$('#sim-view')},crumbs=$('#crumbs');let close=null,last=null;
const byId=id=>SIMS.find(s=>s.id===id),SPLIT=10;
const inTopic=t=>[...new Set([...t.sims,...(t.subs||[]).flatMap(u=>u.sims)])].map(byId).filter(Boolean);
const topicsOf=s=>TOPICS.filter(t=>inTopic(t).includes(s));
const card=s=>`<a class="card" href="#${s.id}">${s.picture}<div><h2>${s.title}</h2><p>${s.about}</p><small>${topicsOf(s).map(t=>t.name).join(' · ')}</small></div></a>`;
const tile=(href,name,about,sims,extra='')=>`<a class="tile" href="#${href}">${sims[0]?.picture||''}<div><h2>${name}</h2><p>${about}</p><small>${sims.length} simulator${sims.length===1?'':'s'}${extra}</small></div></a>`;
const split=t=>t.subs&&inTopic(t).length>=SPLIT;
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function home(){$('#tiles').innerHTML=TOPICS.map(t=>tile('topic-'+t.id,t.name,t.about,inTopic(t),split(t)?' · '+t.subs.map(u=>u.name).join(', '):'')).join('');
  $('#newcards').innerHTML=SIMS.slice(-3).reverse().map(card).join('');search()}
function search(){const words=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean),on=!!words.length;
  $('#browse').hidden=on;$('#results').hidden=!on;if(!on)return;
  const hit=SIMS.filter(s=>words.every(w=>(s.title+' '+s.about+' '+s.words+' '+topicsOf(s).map(t=>t.name).join(' ')).toLowerCase().includes(w)));
  $('#rcards').innerHTML=hit.map(card).join('');$('#none').hidden=!!hit.length;$('#none').textContent=`No simulator for “${q.value.trim()}” yet. Try another word.`;
  $('#rcount').textContent=hit.length?`${hit.length} simulator${hit.length===1?'':'s'} found`:''}
q.oninput=search;q.onkeydown=e=>{if(e.key==='Enter'){const a=$('#rcards .card');if(a)location.hash=a.hash}};
const crumb=parts=>{crumbs.hidden=!parts.length;crumbs.innerHTML=['<a href="#home">Home</a>',...parts.map(([h,n],i)=>i===parts.length-1?`<span aria-current="page">${n}</span>`:`<a href="#${h}">${n}</a>`)].join('<span class="sep">›</span>')};
function route(){const h=decodeURIComponent(location.hash.slice(1));if(close){close();close=null}V.sim.innerHTML='';
  const show=k=>Object.entries(V).forEach(([n,e])=>e.hidden=n!==k);
  const tm=h.match(/^topic-(.+)$/);let t=null,u=null;
  if(tm){t=TOPICS.find(x=>'topic-'+x.id===h);if(!t){t=TOPICS.find(x=>(x.subs||[]).some(y=>h==='topic-'+x.id+'-'+y.id));u=t&&t.subs.find(y=>h==='topic-'+t.id+'-'+y.id)}}
  const s=byId(h);
  if(t){show('topic');last={t,u};const list=u?u.sims.map(byId).filter(Boolean):inTopic(t);$('#tname').textContent=u?u.name:t.name;$('#tabout').textContent=u?`${t.name} · ${list.length} simulator${list.length===1?'':'s'}`:t.about;
    $('#tcards').innerHTML=!u&&split(t)?`<div class="tiles">${t.subs.map(x=>tile('topic-'+t.id+'-'+x.id,x.name,'',x.sims.map(byId).filter(Boolean))).join('')}</div>`:`<div id="cards">${list.map(card).join('')}</div>`;
    crumb(u?[['topic-'+t.id,t.name],['',u.name]]:[['',t.name]]);document.title=(u?u.name:t.name)+' | '+pr}
  else if(s){show('sim');const ok=last&&inTopic(last.t).includes(s),T=ok?last.t:topicsOf(s)[0],U=ok&&last.u&&last.u.sims.includes(s.id)?last.u:null;
    crumb([...(T?[['topic-'+T.id,T.name]]:[]),...(U?[['topic-'+T.id+'-'+U.id,U.name]]:[]),['',s.title]]);document.title=s.title+' | '+pr;close=s.open(V.sim)}
  else{show('home');crumb([]);document.title=pr;last=null}
  scrollTo(0,0)}
addEventListener('hashchange',route);home();
let a='';for(let i=0;i<=520;i+=26)a+=`<path d="M${i} 0V420M0 ${i}H520" stroke="#fff" stroke-opacity=".16"/>`;
a+='<path d="M0 312H520M260 0V420" stroke="#fff" stroke-width="2.5" stroke-opacity=".7"/>';
for(let i=0;i<5;i++){const cx=104+i*52,cy=312-i*26;a+=`<path d="M${cx-104} ${cy-277}Q${cx} ${cy+277} ${cx+104} ${cy-277}" fill="none" stroke="#fff" stroke-width="${i===4?6:3}" stroke-opacity="${i===4?1:.18+i*.1}"/>`}
for(let i=0;i<=4;i++)a+=`<path d="M390 312L494 312L494 234Z" transform="rotate(${-i*22.5} 364 312)" fill="${i===4?'#ff6a4d':'#ffd94a'}" fill-opacity="${i===0||i===4?1:.28}"/>`;
a+='<circle cx="364" cy="312" r="8" fill="#12183a" stroke="#fff" stroke-width="3"/>';$('#art').innerHTML=a;route()}
