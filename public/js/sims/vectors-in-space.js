/* Vectors in space: norm, unit vector, direction angles, and adding, subtracting and multiplying vectors. */
{
const M={one:'One vector',add:'A⃗ + B⃗',sub:'A⃗ − B⃗',mul:'k A⃗'};
SIMS.push({id:'vectors-in-space',title:'Vectors in space',topic:'3D geometry',
 about:'A vector in 3D with its components, length, unit vector and direction angles, plus adding and subtracting vectors.',
 words:'vectors in space 3D vector components norm magnitude length unit vector direction angles direction cosines i j k position vector add subtract scalar multiple',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M140 130V15M140 130H320M140 130L50 185" stroke="var(--ink)" stroke-width="2.5"/><path d="M140 130L250 45" stroke="var(--blue)" stroke-width="6"/><path d="M250 45l-24 5 13 16z" fill="var(--blue)"/><path d="M175 103A45 45 0 0 0 185 130" fill="none" stroke="var(--red)" stroke-width="3"/></svg>`,
 open(root){
  const S={A:[2,3,4],Bv:[3,-1,2],m:'one',k:2};
  const ctl=`<div><h2>Show</h2><div class="two" id="ms">${Object.entries(M).map(([k,v])=>`<button data-m="${k}" class="m" style="font-size:18px">${v.replace(/([AB])⃗/g,'<i>$1</i>⃗')}</button>`).join('')}</div></div>
   ${v3in('a',vname('A'))}<div id="bbox">${v3in('b',vname('B'))}</div><div id="kbox">${slider('k','<i>k</i>')}</div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words lines" id="say" aria-live="polite"></div></div>`;
  const res=()=>S.m==='add'?V3.add(S.A,S.Bv):S.m==='sub'?V3.sub(S.A,S.Bv):V3.mul(S.k,S.A);
  const F=open3d(root,{title:'Vectors in space',ask:['Hide the result','Hide the working'],key:'Blue: vector A from O. Red: vector B. Green: the result. Coloured arcs: the direction angles.',controls:ctl,
   build(B,h){const c=B.c,O=[0,0,0];B.arrow(O,S.A,c.blue,'A');
     if(S.m==='one'){B.box(S.A,c.soft);if(!h('q-image'))[[1,0,0,'θx',c.red],[0,1,0,'θy',c.green],[0,0,1,'θz',c.purple]].forEach(([x,y,z,n,col])=>{const m=B.arc(O,[x,y,z],S.A,1.8,col);if(m)B.text(n,V3.mul(1.25,m),col,.5,true)})}
     else if(S.m!=='mul'){B.arrow(O,S.Bv,c.red,'B');if(!h('q-image')){const r=res(),off=S.m==='add'?S.Bv:V3.mul(-1,S.Bv);B.arrow(S.A,V3.add(S.A,off),c.red,S.m==='add'?'B':'−B',.04);B.arrow(O,r,c.green,S.m==='add'?'A+B':'A−B')}}
     else if(!h('q-image'))B.arrow(O,res(),c.green,num(S.k)+'A')},
   render(){ra();rb();rk();$$('#ms button',F.sim).forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.m));$('#bbox',F.sim).hidden=!['add','sub'].includes(S.m);$('#kbox',F.sim).hidden=S.m!=='mul';
     const A=S.A,n=V3.len(A),sq=a=>a<0?`(${num(a)})²`:num(a)+'²';let t='';
     if(!n){$('#say',F.sim).innerHTML='<p>This is the zero vector.</p>';return}
     if(S.m==='one'){const u=V3.mul(1/n,A),ang=u.map(v=>Math.acos(v));
       t=`<p class="m" style="font-size:19px">${vname('A')} = ${lin3(A,0,['î','ĵ','k̂'])}</p><div class="big" style="font-size:21px">‖${vname('A')}‖ = √(${A.map(sq).join(' + ')}) = ${rootText(V3.dot(A,A))}</div>
        <p>Unit vector: <span class="m">${vname('u')} = ${frac(vname('A'),'‖'+vname('A')+'‖')} = ${triple(u)}</span></p>
        <p>Direction cosines: <span class="m"><i>l</i> = cos θ<sub>x</sub> = ${frac(num(A[0]),num(n,3))} = ${num(u[0],3)}, <i>m</i> = ${num(u[1],3)}, <i>n</i> = ${num(u[2],3)}</span></p>
        <p>Direction angles: <span class="m">θ<sub>x</sub> = ${deg(ang[0])}, θ<sub>y</sub> = ${deg(ang[1])}, θ<sub>z</sub> = ${deg(ang[2])}</span></p><p class="m"><i>l</i>² + <i>m</i>² + <i>n</i>² = 1</p>`}
     else{const r=res(),w=S.m==='add'?`${triple(A)} + ${triple(S.Bv)}`:S.m==='sub'?`${triple(A)} − ${triple(S.Bv)}`:`${num(S.k)} × ${triple(A)}`,nm=S.m==='add'?`${vname('A')} + ${vname('B')}`:S.m==='sub'?`${vname('A')} − ${vname('B')}`:`${num(S.k)}${vname('A')}`;
       t=`<p class="m" style="font-size:19px">${nm} = ${w}</p><div class="big" style="font-size:21px">= ${triple(r)}</div><p class="m">‖${nm}‖ = ${rootText(V3.dot(r,r))}</p>${S.m==='mul'&&S.k<0?'<p>A negative <i>k</i> reverses the direction.</p>':''}${S.m==='mul'?'<p>'+vname('A')+' and '+num(S.k)+vname('A')+' are parallel.</p>':''}`}
     $('#say',F.sim).innerHTML=t}});
  const ra=wireV3(F.sim,'a',()=>S.A,v=>{S.A=v;F.render()}),rb=wireV3(F.sim,'b',()=>S.Bv,v=>{S.Bv=v;F.render()}),rk=wireSlider(F.sim,'k',{min:-3,max:3,step:.5,get:()=>S.k,set:v=>{S.k=v;F.render()},show:v=>num(v)});
  $$('#ms button',F.sim).forEach(b=>b.onclick=()=>{S.m=b.dataset.m;F.render()});
  $('#rnd',F.sim).onclick=()=>{S.A=rvec(4);S.Bv=rvec(4);S.m=['one','add','sub','mul'][rint(0,3)];S.k=[-2,-1,2,3][rint(0,3)];F.ask();F.render()};
  F.render();return()=>F.sp.stop()}});
}
