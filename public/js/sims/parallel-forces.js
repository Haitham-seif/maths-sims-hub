/* Resultant of parallel coplanar forces on a rod. */
{
SIMS.push({id:'parallel-forces',title:'Parallel forces on a rod',topic:'Mechanics',
 about:'Like and unlike parallel forces on a rod: the size and direction of the resultant and where it acts.',
 words:'resultant of parallel coplanar forces like forces unlike forces rod beam point of action moments couple statics mechanics',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M30 120H310" stroke="var(--ink)" stroke-width="9"/><path d="M80 30V112M250 60V112" stroke="var(--blue)" stroke-width="5"/><path d="M150 10V112" stroke="var(--red)" stroke-width="7"/><path d="M80 116l-9-16h18zM250 116l-9-16h18zM150 116l-11-20h22z" fill="var(--blue)"/></svg>`,
 open(root){
  const S={L:10,f:[{x:2,F:6,d:-1},{x:8,F:4,d:-1}]};
  const sim=simFrame(root,{title:'Parallel forces on a rod',ask:['Hide the resultant','Hide the working'],key:'Blue: the forces on rod AB. Red: their resultant. Drag a force along the rod, or change it in the panel.',
   controls:`<div class="rows" id="fl"></div><div class="seg"><button id="add">+ Add a force</button></div><p class="key">Distances are measured from end <i>A</i> of the rod. Upward forces count as positive.</p>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words lines" id="say" aria-live="polite"></div></div>`});
  const plane=new Plane($('#board',sim),{w:16,h:12,cx:5,cy:0,equal:true}),sc=.45,v=f=>f.d*f.F;
  const res=()=>{const R=S.f.reduce((s,f)=>s+v(f),0),m=S.f.reduce((s,f)=>s+v(f)*f.x,0);return{R,m,x:Math.abs(R)>1e-9?m/R:null}};
  function list(){$('#fl',sim).innerHTML=S.f.map((f,i)=>`<div class="frow"><span class="m"><i>F</i><sub>${i+1}</sub> =</span><input type="number" step="1" min="0" data-i="${i}" data-k="F" aria-label="F${i+1} magnitude"><span>N at</span><input type="number" step="0.5" data-i="${i}" data-k="x" aria-label="F${i+1} distance from A"><button data-dir="${i}" aria-label="Change direction">${f.d<0?'↓':'↑'}</button><button data-del="${i}" aria-label="Remove F${i+1}"${S.f.length<3?' disabled':''}>×</button></div>`).join('')}
  function render(){$$('#fl input',sim).forEach(e=>{if(e!==document.activeElement)e.value=S.f[e.dataset.i][e.dataset.k]});$$('[data-dir]',sim).forEach(b=>b.textContent=S.f[b.dataset.dir].d<0?'↓':'↑');$('#add',sim).disabled=S.f.length>=4;
    const{R,m,x}=res(),like=S.f.every(f=>f.d===S.f[0].d);
    let t=`<p>${like?'All the forces are <b>like</b> (same direction).':'The forces are <b>unlike</b> (some up, some down).'}</p><p class="m"><i>R</i> = ${S.f.map(f=>pr(v(f))).join(' + ')} = <b>${num(R,3)}</b></p>`;
    if(x===null)t+=Math.abs(m)>1e-9?`<div class="big" style="font-size:20px">R = 0 but the moments do not cancel, so the forces form a <b>couple</b> with moment ${num(m,3)}.</div>`:'<div class="big" style="font-size:20px">The forces are in equilibrium.</div>';
    else t+=`<p class="m">Moments about <i>A</i>: <i>R</i> × <i>x</i> = ${S.f.map(f=>`${pr(v(f))}×${num(f.x)}`).join(' + ')} = ${num(m,3)}</p>
      <div class="big" style="font-size:21px">${num(Math.abs(R),3)} N ${R<0?'downwards':'upwards'}, acting ${x<0?num(-x,3)+' to the left of <i>A</i>':num(x,3)+' from <i>A</i>'}</div>${x<0||x>S.L?'<p>The resultant acts outside the rod (this happens with unlike forces).</p>':''}`;
    $('#say',sim).innerHTML=t;plane.paint()}
  plane.draw=p=>{const c=p.c,g=p.g,{R,x}=res();p.line([p.px(0),p.py(0)],[p.px(S.L),p.py(0)],c.ink,9);g.lineCap='butt';
    if(x!==null&&(x<0||x>S.L)){const a=Math.min(0,x),b=Math.max(S.L,x);p.line([p.px(a),p.py(0)],[p.px(b),p.py(0)],c.soft,2,[6,6])}
    p.text('A',p.px(0)-14,p.py(0)+8,c.ink,'right',MF);p.text('B',p.px(S.L)+14,p.py(0)+8,c.ink,'left',MF);
    for(let i=0;i<=S.L;i++)p.line([p.px(i),p.py(0)+6],[p.px(i),p.py(0)+11],c.soft,1.5);
    S.f.forEach((f,i)=>{const len=f.F*sc,from=f.d<0?[f.x,len]:[f.x,-len];farrow(p,from,[f.x,0],c.blue,4);p.text(`${num(f.F)} N`,p.px(f.x)+8,p.py(from[1])+(f.d<0?-6:18),c.blue,'center','500 15px Lexend, sans-serif')});
    if(x!==null&&!sim.classList.contains('q-image')){const len=Math.abs(R)*sc,from=R<0?[x,len]:[x,-len];farrow(p,from,[x,0],c.red,6);p.text(`R = ${num(Math.abs(R),3)} N`,p.px(x),p.py(from[1])+(R<0?-10:22),c.red,'center','500 16px Lexend, sans-serif')}};
  plane.grab=(x,y,r)=>{const i=S.f.findIndex(f=>Math.abs(plane.px(f.x)-x)<r&&Math.abs(y-plane.py(0))<f.F*sc*plane.sy+r);if(i<0)return null;return X=>{S.f[i].x=Math.max(0,Math.min(S.L,Math.round(X*2)/2));render()}};
  const mode=wireFrame(sim,plane,()=>plane.paint());
  $('#fl',sim).oninput=e=>{const t=e.target,n=+t.value;if(!t.dataset.k||t.value===''||!Number.isFinite(n))return;S.f[t.dataset.i][t.dataset.k]=t.dataset.k==='F'?Math.max(0,Math.min(30,n)):Math.max(0,Math.min(S.L,n));render()};
  $('#fl',sim).onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.dir!==undefined){S.f[b.dataset.dir].d*=-1;render()}if(b.dataset.del!==undefined&&S.f.length>2){S.f.splice(+b.dataset.del,1);list();render()}};
  $('#add',sim).onclick=()=>{S.f.push({x:5,F:3,d:1});list();render()};
  $('#rnd',sim).onclick=()=>{S.f=Array.from({length:rint(2,3)},()=>({x:rint(0,10),F:rint(2,9),d:Math.random()<.65?-1:1}));list();if(!sim.matches('.q-image,.q-words'))mode('q-words');render()};
  list();render();return()=>plane.stop()}});
}
