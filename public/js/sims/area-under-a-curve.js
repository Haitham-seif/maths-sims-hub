/* Area under a curve: rectangles or trapezia get thinner and closer to the exact integral. */
{
const F=[['y = x²',x=>x*x,'x^2',['0','3']],['y = x² − 4x + 5',x=>x*x-4*x+5,'x^2-4x+5',['0','4']],['y = x³ − 3x',x=>x**3-3*x,'x^3-3x',['-2','2']],['y = sin x',x=>Math.sin(x),'\\sin\\left(x\\right)',['0','pi']],
 ['y = eˣ',x=>Math.exp(x),'e^{x}',['0','2']],['y = 1/x',x=>1/x,'\\frac{1}{x}',['1','4']],['y = √x',x=>Math.sqrt(x),'\\sqrt{x}',['0','4']],['y = 4 − x²',x=>4-x*x,'4-x^2',['-2','2']]];
const M={left:'Left rectangles',right:'Right rectangles',mid:'Midpoint rectangles',trap:'Trapezium rule'};
const readLimit=s=>{const v=readFunction(String(s)).f(0,1);if(!Number.isFinite(v))throw Error('bad');return v};
const showLimit=s=>String(s).trim().toLowerCase().replace(/pi/g,'π').replace(/-/g,'−').replace(/\s+/g,'');
SIMS.push({id:'area-under-a-curve',title:'Area under a curve',topic:'Calculus',
 about:'Fill the area under a curve with strips, make them thinner, and watch them reach the exact integral.',
 words:'area under a curve integration integral definite riemann sum rectangles trapezium rule trapezoidal strips limits estimate approximate calculus',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M0 170H340" stroke="var(--soft)" stroke-width="2"/>${[0,1,2,3,4,5].map(i=>{const x=60+i*38,h=20+i*i*5;return`<rect x="${x}" y="${170-h}" width="38" height="${h}" fill="var(--yellow)" stroke="var(--ink)" stroke-width="1.5"/>`}).join('')}<path d="M40 155Q200 170 300 10" fill="none" stroke="var(--blue)" stroke-width="5"/></svg>`,
 open(root){
  const S={pick:0,own:'x^2/2+1',a:'0',b:'3',n:6,m:'mid'};let own=null,err='',lerr='';
  const sim=simFrame(root,{title:'Area under a curve',ask:['Hide the strips','Hide the answer'],key:'Blue: the curve. Yellow: strips above the x-axis. Red: strips below it, which count as negative.',
   controls:`<div class="full"><label for="fn">Curve</label><select id="fn">${F.map((f,i)=>`<option value="${i}">${f[0]}</option>`).join('')}<option value="own">Type your own</option></select>
   <div id="ownbox" style="margin-top:8px"><label for="own">Your function, y =</label><input type="text" id="own" autocomplete="off" spellcheck="false"><p class="err" id="err" role="alert"></p></div></div>
   <div class="limits"><div><label for="la">From <i>x</i> =</label><div class="step"><button data-l="a" data-d="-1" aria-label="Decrease">−</button><input type="text" id="la" autocomplete="off"><button data-l="a" data-d="1" aria-label="Increase">+</button></div></div>
   <div><label for="lb">to <i>x</i> =</label><div class="step"><button data-l="b" data-d="-1" aria-label="Decrease">−</button><input type="text" id="lb" autocomplete="off"><button data-l="b" data-d="1" aria-label="Increase">+</button></div></div></div><p class="err" id="lerr" role="alert"></p>
   <div><h2>Strips</h2><div class="two" id="ms">${Object.entries(M).map(([k,v])=>`<button data-m="${k}">${v}</button>`).join('')}</div></div>
   ${slider('n','Number of strips')}<div class="seg">${[1,4,10,50,100].map(n=>`<button data-n="${n}">${n}</button>`).join('')}</div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words" id="say" aria-live="polite"></div></div>`});
  const plane=new Plane($('#board',sim),{w:12,h:10,cx:2,cy:3,equal:true});
  const f=x=>{const g=S.pick==='own'?(own?own.f:null):F[S.pick][1];if(!g)return NaN;const y=g(x,1);return Math.abs(y)>1e9?NaN:y};
  const sn=wireSlider(sim,'n',{min:1,max:100,step:1,get:()=>S.n,set:v=>{S.n=v;render()},show:v=>v});
  const lim=()=>{try{const a=readLimit(S.a),b=readLimit(S.b);if(!(b>a))throw Error('The second limit must be bigger than the first.');
    for(let i=0;i<=400;i++){if(!Number.isFinite(f(a+(b-a)*i/400)))throw Error('The curve is not defined everywhere between these limits.')}lerr='';return{a,b}}catch(e){lerr=e.message==='bad'?'Type a number, such as 2, 0.5 or pi.':e.message;return null}};
  const strips=(a,b)=>{const h=(b-a)/S.n,out=[];for(let i=0;i<S.n;i++){const x0=a+i*h,x1=x0+h;out.push(S.m==='trap'?[x0,x1,f(x0),f(x1)]:[x0,x1,...Array(2).fill(f(S.m==='left'?x0:S.m==='right'?x1:(x0+x1)/2))])}return out};
  const simpson=(a,b,n=2000)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+i*h);return s*h/3};
  function say(L){if(!L){$('#say',sim).innerHTML='';return}const st=strips(L.a,L.b),est=st.reduce((s,q)=>s+(q[1]-q[0])*(q[2]+q[3])/2,0),ex=simpson(L.a,L.b),h=(L.b-L.a)/S.n;
    const lims=`<span class="lim"><span>${showLimit(S.a)}</span><span>${showLimit(S.b)}</span></span>`,below=st.some(q=>q[2]<0||q[3]<0);
    $('#say',sim).innerHTML=`<p>${S.n} strip${S.n>1?'s':''}, each <span class="m">${num(h,4)}</span> wide</p><div class="big">Strips ≈ ${num(est,4)}</div>
     <div class="sub">Exact: <span class="intg">∫</span>${lims}<i>y</i> d<i>x</i> = ${num(ex,4)}</div><p>Difference: ${num(Math.abs(est-ex),4)}${S.n<100&&Math.abs(est-ex)>5e-5?'. Use more strips to get closer.':''}</p>
     ${S.m==='trap'?`<p class="m" style="margin-top:6px">Trapezium rule: ½<i>h</i>[<i>y</i><sub>0</sub> + 2(<i>y</i><sub>1</sub> + … + <i>y</i><sub>${S.n-1}</sub>) + <i>y</i><sub>${S.n}</sub>]</p>`:''}${below?'<p>Part of the curve is below the <i>x</i>-axis, so that part counts as negative.</p>':''}`}
  function render(){sn();$('#fn',sim).value=S.pick;$('#ownbox',sim).hidden=S.pick!=='own';$('#err',sim).textContent=err;$$('#ms button',sim).forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.m));
    $$('[data-n]',sim).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===S.n));for(const k of'ab'){const e=$('#l'+k,sim);if(e!==document.activeElement)e.value=showLimit(S[k])}
    const L=lim();$('#lerr',sim).textContent=lerr;say(L);plane.paint()}
  plane.draw=p=>{const c=p.c,L=lim(),g=p.g;
    if(L&&!sim.classList.contains('q-image')){const st=strips(L.a,L.b),thin=S.n>40;
      for(const[x0,x1,y0,y1]of st){const neg=(y0+y1)<0;g.beginPath();g.moveTo(p.px(x0),p.py(0));g.lineTo(p.px(x0),p.py(y0));g.lineTo(p.px(x1),p.py(y1));g.lineTo(p.px(x1),p.py(0));g.closePath();
        g.globalAlpha=.75;g.fillStyle=neg?c.red:c.yellow;g.fill();g.globalAlpha=1;g.lineWidth=thin?.6:1.5;g.strokeStyle=c.ink;g.stroke()}}
    if(L){for(const x of[L.a,L.b])p.line([p.px(x),p.py(0)],[p.px(x),p.py(f(x))],c.ink,2,[6,5])}
    p.curve(f,c.blue,3.5)};
  const mode=wireFrame(sim,plane,()=>plane.paint());
  $('#fn',sim).onchange=e=>{S.pick=e.target.value==='own'?'own':+e.target.value;if(S.pick!=='own')[S.a,S.b]=F[S.pick][3];render()};
  $('#own',sim).value=S.own;mathBox($('#own',sim),'\\frac{x^2}{2}+1');
  $('#own',sim).oninput=e=>{S.own=e.target.value;try{own=readFunction(S.own);err=''}catch(x){own=null;err=S.own.trim()?x.message+'. Example: x^2 + 1':'Type a function of x.'}render()};
  for(const k of'ab')$('#l'+k,sim).oninput=e=>{S[k]=e.target.value;render()};
  $$('.step button',sim).forEach(b=>b.onclick=()=>{let v;try{v=readLimit(S[b.dataset.l])}catch(e){v=0}S[b.dataset.l]=String(+(Math.round((v+b.dataset.d*.5)*2)/2).toFixed(2));render()});
  $$('#ms button',sim).forEach(b=>b.onclick=()=>{S.m=b.dataset.m;render()});$$('[data-n]',sim).forEach(b=>b.onclick=()=>{S.n=+b.dataset.n;render()});
  $('#rnd',sim).onclick=()=>{const p=a=>a[Math.floor(Math.random()*a.length)];S.pick=Math.floor(Math.random()*F.length);[S.a,S.b]=F[S.pick][3];S.n=p([4,5,6,8]);S.m=p(Object.keys(M));if(!sim.matches('.q-image,.q-words'))mode('q-words');render()};
  try{own=readFunction(S.own)}catch(e){}
  render();return()=>plane.stop()}});
}
