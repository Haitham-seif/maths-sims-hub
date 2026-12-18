/* Graphing calculator: draw several functions, read points, and use sliders for letters such as a, b, k. */
{
const START=[['x^2-2x-3','x^2-2x-3'],['ax+1','a x+1']];
SIMS.push({id:'graphing-calculator',title:'Graphing calculator',topic:'Algebra and graphs',
 about:'Draw as many graphs as you like, read off points, and use sliders for letters like a and b.',
 words:'graphing calculator graph plot draw function functions desmos curve sketch slider parameter intercept roots coordinates trace sin cos tan exponential logarithm',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M0 120H340M110 0V190" stroke="var(--soft)" stroke-width="2"/><path d="M30 10Q110 260 190 10" fill="none" stroke="var(--red)" stroke-width="5"/><path d="M0 170L340 30" stroke="var(--blue)" stroke-width="5"/><path d="M0 120C40 70 70 70 110 120S180 170 220 120 300 70 340 120" fill="none" stroke="#16a34a" stroke-width="5"/><circle cx="200" cy="88" r="8" fill="var(--ink)"/></svg>`,
 open(root){
  const S={deg:false,vars:{},rows:[],n:0,trace:null,sel:null,pins:new Set,all:false};let marks=[];let used=[],sl=[];
  root.innerHTML=`<section class="sim"><header><h1>Graphing calculator</h1><button id="full">Full screen</button></header><div class="work"><div class="board"><canvas id="board" aria-label="Graphing calculator: squared board"></canvas>
   <div class="zoom"><button id="zin" aria-label="Zoom in">+</button><button id="zout" aria-label="Zoom out">−</button><button id="zhome">Reset view</button></div></div>
   <div class="ctl" tabindex="0" role="region" aria-label="Graphs"><div class="fxs" id="fxs"></div><button class="main-btn" id="add">+ Add a graph</button>
   <div id="selbox" class="eq" hidden><p id="seltext"></p><div class="seg" style="margin-top:8px"><button id="labelall">Label all points</button><button id="clearlab">Clear labels</button></div></div>
   <div id="vars" class="rows"></div>
   <div><h2>Angles in</h2><div class="seg" id="unit"><button data-u="">Radians</button><button data-u="1">Degrees</button></div></div></div>
   <p class="key">Tap the round colour button to hide or show a graph. Tap a curve to show its intercepts, turning points and crossing points, then tap a grey dot to read it. Drag the paper to move it, pinch or scroll to zoom.</p></div></section>`;
  const sim=$('.sim',root);
  $('#full',sim).onclick=()=>{(document.fullscreenElement?document.exitFullscreen():sim.requestFullscreen?.())?.catch?.(()=>{})};
  const plane=new Plane($('#board',sim),{w:20,h:14,equal:true});
  const view=()=>plane.home(S.deg?{w:800,h:12,xkind:'deg'}:{w:20,h:14,equal:true});
  const COL=c=>[c.red,c.blue,'#16a34a','#9333ea','#ea7a00',c.ink];
  const fnOf=r=>r.f?x=>{const y=r.f(x,S.deg?Math.PI/180:1);return Math.abs(y)>1e12?NaN:y}:null;
  function read(r){const t=r.src.trim().replace(/^(y|f\(x\))\s*=/i,'');r.err='';r.f=null;r.used=[];if(!t)return;
    try{const o=readFunction(t,S.vars);r.f=o.f;r.used=[...o.used]}catch(e){r.err=e.message+'. Example: 2x^2 - 3'}}
  function sliders(){const want=[...new Set(S.rows.flatMap(r=>r.used))].sort();if(want.join()===used.join())return;used=want;
    for(const v of want)if(!(v in S.vars))S.vars[v]=1;
    $('#vars',sim).innerHTML=want.length?`<h2>Sliders</h2>`+want.map(v=>slider('v-'+v,`<i>${v}</i>`)).join(''):'';
    sl=want.map(v=>wireSlider(sim,'v-'+v,{min:-10,max:10,step:.1,get:()=>S.vars[v],set:x=>{S.vars[v]=x;draw()},show:x=>num(x)}))}
  function draw(){sl.forEach(f=>f());S.rows.forEach(r=>{const e=$(`#e${r.id}`,sim);if(e)e.textContent=r.err});plane.paint()}
  function addRow(src='',latex=''){const r={id:++S.n,src,on:true,c:(S.n-1)%6};read(r);S.rows.push(r);
    const d=document.createElement('div');d.className='fx';d.id='fx'+r.id;
    d.innerHTML=`<button class="dot" aria-pressed="true" aria-label="Show or hide graph ${S.rows.length}"></button><span class="name"><i>y</i> =</span><button class="del" aria-label="Remove this graph">×</button>
     <div class="wrap"><label for="in${r.id}" hidden>Graph ${S.rows.length}: y =</label><input type="text" id="in${r.id}" autocomplete="off" spellcheck="false" placeholder="Type a function of x"><p class="err" id="e${r.id}" role="alert"></p></div>`;
    $('#fxs',sim).append(d);colourRow(r);const inp=$('input',d);inp.value=src;mathBox(inp,latex||src);
    inp.oninput=()=>{r.src=inp.value;read(r);sliders();draw()};
    $('.dot',d).onclick=e=>{r.on=!r.on;e.currentTarget.setAttribute('aria-pressed',r.on);if(S.trace?.r===r)S.trace=null;if(S.sel===r&&!r.on)S.sel=null;plane.paint()};
    $('.del',d).onclick=()=>{S.rows=S.rows.filter(x=>x!==r);d.remove();if(S.trace?.r===r)S.trace=null;if(S.sel===r)S.sel=null;sliders();plane.paint()};
    sliders();draw();return d}
  const colourRow=r=>{const d=$('#fx'+r.id,sim);if(d&&plane.c)d.style.setProperty('--c',COL(plane.c)[r.c])};
  /* ---------- special points ---------- */
  const clean=v=>{const r=Math.round(v*1e4)/1e4;return Math.abs(v-r)<1e-7?r:v};
  function zeros(g,a,b,N=900){const out=[],h=(b-a)/N,ok=Number.isFinite;let x0=a,y0=g(a),xm,ym;
    const add=x=>{if(!out.some(o=>Math.abs(o-x)<h*.6))out.push(x)};
    for(let i=1;i<=N;i++){const x=a+h*i,y=g(x);
      if(ok(y0)&&ok(y)){if(y0===0)add(x0);else if(y0*y<0){let lo=x0,hi=x,fl=y0;for(let k=0;k<60;k++){const m=(lo+hi)/2,fm=g(m);if(!ok(fm))break;if(fl*fm<=0)hi=m;else{lo=m;fl=fm}}const m=(lo+hi)/2;if(Math.abs(g(m))<1e-6)add(m)}
        else if(ok(ym)&&Math.abs(y0)<Math.abs(ym)&&Math.abs(y0)<Math.abs(y)){let lo=xm,hi=x;for(let k=0;k<80;k++){const m1=lo+(hi-lo)/3,m2=hi-(hi-lo)/3;Math.abs(g(m1))<Math.abs(g(m2))?hi=m2:lo=m1}const m=(lo+hi)/2;if(Math.abs(g(m))<1e-7)add(m)}}
      xm=x0;ym=y0;x0=x;y0=y}return out}
  function special(r){const f=fnOf(r);if(!f)return[];const a=plane.ux(0),b=plane.ux(plane.w),pts=[],hd=(b-a)*1e-6,ok=Number.isFinite;
    zeros(f,a,b).forEach(x=>pts.push({k:'x',x,y:0}));
    if(a<0&&b>0&&ok(f(0)))pts.push({k:'y',x:0,y:f(0)});
    const d=x=>(f(x+hd)-f(x-hd))/(2*hd);zeros(d,a,b).forEach(x=>{const y=f(x);if(ok(y)&&Math.abs(y)<1e6&&ok(f(x-hd*50))&&ok(f(x+hd*50)))pts.push({k:'t',x,y})});
    S.rows.forEach(o=>{if(o===r||!o.on)return;const g=fnOf(o);if(!g)return;zeros(x=>f(x)-g(x),a,b).forEach(x=>pts.push({k:'i'+o.id,x,y:f(x)}))});
    const n={};pts.forEach(p=>{p.x=clean(p.x);p.y=clean(p.y);n[p.k]=(n[p.k]||0);p.id=p.k+'#'+n[p.k]++});return pts}
  const name={x:'crosses the x-axis',y:'crosses the y-axis',t:'turning point'};
  plane.draw=p=>{const c=COL(p.c);S.rows.forEach(r=>{colourRow(r);const f=fnOf(r);if(r.on&&f)p.curve(f,c[r.c],r===S.sel?5:3.5)});
    marks=[];const r=S.sel;$('#selbox',sim).hidden=!r;
    if(r&&r.on&&fnOf(r)){marks=special(r);const col=c[r.c];
      marks.forEach(m=>{const X=p.px(m.x),Y=p.py(m.y),g=p.g;g.beginPath();g.arc(X,Y,7,0,7);g.fillStyle=p.c.soft;g.fill();g.lineWidth=2.5;g.strokeStyle=p.c.panel;g.stroke()});
      marks.forEach(m=>{if(!S.all&&!S.pins.has(m.id))return;const X=p.px(m.x),Y=p.py(m.y),right=X>p.w-150;
        p.text(`(${S.deg?num(m.x)+'°':num(m.x,3)}, ${num(m.y,3)})`,X+(right?-12:12),Y-12,p.c.ink,right?'right':'left','500 16px Lexend, sans-serif')});
      const k={x:0,y:0,t:0,i:0};marks.forEach(m=>k[m.k[0]]++);
      $('#seltext',sim).innerHTML=`<b>Graph ${S.rows.indexOf(r)+1}</b>: ${k.x} on the <i>x</i>-axis, ${k.y} on the <i>y</i>-axis, ${k.t} turning point${k.t===1?'':'s'}, ${k.i} crossing${k.i===1?'':'s'} with other graphs (on screen). Tap a grey dot to read it.`}
    const t=S.trace;if(t&&t.r===S.sel){const f=fnOf(t.r),y=f&&f(t.x);if(Number.isFinite(y)){p.dot(t.x,y,c[t.r.c],7);
      const s=`(${S.deg?num(t.x)+'°':num(t.x,3)}, ${num(y,3)})`,X=p.px(t.x),Y=p.py(y),right=X>p.w-150;p.text(s,X+(right?-12:12),Y-12,c[t.r.c],right?'right':'left','500 16px Lexend, sans-serif')}}};
  plane.grab=(x,y,r,hover)=>{const hit=marks.find(m=>Math.hypot(plane.px(m.x)-x,plane.py(m.y)-y)<r);
    if(hit&&hover)return 1;if(hit){S.pins.has(hit.id)?S.pins.delete(hit.id):S.pins.add(hit.id);S.trace=null;plane.paint();return()=>{}}
    let best=null,bd=r;for(const row of S.rows){const f=fnOf(row);if(!row.on||!f)continue;const v=f(plane.ux(x));if(!Number.isFinite(v))continue;const d=Math.abs(plane.py(v)-y);if(d<bd){bd=d;best=row}}
    if(!best||hover)return best?1:null;
    if(best!==S.sel){S.sel=best;S.pins.clear();S.all=false}
    S.trace={r:best,x:plane.ux(x)};plane.paint();return X=>{S.trace.x=X;plane.paint()}};
  $('#labelall',sim).onclick=()=>{S.all=true;S.trace=null;plane.paint()};$('#clearlab',sim).onclick=()=>{S.all=false;S.pins.clear();S.trace=null;plane.paint()};
  $('#zin',sim).onclick=()=>plane.zoom(1.3);$('#zout',sim).onclick=()=>plane.zoom(1/1.3);$('#zhome',sim).onclick=()=>plane.home();
  $('#add',sim).onclick=()=>{const d=addRow();setTimeout(()=>{const m=$('math-field',d);(m||$('input',d)).focus()},400)};
  const unit=()=>$$('#unit button',sim).forEach(b=>b.setAttribute('aria-pressed',!!b.dataset.u===S.deg));
  $$('#unit button',sim).forEach(b=>b.onclick=()=>{S.deg=!!b.dataset.u;S.trace=null;S.pins.clear();unit();view()});
  START.forEach(([s,l])=>addRow(s,l));unit();
  return()=>plane.stop()}});
}
