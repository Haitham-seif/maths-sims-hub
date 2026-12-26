/* Moment of a force (or several forces) about a point in a 2D coordinate system. */
{
SIMS.push({id:'moment-of-a-force',title:'Moment of a force',topic:'Mechanics',
 about:'The moment of a force about a point: r⃗ × F⃗, the moment arm, and whether it turns clockwise or anticlockwise.',
 words:'moment of a force about a point turning effect torque moment arm perpendicular distance r cross F clockwise anticlockwise algebraic measure statics mechanics',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M60 150L220 60" stroke="#16a34a" stroke-width="4"/><path d="M220 60L260 150" stroke="var(--blue)" stroke-width="6"/><path d="M60 150L250 128" stroke="var(--ink)" stroke-width="2" stroke-dasharray="7 6"/><circle cx="60" cy="150" r="9" fill="var(--ink)"/><path d="M98 110A50 50 0 0 0 30 110" fill="none" stroke="var(--red)" stroke-width="4"/></svg>`,
 open(root){
  const S={O:[0,0],f:[{A:[4,2],F:[1,4]}]};
  const sim=simFrame(root,{title:'Moment of a force',ask:['Hide the moment arm','Hide the working'],key:'Blue: the force F acting at A. Green: r, from O to A. Dashed: the line of action and the moment arm L. Drag O, A or the tip of F.',
   controls:`<div class="rows" id="fl"></div><div class="seg"><button id="add">+ Add a force</button></div><div class="v3" style="grid-template-columns:auto repeat(2,minmax(0,1fr)) auto"><label class="m" for="ox">Point <i>O</i> = (</label><input type="number" step="1" id="ox"><input type="number" step="1" id="oy" aria-label="O y"><span class="m">)</span></div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words lines" id="say" aria-live="polite"></div></div>`});
  const plane=new Plane($('#board',sim),{w:20,h:15,cx:2,cy:2,equal:true}),sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
  const M=f=>cross2(sub(f.A,S.O),f.F);
  function list(){$('#fl',sim).innerHTML=S.f.map((f,i)=>`<div class="fbox"><b>Force ${S.f.length>1?i+1:''}</b> ${S.f.length>1?`<button data-del="${i}" aria-label="Remove force">×</button>`:''}
    <div class="frow2"><span class="m">at <i>A</i> (</span><input type="number" step="1" data-i="${i}" data-k="A0" aria-label="A x"><input type="number" step="1" data-i="${i}" data-k="A1" aria-label="A y"><span class="m">)</span></div>
    <div class="frow2"><span class="m"><i>F</i>⃗ = (</span><input type="number" step="1" data-i="${i}" data-k="F0" aria-label="F x"><input type="number" step="1" data-i="${i}" data-k="F1" aria-label="F y"><span class="m">)</span></div></div>`).join('')}
  function render(){$$('#fl input',sim).forEach(e=>{if(e!==document.activeElement){const k=e.dataset.k;e.value=+S.f[e.dataset.i][k[0]][+k[1]].toFixed(2)}});for(const[id,j]of[['ox',0],['oy',1]]){const e=$('#'+id,sim);if(e!==document.activeElement)e.value=S.O[j]}$('#add',sim).disabled=S.f.length>=3;
    let t='',tot=0;S.f.forEach((f,i)=>{const r=sub(f.A,S.O),m=M(f),F=Math.hypot(...f.F),L=F?Math.abs(m)/F:0;tot+=m;const n=S.f.length>1?`<sub>${i+1}</sub>`:'';
      t+=`<p class="m">${vname('r')}${n} = ${vname('OA')} = (${num(r[0])}, ${num(r[1])}), ${vname('F')}${n} = (${num(f.F[0])}, ${num(f.F[1])})</p>
       <p class="m">${vname('M')}<sub>O</sub> = ${vname('r')} × ${vname('F')} = (${pr(r[0])}×${pr(f.F[1])} − ${pr(r[1])}×${pr(f.F[0])}) <i>ê</i> = <b>${num(m,3)} <i>ê</i></b></p>
       <p class="m">‖${vname('F')}‖ = ${rootText(f.F[0]**2+f.F[1]**2)}, moment arm <i>L</i> = ${frac('|<i>M</i><sub>O</sub>|','‖'+vname('F')+'‖')} = ${num(L,3)}</p><p>Turning: ${sense(m)}</p>`});
    if(S.f.length>1)t+=`<div class="big" style="font-size:21px">Sum of moments about O = ${num(tot,3)}</div><p>${sense(tot)}</p>`;else t=t.replace('<b>','<span class="big" style="font-size:21px">').replace('</b>','</span>');
    $('#say',sim).innerHTML=t;plane.paint()}
  plane.draw=p=>{const c=p.c,hi=sim.classList.contains('q-image'),cols=[c.blue,'#9333ea','#ea7a00'];
    S.f.forEach((f,i)=>{const col=cols[i],d=f.F;if(Math.hypot(...d)>1e-9){p.line([p.px(f.A[0]-d[0]*40),p.py(f.A[1]-d[1]*40)],[p.px(f.A[0]+d[0]*40),p.py(f.A[1]+d[1]*40)],col,1.2,[6,6]);
      if(!hi){const ft=foot2(S.O,f.A,d);p.line([p.px(S.O[0]),p.py(S.O[1])],[p.px(ft[0]),p.py(ft[1])],c.ink,2,[4,4]);p.text('L',p.px((S.O[0]+ft[0])/2)+10,p.py((S.O[1]+ft[1])/2)-8,c.ink,'left',MF)}}
      farrow(p,S.O,f.A,'#16a34a',2.5,null);farrow(p,f.A,add(f.A,d),col,4.5,'F'+(S.f.length>1?['₁','₂','₃'][i]:''));p.dot(...f.A,col,6);p.text('A'+(S.f.length>1?['₁','₂','₃'][i]:''),p.px(f.A[0])-10,p.py(f.A[1])+22,col,'right',MF)});
    const tot=S.f.reduce((s,f)=>s+M(f),0);if(!sim.classList.contains('q-words'))turnArrow(p,S.O,Math.abs(tot)<1e-9?0:Math.sign(tot),c.red);p.dot(...S.O,c.ink,8);p.text('O',p.px(S.O[0])-12,p.py(S.O[1])+22,c.ink,'right',MF)};
  plane.grab=(x,y,r)=>{const near=q=>Math.hypot(plane.px(q[0])-x,plane.py(q[1])-y)<r,R=Math.round;
    for(const f of S.f){if(near(add(f.A,f.F)))return(X,Y)=>{f.F=[R(X)-f.A[0],R(Y)-f.A[1]];render()};if(near(f.A))return(X,Y)=>{f.A=[R(X),R(Y)];render()}}
    if(near(S.O))return(X,Y)=>{S.O=[R(X),R(Y)];render()};return null};
  const mode=wireFrame(sim,plane,()=>plane.paint());
  $('#fl',sim).oninput=e=>{const t=e.target,v=+t.value;if(!t.dataset.k||t.value===''||!Number.isFinite(v))return;const k=t.dataset.k;S.f[t.dataset.i][k[0]][+k[1]]=Math.max(-30,Math.min(30,v));render()};
  $('#fl',sim).onclick=e=>{const d=e.target.dataset.del;if(d!==undefined){S.f.splice(+d,1);list();render()}};
  for(const[id,j]of[['ox',0],['oy',1]])$('#'+id,sim).oninput=e=>{const v=+e.target.value;if(e.target.value!==''&&Number.isFinite(v)){S.O[j]=v;render()}};
  $('#add',sim).onclick=()=>{S.f.push({A:[-3,3],F:[3,-1]});list();render()};
  $('#rnd',sim).onclick=()=>{S.O=[rint(-2,2),rint(-2,2)];S.f=Array.from({length:rint(1,2)},()=>({A:[rint(-5,6),rint(-3,5)],F:[rint(-4,4)||2,rint(-4,4)||3]}));list();if(!sim.matches('.q-image,.q-words'))mode('q-words');render()};
  list();render();return()=>plane.stop()}});
}
