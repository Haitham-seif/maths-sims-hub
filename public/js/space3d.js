/* Shared 3D board for the space geometry simulators.
   Axes follow the textbooks: x comes towards you, y goes to the right, z goes up. */
let threeLoad=null;
const loadThree=()=>window.THREE?Promise.resolve():threeLoad||(threeLoad=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';s.onload=ok;s.onerror=()=>{threeLoad=null;no()};document.head.append(s)}));

/* small vector maths on [x,y,z] arrays */
const V3={add:(a,b)=>a.map((v,i)=>v+b[i]),sub:(a,b)=>a.map((v,i)=>v-b[i]),mul:(k,a)=>a.map(v=>k*v),dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
  cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len:a=>Math.hypot(...a),unit:a=>{const l=Math.hypot(...a);return l?a.map(v=>v/l):[0,0,0]}};
/* writing numbers and roots the way students write them */
const rootText=n=>{n=+n.toFixed(9);if(n<0)return'—';const r=Math.sqrt(n);if(Math.abs(r-Math.round(r))<1e-9)return num(Math.round(r));if(Math.abs(n-Math.round(n))<1e-9){let k=1,m=Math.round(n);for(let f=2;f*f<=m;f++)while(m%(f*f)===0){m/=f*f;k*=f}return`${k>1?k:''}√${m} ≈ ${num(r,3)}`}return num(r,3)};
const triple=v=>`(${v.map(x=>num(x,3)).join(', ')})`;
const vname=s=>`<i>${s}</i>⃗`;
/* three number boxes for a point or vector */
const v3in=(id,label)=>`<div class="v3"><label class="m" for="${id}x">${label} = (</label><input type="number" step="1" id="${id}x" aria-label="${label.replace(/<[^>]+>/g,'')} x"><input type="number" step="1" id="${id}y" aria-label="y"><input type="number" step="1" id="${id}z" aria-label="z"><span class="m">)</span></div>`;
function wireV3(sim,id,get,set){const box=['x','y','z'].map(k=>$('#'+id+k,sim));
  box.forEach((e,i)=>e.oninput=()=>{const v=+e.value;if(e.value===''||!Number.isFinite(v))return;const a=[...get()];a[i]=Math.max(-20,Math.min(20,v));set(a)});
  return()=>{const a=get();box.forEach((e,i)=>{if(e!==document.activeElement)e.value=+a[i].toFixed(3)})}}

/* The 3D board. build(B) is called to draw everything again whenever something changes. */
function space3d(sim,cv,build){
  let R=null,scene,cam,pivot,group,Q,raf=0,alive=true,d=24;const T=()=>window.THREE,P=p=>new (T().Vector3)(p[1],p[2],p[0]);
  cv.insertAdjacentHTML('afterend','<p class="tip" id="tip">Loading the 3D view…</p>');
  const startQ=()=>{const TH=T();return new TH.Quaternion().setFromAxisAngle(new TH.Vector3(1,0,0),.38).multiply(new TH.Quaternion().setFromAxisAngle(new TH.Vector3(0,1,0),-.62))};
  const B={c:{},
    mat:(col,op=1)=>new (T().MeshLambertMaterial)({color:col,transparent:op<1,opacity:op,side:T().DoubleSide,depthWrite:op>=.95}),
    line(a,b,col,o={}){const TH=T(),g=new TH.BufferGeometry().setFromPoints([P(a),P(b)]);const m=o.dash?new TH.LineDashedMaterial({color:col,dashSize:.25,gapSize:.18,transparent:true,opacity:o.op??.9}):new TH.LineBasicMaterial({color:col,transparent:(o.op??1)<1,opacity:o.op??1});const l=new TH.Line(g,m);if(o.dash)l.computeLineDistances();group.add(l);return l},
    rod(a,b,col,r=.05){const TH=T(),A=P(a),D=P(b).sub(A),L=D.length();if(L<1e-6)return;const m=new TH.Mesh(new TH.CylinderGeometry(r,r,L,14),new TH.MeshBasicMaterial({color:col}));m.position.copy(A).addScaledVector(D,.5);m.quaternion.setFromUnitVectors(new TH.Vector3(0,1,0),D.normalize());group.add(m)},
    arrow(a,b,col,label,r=.07){const TH=T(),A=P(a),D=P(b).sub(A),L=D.length();if(L<1e-6)return;const h=Math.min(.55,L*.4),u=D.clone().normalize(),q=new TH.Quaternion().setFromUnitVectors(new TH.Vector3(0,1,0),u);
      const s=new TH.Mesh(new TH.CylinderGeometry(r,r,L-h,16),new TH.MeshLambertMaterial({color:col}));s.position.copy(A).addScaledVector(u,(L-h)/2);s.quaternion.copy(q);group.add(s);
      const c=new TH.Mesh(new TH.ConeGeometry(r*3,h,20),new TH.MeshLambertMaterial({color:col}));c.position.copy(A).addScaledVector(u,L-h/2);c.quaternion.copy(q);group.add(c);
      if(label)B.text(label,V3.add(a,V3.mul(.55,V3.sub(b,a))).map((v,i)=>v+[.25,.25,.35][i]),col,.62,true)},
    point(p,col,label,r=.16){const TH=T(),m=new TH.Mesh(new TH.SphereGeometry(r,20,14),new TH.MeshLambertMaterial({color:col}));m.position.copy(P(p));group.add(m);if(label)B.text(label,[p[0],p[1]+.35,p[2]+.4],col,.58)},
    text(s,p,col,size=.5,math){const c=document.createElement('canvas'),x=c.getContext('2d'),f=(math?'italic 500 ':'500 ')+'44px '+(math?'"STIX Two Text", Georgia, serif':'Lexend, sans-serif');x.font=f;const w=Math.ceil(x.measureText(s).width)+24;c.width=w;c.height=64;
      x.font=f;x.textBaseline='middle';x.lineWidth=7;x.lineJoin='round';x.strokeStyle=B.c.panel;x.strokeText(s,12,32);x.fillStyle=col;x.fillText(s,12,32);
      const TH=T(),sp=new TH.Sprite(new TH.SpriteMaterial({map:new TH.CanvasTexture(c),depthTest:false,transparent:true}));sp.scale.set(size*w/64,size,1);sp.renderOrder=9;sp.position.copy(P(p));group.add(sp)},
    poly(pts,col,op=.3){const TH=T(),g=new TH.BufferGeometry(),a=[];for(let i=1;i<pts.length-1;i++)a.push(...[pts[0],pts[i],pts[i+1]].flatMap(p=>{const v=P(p);return[v.x,v.y,v.z]}));g.setAttribute('position',new TH.Float32BufferAttribute(a,3));g.computeVertexNormals();const m=new TH.Mesh(g,B.mat(col,op));group.add(m);return m},
    /* a square piece of plane through point c with normal n */
    plane(n,c,col,size=6,op=.28){const u=V3.unit(Math.abs(n[0])<.9*V3.len(n)?V3.cross(n,[1,0,0]):V3.cross(n,[0,1,0])),v=V3.unit(V3.cross(n,u)),k=(a,b)=>V3.add(c,V3.add(V3.mul(a*size,u),V3.mul(b*size,v)));
      const pts=[k(-1,-1),k(1,-1),k(1,1),k(-1,1)];B.poly(pts,col,op);for(let i=0;i<4;i++)B.line(pts[i],pts[(i+1)%4],col,{op:.8})},
    /* an arc of radius r at centre o from direction a towards direction b */
    arc(o,a,b,r,col){const u=V3.unit(a),w=V3.unit(b),ang=Math.acos(Math.max(-1,Math.min(1,V3.dot(u,w))));if(ang<1e-3)return;const perp=V3.unit(V3.sub(w,V3.mul(V3.dot(w,u),u))),pts=[];
      for(let i=0;i<=30;i++){const t=ang*i/30;pts.push(V3.add(o,V3.mul(r,V3.add(V3.mul(Math.cos(t),u),V3.mul(Math.sin(t),perp)))))}
      for(let i=0;i<30;i++)B.line(pts[i],pts[i+1],col);return pts[15]},
    box(a,col){const[x,y,z]=a,c=[[0,0,0],[x,0,0],[0,y,0],[0,0,z],[x,y,0],[x,0,z],[0,y,z],[x,y,z]],e=[[0,1],[0,2],[0,3],[1,4],[1,5],[2,4],[2,6],[3,5],[3,6],[4,7],[5,7],[6,7]];e.forEach(([i,j])=>B.line(c[i],c[j],col,{dash:true,op:.7}))}};
  function axes(){const c=B.c,L=8;
    for(let i=-6;i<=6;i++){B.line([i,-6,0],[i,6,0],c.grid,{op:.6});B.line([-6,i,0],[6,i,0],c.grid,{op:.6})}
    [[[1,0,0],'x'],[[0,1,0],'y'],[[0,0,1],'z']].forEach(([u,n])=>{B.line(V3.mul(-L,u),V3.mul(L,u),c.ink,{op:.85});B.arrow(V3.mul(L-.6,u),V3.mul(L+.3,u),c.ink,null,.03);B.text(n,V3.mul(L+.8,u),c.ink,.7,true);B.text(n+'′',V3.mul(-L-.6,u),c.soft,.55,true);
      for(let k=-6;k<=6;k++)if(k&&k%2===0)B.text(num(k),V3.add(V3.mul(k,u),n==='z'?[0,-.5,0]:[0,0,-.45]),c.soft,.4)});
    B.text('O',[.3,-.35,-.35],c.soft,.45,true)}
  function draw(){if(!R)return;const TH=T();for(const n of['ink','soft','line','grid','panel','blue','red','yellow'])B.c[n]=colour(cv,'--'+n);B.c.green='#16a34a';B.c.purple='#9333ea';
    R.setClearColor(B.c.panel);if(group){pivot.remove(group);group.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()})}group=new TH.Group();pivot.add(group);axes();build(B);paint()}
  function paint(){if(!R||raf)return;raf=requestAnimationFrame(()=>{raf=0;pivot.quaternion.copy(Q);cam.position.set(0,0,d);cam.lookAt(0,0,0);R.render(scene,cam)})}
  function fit(){const w=cv.clientWidth,h=cv.clientHeight;if(!R||!w)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();paint()}
  const view={zoom:k=>{d=Math.min(80,Math.max(6,d/k));paint()},home:()=>{d=24;if(Q)Q.copy(startQ());paint()}};
  const pts=new Map;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY])};
  cv.onpointermove=e=>{const o=pts.get(e.pointerId);if(!o||!Q)return;const p=[e.clientX,e.clientY];
    if(pts.size===2){const q=[...pts].find(([id])=>id!==e.pointerId)[1],D=a=>Math.hypot(a[0]-q[0],a[1]-q[1]);view.zoom(D(p)/(D(o)||1))}
    else{const TH=T(),turn=(x,y,z,a)=>Q.premultiply(new TH.Quaternion().setFromAxisAngle(new TH.Vector3(x,y,z),a));turn(0,1,0,(p[0]-o[0])*.008);turn(1,0,0,(p[1]-o[1])*.008);Q.normalize();paint()}pts.set(e.pointerId,p)};
  cv.onpointerup=cv.onpointercancel=e=>pts.delete(e.pointerId);
  cv.addEventListener('wheel',e=>{e.preventDefault();view.zoom(Math.exp(-e.deltaY*.0012))},{passive:false});
  const ro=new ResizeObserver(fit),mo=new MutationObserver(draw),mq=matchMedia('(prefers-color-scheme:dark)');
  loadThree().then(()=>{if(!alive)return;const TH=T();R=new TH.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));
    scene=new TH.Scene();cam=new TH.PerspectiveCamera(38,1,.1,500);scene.add(new TH.AmbientLight(0xffffff,.6));const l1=new TH.DirectionalLight(0xffffff,.7);l1.position.set(5,9,12);scene.add(l1);const l2=new TH.DirectionalLight(0xffffff,.3);l2.position.set(-8,-4,-6);scene.add(l2);
    pivot=new TH.Group();scene.add(pivot);Q=startQ();$('#tip',sim).textContent='Drag to turn it, scroll or pinch to zoom';
    ro.observe(cv);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});mq.addEventListener('change',draw);fit();draw()},
   ()=>{$('#tip',sim).textContent='The 3D view could not load. Check the internet connection and open this page again.'});
  return{view,draw,stop(){alive=false;cancelAnimationFrame(raf);ro.disconnect();mo.disconnect();mq.removeEventListener('change',draw);if(R){R.dispose();R.forceContextLoss?.()}}}}

