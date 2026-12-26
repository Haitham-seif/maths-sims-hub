/* Equation of a plane in space, its intercepts, and the distance from a point to the plane. */
{
SIMS.push({id:'plane-in-space',title:'Plane in space',topic:'3D geometry',
 about:'A plane in 3D from a point and a normal vector, its equations, where it cuts the axes, and the distance from a point.',
 words:'equation of a plane in space 3D normal vector vector form standard form general form intercepts distance from a point to a plane perpendicular',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M40 140L180 170L300 110L160 80Z" fill="var(--blue)" opacity=".35" stroke="var(--blue)" stroke-width="3"/><path d="M170 125V20" stroke="#16a34a" stroke-width="6"/><path d="M170 16l-11 22h22z" fill="#16a34a"/></svg>`,
 open(root){
  const S={A:[1,1,2],n:[1,2,2],pt:true,P:[4,4,7]};
  const ctl=`${v3in('a','Point <i>A</i>')}${v3in('n','Normal '+vname('n'))}<div class="seg"><button id="pt" aria-pressed="true">Distance from a point <i>P</i></button></div><div id="pbox">${v3in('p','<i>P</i>')}</div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words lines" id="say" aria-live="polite"></div></div>`;
  const F=open3d(root,{title:'Plane in space',ask:['Hide the distance','Hide the working'],key:'Blue: the plane through A. Green: the normal vector n. Red: where the plane cuts the axes. Purple: point P and its shortest distance to the plane.',controls:ctl,
   build(B,h){const c=B.c,n=S.n;if(!V3.len(n))return;const d=-V3.dot(n,S.A);B.plane(n,S.A,c.blue,5.5);B.point(S.A,c.blue,'A');B.arrow(S.A,V3.add(S.A,V3.mul(2.5/V3.len(n),n)),c.green,'n');
     [0,1,2].forEach(i=>{if(Math.abs(n[i])>1e-9){const v=-d/n[i];if(Math.abs(v)<=9){const p=[0,0,0];p[i]=v;B.point(p,c.red,null,.13)}}});
     if(S.pt){B.point(S.P,c.purple,'P');if(!h('q-image')){const k=(V3.dot(n,S.P)+d)/V3.dot(n,n),Fp=V3.sub(S.P,V3.mul(k,n));B.line(S.P,Fp,c.purple);B.point(Fp,c.purple,null,.1)}}},
   render(){[ra,rn,rp].forEach(f=>f());$('#pt',F.sim).setAttribute('aria-pressed',S.pt);$('#pbox',F.sim).hidden=!S.pt;const n=S.n,A=S.A;
     if(!V3.len(n)){$('#say',F.sim).innerHTML='<p>The normal vector must not be zero.</p>';return}const k=V3.dot(n,A),d=-k,ic=[0,1,2].map(i=>n[i]?-d/n[i]:null);
     let t=`<p class="m">Vector form: ${vname('n')} · ${vname('r')} = ${vname('n')} · ${vname('A')} &nbsp;⟹&nbsp; ${triple(n)} · ${vname('r')} = ${num(k,3)}</p>
      <p class="m">Standard form: ${[0,1,2].filter(i=>n[i]).map((i,j)=>`${j?(n[i]<0?' − ':' + '):(n[i]<0?'−':'')}${Math.abs(n[i])===1?'':num(Math.abs(n[i]))}(${shift('xyz'[i],A[i])})`).join('')} = 0</p>
      <div class="big" style="font-size:21px">${lin3(n,d)} = 0</div><p>(general form)</p>
      ${d&&ic.every(v=>v!==null)?`<p class="m">Cuts the axes at <i>x</i> = ${num(ic[0],3)}, <i>y</i> = ${num(ic[1],3)}, <i>z</i> = ${num(ic[2],3)}</p><p class="m">Intercept form: ${frac('<i>x</i>',num(ic[0],3))} + ${frac('<i>y</i>',num(ic[1],3))} + ${frac('<i>z</i>',num(ic[2],3))} = 1</p>`:!d?'<p>The plane passes through the origin.</p>':''}`;
     if(S.pt){const top=V3.dot(n,S.P)+d,pr=v=>v<0?`(${num(v)})`:num(v);t+=`<p class="m" style="margin-top:6px">Distance from <i>P</i>: <i>L</i> = ${frac(`|${[0,1,2].map(i=>`${pr(n[i])}×${pr(S.P[i])}`).join(' + ')} ${d<0?'−':'+'} ${num(Math.abs(d),3)}|`,`√(${n.map(v=>pr(v)+'²').join(' + ')})`)}</p>
       <p class="m"><b>= ${frac(num(Math.abs(top),3),rootText(V3.dot(n,n)).split(' ≈')[0])} ≈ ${num(Math.abs(top)/V3.len(n),3)}</b></p>${Math.abs(top)<1e-9?'<p><b>P lies on the plane.</b></p>':''}`}
     $('#say',F.sim).innerHTML=t}});
  const ra=wireV3(F.sim,'a',()=>S.A,v=>{S.A=v;F.render()}),rn=wireV3(F.sim,'n',()=>S.n,v=>{S.n=v;F.render()}),rp=wireV3(F.sim,'p',()=>S.P,v=>{S.P=v;F.render()});
  $('#pt',F.sim).onclick=()=>{S.pt=!S.pt;F.render()};
  $('#rnd',F.sim).onclick=()=>{S.A=rvec(3);S.n=rvec(3,true);S.P=rvec(5);S.pt=true;F.ask();F.render()};
  F.render();return()=>F.sp.stop()}});
}
