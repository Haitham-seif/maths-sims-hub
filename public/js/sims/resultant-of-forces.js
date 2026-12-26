/* Resultant of forces meeting at a point, and equilibrium (Statics revision). */
{
SIMS.push({id:'resultant-of-forces',title:'Resultant of forces at a point',topic:'Mechanics',
 about:'Forces acting at one point: their components, the resultant, the polygon of forces and equilibrium.',
 words:'statics resultant forces meeting at a point concurrent forces components resolution polygon of forces triangle of forces equilibrium lami mechanics',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M170 120L300 120" stroke="var(--blue)" stroke-width="5"/><path d="M170 120L230 30" stroke="var(--blue)" stroke-width="5"/><path d="M170 120L60 80" stroke="var(--blue)" stroke-width="5"/><path d="M170 120L250 20" stroke="var(--red)" stroke-width="7"/><circle cx="170" cy="120" r="8" fill="var(--ink)"/></svg>`,
 open(root){
  const S={f:[{F:5,a:0},{F:4,a:60},{F:3,a:150}],poly:false};
  const sim=simFrame(root,{title:'Resultant of forces at a point',ask:['Hide the resultant','Hide the working'],key:'Blue: the forces at O. Red: their resultant R. Drag the tip of a force to change it.',
   controls:`<div class="rows" id="fl"></div><div class="seg"><button id="add">+ Add a force</button><button id="poly" aria-pressed="false">Show the polygon of forces</button></div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words lines" id="say" aria-live="polite"></div></div>`});
  const plane=new Plane($('#board',sim),{w:22,h:16,equal:true}),rad=a=>a*Math.PI/180,vec=f=>[f.F*Math.cos(rad(f.a)),f.F*Math.sin(rad(f.a))];
  const sum=()=>S.f.reduce((s,f)=>{const v=vec(f);return[s[0]+v[0],s[1]+v[1]]},[0,0]);
  function list(){$('#fl',sim).innerHTML=S.f.map((f,i)=>`<div class="frow"><span class="m"><i>F</i><sub>${i+1}</sub> =</span><input type="number" step="0.5" min="0" data-i="${i}" data-k="F" aria-label="F${i+1} magnitude"><span>N at</span><input type="number" step="5" data-i="${i}" data-k="a" aria-label="F${i+1} angle"><span>°</span><button data-del="${i}" aria-label="Remove F${i+1}"${S.f.length<3?' disabled':''}>×</button></div>`).join('')}
  function render(){$$('#fl input',sim).forEach(e=>{if(e!==document.activeElement)e.value=+S.f[e.dataset.i][e.dataset.k].toFixed(2)});$('#poly',sim).setAttribute('aria-pressed',S.poly);$('#add',sim).disabled=S.f.length>=5;
    const[X,Y]=sum(),R=Math.hypot(X,Y),al=(Math.atan2(Y,X)*180/Math.PI+360)%360;
    $('#say',sim).innerHTML=`<p class="m"><i>X</i> = ${S.f.map(f=>`${num(f.F)} cos ${num(f.a)}°`).join(' + ')} = ${num(X,3)}</p><p class="m"><i>Y</i> = ${S.f.map(f=>`${num(f.F)} sin ${num(f.a)}°`).join(' + ')} = ${num(Y,3)}</p>
     ${R<1e-6?'<div class="big" style="font-size:21px">R = 0: the forces are in equilibrium.</div>':`<div class="big" style="font-size:21px"><i>R</i> = √(<i>X</i>² + <i>Y</i>²) = ${num(R,3)} N</div><p class="m">tan α = ${frac('<i>Y</i>','<i>X</i>')} = ${frac(num(Y,3),num(X,3))}, so α = ${num(al,1)}° (measured from O<i>X</i>)</p>`}
     ${S.f.length===2?`<p class="m">Check: <i>R</i>² = <i>F</i><sub>1</sub>² + <i>F</i><sub>2</sub>² + 2<i>F</i><sub>1</sub><i>F</i><sub>2</sub> cos ${num(Math.abs(S.f[1].a-S.f[0].a))}°</p>`:''}
     ${R>=1e-6?`<p>To balance them, add a force of ${num(R,3)} N at ${num((al+180)%360,1)}°.</p>`:''}`;plane.paint()}
  plane.draw=p=>{const c=p.c,O=[0,0],hi=sim.classList.contains('q-image');let tip=O;
    S.f.forEach((f,i)=>{const v=vec(f);farrow(p,O,v,c.blue,4,`F${['₁','₂','₃','₄','₅'][i]}`);if(S.poly&&!hi){const n=[tip[0]+v[0],tip[1]+v[1]];farrow(p,tip,n,c.soft,2,null,[6,5]);tip=n}});
    if(!hi){const s=sum();farrow(p,O,s,c.red,5,'R');if(S.poly&&Math.hypot(...s)>1e-6)p.text('polygon closes with R',p.px(s[0])+12,p.py(s[1])+24,c.soft,'left','14px Lexend, sans-serif')}
    p.dot(0,0,c.ink,6);p.text('O',p.px(0)-12,p.py(0)+20,c.ink,'right',MF)};
  plane.grab=(x,y,r)=>{const i=S.f.findIndex(f=>{const v=vec(f);return Math.hypot(plane.px(v[0])-x,plane.py(v[1])-y)<r});if(i<0)return null;
    return(X,Y)=>{const F=Math.round(Math.hypot(X,Y)*2)/2,a=(Math.round(Math.atan2(Y,X)*180/Math.PI/5)*5+360)%360;if(F>0){S.f[i]={F,a};render()}}};
  const mode=wireFrame(sim,plane,()=>plane.paint());
  $('#fl',sim).oninput=e=>{const t=e.target,v=+t.value;if(!t.dataset.k||t.value===''||!Number.isFinite(v))return;S.f[t.dataset.i][t.dataset.k]=t.dataset.k==='F'?Math.max(0,Math.min(50,v)):v;render()};
  $('#fl',sim).onclick=e=>{const d=e.target.dataset.del;if(d!==undefined&&S.f.length>2){S.f.splice(+d,1);list();render()}};
  $('#add',sim).onclick=()=>{S.f.push({F:3,a:240});list();render()};$('#poly',sim).onclick=()=>{S.poly=!S.poly;render()};
  $('#rnd',sim).onclick=()=>{const n=rint(2,4);S.f=Array.from({length:n},()=>({F:rint(2,10),a:[0,30,45,60,90,120,135,150,180,210,240,270,300,330][rint(0,13)]}));if(Math.random()<.3&&n===3){const[a,b]=S.f,v=[-(vec(a)[0]+vec(b)[0]),-(vec(a)[1]+vec(b)[1])];S.f[2]={F:+Math.hypot(...v).toFixed(3),a:+((Math.atan2(v[1],v[0])*180/Math.PI+360)%360).toFixed(3)}}list();if(!sim.matches('.q-image,.q-words'))mode('q-words');render()};
  list();render();return()=>plane.stop()}});
}
