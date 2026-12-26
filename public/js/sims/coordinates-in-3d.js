/* 3D coordinates: a point in space, its projections, distance and midpoint. */
{
SIMS.push({id:'coordinates-in-3d',title:'3D coordinates',topic:'3D geometry',
 about:'Plot points in space, see their projections on the axes and planes, and find distances and midpoints.',
 words:'3D three dimensional coordinates space point orthogonal coordinate system projection distance between two points midpoint cuboid axes x y z',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M150 120V10M150 120H320M150 120L60 180" stroke="var(--ink)" stroke-width="2.5"/><path d="M150 120L110 147H220L260 120M110 147V67H220V147M220 67L260 40V120M110 67L150 40H260" fill="none" stroke="var(--blue)" stroke-width="2" stroke-dasharray="6 5"/><circle cx="220" cy="67" r="9" fill="var(--blue)"/></svg>`,
 open(root){
  const S={A:[3,4,5],Bp:[-2,1,3],two:true};
  const ctl=`${v3in('a','<i>A</i>')}<div class="seg"><button id="two" aria-pressed="true">Second point <i>B</i></button></div><div id="bbox">${v3in('b','<i>B</i>')}</div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words lines" id="say" aria-live="polite"></div></div>`;
  const F=open3d(root,{title:'3D coordinates',ask:['Hide the distance','Hide the working'],key:'Blue: point A and its box from O. Red: point B. Green: AB and its midpoint M.',controls:ctl,
   build(B,h){const c=B.c,[x,y,z]=S.A;B.box(S.A,c.blue);[[x,0,0],[0,y,0],[0,0,z]].forEach(p=>B.point(p,c.soft,null,.1));[[x,y,0],[0,y,z],[x,0,z]].forEach(p=>B.point(p,c.blue,null,.1));
     B.point(S.A,c.blue,`A(${S.A.map(v=>num(v)).join(', ')})`);
     if(S.two){B.point(S.Bp,c.red,`B(${S.Bp.map(v=>num(v)).join(', ')})`);if(!h('q-image')){B.rod(S.A,S.Bp,c.green,.05);const M=V3.mul(.5,V3.add(S.A,S.Bp));B.point(M,c.green,'M',.13)}}},
   render(){ra();rb();$('#two',F.sim).setAttribute('aria-pressed',S.two);$('#bbox',F.sim).hidden=!S.two;const[x,y,z]=S.A,sq=a=>a<0?`(${num(a)})²`:num(a)+'²';
     let t=`<p><b>Projections of <i>A</i> on the axes:</b> <span class="m">(${num(x)}, 0, 0), (0, ${num(y)}, 0), (0, 0, ${num(z)})</span></p>
      <p><b>On the planes:</b> <i>xy</i>: <span class="m">(${num(x)}, ${num(y)}, 0)</span>, <i>yz</i>: <span class="m">(0, ${num(y)}, ${num(z)})</span>, <i>xz</i>: <span class="m">(${num(x)}, 0, ${num(z)})</span></p>
      <p class="m"><i>OA</i> = √(${sq(x)} + ${sq(y)} + ${sq(z)}) = ${rootText(x*x+y*y+z*z)}</p>`;
     if(S.two){const d=V3.sub(S.Bp,S.A),M=V3.mul(.5,V3.add(S.A,S.Bp));t+=`<div class="big" style="font-size:21px;margin-top:6px"><i>AB</i> = √(${d.map(sq).join(' + ')}) = ${rootText(V3.dot(d,d))}</div>
      <p class="m">Midpoint <i>M</i> = (${[0,1,2].map(i=>frac(`${num(S.A[i])} + ${num(S.Bp[i])}`.replace('+ −','− '),2)).join(', ')}) = ${triple(M)}</p>`}
     $('#say',F.sim).innerHTML=t}});
  const ra=wireV3(F.sim,'a',()=>S.A,v=>{S.A=v;F.render()}),rb=wireV3(F.sim,'b',()=>S.Bp,v=>{S.Bp=v;F.render()});
  $('#two',F.sim).onclick=()=>{S.two=!S.two;F.render()};
  $('#rnd',F.sim).onclick=()=>{S.A=rvec(5,true);S.Bp=rvec(5);S.two=true;F.ask();F.render()};
  F.render();return()=>F.sp.stop()}});
}
