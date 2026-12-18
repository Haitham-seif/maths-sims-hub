/* Volume of revolution: turn a curve about the x-axis or y-axis and watch the solid fill in. */
{
const SUP={'²':'²'},R=Math.PI;
/* f: rule, t: how the curve is written, i: what is squared inside the integral, lim: starting limits */
const CURVES={
 x:[['y = x²',x=>x*x,'x⁴',['0','2']],['y = √x',x=>Math.sqrt(x),'x',['0','4']],['y = x (a cone)',x=>x,'x²',['0','3']],['y = 2 (a cylinder)',()=>2,'4',['0','3']],
    ['y = √(9 − x²) (a sphere)',x=>Math.sqrt(9-x*x),'9 − x²',['-3','3']],['y = x² + 1',x=>x*x+1,'(x² + 1)²',['0','2']],['y = sin x',x=>Math.sin(x),'sin²x',['0','pi']],
    ['y = eˣ',x=>Math.exp(x),'e²ˣ',['0','1']],['y = 1/x',x=>1/x,'1/x²',['1','4']]],
 y:[['x = √y  (y = x²)',y=>Math.sqrt(y),'y',['0','4']],['x = y²',y=>y*y,'y⁴',['0','2']],['x = y (a cone)',y=>y,'y²',['0','3']],['x = 2 (a cylinder)',()=>2,'4',['0','3']],
    ['x = √(9 − y²) (a sphere)',y=>Math.sqrt(9-y*y),'9 − y²',['-3','3']],['x = y² + 1',y=>y*y+1,'(y² + 1)²',['0','2']],['x = 1/y',y=>1/y,'1/y²',['1','4']]]};
const readLimit=s=>{const v=readFunction(String(s)).f(0,1);if(!Number.isFinite(v))throw Error('bad');return v};
const showLimit=s=>String(s).trim().toLowerCase().replace(/pi/g,'π').replace(/-/g,'−').replace(/\s+/g,'');
let loading=null;const three=()=>window.THREE?Promise.resolve():loading||(loading=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';s.onload=ok;s.onerror=()=>{loading=null;no()};document.head.append(s)}));

SIMS.push({id:'volume-of-revolution',title:'Volume of revolution',topic:'Calculus',
 about:'Turn a curve about the x-axis or y-axis and watch the solid fill in, with its volume.',
 words:'volume of revolution solid rotate rotation revolve x-axis y-axis integration integral calculus disc discs method 3D cone sphere cylinder pi y squared dx',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M20 120H320" stroke="var(--soft)" stroke-width="2"/><path d="M60 120C60 112 280 52 280 52V188C280 188 60 128 60 120Z" fill="var(--red)" fill-opacity=".85"/><ellipse cx="280" cy="120" rx="22" ry="68" fill="var(--red)"/><ellipse cx="280" cy="120" rx="22" ry="68" fill="#fff" fill-opacity=".25"/><path d="M60 120Q170 92 280 52" fill="none" stroke="var(--blue)" stroke-width="5"/><path d="M300 92a20 34 0 0 1 0 56" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M300 148l-10-4M300 148l3-10" stroke="var(--ink)" stroke-width="3"/></svg>`,
 open(root){
  const S={ax:'x',pick:0,own:'x^2/2',a:'0',b:'2',deg:250,discs:0,cam:{d:15}};let raf=0,play=0,alive=true,lastOk=null;
  const sim=simFrame(root,{title:'Volume of revolution',ask:['Hide the solid','Hide the volume'],key:'Blue: the curve. Red: the solid it makes as it turns. Drag the picture to look from another side; use + and − to zoom.',
   controls:`<div><h2>Turn about the</h2><div class="seg" id="ax"><button data-a="x"><i>x</i>-axis</button><button data-a="y"><i>y</i>-axis</button></div></div>
   <div><label for="cv">Curve</label><select id="cv"></select><div id="ownbox" style="margin-top:8px"><label for="own" id="ownl"></label><input type="text" id="own" autocomplete="off" spellcheck="false"></div></div>
   <div class="limits"><div><label for="la" id="lal"></label><div class="step"><button data-l="a" data-d="-1" aria-label="Decrease">−</button><input type="text" id="la" autocomplete="off"><button data-l="a" data-d="1" aria-label="Increase">+</button></div></div>
   <div><label for="lb" id="lbl"></label><div class="step"><button data-l="b" data-d="-1" aria-label="Decrease">−</button><input type="text" id="lb" autocomplete="off"><button data-l="b" data-d="1" aria-label="Increase">+</button></div></div></div>
   <p class="err" id="err" role="alert"></p>
   <div class="ans"><h2>Turn the curve</h2>${slider('deg','Turned so far')}<div class="two" style="margin-top:8px"><button class="main-btn" id="play">Turn it all the way</button><button id="full0">Show the whole solid</button></div></div>
   <div class="ans"><h2>Cut it into discs</h2><div class="seg" id="dk">${[0,5,10,30].map(n=>`<button data-n="${n}">${n?n+' discs':'Off'}</button>`).join('')}</div></div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words" id="vol" aria-live="polite"></div></div>`});
  const cv=$('#board',sim);cv.insertAdjacentHTML('afterend','<p class="tip" id="tip">Loading the 3D view…</p>');
  let R3,scene,cam,group,pivot,Q=null;const startQ=()=>{const TH=T(),a=new TH.Quaternion().setFromAxisAngle(new TH.Vector3(1,0,0),.32),b=new TH.Quaternion().setFromAxisAngle(new TH.Vector3(0,1,0),.55);return a.multiply(b)};const T=()=>window.THREE;
  const cur=()=>S.pick==='own'?null:CURVES[S.ax][S.pick];
  const fn=()=>{if(S.pick!=='own')return cur()[1];const f=readFunction(S.ax==='y'?S.own.replace(/y/gi,'x'):S.own).f;return t=>f(t,1)};
  const V=S.ax==='x'?'x':'y';
  function check(){const f=fn(),a=readLimit(S.a),b=readLimit(S.b);if(!(b>a))throw Error(`The second limit must be bigger than the first.`);
    for(let i=0;i<=400;i++){const v=f(a+(b-a)*i/400);if(!Number.isFinite(v)||Math.abs(v)>60)throw Error(`The curve is not defined everywhere from ${showLimit(S.a)} to ${showLimit(S.b)}. Change the limits.`)}return{f,a,b}}
  const simpson=(g,a,b,n=2000)=>{const h=(b-a)/n;let s=g(a)+g(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*g(a+i*h);return s*h/3};
  const piForm=v=>{const k=v/R;for(let d=1;d<=60;d++){const n=Math.round(k*d);if(n&&Math.abs(n/d-k)<1e-6*Math.max(1,Math.abs(k)))return(d===1?(n===1?'':num(n)):ratio(n,d).replace(/<span class="frac"><span>(\d+)<\/span>/,'<span class="frac"><span>$1π</span>'))+(d===1?'π':'')}return null};
  /* ---------- the text ---------- */
  function text(ok){const v=S.ax==='x'?'x':'y',w=S.ax==='x'?'y':'x',L=`<span class="lim"><span>${showLimit(S.a)}</span><span>${showLimit(S.b)}</span></span>`;
    if(!ok){$('#vol',sim).innerHTML='';return}
    const vol=simpson(t=>ok.f(t)**2,ok.a,ok.b)*R,pf=piForm(vol),inner=S.pick==='own'?`(${prettyFn(S.own)})²`:cur()[2];
    let d='';if(S.discs){const n=S.discs,h=(ok.b-ok.a)/n;let s=0;for(let i=0;i<n;i++)s+=R*ok.f(ok.a+(i+.5)*h)**2*h;d=`<p style="margin-top:10px"><b>${n} discs</b>, each <span class="m">δ${v} = ${num(h,3)}</span> thick.<br>Each disc: <span class="m">π${w}² δ${v}</span>. Total of the discs ≈ <b>${num(s,3)}</b>.<br>The more discs, the closer to the exact volume.</p>`}
    $('#vol',sim).innerHTML=`<h2>Volume of the solid</h2><div class="sub"><i>V</i> = π<span class="intg">∫</span>${L}<i>${w}</i>² d<i>${v}</i></div>
     <div class="sub">&nbsp;&nbsp;&nbsp;= π<span class="intg">∫</span>${L}<span class="m">${inner.replace(/([xy])/g,'<i>$1</i>')}</span> d<i>${v}</i></div>
     <div class="big">= ${pf?pf+' ≈ ':''}${num(vol,3)}</div><p class="key">cubic units, measured after a full turn</p>${d}`}
  /* ---------- the 3D picture ---------- */
  const P=(t,r,th)=>S.ax==='x'?[t,r*Math.cos(th),r*Math.sin(th)]:[r*Math.cos(th),t,r*Math.sin(th)];
  function mesh(pos,idx,mat){const g=new (T().BufferGeometry)();g.setAttribute('position',new (T().Float32BufferAttribute)(pos,3));g.setIndex(idx);g.computeVertexNormals();return new (T().Mesh)(g,mat)}
  function label(s,col,size=.55){const c=document.createElement('canvas'),x=c.getContext('2d');c.width=128;c.height=64;x.font='500 40px Lexend, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle=col;x.fillText(s,64,32);
    const sp=new (T().Sprite)(new (T().SpriteMaterial)({map:new (T().CanvasTexture)(c),depthTest:false,transparent:true}));sp.scale.set(size*2,size,1);return sp}
  function build(){if(!scene)return;const TH=T(),c={};for(const n of['ink','soft','line','grid','panel','blue','red','yellow'])c[n]=colour(cv,'--'+n);
    R3.setClearColor(c.panel);if(group){pivot.remove(group);group.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()})}group=new TH.Group();pivot.add(group);
    const line=(pts,col,op=1)=>{const g=new TH.BufferGeometry().setFromPoints(pts.map(p=>new TH.Vector3(...p)));group.add(new TH.Line(g,new TH.LineBasicMaterial({color:col,transparent:op<1,opacity:op})))};
    for(let i=-8;i<=8;i++){line([[i,-8,0],[i,8,0]],c.grid);line([[-8,i,0],[8,i,0]],c.grid)}
    line([[-8.5,0,0],[8.5,0,0]],c.ink);line([[0,-8.5,0],[0,8.5,0]],c.ink);line([[0,0,-8],[0,0,8]],c.soft,.35);
    const xl=label('x',c.ink,.8);xl.position.set(8.9,0,0);group.add(xl);const yl=label('y',c.ink,.8);yl.position.set(0,8.9,0);group.add(yl);
    for(let i=-8;i<=8;i+=2)if(i){const a=label(num(i),c.soft);a.position.set(i,-.45,0);group.add(a);const b=label(num(i),c.soft);b.position.set(-.55,i,0);group.add(b)}
    let ok=null;try{ok=check();$('#err',sim).textContent=''}catch(e){$('#err',sim).textContent=e.message}lastOk=ok;text(ok);
    let f;try{f=fn()}catch(e){}
    if(f){const pts=[];for(let t=-8;t<=8.001;t+=.02){const v=f(t);if(Number.isFinite(v)&&Math.abs(v)<9)pts.push(P(t,v,0));else if(pts.length){if(pts.length>1)line(pts.splice(0),c.blue);else pts.length=0}}if(pts.length>1)line(pts,c.blue)}
    if(ok){const{a,b}=ok,n=160,hide=sim.classList.contains('q-image');
      const r=[];for(let i=0;i<=n;i++)r.push(f(a+(b-a)*i/n));const tt=i=>a+(b-a)*i/n;
      // thick blue curve over the limits, and the flat region
      const strip=th=>{const p=[],ix=[];for(let i=0;i<=n;i++)p.push(...P(tt(i),0,th),...P(tt(i),r[i],th));for(let i=0;i<n;i++){const k=2*i;ix.push(k,k+1,k+2,k+1,k+3,k+2)}return[p,ix]};
      const reg=new TH.MeshBasicMaterial({color:c.blue,transparent:true,opacity:.28,side:TH.DoubleSide,depthWrite:false});group.add(mesh(...strip(0),reg));
      const tube=[];for(let i=0;i<=n;i++)tube.push(new TH.Vector3(...P(tt(i),r[i],0)));group.add(new TH.Mesh(new TH.TubeGeometry(new TH.CatmullRomCurve3(tube),n,.06,8),new TH.MeshBasicMaterial({color:c.blue})));
      const phi=S.deg*R/180;
      if(!hide&&S.discs){const N=S.discs,h=(b-a)/N;for(let i=0;i<N;i++){const t=a+(i+.5)*h,rr=Math.abs(f(t));if(rr<1e-3)continue;const g=new TH.CylinderGeometry(rr,rr,h*.92,64);const m=new TH.Mesh(g,new TH.MeshLambertMaterial({color:c.yellow}));
        if(S.ax==='x'){m.rotation.z=R/2;m.position.set(t,0,0)}else m.position.set(0,t,0);group.add(m);
        const e=new TH.LineSegments(new TH.EdgesGeometry(g,30),new TH.LineBasicMaterial({color:c.ink,transparent:true,opacity:.5}));e.rotation.copy(m.rotation);e.position.copy(m.position);group.add(e)}}
      else if(!hide&&phi>0){const m=Math.max(2,Math.ceil(S.deg/3)),solid=new TH.MeshLambertMaterial({color:c.red,side:TH.DoubleSide}),face=new TH.MeshLambertMaterial({color:c.red,emissive:c.red,emissiveIntensity:.25,side:TH.DoubleSide,polygonOffset:true,polygonOffsetFactor:1});
        const p=[],ix=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)p.push(...P(tt(i),r[i],phi*j/m));
        for(let i=0;i<n;i++)for(let j=0;j<m;j++){const k=i*(m+1)+j,q=k+m+1;ix.push(k,q,k+1,k+1,q,q+1)}group.add(mesh(p,ix,solid));
        const cap=(i)=>{const pp=[...P(tt(i),0,0)],ii=[];for(let j=0;j<=m;j++){pp.push(...P(tt(i),r[i],phi*j/m));if(j)ii.push(0,j,j+1)}group.add(mesh(pp,ii,face))};cap(0);cap(n);
        if(S.deg<360){group.add(mesh(...strip(0),face));group.add(mesh(...strip(phi),face));
          const arc=[];const rr=Math.max(...r.map(Math.abs))+.7,tm=b+.4;for(let j=0;j<=40;j++)arc.push(P(S.ax==='x'?tm:tm,rr,phi*j/40));line(arc,c.ink)}}}
    paint()}
  const tgt=()=>{const m=lastOk?(lastOk.a+lastOk.b)/2:0;return S.ax==='x'?[m,0,0]:[0,m,0]};
  function paint(){if(!R3||raf)return;raf=requestAnimationFrame(()=>{raf=0;const g=tgt();group.position.set(-g[0],-g[1],-g[2]);pivot.quaternion.copy(Q);cam.position.set(0,0,S.cam.d);cam.lookAt(0,0,0);R3.render(scene,cam)})}
  function fit(){const w=cv.clientWidth,h=cv.clientHeight;if(!R3||!w)return;R3.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();paint()}
  /* ---------- controls ---------- */
  const deg=wireSlider(sim,'deg',{min:0,max:360,step:5,get:()=>S.deg,set:v=>{stop();S.deg=v;render()},show:v=>v+'°'});
  function render(){deg();$$('#ax button',sim).forEach(b=>b.setAttribute('aria-pressed',b.dataset.a===S.ax));$$('#dk button',sim).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===S.discs));
    const L=CURVES[S.ax],v=S.ax==='x'?'x':'y';$('#cv',sim).innerHTML=L.map((c,i)=>`<option value="${i}">${c[0]}</option>`).join('')+`<option value="own">Type your own</option>`;$('#cv',sim).value=S.pick;
    $('#ownbox',sim).hidden=S.pick!=='own';$('#ownl',sim).textContent=S.ax==='x'?'y = (a function of x)':'x = (a function of y)';
    $('#lal',sim).innerHTML=`From <i>${v}</i> =`;$('#lbl',sim).innerHTML=`to <i>${v}</i> =`;for(const k of'ab'){const e=$('#l'+k,sim);if(e!==document.activeElement)e.value=showLimit(S[k])}
    $('#full0',sim).disabled=S.deg===360;build()}
  function stop(){cancelAnimationFrame(play);play=0}
  $('#play',sim).onclick=()=>{stop();S.discs=0;const t0=performance.now();S.deg=0;const go=t=>{if(!alive)return;const k=Math.min(1,(t-t0)/4500);S.deg=Math.round(360*k);render();if(k<1)play=requestAnimationFrame(go)};play=requestAnimationFrame(go)};
  $('#full0',sim).onclick=()=>{stop();S.deg=360;render()};
  $$('#ax button',sim).forEach(b=>b.onclick=()=>{stop();S.ax=b.dataset.a;S.pick=0;[S.a,S.b]=CURVES[S.ax][0][3];S.own=S.ax==='x'?'x^2/2':'y^2/2';$('#own',sim)._set(`\\frac{${S.ax}^2}{2}`,S.own);render()});
  $('#cv',sim).onchange=e=>{stop();S.pick=e.target.value==='own'?'own':+e.target.value;if(S.pick!=='own')[S.a,S.b]=cur()[3];render()};
  $('#own',sim).value=S.own;mathBox($('#own',sim),'\\frac{x^2}{2}');$('#own',sim).oninput=e=>{S.own=e.target.value;render()};
  for(const k of'ab')$('#l'+k,sim).oninput=e=>{S[k]=e.target.value;render()};
  $$('.step button',sim).forEach(b=>b.onclick=()=>{let v;try{v=readLimit(S[b.dataset.l])}catch(e){v=0}S[b.dataset.l]=String(+(Math.round((v+b.dataset.d*.5)*2)/2).toFixed(2));render()});
  $$('#dk button',sim).forEach(b=>b.onclick=()=>{stop();S.discs=+b.dataset.n;if(S.discs)S.deg=360;render()});
  const view={zoom:k=>{S.cam.d=Math.min(60,Math.max(4,S.cam.d/k));paint()},home:()=>{S.cam={d:15};if(Q)Q.copy(startQ());paint()}};
  const mode=wireFrame(sim,view,()=>build());
  $('#rnd',sim).onclick=()=>{stop();const p=a=>a[Math.floor(Math.random()*a.length)];S.ax=p(['x','y']);S.pick=Math.floor(Math.random()*CURVES[S.ax].length);[S.a,S.b]=cur()[3];S.deg=360;S.discs=0;if(!sim.matches('.q-image,.q-words'))mode('q-words');render()};
  // dragging and zooming the picture
  const pts=new Map;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY])};
  cv.onpointermove=e=>{const o=pts.get(e.pointerId);if(!o)return;const p=[e.clientX,e.clientY];
    if(pts.size===2){const q=[...pts].find(([id])=>id!==e.pointerId)[1],d=a=>Math.hypot(a[0]-q[0],a[1]-q[1]);view.zoom(d(p)/(d(o)||1))}
    else if(Q){const TH=T(),k=.008,turn=(x,y,z,a)=>Q.premultiply(new TH.Quaternion().setFromAxisAngle(new TH.Vector3(x,y,z),a));turn(0,1,0,(p[0]-o[0])*k);turn(1,0,0,(p[1]-o[1])*k);Q.normalize();paint()}pts.set(e.pointerId,p)};
  cv.onpointerup=cv.onpointercancel=e=>pts.delete(e.pointerId);
  cv.addEventListener('wheel',e=>{e.preventDefault();view.zoom(Math.exp(-e.deltaY*.0012))},{passive:false});
  const ro=new ResizeObserver(fit),mo=new MutationObserver(()=>build()),mq=matchMedia('(prefers-color-scheme:dark)'),onmq=()=>build();
  render();
  three().then(()=>{if(!alive)return;const TH=T();R3=new TH.WebGLRenderer({canvas:cv,antialias:true});R3.setPixelRatio(Math.min(2,devicePixelRatio||1));
    scene=new TH.Scene();pivot=new TH.Group();scene.add(pivot);Q=startQ();cam=new TH.PerspectiveCamera(40,1,.1,500);scene.add(new TH.AmbientLight(0xffffff,.55));const dl=new TH.DirectionalLight(0xffffff,.75);dl.position.set(6,10,12);scene.add(dl);const d2=new TH.DirectionalLight(0xffffff,.3);d2.position.set(-8,-4,-6);scene.add(d2);
    $('#tip',sim).textContent='Drag to look around';ro.observe(cv);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});mq.addEventListener('change',onmq);fit();build()},
   ()=>{$('#tip',sim).textContent='The 3D view could not load. Check the internet connection and open this page again.'});
  return()=>{alive=false;stop();cancelAnimationFrame(raf);ro.disconnect();mo.disconnect();mq.removeEventListener('change',onmq);if(R3){R3.dispose();R3.forceContextLoss?.()}}}});
}
