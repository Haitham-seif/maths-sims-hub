/* Relative positions of two planes: angle, parallel, perpendicular, line of intersection. */
{
const pin=(id,n)=>`<div class="peq"><span><i>P</i><sub>${n}</sub>:</span><input type="number" step="1" id="${id}0" aria-label="a"><span><i>x</i> +</span><input type="number" step="1" id="${id}1" aria-label="b"><span><i>y</i> +</span><input type="number" step="1" id="${id}2" aria-label="c"><span><i>z</i> +</span><input type="number" step="1" id="${id}3" aria-label="d"><span>= 0</span></div>`;
SIMS.push({id:'two-planes',title:'Two planes in space',topic:'3D geometry',
 about:'Two planes in 3D: the angle between them, whether they are parallel or perpendicular, and their line of intersection.',
 words:'relative positions of two planes angle between two planes parallel planes perpendicular planes normal vectors line of intersection 3D space',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M30 120L170 150L310 100L170 70Z" fill="var(--blue)" opacity=".35" stroke="var(--blue)" stroke-width="3"/><path d="M120 20L120 160L220 120L220 0Z" fill="var(--red)" opacity=".35" stroke="var(--red)" stroke-width="3"/><path d="M95 112L250 92" stroke="#16a34a" stroke-width="6"/></svg>`,
 open(root){
  const S={p1:[1,1,1,-3],p2:[1,-1,2,-2]};
  const ctl=`<div class="rows">${pin('p','1')}${pin('q','2')}</div><p class="key">Type the general form <i>ax</i> + <i>by</i> + <i>cz</i> + <i>d</i> = 0 of each plane. Use negative numbers for minus signs.</p>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words lines" id="say" aria-live="polite"></div></div>`;
  const N=p=>p.slice(0,3),foot=p=>V3.mul(-p[3]/V3.dot(N(p),N(p)),N(p));
  const meet=()=>{const n1=N(S.p1),n2=N(S.p2),u=V3.cross(n1,n2);if(V3.len(u)<1e-9)return null;const i=[0,1,2].reduce((a,b)=>Math.abs(u[b])>Math.abs(u[a])?b:a,0),[j,k]=[0,1,2].filter(x=>x!==i);
    const D=n1[j]*n2[k]-n1[k]*n2[j],r1=-S.p1[3],r2=-S.p2[3],P=[0,0,0];P[j]=(r1*n2[k]-r2*n1[k])/D;P[k]=(n1[j]*r2-n2[j]*r1)/D;return{P,u}};
  const F=open3d(root,{title:'Two planes in space',ask:['Hide the line of intersection','Hide the working'],key:'Blue: plane P1. Red: plane P2. Arrows: their normal vectors. Green: the line where they meet.',controls:ctl,
   build(B,h){const c=B.c;[[S.p1,c.blue,'n₁'],[S.p2,c.red,'n₂']].forEach(([p,col,l])=>{const n=N(p);if(!V3.len(n))return;const f=foot(p);B.plane(n,f,col,5.5);B.arrow(f,V3.add(f,V3.mul(2.4/V3.len(n),n)),col,l)});
     if(!h('q-image')){const m=meet();if(m){const u=V3.unit(m.u);B.rod(V3.add(m.P,V3.mul(-9,u)),V3.add(m.P,V3.mul(9,u)),c.green,.07)}}},
   render(){r1();r2();const n1=N(S.p1),n2=N(S.p2);if(!V3.len(n1)||!V3.len(n2)){$('#say',F.sim).innerHTML='<p>Each plane needs at least one of <i>a</i>, <i>b</i>, <i>c</i> to be non-zero.</p>';return}
     const dt=V3.dot(n1,n2),th=Math.acos(Math.min(1,Math.abs(dt)/(V3.len(n1)*V3.len(n2)))),m=meet(),pr=v=>v<0?`(${num(v)})`:num(v);
     let k=null;if(!m){const i=[0,1,2,3].find(x=>Math.abs(S.p2[x])>1e-12);k=S.p1[i]/S.p2[i];}
     const same=!m&&S.p1.every((v,i)=>Math.abs(v-k*S.p2[i])<1e-9);
     let t=`<p class="m"><i>P</i><sub>1</sub>: ${lin3(n1,S.p1[3])} = 0, ${vname('n')}<sub>1</sub> = ${triple(n1)}</p><p class="m"><i>P</i><sub>2</sub>: ${lin3(n2,S.p2[3])} = 0, ${vname('n')}<sub>2</sub> = ${triple(n2)}</p>
      <p class="m" style="margin-top:6px">cos θ = ${frac('|'+vname('n')+'<sub>1</sub> · '+vname('n')+'<sub>2</sub>|','‖'+vname('n')+'<sub>1</sub>‖ ‖'+vname('n')+'<sub>2</sub>‖')} = ${frac('|'+[0,1,2].map(i=>pr(n1[i])+'×'+pr(n2[i])).join(' + ')+'|',rootText(V3.dot(n1,n1)).split(' ≈')[0]+' × '+rootText(V3.dot(n2,n2)).split(' ≈')[0])} = ${num(Math.cos(th),4)}</p>`;
     t+=`<div class="big" style="font-size:21px">${same?'The two planes are the same plane.':!m?'The planes are parallel.':Math.abs(dt)<1e-9?'The planes are perpendicular (θ = 90°).':'The angle between the planes is '+deg(th)+'.'}</div>`;
     if(!m)t+=`<p class="m">${frac('<i>a</i><sub>1</sub>','<i>a</i><sub>2</sub>')} = ${frac('<i>b</i><sub>1</sub>','<i>b</i><sub>2</sub>')} = ${frac('<i>c</i><sub>1</sub>','<i>c</i><sub>2</sub>')} = ${num(k,3)}, so ${vname('n')}<sub>1</sub> ∥ ${vname('n')}<sub>2</sub></p>`;
     else{if(Math.abs(dt)<1e-9)t+=`<p class="m"><i>a</i><sub>1</sub><i>a</i><sub>2</sub> + <i>b</i><sub>1</sub><i>b</i><sub>2</sub> + <i>c</i><sub>1</sub><i>c</i><sub>2</sub> = 0</p>`;
       t+=`<p style="margin-top:6px"><b>Line of intersection</b></p><p class="m">Direction ${vname('n')}<sub>1</sub> × ${vname('n')}<sub>2</sub> = ${triple(m.u)}</p><p class="m">A point on it: ${triple(m.P)}</p><p class="m">${vname('r')} = ${triple(m.P)} + <i>t</i>${triple(m.u)}</p>`}
     $('#say',F.sim).innerHTML=t}});
  const wire=(id,key)=>{const box=[0,1,2,3].map(i=>$('#'+id+i,F.sim));box.forEach((e,i)=>e.oninput=()=>{const v=+e.value;if(e.value===''||!Number.isFinite(v))return;S[key][i]=Math.max(-50,Math.min(50,v));F.render()});
    return()=>box.forEach((e,i)=>{if(e!==document.activeElement)e.value=S[key][i]})};
  const r1=wire('p','p1'),r2=wire('q','p2');
  $('#rnd',F.sim).onclick=()=>{const n=rvec(3,false),k=rint(0,2);S.p1=[...n,rint(-5,5)];if(k===0){const m=[2,-1,3][rint(0,2)];S.p2=[...V3.mul(m,n),rint(-6,6)]}else if(k===1){let w;do w=rvec(3);while(Math.abs(V3.len(V3.cross(n,w)))<1e-9);const p=V3.cross(n,w);S.p2=[...p,rint(-5,5)]}else S.p2=[...rvec(3),rint(-5,5)];F.ask();F.render()};
  F.render();return()=>F.sp.stop()}});
}
