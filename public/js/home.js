/* Home page, search and moving between pages. */
{const pr=document.title,q=$('#q'),home=$('#home-view'),view=$('#sim-view');let topic='All',close=null;
const topics=['All',...new Set(SIMS.map(s=>s.topic))];
$('#topics').innerHTML=topics.map(t=>`<button data-t="${t}" aria-pressed="${t==='All'}">${t}</button>`).join('');
function list(){const words=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const hit=SIMS.filter(s=>(topic==='All'||s.topic===topic)&&words.every(w=>(s.title+' '+s.about+' '+s.topic+' '+s.words).toLowerCase().includes(w)));
  $('#cards').innerHTML=hit.map(s=>`<a class="card" href="#${s.id}">${s.picture}<div><h2>${s.title}</h2><p>${s.about}</p><small>${s.topic}</small></div></a>`).join('');
  $('#none').hidden=!!hit.length;$('#none').textContent=`No simulator for “${q.value.trim()}” yet. Try another word or choose All.`}
q.oninput=list;$('#topics').onclick=e=>{const t=e.target.dataset.t;if(!t)return;topic=t;$$('#topics button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t));list()};
q.onkeydown=e=>{if(e.key==='Enter'){const a=$('.card');if(a)location.hash=a.hash}};
function route(){const s=SIMS.find(s=>'#'+s.id===location.hash);if(close){close();close=null}view.innerHTML='';
  home.hidden=!!s;view.hidden=!s;$('#back').hidden=!s;document.title=s?s.title+' | '+pr:pr;if(s)close=s.open(view);scrollTo(0,0)}
addEventListener('hashchange',route);list();
let a='';for(let i=0;i<=520;i+=26)a+=`<path d="M${i} 0V420M0 ${i}H520" stroke="#fff" stroke-opacity=".16"/>`;
a+='<path d="M0 312H520M260 0V420" stroke="#fff" stroke-width="2.5" stroke-opacity=".7"/>';
for(let i=0;i<5;i++){const cx=104+i*52*1.0,cy=312-i*26;a+=`<path d="M${cx-104} ${cy-277}Q${cx} ${cy+277} ${cx+104} ${cy-277}" fill="none" stroke="${i===4?'#fff':'#fff'}" stroke-width="${i===4?6:3}" stroke-opacity="${i===4?1:.18+i*.1}"/>`}
for(let i=0;i<=4;i++)a+=`<path d="M390 312L494 312L494 234Z" transform="rotate(${-i*22.5} 364 312)" fill="${i===4?'#ff6a4d':'#ffd94a'}" fill-opacity="${i===0||i===4?1:.28}"/>`;
a+='<circle cx="364" cy="312" r="8" fill="#12183a" stroke="#fff" stroke-width="3"/>';$('#art').innerHTML=a;route()}
