/* Equilibrium of a rod resting on two supports: finding the reactions with moments. */
{
SIMS.push({id:'rod-equilibrium',title:'Rod in equilibrium',topic:'Mechanics',
 about:'A rod on two supports with loads: find the reactions using moments, and see when the rod is about to tip.',
 words:'equilibrium of a system of coplanar forces rod beam plank supports reactions moments uniform rod weight loads about to tip statics mechanics',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M20 100H320" stroke="var(--ink)" stroke-width="10"/><path d="M80 106l-20 30h40zM240 106l-20 30h40z" fill="var(--soft)"/><path d="M170 106V170M290 106V160" stroke="var(--blue)" stroke-width="5"/><path d="M80 94V30M240 94V40" stroke="#16a34a" stroke-width="5"/></svg>`,
 open(root){
  const S={L:10,W:20,s:[2,8],f:[{x:9,F:10}]};
  const sim=simFrame(root,{title:'Rod in equilibrium',ask:['Hide the reactions','Hide the working'],key:'Blue: the weight of the rod (at its middle) and the loads. Green: the reactions of the supports C and D. Drag a support or a load.',
   controls:`<div class="two"><label>Length of rod <input type="number" id="len" step="1" min="2"></label><label>Weight of rod (N)<input type="number" id="wt" step="1" min="0"></label></div>
   <div class="two"><label>Support <i>C</i> at<input type="number" id="s0" step="0.5"></label><label>Support <i>D</i> at<input type="number" id="s1" step="0.5"></label></div>
   <div class="rows" id="fl"></div><div class="seg"><button id="add">+ Add a load</button></div><p class="key">All distances are measured from end <i>A</i>. The rod is uniform, so its weight acts at its middle.</p>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words lines" id="say" aria-live="polite"></div></div>`});
  const plane=new Plane($('#board',sim),{w:16,h:12,cx:5,cy:1,equal:true}),sc=.12;
  const loads=()=>[{x:S.L/2,F:S.W,rod:1},...S.f];
  const solve=()=>{const[c,d]=S.s,T=loads().reduce((s,l)=>s+l.F,0);if(Math.abs(d-c)<1e-9)return null;const R2=loads().reduce((s,l)=>s+l.F*(l.x-c),0)/(d-c);return{R1:T-R2,R2,T}};
  function list(){$('#fl',sim).innerHTML=S.f.map((f,i)=>`<div class="frow"><span class="m">Load ${i+1} =</span><input type="number" step="1" min="0" data-i="${i}" data-k="F" aria-label="load ${i+1}"><span>N at</span><input type="number" step="0.5" data-i="${i}" data-k="x" aria-label="position"><button data-del="${i}" aria-label="Remove load">×</button></div>`).join('')}
  function render(){$$('#fl input',sim).forEach(e=>{if(e!==document.activeElement)e.value=S.f[e.dataset.i][e.dataset.k]});for(const[id,v]of[['len',S.L],['wt',S.W],['s0',S.s[0]],['s1',S.s[1]]]){const e=$('#'+id,sim);if(e!==document.activeElement)e.value=v}$('#add',sim).disabled=S.f.length>=3;
    const r=solve(),[c,d]=S.s;if(!r){$('#say',sim).innerHTML='<p>The two supports must be at different places.</p>';plane.paint();return}
    const L=loads();let t=`<p class="m">Resolving vertically: <i>R</i><sub>C</sub> + <i>R</i><sub>D</sub> = ${L.map(l=>num(l.F)).join(' + ')} = ${num(r.T,3)}</p>
     <p class="m">Moments about <i>C</i>: <i>R</i><sub>D</sub> × ${num(d-c)} = ${L.map(l=>`${num(l.F)} × ${pr(+(l.x-c).toFixed(3))}`).join(' + ')}</p>
     <div class="big" style="font-size:21px"><i>R</i><sub>D</sub> = ${num(r.R2,3)} N, <i>R</i><sub>C</sub> = ${num(r.R1,3)} N</div>`;
    if(r.R1<-1e-9||r.R2<-1e-9)t+=`<p style="color:var(--red)"><b>A reaction is negative, so the rod cannot stay in equilibrium: it tips over support ${r.R1<0?'D':'C'}.</b></p>`;
    else if(Math.abs(r.R1)<1e-9||Math.abs(r.R2)<1e-9)t+=`<p><b>One reaction is 0: the rod is about to tip over support ${Math.abs(r.R1)<1e-9?'D':'C'}.</b></p>`;
    $('#say',sim).innerHTML=t;plane.paint()}
  plane.draw=p=>{const c=p.c,g=p.g,r=solve(),bad=r&&(r.R1<-1e-9||r.R2<-1e-9);p.line([p.px(0),p.py(0)],[p.px(S.L),p.py(0)],bad?c.red:c.ink,10);
    p.text('A',p.px(0)-14,p.py(0)+8,c.ink,'right',MF);p.text('B',p.px(S.L)+14,p.py(0)+8,c.ink,'left',MF);
    S.s.forEach((x,i)=>{const X=p.px(x),Y=p.py(0)+6;g.beginPath();g.moveTo(X,Y);g.lineTo(X-16,Y+28);g.lineTo(X+16,Y+28);g.closePath();g.fillStyle=c.soft;g.fill();p.text('CD'[i],X,Y+50,c.ink,'center',MF)});
    loads().forEach(l=>{farrow(p,[l.x,0],[l.x,-Math.max(.6,l.F*sc)],c.blue,4);p.text(`${num(l.F)} N${l.rod?' (rod)':''}`,p.px(l.x),p.py(-Math.max(.6,l.F*sc))+20,c.blue,'center','500 15px Lexend, sans-serif')});
    if(r&&!sim.classList.contains('q-image'))[[S.s[0],r.R1,'R꜀'],[S.s[1],r.R2,'R_D']].forEach(([x,R,n],i)=>{if(Math.abs(R)<1e-9)return;const top=[x,Math.max(.6,Math.abs(R)*sc)];farrow(p,[x,0],R>0?top:[x,-top[1]],R<0?c.red:'#16a34a',4);p.text(`${num(R,3)} N`,p.px(x)+10,p.py(R>0?top[1]:-top[1])-8,R<0?c.red:'#16a34a','left','500 15px Lexend, sans-serif')})};
  plane.grab=(x,y,r)=>{const R=v=>Math.max(0,Math.min(S.L,Math.round(v*2)/2));for(let i=0;i<2;i++)if(Math.abs(plane.px(S.s[i])-x)<r&&y>plane.py(0))return X=>{S.s[i]=R(X);render()};
    const j=S.f.findIndex(f=>Math.abs(plane.px(f.x)-x)<r&&y>plane.py(0)-4);if(j>=0)return X=>{S.f[j].x=R(X);render()};return null};
  const mode=wireFrame(sim,plane,()=>plane.paint());
  const val=(e,lo,hi)=>{const v=+e.value;return e.value===''||!Number.isFinite(v)?null:Math.max(lo,Math.min(hi,v))};
  $('#len',sim).oninput=e=>{const v=val(e.target,2,20);if(v!==null){S.L=v;S.s=S.s.map(x=>Math.min(x,v));S.f.forEach(f=>f.x=Math.min(f.x,v));render()}};$('#wt',sim).oninput=e=>{const v=val(e.target,0,200);if(v!==null){S.W=v;render()}};
  for(let i=0;i<2;i++)$('#s'+i,sim).oninput=e=>{const v=val(e.target,0,S.L);if(v!==null){S.s[i]=v;render()}};
  $('#fl',sim).oninput=e=>{const t=e.target,v=val(t,0,t.dataset.k==='F'?200:S.L);if(!t.dataset.k||v===null)return;S.f[t.dataset.i][t.dataset.k]=v;render()};
  $('#fl',sim).onclick=e=>{const d=e.target.dataset.del;if(d!==undefined){S.f.splice(+d,1);list();render()}};
  $('#add',sim).onclick=()=>{S.f.push({x:1,F:5});list();render()};
  $('#rnd',sim).onclick=()=>{S.L=[6,8,10,12][rint(0,3)];S.W=rint(2,8)*5;const a=rint(0,S.L/2),b=rint(S.L/2+1,S.L);S.s=[a,b];S.f=Array.from({length:rint(1,2)},()=>({x:rint(0,S.L),F:rint(1,6)*5}));list();if(!sim.matches('.q-image,.q-words'))mode('q-words');render()};
  list();render();return()=>plane.stop()}});
}
