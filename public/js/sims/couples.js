/* Couples: the moment of a couple, the same about every point, and the resultant of two couples. */
{
SIMS.push({id:'couples',title:'Couples',topic:'Mechanics',
 about:'Two equal and opposite forces: the moment of the couple, why it is the same about every point, and adding couples.',
 words:'couple moment of a couple arm equal opposite forces resultant couple equivalent couples equilibrium of couples statics mechanics',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M110 120V30" stroke="var(--blue)" stroke-width="6"/><path d="M230 70V160" stroke="var(--blue)" stroke-width="6"/><path d="M110 26l-11 22h22zM230 164l-11-22h22z" fill="var(--blue)"/><path d="M110 120H230" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 5"/><path d="M200 40A60 60 0 0 0 140 40" fill="none" stroke="var(--red)" stroke-width="4"/></svg>`,
 open(root){
  const S={O:[0,-4],c:[{A:[-3,0],B:[3,0],F:[0,4]}],two:false};
  const sim=simFrame(root,{title:'Couples',ask:['Hide the arm','Hide the working'],key:'Blue: a couple, F at A and −F at B. Dashed: the arm (distance between the lines of action). Drag A, B, the tip of F, or point O.',
   controls:`<div class="rows" id="cl"></div><div class="seg"><button id="two" aria-pressed="false">Add a second couple</button></div><div class="v3" style="grid-template-columns:auto repeat(2,minmax(0,1fr)) auto"><label class="m" for="ox">Point <i>O</i> = (</label><input type="number" step="1" id="ox"><input type="number" step="1" id="oy" aria-label="O y"><span class="m">)</span></div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words lines" id="say" aria-live="polite"></div></div>`});
  const plane=new Plane($('#board',sim),{w:20,h:15,equal:true}),sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[0],-a[1]];
  const Mc=c=>cross2(sub(c.A,c.B),c.F);
  function list(){$('#cl',sim).innerHTML=S.c.map((c,i)=>`<div class="fbox"><b>Couple ${S.c.length>1?i+1:''}</b>
    <div class="frow2"><span class="m"><i>F</i>⃗ = (</span><input type="number" step="1" data-i="${i}" data-k="F0" aria-label="F x"><input type="number" step="1" data-i="${i}" data-k="F1" aria-label="F y"><span class="m">)</span></div>
    <div class="frow2"><span class="m">at <i>A</i> (</span><input type="number" step="1" data-i="${i}" data-k="A0" aria-label="A x"><input type="number" step="1" data-i="${i}" data-k="A1" aria-label="A y"><span class="m">)</span></div>
    <div class="frow2"><span class="m">−<i>F</i>⃗ at <i>B</i> (</span><input type="number" step="1" data-i="${i}" data-k="B0" aria-label="B x"><input type="number" step="1" data-i="${i}" data-k="B1" aria-label="B y"><span class="m">)</span></div></div>`).join('')}
  function render(){$$('#cl input',sim).forEach(e=>{if(e!==document.activeElement){const k=e.dataset.k;e.value=S.c[e.dataset.i][k[0]][+k[1]]}});for(const[id,j]of[['ox',0],['oy',1]]){const e=$('#'+id,sim);if(e!==document.activeElement)e.value=S.O[j]}$('#two',sim).setAttribute('aria-pressed',S.two);
    let t='',tot=0;S.c.forEach((c,i)=>{const m1=cross2(sub(c.A,S.O),c.F),m2=cross2(sub(c.B,S.O),neg(c.F)),m=m1+m2,F=Math.hypot(...c.F),n=S.c.length>1?`<sub>${i+1}</sub>`:'';tot+=m;
      t+=`<p class="m">${S.c.length>1?`<b>Couple ${i+1}</b>: `:''}moment of ${vname('F')} about O = ${num(m1,3)}, moment of −${vname('F')} about O = ${num(m2,3)}</p>
       <p class="m"><i>M</i>${n} = ${num(m1,3)} + ${pr(+m2.toFixed(3))} = <b>${num(m,3)}</b>, arm = ${frac('|<i>M</i>|','<i>F</i>')} = ${frac(num(Math.abs(m),3),rootText(c.F[0]**2+c.F[1]**2).split(' ≈')[0])} = ${num(F?Math.abs(m)/F:0,3)}</p><p>${sense(m).replace(' (the line of action passes through the point)',': the two forces are on the same line, so they balance')}</p>`});
    t+=`<p>Move <i>O</i>: the moment of each force changes, but their sum (the moment of the couple) stays the same.</p>`;
    if(S.two){const[m1,m2]=S.c.map(Mc);t+=`<div class="big" style="font-size:21px">Resultant couple: <i>M</i> = <i>M</i><sub>1</sub> + <i>M</i><sub>2</sub> = ${num(m1,3)} + ${pr(+m2.toFixed(3))} = ${num(tot,3)}</div>
      ${Math.abs(tot)<1e-9?'<p><b>The two couples balance: the body is in equilibrium.</b></p>':Math.abs(m1-m2)<1e-9?'<p><b>The two couples have equal moments, so they are equivalent.</b></p>':''}`}
    $('#say',sim).innerHTML=t;plane.paint()}
  plane.draw=p=>{const c=p.c,hi=sim.classList.contains('q-image'),cols=[c.blue,'#9333ea'];
    S.c.forEach((k,i)=>{const col=cols[i],d=k.F;if(Math.hypot(...d)>1e-9){[k.A,k.B].forEach(P=>p.line([p.px(P[0]-d[0]*40),p.py(P[1]-d[1]*40)],[p.px(P[0]+d[0]*40),p.py(P[1]+d[1]*40)],col,1,[6,6]));
      if(!hi){const ft=foot2(k.A,k.B,d);p.line([p.px(k.A[0]),p.py(k.A[1])],[p.px(ft[0]),p.py(ft[1])],c.ink,2,[4,4]);p.text('arm',p.px((k.A[0]+ft[0])/2)+8,p.py((k.A[1]+ft[1])/2)-8,c.ink,'left','14px Lexend, sans-serif')}}
      const s=S.c.length>1?['₁','₂'][i]:'';farrow(p,k.A,add(k.A,d),col,4.5,'F'+s);farrow(p,k.B,sub(k.B,d),col,4.5,'−F'+s);p.dot(...k.A,col,6);p.dot(...k.B,col,6);
      p.text('A'+s,p.px(k.A[0])-10,p.py(k.A[1])+22,col,'right',MF);p.text('B'+s,p.px(k.B[0])+10,p.py(k.B[1])+22,col,'left',MF)});
    const tot=S.c.reduce((s,k)=>s+Mc(k),0);if(!sim.classList.contains('q-words'))turnArrow(p,S.O,Math.abs(tot)<1e-9?0:Math.sign(tot),c.red);p.dot(...S.O,c.ink,7);p.text('O',p.px(S.O[0])-12,p.py(S.O[1])+22,c.ink,'right',MF)};
  plane.grab=(x,y,r)=>{const near=q=>Math.hypot(plane.px(q[0])-x,plane.py(q[1])-y)<r,R=Math.round;
    for(const k of S.c){if(near(add(k.A,k.F)))return(X,Y)=>{k.F=[R(X)-k.A[0],R(Y)-k.A[1]];render()};if(near(k.A))return(X,Y)=>{k.A=[R(X),R(Y)];render()};if(near(k.B))return(X,Y)=>{k.B=[R(X),R(Y)];render()}}
    if(near(S.O))return(X,Y)=>{S.O=[R(X),R(Y)];render()};return null};
  const mode=wireFrame(sim,plane,()=>plane.paint());
  $('#cl',sim).oninput=e=>{const t=e.target,v=+t.value;if(!t.dataset.k||t.value===''||!Number.isFinite(v))return;const k=t.dataset.k;S.c[t.dataset.i][k[0]][+k[1]]=Math.max(-30,Math.min(30,v));render()};
  for(const[id,j]of[['ox',0],['oy',1]])$('#'+id,sim).oninput=e=>{const v=+e.target.value;if(e.target.value!==''&&Number.isFinite(v)){S.O[j]=v;render()}};
  $('#two',sim).onclick=()=>{S.two=!S.two;if(S.two)S.c[1]={A:[-2,3],B:[2,6],F:[2,0]};else S.c.length=1;list();render()};
  $('#rnd',sim).onclick=()=>{const one=()=>({A:[rint(-5,0),rint(-4,4)],B:[rint(1,5),rint(-4,4)],F:[rint(-3,3),rint(-4,4)||3]});S.c=[one()];S.two=Math.random()<.5;if(S.two){S.c[1]=one();if(Math.random()<.4){const k=S.c[1],m=Mc(S.c[0]);k.F=[0,1];k.B=[k.A[0]+m,k.A[1]]}}S.O=[rint(-3,3),rint(-4,-2)];list();if(!sim.matches('.q-image,.q-words'))mode('q-words');render()};
  list();render();return()=>plane.stop()}});
}