/* writing equations */
const lin3=(co,k=0,vars=['x','y','z'])=>{let s='';co.forEach((c,i)=>{if(Math.abs(c)<1e-12)return;const a=Math.abs(c),t=(Math.abs(a-1)<1e-12?'':num(a,3))+`<i>${vars[i]}</i>`;s+=s?(c<0?' − ':' + ')+t:(c<0?'−':'')+t});
  if(Math.abs(k)>1e-12)s+=s?(k<0?' − ':' + ')+num(Math.abs(k),3):num(k,3);return s||'0'};
const shift=(v,c)=>Math.abs(c)<1e-12?`<i>${v}</i>`:`<i>${v}</i> ${c<0?'+':'−'} ${num(Math.abs(c),3)}`;
const deg=r=>num(r*180/Math.PI,1)+'°';
const angleOf=(a,b)=>Math.acos(Math.max(-1,Math.min(1,V3.dot(a,b)/(V3.len(a)*V3.len(b)||1))));
const rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const rvec=(m=4,nz)=>{let v;do v=[rint(-m,m),rint(-m,m),rint(-m,m)];while(nz?v.some(x=>!x):!V3.len(v));return v};
/* the frame for a 3D simulator */
function open3d(root,o){const sim=simFrame(root,{title:o.title,ask:o.ask,key:o.key,controls:o.controls});
  const hidden=k=>sim.classList.contains(k),sp=space3d(sim,$('#board',sim),B=>o.build(B,hidden));
  const mode=wireFrame(sim,sp.view,()=>sp.draw());
  return{sim,sp,mode,render:()=>{o.render();sp.draw()},ask:()=>{if(!sim.matches('.q-image,.q-words'))mode('q-words')}}}
