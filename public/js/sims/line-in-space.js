/* Equation of a straight line in space, and how two lines meet. */
{
const clip=(A,d,L=9)=>{let lo=-1e9,hi=1e9;for(let i=0;i<3;i++){if(Math.abs(d[i])<1e-12){if(Math.abs(A[i])>L)return null;continue}let a=(-L-A[i])/d[i],b=(L-A[i])/d[i];if(a>b)[a,b]=[b,a];lo=Math.max(lo,a);hi=Math.min(hi,b)}return lo<hi?[V3.add(A,V3.mul(lo,d)),V3.add(A,V3.mul(hi,d))]:null};
const forms=(A,d,nm)=>{const ok=V3.len(d)>0,u=V3.unit(d),vars=['x','y','z'],cart=[0,1,2].filter(i=>d[i]).map(i=>frac(shift(vars[i],A[i]),num(d[i]))),fix=[0,1,2].filter(i=>!d[i]).map(i=>`<i>${vars[i]}</i> = ${num(A[i])}`);
  return ok?`<p><b>${nm}</b></p><p class="m">Vector form: ${vname('r')} = ${triple(A)} + <i>t</i>${triple(d)}</p><p class="m">Parametric: ${[0,1,2].map(i=>`<i>${vars[i]}</i> = ${lin3([d[i]],A[i],['t']).replace(/^(.*?) ([+−]) (.*)$/,'$1 $2 $3')}`).join(', ')}</p>
   <p class="m">Cartesian: ${cart.join(' = ')}${fix.length?(cart.length?', ':'')+fix.join(', '):''}</p><p class="m">Direction cosines: (${u.map(v=>num(v,3)).join(', ')})</p>`:'<p>The direction vector must not be zero.</p>'};
SIMS.push({id:'line-in-space',title:'Straight line in space',topic:'3D geometry',
 about:'A line in 3D from a point and a direction vector, its equations, and whether two lines meet, are parallel or are skew.',
 words:'equation of a straight line in space 3D vector form parametric cartesian symmetric direction vector direction cosines two lines intersect parallel skew angle between two lines shortest distance',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M140 130V15M140 130H320M140 130L50 185" stroke="var(--ink)" stroke-width="2.5" opacity=".6"/><path d="M20 170L320 30" stroke="var(--blue)" stroke-width="5"/><path d="M40 40L300 175" stroke="var(--red)" stroke-width="5"/><circle cx="176" cy="97" r="9" fill="#16a34a"/></svg>`,
 open(root){
  const S={A:[1,2,3],d:[2,-1,1],two:true,Bp:[3,-2,0],e:[0,2,3]};
  const ctl=`<div><h2>Line <i>L</i><sub>1</sub></h2>${v3in('a','Point <i>A</i>')}${v3in('d','Direction '+vname('d'))}</div><div class="seg"><button id="two" aria-pressed="true">Second line <i>L</i><sub>2</sub></button></div>
   <div id="lbox"><h2>Line <i>L</i><sub>2</sub></h2>${v3in('b','Point <i>B</i>')}${v3in('e','Direction '+vname('e'))}</div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words lines" id="say" aria-live="polite"></div></div>`;
  const rel=()=>{const d=S.d,e=S.e,X=V3.cross(d,e),w=V3.sub(S.A,S.Bp);if(V3.len(X)<1e-9)return V3.len(V3.cross(w,d))<1e-9?{k:'same'}:{k:'par'};
    const a=V3.dot(d,d),b=V3.dot(d,e),c=V3.dot(e,e),p=V3.dot(d,w),q=V3.dot(e,w),D=a*c-b*b,t=(b*q-c*p)/D,s=(a*q-b*p)/D,P=V3.add(S.A,V3.mul(t,d)),Qp=V3.add(S.Bp,V3.mul(s,e)),g=V3.len(V3.sub(P,Qp));
    return g<1e-7?{k:'meet',P}:{k:'skew',P,Q:Qp,g}};
  const F=open3d(root,{title:'Straight line in space',ask:['Hide where they meet','Hide the working'],key:'Blue: line L1 through A with direction d. Red: line L2. Green: where they meet, or the shortest gap between skew lines.',controls:ctl,
   build(B,h){const c=B.c,draw=(A,d,col,n,m)=>{const s=clip(A,d);if(s)B.rod(s[0],s[1],col,.045);B.point(A,col,n);B.arrow(A,V3.add(A,d),col,m,.08)};
     if(V3.len(S.d))draw(S.A,S.d,c.blue,'A','d');if(S.two&&V3.len(S.e)){draw(S.Bp,S.e,c.red,'B','e');if(!h('q-image')&&V3.len(S.d)){const r=rel();if(r.k==='meet')B.point(r.P,c.green,'meet',.2);if(r.k==='skew'){B.rod(r.P,r.Q,c.green,.04);B.point(r.P,c.green,null,.12);B.point(r.Q,c.green,null,.12)}}}},
   render(){[ra,rd,rb,re].forEach(f=>f());$('#two',F.sim).setAttribute('aria-pressed',S.two);$('#lbox',F.sim).hidden=!S.two;
     let t=forms(S.A,S.d,'Line <i>L</i><sub>1</sub>');
     if(S.two&&V3.len(S.d)&&V3.len(S.e)){const r=rel(),th=Math.acos(Math.min(1,Math.abs(V3.dot(S.d,S.e))/(V3.len(S.d)*V3.len(S.e))));t+=forms(S.Bp,S.e,'Line <i>L</i><sub>2</sub>')+
       `<p style="margin-top:6px" class="m">Angle between the lines: cos θ = ${frac('|'+vname('d')+' · '+vname('e')+'|','‖'+vname('d')+'‖ ‖'+vname('e')+'‖')} = ${num(Math.cos(th),4)}, θ = ${deg(th)}</p>
       <div class="big" style="font-size:20px">${{same:'The two lines are the same line.',par:'The lines are parallel (d⃗ ∥ e⃗).',meet:`The lines meet at ${triple(r.P||[0,0,0])}.`,skew:`The lines are skew: they never meet and are not parallel.`}[r.k]}</div>
       ${r.k==='skew'?`<p class="m">Shortest distance between them = ${num(r.g,3)}</p>`:''}${Math.abs(V3.dot(S.d,S.e))<1e-9?'<p><b>'+vname('d')+' · '+vname('e')+' = 0, so the lines are perpendicular in direction.</b></p>':''}`}
     $('#say',F.sim).innerHTML=t}});
  const ra=wireV3(F.sim,'a',()=>S.A,v=>{S.A=v;F.render()}),rd=wireV3(F.sim,'d',()=>S.d,v=>{S.d=v;F.render()}),rb=wireV3(F.sim,'b',()=>S.Bp,v=>{S.Bp=v;F.render()}),re=wireV3(F.sim,'e',()=>S.e,v=>{S.e=v;F.render()});
  $('#two',F.sim).onclick=()=>{S.two=!S.two;F.render()};
  $('#rnd',F.sim).onclick=()=>{S.A=rvec(3);S.d=rvec(3);S.two=true;const k=rint(0,2);
    if(k===0){S.e=rvec(3);const P=V3.add(S.A,V3.mul(rint(-2,2),S.d));S.Bp=V3.sub(P,V3.mul(rint(-2,2),S.e))}else if(k===1){S.e=V3.mul([2,-1,3][rint(0,2)],S.d);S.Bp=rvec(3)}else{S.Bp=rvec(3);S.e=rvec(3)}F.ask();F.render()};
  F.render();return()=>F.sp.stop()}});
}
