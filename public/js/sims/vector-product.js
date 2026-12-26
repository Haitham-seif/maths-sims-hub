/* Vector (cross) product and scalar triple product: perpendicular vector, parallelogram area, box volume. */
{
SIMS.push({id:'vector-product',title:'Vector product and triple product',topic:'3D geometry',
 about:'The cross product A × B as a perpendicular arrow, the area of the parallelogram, and the triple product as the volume of a box.',
 words:'vector product cross product scalar triple product right hand rule determinant area parallelogram triangle volume parallelepiped tetrahedron coplanar 3D space',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M80 150L210 150L270 110L140 110Z" fill="var(--yellow)" opacity=".8"/><path d="M80 150H210" stroke="var(--blue)" stroke-width="5"/><path d="M80 150L140 110" stroke="var(--red)" stroke-width="5"/><path d="M80 150V20" stroke="#16a34a" stroke-width="6"/><path d="M80 18l-10 20h20z" fill="#16a34a"/></svg>`,
 open(root){
  const S={A:[3,1,0],Bv:[1,3,1],C:[0,1,3],three:false};
  const ctl=`${v3in('a',vname('A'))}${v3in('b',vname('B'))}<div class="seg"><button id="three" aria-pressed="false">Add ${vname('C')} for the triple product</button></div><div id="cbox">${v3in('c',vname('C'))}</div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words lines" id="say" aria-live="polite"></div></div>`;
  const F=open3d(root,{title:'Vector product and triple product',ask:['Hide the cross product','Hide the working'],key:'Blue: A. Red: B. Yellow: the parallelogram they make. Green: A × B, at right angles to both. Purple: C and the box.',controls:ctl,
   build(B,h){const c=B.c,O=[0,0,0],A=S.A,Bv=S.Bv;B.arrow(O,A,c.blue,'A');B.arrow(O,Bv,c.red,'B');B.poly([O,A,V3.add(A,Bv),Bv],c.yellow,.55);B.line(A,V3.add(A,Bv),c.soft,{dash:true});B.line(Bv,V3.add(A,Bv),c.soft,{dash:true});
     if(!h('q-image'))B.arrow(O,V3.cross(A,Bv),c.green,'A×B');
     if(S.three){const C=S.C;B.arrow(O,C,c.purple,'C');const v=[O,A,Bv,C,V3.add(A,Bv),V3.add(A,C),V3.add(Bv,C),V3.add(V3.add(A,Bv),C)];
       [[1,5],[2,6],[3,5],[3,6],[4,7],[5,7],[6,7]].forEach(([i,j])=>B.line(v[i],v[j],c.purple,{dash:true}));[[3,5,7,6],[1,4,7,5],[2,6,7,4]].forEach(f=>B.poly(f.map(i=>v[i]),c.purple,.1))}},
   render(){ra();rb();rc();$('#three',F.sim).setAttribute('aria-pressed',S.three);$('#cbox',F.sim).hidden=!S.three;const A=S.A,Bv=S.Bv,X=V3.cross(A,Bv),n=V3.len(X),pr=v=>v<0?`(${num(v)})`:num(v);
     const det=r=>`<span class="det">${r.flat().map(v=>`<span>${typeof v==='number'?num(v):v}</span>`).join('')}</span>`;
     let t=`<p class="m" style="font-size:18px">${vname('A')} × ${vname('B')} = ${det([['î','ĵ','k̂'],A,Bv])}</p>
      <p class="m">= (${pr(A[1])}×${pr(Bv[2])} − ${pr(A[2])}×${pr(Bv[1])})î − (${pr(A[0])}×${pr(Bv[2])} − ${pr(A[2])}×${pr(Bv[0])})ĵ + (${pr(A[0])}×${pr(Bv[1])} − ${pr(A[1])}×${pr(Bv[0])})k̂</p>
      <div class="big" style="font-size:22px">${vname('A')} × ${vname('B')} = ${triple(X)}</div>
      <p>Area of the parallelogram = <span class="m">‖${vname('A')} × ${vname('B')}‖ = ${rootText(V3.dot(X,X))}</span></p><p>Area of the triangle = half of that = <span class="m">${num(n/2,3)}</span></p>
      ${n<1e-9?'<p><b>'+vname('A')+' × '+vname('B')+' = '+vname('0')+', so the vectors are parallel.</b></p>':`<p>Check: (${vname('A')} × ${vname('B')}) · ${vname('A')} = ${num(V3.dot(X,A),3)}, so it is perpendicular to ${vname('A')} (and to ${vname('B')}).</p>`}`;
     if(S.three){const tp=V3.dot(A,V3.cross(Bv,S.C));t+=`<p class="m" style="margin-top:8px;font-size:18px">${vname('A')} · (${vname('B')} × ${vname('C')}) = ${det([A,Bv,S.C])} = <b>${num(tp,3)}</b></p>
      <p>Volume of the box (parallelepiped) = <span class="m">|${num(tp,3)}| = ${num(Math.abs(tp),3)}</span></p><p>Volume of the tetrahedron = one sixth = <span class="m">${num(Math.abs(tp)/6,3)}</span></p>${Math.abs(tp)<1e-9?'<p><b>The triple product is 0, so the three vectors are coplanar.</b></p>':''}`}
     $('#say',F.sim).innerHTML=t}});
  const ra=wireV3(F.sim,'a',()=>S.A,v=>{S.A=v;F.render()}),rb=wireV3(F.sim,'b',()=>S.Bv,v=>{S.Bv=v;F.render()}),rc=wireV3(F.sim,'c',()=>S.C,v=>{S.C=v;F.render()});
  $('#three',F.sim).onclick=()=>{S.three=!S.three;F.render()};
  $('#rnd',F.sim).onclick=()=>{S.A=rvec(3);S.Bv=rvec(3);S.C=rvec(3);S.three=Math.random()<.5;F.ask();F.render()};
  F.render();return()=>F.sp.stop()}});
}
