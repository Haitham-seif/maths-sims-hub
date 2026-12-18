/* Transforming shapes: translation, reflection, rotation, enlargement */
{
const SH={tri:['Triangle',[[1,1],[4,1],[1,3]]],rect:['Rectangle',[[1,1],[4,1],[4,3],[1,3]]],l:['L shape',[[1,1],[3,1],[3,2],[2,2],[2,4],[1,4]]],kite:['Kite',[[3,1],[4,3],[3,4],[2,3]]],para:['Parallelogram',[[1,1],[4,1],[5,3],[2,3]]],trap:['Trapezium',[[1,1],[5,1],[4,3],[2,3]]]};
const T={tr:'Translation',re:'Reflection',ro:'Rotation',en:'Enlargement'},LN={x:'x-axis',y:'y-axis',d:'y = x',e:'y = −x',v:'x = a number',h:'y = a number'},MF='italic 500 21px "STIX Two Text",serif';
SIMS.push({id:'transforming-shapes',title:'Transforming shapes',topic:'Geometry',
 about:'Translate, reflect, rotate or enlarge a shape on a grid, and watch it move.',
 words:'shape transformation translate translation vector reflect reflection mirror line rotate rotation centre angle clockwise enlarge enlargement scale factor negative congruent similar triangle coordinates symmetry',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M0 150H340M170 0V190" stroke="var(--soft)" stroke-width="2"/><path d="M200 130H290V70Z" fill="var(--blue)"/><path d="M150 120V30H90Z" fill="var(--red)"/><path d="M262 60A100 100 0 0 0 166 22M166 22l12 -8M166 22l13 9" fill="none" stroke="var(--ink)" stroke-width="3"/><circle cx="170" cy="150" r="7" fill="var(--ink)"/></svg>`,
 open(root){
  const S={sh:'tri',pts:[],ty:'ro',vx:-5,vy:2,line:'y',at:-1,ang:90,cw:false,c:[0,0],k:2,t:1};let raf=0;
  const sim=simFrame(root,{title:'Transforming shapes',ask:['Hide the image','Hide the description'],key:'Blue: the object. Red: the image. Drag a corner to change the shape, or drag its middle to move it. For rotation and enlargement, drag the black centre point.',
   controls:`<div class="words"><h2>Transformation</h2><div class="two" id="ty">${Object.entries(T).map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('')}</div></div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words" id="say" aria-live="polite"></div></div>
   <div class="rows words"><div data-on="tr" class="rows">${slider('vx','Right (+) or left (−)')}${slider('vy','Up (+) or down (−)')}</div>
   <div data-on="re" class="rows"><div><label for="line">Mirror line</label><select id="line">${Object.entries(LN).map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select></div><div id="atbox">${slider('at','The number')}</div></div>
   <div data-on="ro" class="rows">${slider('ang','Angle')}<div class="seg" id="dir"><button data-c="1">Clockwise</button><button data-c="">Anticlockwise</button></div></div>
   <div data-on="en">${slider('k','Scale factor')}</div>
   <div data-on="ro en"><div class="two"><label for="cx">Centre, <i>x</i><input type="number" id="cx" step="1"></label><label for="cy">Centre, <i>y</i><input type="number" id="cy" step="1"></label></div></div></div>
   <div class="ans words"><h2>Watch it move</h2><div class="two"><button id="play" class="main-btn">Play</button><input type="range" id="t" min="0" max="1" step="0.01" aria-label="Move the shape slowly"></div></div>
   <div><label for="sh">Shape</label><select id="sh">${Object.entries(SH).map(([k,s])=>`<option value="${k}">${s[0]}</option>`).join('')}</select><table style="margin-top:8px"><thead><tr><th></th><th><i>x</i></th><th><i>y</i></th><th>Image</th></tr></thead><tbody id="tb"></tbody></table></div>
   <div class="seg"><button id="next">Use the image as the new object</button><button id="zero">Start again</button></div>`});
  const plane=new Plane($('#board',sim),{w:20,h:16,equal:true}),nm=i=>'ABCDEFGH'[i];
  const mirror=([x,y])=>({x:[x,-y],y:[-x,y],d:[y,x],e:[-y,-x],v:[2*S.at-x,y],h:[x,2*S.at-y]})[S.line];
  const map=([x,y],t=1)=>{const[p,q]=S.c;if(S.ty==='tr')return[x+S.vx*t,y+S.vy*t];if(S.ty==='re'){const m=mirror([x,y]);return[x+(m[0]-x)*t,y+(m[1]-y)*t]}
    if(S.ty==='en'){const k=1+(S.k-1)*t;return[p+k*(x-p),q+k*(y-q)]}const r=(S.cw?-1:1)*S.ang*Math.PI/180*t,c=Math.cos(r),s=Math.sin(r);return[p+c*(x-p)-s*(y-q),q+s*(x-p)+c*(y-q)]};
  const ch=(k,v)=>{stop();S[k]=v;S.t=1;render()},int=v=>num(v);
  const sl=[['vx',-10,10,1,int],['vy',-10,10,1,int],['at',-8,8,1,int],['ang',0,360,15,v=>num(v)+'°']].map(([id,min,max,step,show])=>wireSlider(sim,id,{min,max,step,show,get:()=>S[id],set:v=>ch(id,v)}));
  sl.push(wireSlider(sim,'k',{min:-4,max:4,step:.5,skip0:1,get:()=>S.k,set:v=>ch('k',v),show:v=>ratio(v*2,2)}));
  const start=()=>{stop();S.pts=SH[S.sh][1].map(p=>[...p]);S.t=1;table();render()};
  function table(){$('#tb',sim).innerHTML=S.pts.map((p,i)=>`<tr><td>${nm(i)}</td><td><input type="number" step="1" data-i="${i}" data-j="0" aria-label="${nm(i)}, x"></td><td><input type="number" step="1" data-i="${i}" data-j="1" aria-label="${nm(i)}, y"></td><td><span class="ans" id="im${i}"></span></td></tr>`).join('')}
  function say(){const c=pt(...S.c);let a,b='The image is the same size and shape: <b>congruent</b>.';
    if(S.ty==='tr')a=S.vx||S.vy?`Translation by the vector <span class="vec"><span>${num(S.vx)}</span><span>${num(S.vy)}</span></span>`:'';
    if(S.ty==='re')a=`Reflection in the ${S.line==='x'||S.line==='y'?`<i>${S.line}</i>-axis`:`line <span class="m">${S.line==='v'?'x = '+num(S.at):S.line==='h'?'y = '+num(S.at):LN[S.line]}</span>`}`;
    if(S.ty==='ro')a=S.ang%360?`Rotation of ${S.ang}°${S.ang===180?'':S.cw?' clockwise':' anticlockwise'}, centre <span class="m">${c}</span>`:'';
    if(S.ty==='en'){a=S.k===1?'':`Enlargement, scale factor ${ratio(S.k*2,2)}, centre <span class="m">${c}</span>`;const s=Math.abs(S.k);if(s!==1)b=`The image is <b>similar</b>. Lengths are multiplied by ${ratio(s*2,2)} and the area by ${ratio(s*s*4,4)}.`}
    $('#say',sim).innerHTML=a?`<p style="font-size:19px;font-weight:500;line-height:1.35">${a}</p><p style="margin-top:6px">${b}</p>`:'<p>The shape does not move.</p>'}
  function render(){sl.forEach(r=>r());$$('#ty button',sim).forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===S.ty));$$('[data-on]',sim).forEach(d=>d.hidden=!d.dataset.on.split(' ').includes(S.ty));
    $$('#dir button',sim).forEach(b=>b.setAttribute('aria-pressed',!!b.dataset.c===S.cw));$('#line',sim).value=S.line;$('#atbox',sim).hidden=!'vh'.includes(S.line);$('#sh',sim).value=S.sh;$('#t',sim).value=S.t;
    for(const[id,j]of[['cx',0],['cy',1]]){const e=$('#'+id,sim);if(e!==document.activeElement)e.value=S.c[j]}
    $$('#tb input',sim).forEach(e=>{if(e!==document.activeElement)e.value=+S.pts[e.dataset.i][e.dataset.j].toFixed(2)});S.pts.forEach((p,i)=>$('#im'+i,sim).textContent=pt(...map(p)));say();plane.paint()}
  const poly=(p,pts,c,al)=>{const g=p.g;g.beginPath();pts.forEach(q=>g.lineTo(p.px(q[0]),p.py(q[1])));g.closePath();g.globalAlpha=al;g.fillStyle=c;g.fill();g.globalAlpha=1;g.strokeStyle=c;g.lineWidth=3;g.lineJoin='round';g.stroke()};
  const names=(p,pts,c,s)=>{const mx=pts.reduce((a,q)=>a+q[0],0)/pts.length,my=pts.reduce((a,q)=>a+q[1],0)/pts.length;pts.forEach((q,i)=>{const dx=q[0]-mx,dy=q[1]-my,d=Math.hypot(dx,dy)||1;p.text(nm(i)+s,p.px(q[0])+dx/d*19,p.py(q[1])-dy/d*19+7,c,'center',MF)})};
  plane.draw=p=>{const c=p.c,g=p.g,hi=sim.classList.contains('q-image'),hw=sim.classList.contains('q-words'),im=S.pts.map(q=>map(q,S.t)),full=S.pts.map(q=>map(q)),P=q=>[p.px(q[0]),p.py(q[1])];
    if(!hw){if(S.ty==='re'){const M=500,e={x:[[-M,0],[M,0]],y:[[0,-M],[0,M]],d:[[-M,-M],[M,M]],e:[[-M,M],[M,-M]],v:[[S.at,-M],[S.at,M]],h:[[-M,S.at],[M,S.at]]}[S.line];p.line(P(e[0]),P(e[1]),c.yellow,7);p.line(P(e[0]),P(e[1]),c.ink,2,[10,6])}
      if(!hi){if(S.ty==='en')S.pts.forEach((q,i)=>{const f=full[i],far=S.k>=1?f:q;p.line(S.k<0?P(q):P(S.c),S.k<0?P(f):P(far),c.soft,1.3,[5,5])});
       if(S.ty==='tr'||S.ty==='re')S.pts.forEach((q,i)=>p.line(P(q),P(full[i]),c.soft,1.3,[5,5]));
       if(S.ty==='ro'&&S.ang){const q=S.pts[0],[x,y]=P(S.c),r=Math.hypot(P(q)[0]-x,P(q)[1]-y),a=Math.atan2(P(q)[1]-y,P(q)[0]-x),w=(S.cw?1:-1)*S.ang*Math.PI/180*S.t;p.line([x,y],P(q),c.soft,1.3,[5,5]);p.line([x,y],P(im[0]),c.soft,1.3,[5,5]);g.strokeStyle=c.ink;g.lineWidth=2;g.beginPath();g.arc(x,y,r,a,a+w,!S.cw);g.stroke()}}}
    poly(p,S.pts,c.blue,.28);if(!hi)poly(p,im,c.red,.32);names(p,S.pts,c.blue,'');if(!hi)names(p,im,c.red,'′');S.pts.forEach(q=>p.dot(...q,c.blue,6));
    if(!hw&&(S.ty==='ro'||S.ty==='en')){p.dot(...S.c,c.ink,8);p.text('Centre',p.px(S.c[0])-12,p.py(S.c[1])+36,c.ink,'center','500 15px Lexend,sans-serif')}};
  const inside=(x,y)=>{let r=false;for(let i=0,j=S.pts.length-1;i<S.pts.length;j=i++){const[a,b]=S.pts[i],[c,d]=S.pts[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)r=!r}return r};
  plane.grab=(x,y,r)=>{const near=q=>Math.hypot(plane.px(q[0])-x,plane.py(q[1])-y)<r,R=Math.round;
    if((S.ty==='ro'||S.ty==='en')&&!sim.classList.contains('q-words')&&near(S.c))return(X,Y)=>ch('c',[R(X),R(Y)]);
    const i=S.pts.findIndex(near);if(i>=0)return(X,Y)=>{S.pts[i]=[R(X),R(Y)];ch('t',1)};
    const X0=plane.ux(x),Y0=plane.uy(y);if(inside(X0,Y0)){const o=S.pts.map(p=>[...p]);return(X,Y)=>{S.pts=o.map(p=>[p[0]+R(X-X0),p[1]+R(Y-Y0)]);ch('t',1)}}return null};
  const mode=wireFrame(sim,plane,()=>plane.paint());
  function stop(){cancelAnimationFrame(raf);raf=0}
  $('#play',sim).onclick=()=>{stop();const t0=performance.now(),go=n=>{const t=Math.min(1,Math.max(0,(n-t0)/1800));S.t=t<.5?2*t*t:1-2*(1-t)**2;$('#t',sim).value=S.t;plane.paint();if(t<1)raf=requestAnimationFrame(go)};raf=requestAnimationFrame(go)};
  $('#t',sim).oninput=e=>{stop();S.t=+e.target.value;plane.paint()};
  $$('#ty button',sim).forEach(b=>b.onclick=()=>ch('ty',b.dataset.k));$$('#dir button',sim).forEach(b=>b.onclick=()=>ch('cw',!!b.dataset.c));
  $('#line',sim).onchange=e=>ch('line',e.target.value);$('#sh',sim).onchange=e=>{S.sh=e.target.value;start()};
  const val=e=>e.value===''||!Number.isFinite(+e.value)?null:Math.max(-100,Math.min(100,+e.value));
  for(const[id,j]of[['cx',0],['cy',1]])$('#'+id,sim).oninput=e=>{const v=val(e.target);if(v!==null){const c=[...S.c];c[j]=v;ch('c',c)}};
  $('#tb',sim).oninput=e=>{const v=val(e.target);if(v!==null){S.pts[e.target.dataset.i][e.target.dataset.j]=v;ch('t',1)}};
  $('#next',sim).onclick=()=>{S.pts=S.pts.map(p=>map(p).map(v=>+v.toFixed(6)));ch('t',1)};
  $('#zero',sim).onclick=()=>{Object.assign(S,{c:[0,0],vx:-5,vy:2,ang:90,cw:false,k:2,line:'y',at:-1});start()};
  $('#rnd',sim).onclick=()=>{const pick=a=>a[Math.floor(Math.random()*a.length)];stop();S.sh=pick(Object.keys(SH));S.pts=SH[S.sh][1].map(p=>[...p]);table();
    Object.assign(S,{t:1,ty:pick(Object.keys(T)),vx:pick([-8,-7,-6,-5,-3,2,3]),vy:pick([-7,-6,-5,-4,1,2]),line:pick(Object.keys(LN)),at:pick([-2,-1,1]),ang:pick([90,180,270]),cw:pick([true,false]),c:pick([[0,0],[1,0],[0,1],[-1,-1],[0,-1]]),k:pick([2,-1,-2,.5,-.5])});if(!sim.matches('.q-image,.q-words'))mode('q-words');render()};
  start();return()=>{stop();plane.stop()}}});
}
