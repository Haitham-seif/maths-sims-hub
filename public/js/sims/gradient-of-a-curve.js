/* Gradient of a curve: a tangent slides along the curve and its gradient draws the gradient graph. */
{
const F=[['y = x²',x=>x*x,'2<i>x</i>','x^2'],['y = x² − 4x + 3',x=>x*x-4*x+3,'2<i>x</i> − 4','x^2-4x+3'],['y = x³ − 3x',x=>x**3-3*x,'3<i>x</i>² − 3','x^3-3x'],['y = sin x',x=>Math.sin(x),'cos <i>x</i>','\\sin\\left(x\\right)'],
 ['y = cos x',x=>Math.cos(x),'−sin <i>x</i>','\\cos\\left(x\\right)'],['y = eˣ',x=>Math.exp(x),'<i>e</i><sup>x</sup>','e^{x}'],['y = ln x',x=>Math.log(x),'1/<i>x</i>','\\ln\\left(x\\right)'],['y = 1/x',x=>1/x,'−1/<i>x</i>²','\\frac{1}{x}'],['y = √x',x=>Math.sqrt(x),'1/(2√<i>x</i>)','\\sqrt{x}']];
SIMS.push({id:'gradient-of-a-curve',title:'Gradient of a curve',topic:'Calculus',
 about:'Slide a tangent along a curve, watch its gradient, and see the gradient graph appear.',
 words:'gradient curve tangent differentiation derivative dy/dx f\'(x) chord first principles limit slope rate of change calculus normal stationary',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M0 150H340M170 0V190" stroke="var(--soft)" stroke-width="2"/><path d="M60 10Q170 290 280 10" fill="none" stroke="var(--blue)" stroke-width="5"/><path d="M150 190L330 40" stroke="var(--red)" stroke-width="4"/><circle cx="238" cy="88" r="8" fill="var(--red)"/><path d="M20 190L320 40" stroke="#16a34a" stroke-width="4" stroke-dasharray="10 7"/></svg>`,
 open(root){
  const S={pick:2,own:'x^3/3-x',x:1.5,chord:false,h:1,trail:[],full:false};let own=null,err='';
  const sim=simFrame(root,{title:'Gradient of a curve',ask:['Hide the tangent','Hide the numbers'],key:'Blue: the curve. Red: the tangent at P. Green: the gradient graph. Drag P along the curve, or use the slider.',
   controls:`<div class="full"><label for="fn">Curve</label><select id="fn">${F.map((f,i)=>`<option value="${i}">${f[0]}</option>`).join('')}<option value="own">Type your own</option></select>
   <div id="ownbox" style="margin-top:8px"><label for="own">Your function, y =</label><input type="text" id="own" autocomplete="off" spellcheck="false"><p class="err" id="err" role="alert"></p></div></div>
   ${slider('px','Where P is, <i>x</i> =')}
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words" id="say" aria-live="polite"></div></div>
   <div class="ans"><h2>The gradient graph</h2><div class="seg"><button id="full0">Show the whole gradient graph</button><button id="clear">Clear the trail</button></div></div>
   <div class="ans"><h2>From first principles</h2><div class="seg"><button id="chord" aria-pressed="false">Show a chord PQ</button></div><div id="hbox" style="margin-top:8px">${slider('h','<i>h</i>, the gap from P to Q')}</div></div>`});
  const plane=new Plane($('#board',sim),{w:16,h:12,cy:1,equal:true});
  const f=x=>{const g=S.pick==='own'?(own?own.f:null):F[S.pick][1];if(!g)return NaN;const y=g(x,1);return Math.abs(y)>1e9?NaN:y};
  const d=x=>{const h=1e-5;return(f(x+h)-f(x-h))/(2*h)};
  const sx=wireSlider(sim,'px',{min:-6,max:6,step:.05,get:()=>S.x,set:v=>move(v),show:v=>num(v)}),sh=wireSlider(sim,'h',{min:.05,max:3,step:.05,get:()=>S.h,set:v=>{S.h=v;render()},show:v=>num(v)});
  function move(v){if(!Number.isFinite(f(v)))return;S.x=v;const g=d(v);if(Number.isFinite(g)&&Math.abs(g)<1e4)S.trail.push([v,g]);render()}
  function say(){const y=f(S.x),g=d(S.x),fm=S.pick==='own'?'':`<p>For this curve, d<i>y</i>/d<i>x</i> = ${F[S.pick][2]}</p>`;
    if(!Number.isFinite(y)||!Number.isFinite(g)){$('#say',sim).innerHTML='<p>The curve is not defined here. Move P.</p>';return}
    const c=y-g*S.x,line=`<i>y</i> = ${num(g,3)}<i>x</i> ${c<0?'−':'+'} ${num(Math.abs(c),3)}`;
    let ch='';if(S.chord){const q=f(S.x+S.h);ch=Number.isFinite(q)?`<p style="margin-top:6px">Gradient of chord PQ = <span class="m">${frac(`${num(q,3)} − ${num(y,3)}`,num(S.h))} = ${num((q-y)/S.h,3)}</span><br>As <i>h</i> gets smaller, this gets closer to ${num(g,3)}.</p>`:''}
    $('#say',sim).innerHTML=`<p class="m" style="font-size:18px">P (${num(S.x)}, ${num(y,3)})</p><div class="big">gradient = ${num(g,3)}</div>${fm}<p>Tangent at P: <span class="m">${line}</span></p>${Math.abs(g)<.0005?'<p><b>The gradient is 0 here: a stationary point.</b></p>':''}${ch}`}
  function render(){sx();sh();$('#fn',sim).value=S.pick;$('#ownbox',sim).hidden=S.pick!=='own';$('#err',sim).textContent=err;$('#chord',sim).setAttribute('aria-pressed',S.chord);$('#hbox',sim).hidden=!S.chord;
    $('#full0',sim).setAttribute('aria-pressed',S.full);say();plane.paint()}
  plane.draw=p=>{const c=p.c,green='#16a34a',hideT=sim.classList.contains('q-image'),y=f(S.x),g=d(S.x);
    p.curve(f,c.blue,3.5);
    if(!hideT){if(S.full)p.curve(d,green,2.5,[8,6]);
      const pts=S.trail;if(pts.length>1){const G=p.g;G.save();G.strokeStyle=green;G.lineWidth=3;G.beginPath();let last=null;for(const q of[...pts].sort((u,v)=>u[0]-v[0])){const X=p.px(q[0]),Y=p.py(q[1]);if(last&&Math.abs(q[0]-last)<.2)G.lineTo(X,Y);else G.moveTo(X,Y);last=q[0]}G.stroke();G.restore()}
      if(Number.isFinite(y)&&Number.isFinite(g)){p.curve(x=>y+g*(x-S.x),c.red,2.5);if(!sim.classList.contains('q-words'))p.dot(S.x,g,green,5)
        if(S.chord){const q=f(S.x+S.h);if(Number.isFinite(q)){const m=(q-y)/S.h;p.curve(x=>y+m*(x-S.x),c.soft,2,[6,5]);p.dot(S.x+S.h,q,c.ink,7);p.text('Q',p.px(S.x+S.h)+12,p.py(q)-10,c.ink,'left','italic 500 21px "STIX Two Text",serif')}}}}
    if(Number.isFinite(y)){p.dot(S.x,y,c.red,8);p.text('P',p.px(S.x)-12,p.py(y)-10,c.red,'right','italic 500 21px "STIX Two Text",serif')}};
  plane.grab=(x,y,r)=>{const Y=f(S.x);if(!Number.isFinite(Y)||Math.hypot(plane.px(S.x)-x,plane.py(Y)-y)>r)return null;return X=>move(Math.max(-6,Math.min(6,Math.round(X*20)/20)))};
  const mode=wireFrame(sim,plane,()=>plane.paint());
  const fresh=()=>{S.trail=[];S.full=false;if(!Number.isFinite(f(S.x)))S.x=1;render()};
  $('#fn',sim).onchange=e=>{S.pick=e.target.value==='own'?'own':+e.target.value;if(S.pick==='own')$('#own',sim).dispatchEvent(new Event('input'));fresh()};
  $('#own',sim).value=S.own;mathBox($('#own',sim),'\\frac{x^3}{3}-x');
  $('#own',sim).oninput=e=>{S.own=e.target.value;try{own=readFunction(S.own);err=''}catch(x){own=null;err=S.own.trim()?x.message+'. Example: x^3 - 2x':'Type a function of x.'}S.trail=[];render()};
  $('#full0',sim).onclick=()=>{S.full=!S.full;render()};$('#clear',sim).onclick=()=>{S.trail=[];render()};$('#chord',sim).onclick=()=>{S.chord=!S.chord;render()};
  $('#rnd',sim).onclick=()=>{S.pick=Math.floor(Math.random()*F.length);S.x=[-2,-1,-.5,.5,1,2,3][Math.floor(Math.random()*7)];if(!Number.isFinite(f(S.x)))S.x=1;S.trail=[];S.full=false;S.chord=false;if(!sim.matches('.q-image,.q-words'))mode('q-words');render()};
  try{own=readFunction(S.own)}catch(e){}
  render();return()=>plane.stop()}});
}
