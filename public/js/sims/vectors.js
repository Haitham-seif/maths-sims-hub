/* Vectors: add, subtract and multiply vectors by dragging arrows on a grid. */
{
const OPS={add:'a + b',sub:'a − b',mul:'k a',comb:'k a + m b'},VF='italic bold 22px "STIX Two Text",serif';
SIMS.push({id:'vectors',title:'Vectors',topic:'Geometry',
 about:'Drag two vectors on a grid, then add, subtract or multiply them and see the result.',
 words:'vector vectors column vector add addition subtract subtraction scalar multiple multiply resultant magnitude direction parallelogram triangle law displacement',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M40 160L200 120" stroke="var(--blue)" stroke-width="5"/><path d="M200 120L250 30" stroke="var(--blue)" stroke-width="5" stroke-dasharray="10 7"/><path d="M40 160L250 30" stroke="var(--red)" stroke-width="6"/><path d="M250 30l-20 4 12 12z" fill="var(--red)"/><path d="M200 120l-18-3 6 14z" fill="var(--blue)"/></svg>`,
 open(root){
  const S={a:[4,1],b:[1,3],op:'add',k:2,m:1};
  const sim=simFrame(root,{title:'Vectors',ask:['Hide the result','Hide the working'],key:'Blue: vectors a and b. Red: the result. Drag the tip of a or b to change it.',
   controls:`<div><h2>Show</h2><div class="two" id="ops">${Object.entries(OPS).map(([k,n])=>`<button data-o="${k}" class="m" style="font-size:18px">${n.replace(/([ab])/g,'<b><i>$1</i></b>')}</button>`).join('')}</div></div>
   <div class="rows" id="kbox">${slider('k','<i>k</i>')}<div id="mbox">${slider('m','<i>m</i>')}</div></div>
   <div class="two"><label>Vector <b><i>a</i></b><span class="two" style="gap:6px;margin-top:4px"><input type="number" id="ax" step="1" aria-label="a, across"><input type="number" id="ay" step="1" aria-label="a, up"></span></label>
   <label>Vector <b><i>b</i></b><span class="two" style="gap:6px;margin-top:4px"><input type="number" id="bx" step="1" aria-label="b, across"><input type="number" id="by" step="1" aria-label="b, up"></span></label></div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words" id="say" aria-live="polite"></div></div>`});
  const plane=new Plane($('#board',sim),{w:22,h:16,cy:2,equal:true});
  const V=(x,y)=>`<span class="vec"><span>${num(x)}</span><span>${num(y)}</span></span>`,B=s=>`<b><i>${s}</i></b>`;
  const res=()=>{const[a1,a2]=S.a,[b1,b2]=S.b;return S.op==='add'?[a1+b1,a2+b2]:S.op==='sub'?[a1-b1,a2-b2]:S.op==='mul'?[S.k*a1,S.k*a2]:[S.k*a1+S.m*b1,S.k*a2+S.m*b2]};
  const sl=[wireSlider(sim,'k',{min:-3,max:3,step:.5,get:()=>S.k,set:v=>{S.k=v;render()},show:v=>num(v)}),wireSlider(sim,'m',{min:-3,max:3,step:.5,get:()=>S.m,set:v=>{S.m=v;render()},show:v=>num(v)})];
  function say(){const[a1,a2]=S.a,[b1,b2]=S.b,[r1,r2]=res(),mag=Math.hypot(r1,r2),ang=Math.atan2(r2,r1)*180/Math.PI,k=num(S.k),m=num(S.m);
    const work=S.op==='add'?`${B('a')} + ${B('b')} = ${V(a1,a2)} + ${V(b1,b2)} = ${V(r1,r2)}`:S.op==='sub'?`${B('a')} − ${B('b')} = ${V(a1,a2)} − ${V(b1,b2)} = ${V(r1,r2)}`
      :S.op==='mul'?`${k}${B('a')} = ${k} × ${V(a1,a2)} = ${V(r1,r2)}`:`${k}${B('a')} + ${m}${B('b')} = ${V(S.k*a1,S.k*a2)} + ${V(S.m*b1,S.m*b2)} = ${V(r1,r2)}`;
    const sq=r1*r1+r2*r2,root=Number.isInteger(Math.sqrt(sq))?'':` = √${num(sq)}`;
    $('#say',sim).innerHTML=`<div class="sub" style="line-height:2.4">${work}</div><p style="margin-top:6px">Length (magnitude): <span class="m">|<b><i>r</i></b>| = √(${r1<0?`(${num(r1)})`:num(r1)}² + ${r2<0?`(${num(r2)})`:num(r2)}²)${root} ≈ ${num(mag,3)}</span></p>
     <p>${mag?`Direction: ${num(ang,1)}° from the positive <i>x</i>-axis`:'The result is the zero vector.'}</p>${S.op==='mul'&&S.k<0?'<p>A negative <i>k</i> turns the vector round to point the opposite way.</p>':''}${S.op==='sub'?`<p>Subtracting ${B('b')} is the same as adding −${B('b')}.</p>`:''}`}
  function render(){sl.forEach(f=>f());$$('#ops button',sim).forEach(b=>b.setAttribute('aria-pressed',b.dataset.o===S.op));$('#kbox',sim).hidden=!['mul','comb'].includes(S.op);$('#mbox',sim).hidden=S.op!=='comb';
    for(const[id,v]of[['ax',S.a[0]],['ay',S.a[1]],['bx',S.b[0]],['by',S.b[1]]]){const e=$('#'+id,sim);if(e!==document.activeElement)e.value=v}say();plane.paint()}
  function arrow(p,from,to,col,w=4,dash=[],name){const[x0,y0]=[p.px(from[0]),p.py(from[1])],[x1,y1]=[p.px(to[0]),p.py(to[1])],L=Math.hypot(x1-x0,y1-y0);if(L<2)return;
    const ux=(x1-x0)/L,uy=(y1-y0)/L,h=Math.min(18,L*.45),g=p.g;p.line([x0,y0],[x1-ux*h*.8,y1-uy*h*.8],col,w,dash);
    g.beginPath();g.moveTo(x1,y1);g.lineTo(x1-ux*h-uy*h*.5,y1-uy*h+ux*h*.5);g.lineTo(x1-ux*h+uy*h*.5,y1-uy*h-ux*h*.5);g.closePath();g.fillStyle=col;g.fill();
    if(name)p.text(name,(x0+x1)/2-uy*16,(y0+y1)/2+ux*16+7,col,'center',VF)}
  plane.draw=p=>{const c=p.c,O=[0,0],a=S.a,b=S.b,r=res(),hi=sim.classList.contains('q-image'),add=(u,v)=>[u[0]+v[0],u[1]+v[1]],sc=(k,u)=>[k*u[0],k*u[1]];
    if(!hi){if(S.op==='add'){arrow(p,a,add(a,b),c.blue,3,[8,6],'b');arrow(p,b,add(a,b),c.soft,1.5,[5,5])}
      if(S.op==='sub'){arrow(p,a,add(a,sc(-1,b)),c.blue,3,[8,6],'−b')}
      if(S.op==='comb'){arrow(p,O,sc(S.k,a),c.soft,2,[6,5]);arrow(p,sc(S.k,a),r,c.soft,2,[6,5])}
      arrow(p,O,r,c.red,5,[],'r')}
    arrow(p,O,a,c.blue,4,[],'a');arrow(p,O,b,c.blue,4,[],'b');p.dot(...a,c.blue,7);p.dot(...b,c.blue,7);p.dot(0,0,c.ink,5)};
  plane.grab=(x,y,r)=>{for(const k of['a','b']){const v=S[k];if(Math.hypot(plane.px(v[0])-x,plane.py(v[1])-y)<r)return(X,Y)=>{S[k]=[Math.round(X),Math.round(Y)];render()}}return null};
  const mode=wireFrame(sim,plane,()=>plane.paint());
  $$('#ops button',sim).forEach(b=>b.onclick=()=>{S.op=b.dataset.o;render()});
  for(const[id,k,j]of[['ax','a',0],['ay','a',1],['bx','b',0],['by','b',1]])$('#'+id,sim).oninput=e=>{const v=+e.target.value;if(e.target.value!==''&&Number.isFinite(v)){S[k][j]=Math.max(-50,Math.min(50,v));render()}};
  $('#rnd',sim).onclick=()=>{const R=()=>Math.floor(Math.random()*11)-5,p=a=>a[Math.floor(Math.random()*a.length)];S.a=[R(),R()||2];S.b=[R()||1,R()];S.op=p(Object.keys(OPS));S.k=p([-2,-1,2,3,.5]);S.m=p([-1,1,2]);if(!sim.matches('.q-image,.q-words'))mode('q-words');render()};
  render();return()=>plane.stop()}});
}
