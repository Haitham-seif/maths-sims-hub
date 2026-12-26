/* Scalar (dot) product: the angle between two vectors and the projection of one on the other. */
{
SIMS.push({id:'scalar-product',title:'Scalar product of two vectors',topic:'3D geometry',
 about:'Two vectors in 3D with the angle between them, their dot product, and the projection of one on the other.',
 words:'scalar product dot product two vectors angle between vectors projection component perpendicular orthogonal parallel 3D space cos theta',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M40 160L300 160" stroke="var(--red)" stroke-width="6"/><path d="M40 160L200 40" stroke="var(--blue)" stroke-width="6"/><path d="M200 40V160" stroke="var(--ink)" stroke-width="2" stroke-dasharray="7 6"/><path d="M40 160H200" stroke="#9333ea" stroke-width="10" opacity=".7"/><path d="M95 160A55 55 0 0 0 84 127" fill="none" stroke="#16a34a" stroke-width="4"/></svg>`,
 open(root){
  const S={A:[4,1,3],Bv:[1,4,0]};
  const ctl=`${v3in('a',vname('A'))}${v3in('b',vname('B'))}<div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words lines" id="say" aria-live="polite"></div></div>`;
  const F=open3d(root,{title:'Scalar product of two vectors',ask:['Hide the angle and projection','Hide the working'],key:'Blue: A. Red: B. Green arc: the angle θ. Purple: the projection (component) of A in the direction of B.',controls:ctl,
   build(B,h){const c=B.c,O=[0,0,0];B.arrow(O,S.A,c.blue,'A');B.arrow(O,S.Bv,c.red,'B');
     if(!h('q-image')&&V3.len(S.A)&&V3.len(S.Bv)){const m=B.arc(O,S.A,S.Bv,1.6,c.green);if(m)B.text('θ',V3.mul(1.3,m),c.green,.55,true);
       const f=V3.mul(V3.dot(S.A,S.Bv)/V3.dot(S.Bv,S.Bv),S.Bv);B.line(S.A,f,c.ink,{dash:true});B.rod(O,f,c.purple,.11)}},
   render(){ra();rb();const A=S.A,Bv=S.Bv,d=V3.dot(A,Bv),a=V3.len(A),b=V3.len(Bv);
     if(!a||!b){$('#say',F.sim).innerHTML='<p>Both vectors must be non-zero.</p>';return}
     const th=angleOf(A,Bv),par=V3.len(V3.cross(A,Bv))<1e-9,pr=n=>n<0?`(${num(n)})`:num(n);
     $('#say',F.sim).innerHTML=`<p class="m" style="font-size:18px">${vname('A')} · ${vname('B')} = ${[0,1,2].map(i=>`${pr(A[i])}×${pr(Bv[i])}`).join(' + ')}</p><div class="big" style="font-size:22px">${vname('A')} · ${vname('B')} = ${num(d,3)}</div>
      <p class="m">‖${vname('A')}‖ = ${rootText(V3.dot(A,A))}, ‖${vname('B')}‖ = ${rootText(V3.dot(Bv,Bv))}</p>
      <p class="m">cos θ = ${frac(vname('A')+' · '+vname('B'),'‖'+vname('A')+'‖ ‖'+vname('B')+'‖')} = ${num(d/(a*b),4)}, so θ = ${deg(th)}</p>
      <p>Component of ${vname('A')} in the direction of ${vname('B')}: <span class="m">${frac(vname('A')+' · '+vname('B'),'‖'+vname('B')+'‖')} = ${num(d/b,3)}</span></p>
      ${Math.abs(d)<1e-9?'<p><b>'+vname('A')+' · '+vname('B')+' = 0, so the vectors are perpendicular.</b></p>':''}${par?'<p><b>The vectors are parallel.</b></p>':''}${d<0&&!par?'<p>The dot product is negative, so the angle is obtuse.</p>':''}`}});
  const ra=wireV3(F.sim,'a',()=>S.A,v=>{S.A=v;F.render()}),rb=wireV3(F.sim,'b',()=>S.Bv,v=>{S.Bv=v;F.render()});
  $('#rnd',F.sim).onclick=()=>{S.A=rvec(4);S.Bv=rvec(4);F.ask();F.render()};
  F.render();return()=>F.sp.stop()}});
}
