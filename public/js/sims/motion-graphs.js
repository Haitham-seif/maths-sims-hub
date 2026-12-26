/* Rectilinear motion: displacement, velocity and acceleration as functions of time. */
{
const P={s:['t^3-6t^2+9t','t^{3}-6t^{2}+9t'],v:['3t^2-12t+9','3t^{2}-12t+9'],a:['6t-12','6t-12']};
const tvar=s=>s.replace(/sqrt|root|tan|t/gi,m=>m.toLowerCase()==='t'?'x':m);
SIMS.push({id:'motion-graphs',title:'Motion in a straight line',topic:'Mechanics',
 about:'A particle moving on a line with its displacement, velocity and acceleration graphs: differentiate or integrate to get one from another.',
 words:'rectilinear motion straight line displacement velocity acceleration time graphs s v a ds/dt dv/dt differentiation integration of vector functions kinematics dynamics mechanics instantaneous rest',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M20 30H320" stroke="var(--ink)" stroke-width="3"/><circle cx="200" cy="30" r="10" fill="var(--red)"/><path d="M30 170H320M30 60V185" stroke="var(--soft)" stroke-width="2"/><path d="M30 170C80 60 120 60 160 120S240 180 310 70" fill="none" stroke="var(--blue)" stroke-width="4"/><path d="M30 80Q140 230 310 80" fill="none" stroke="var(--red)" stroke-width="4"/></svg>`,
 open(root){
  const S={m:'s',src:{s:P.s[0],v:P.v[0],a:P.a[0]},v0:9,s0:0,T:5,t:1.5};let fns=null,err='',arr=null;
  const sim=simFrame(root,{title:'Motion in a straight line',ask:['Hide the graphs','Hide the numbers'],key:'Top: the particle moving on its straight line. Blue: displacement s. Red: velocity v. Green: acceleration a. The dashed line is the time t.',
   controls:`<div><h2>I know</h2><div class="seg" id="ms"><button data-m="s"><i>s</i>(<i>t</i>)</button><button data-m="v"><i>v</i>(<i>t</i>)</button><button data-m="a"><i>a</i>(<i>t</i>)</button></div></div>
   <div><label for="fx" id="fl"></label><input type="text" id="fx" autocomplete="off" spellcheck="false"><p class="err" id="err" role="alert"></p><p class="key">Use <i>t</i> for time (the keyboard's <i>x</i> also works).</p></div>
   <div class="two" id="ic"><label id="v0b">Starting velocity <i>v</i><sub>0</sub><input type="number" id="v0" step="1"></label><label>Starting displacement <i>s</i><sub>0</sub><input type="number" id="s0" step="1"></label></div>
   <label>Show from <i>t</i> = 0 to<input type="number" id="T" step="1" min="1"></label>
   ${slider('tt','Time <i>t</i>')}<div class="two"><button class="main-btn" id="play">Play the motion</button><button id="stopb">Pause</button></div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words lines" id="say" aria-live="polite"></div></div>`});
  const plane=new Plane($('#board',sim),{w:6,h:20,cx:2.5,cy:2}),N=600;
  function build(){err='';try{const f=readFunction(tvar(S.src[S.m])).f,F=t=>f(t,1),T=S.T,h=T/N,ts=[...Array(N+1)].map((_,i)=>i*h);let s=[],v=[],a=[];
      const d=(g,t)=>(g(t+1e-4)-g(t-1e-4))/2e-4,cum=(y,c0)=>{const o=[c0];for(let i=1;i<=N;i++)o.push(o[i-1]+(y[i]+y[i-1])/2*h);return o};
      if(S.m==='s'){s=ts.map(F);v=ts.map(t=>d(F,t));a=ts.map(t=>(F(t+1e-3)-2*F(t)+F(t-1e-3))/1e-6)}
      if(S.m==='v'){v=ts.map(F);a=ts.map(t=>d(F,t));s=cum(v,S.s0)}
      if(S.m==='a'){a=ts.map(F);v=cum(a,S.v0);s=cum(v,S.s0)}
      if([s,v,a].some(q=>q.some(x=>!Number.isFinite(x))))throw Error('The function is not defined for every time from 0 to '+num(T));arr={ts,s,v,a,h}}catch(e){arr=null;err=S.src[S.m].trim()?e.message:'Type a function of t.'}}
  const at=(k,t)=>{if(!arr)return NaN;const i=Math.min(N-1,Math.max(0,Math.floor(t/arr.h))),f=t/arr.h-i;return arr[k][i]*(1-f)+arr[k][i+1]*f};
  function fit(){if(!arr)return;const all=[...arr.s,...arr.v,...arr.a],lo=Math.min(0,...all),hi=Math.max(0,...all),r=Math.max(1,hi-lo);plane.home({w:S.T*1.18,h:r*1.55,cx:S.T/2,cy:(lo+hi)/2+r*.12})}
  const st=wireSlider(sim,'tt',{min:0,max:S.T,step:.05,get:()=>S.t,set:v=>{S.t=v;render()},show:v=>num(v)+' s'});
  function rests(){if(!arr)return[];const o=[];for(let i=1;i<=N;i++)if(arr.v[i-1]===0||arr.v[i-1]*arr.v[i]<0)o.push(+(arr.ts[i-1]+arr.h*Math.abs(arr.v[i-1])/(Math.abs(arr.v[i-1])+Math.abs(arr.v[i]))).toFixed(2));return o}
  function render(){$('#tt',sim).max=S.T;st();$$('#ms button',sim).forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.m));$('#fl',sim).innerHTML=`<i>${S.m}</i>(<i>t</i>) =`;$('#err',sim).textContent=err;
    $('#ic',sim).hidden=S.m==='s';$('#v0b',sim).hidden=S.m!=='a';for(const[id,v]of[['v0',S.v0],['s0',S.s0],['T',S.T]]){const e=$('#'+id,sim);if(e!==document.activeElement)e.value=v}
    if(!arr){$('#say',sim).innerHTML='';plane.paint();return}const t=S.t,s=at('s',t),v=at('v',t),a=at('a',t),R=rests();let dist=0;for(let i=1;i<=N&&arr.ts[i]<=t+1e-9;i++)dist+=Math.abs(arr.s[i]-arr.s[i-1]);
    const how=S.m==='s'?'<i>v</i> = d<i>s</i>/d<i>t</i>, <i>a</i> = d<i>v</i>/d<i>t</i> = d²<i>s</i>/d<i>t</i>²':S.m==='v'?'<i>a</i> = d<i>v</i>/d<i>t</i>, <i>s</i> = <i>s</i><sub>0</sub> + ∫ <i>v</i> d<i>t</i>':'<i>v</i> = <i>v</i><sub>0</sub> + ∫ <i>a</i> d<i>t</i>, <i>s</i> = <i>s</i><sub>0</sub> + ∫ <i>v</i> d<i>t</i>';
    $('#say',sim).innerHTML=`<p class="m">${how}</p><p class="m" style="font-size:19px;margin-top:6px">At <i>t</i> = ${num(t)} s:</p><div class="big" style="font-size:20px"><i>s</i> = ${num(s,3)} m, <i>v</i> = ${num(v,3)} m/s, <i>a</i> = ${num(a,3)} m/s²</div>
     <p>${Math.abs(v)<1e-6?'The particle is <b>at rest</b> for an instant.':`Moving in the ${v>0?'positive':'negative'} direction, ${Math.abs(a)<1e-6?'at constant speed':v*a>0?'<b>speeding up</b>':'<b>slowing down</b>'}.`}</p>
     <p>Distance travelled from <i>t</i> = 0: ${num(dist,3)} m. Displacement: ${num(s-arr.s[0],3)} m.</p>${R.length?`<p>Instantaneous rest (<i>v</i> = 0) at <i>t</i> ≈ ${R.join(', ')} s.</p>`:''}`;plane.paint()}
  plane.draw=p=>{if(!arr)return;const c=p.c,hi=sim.classList.contains('q-image'),t=S.t;
    if(!hi)[['a','#16a34a'],['v',c.red],['s',c.blue]].forEach(([k,col])=>{const g=p.g;g.save();g.strokeStyle=col;g.lineWidth=3;g.beginPath();arr.ts.forEach((x,i)=>{const X=p.px(x),Y=p.py(arr[k][i]);i?g.lineTo(X,Y):g.moveTo(X,Y)});g.stroke();g.restore();
      const y=at(k,t);p.dot(t,y,col,6);p.text(k,p.px(S.T)+10,p.py(arr[k][N])+5,col,'left','italic 500 20px "STIX Two Text",serif')});
    p.line([p.px(t),0],[p.px(t),p.h],c.ink,1.5,[6,5]);
    const g=p.g,lo=Math.min(...arr.s),hi2=Math.max(...arr.s),sp=Math.max(1e-9,hi2-lo),X=v=>40+(p.w-80)*(v-lo)/sp,Y=26;g.fillStyle=c.panel;g.globalAlpha=.9;g.fillRect(0,0,p.w,52);g.globalAlpha=1;
    p.line([30,Y],[p.w-30,Y],c.ink,3);const s=at('s',t),v=at('v',t);p.line([X(0),Y-8],[X(0),Y+8],c.ink,2);p.text('0',X(0),Y+24,c.soft,'center','13px Lexend, sans-serif');
    if(!sim.classList.contains('q-words')&&Math.abs(v)>1e-6){const L=Math.min(60,10+Math.abs(v)*6)*Math.sign(v);const gg=p.g;gg.save();farrow({px:x=>x,py:y=>y,line:p.line.bind(p),g:gg,text:p.text.bind(p)},[X(s),Y-14],[X(s)+L,Y-14],c.red,3);gg.restore()}
    g.beginPath();g.arc(X(s),Y,9,0,7);g.fillStyle=c.red;g.fill()};
  const mode=wireFrame(sim,plane,()=>plane.paint());
  const loop=looper(dt=>{S.t+=dt*S.T/6;if(S.t>=S.T){S.t=S.T;render();return false}render()});
  $('#play',sim).onclick=()=>{if(S.t>=S.T-1e-9)S.t=0;loop.start()};$('#stopb',sim).onclick=()=>loop.stop();
  $$('#ms button',sim).forEach(b=>b.onclick=()=>{S.m=b.dataset.m;$('#fx',sim)._set(P[S.m][1],S.src[S.m]);build();fit();render()});
  $('#fx',sim).value=S.src.s;mathBox($('#fx',sim),P.s[1]);$('#fx',sim).oninput=e=>{S.src[S.m]=e.target.value;build();fit();render()};
  for(const k of['v0','s0','T'])$('#'+k,sim).oninput=e=>{const v=+e.target.value;if(e.target.value===''||!Number.isFinite(v))return;S[k]=k==='T'?Math.max(1,Math.min(60,v)):v;S.t=Math.min(S.t,S.T);build();fit();render()};
  $('#rnd',sim).onclick=()=>{loop.stop();const a=rint(1,3),b=rint(1,4),c=rint(-3,6);S.m=['s','v','a'][rint(0,2)];const ex={s:[`t^3-${3*a}t^2+${b}t`,`t^{3}-${3*a}t^{2}+${b}t`],v:[`${a}t^2-${b*a}t+${c}`,`${a}t^{2}-${b*a}t+${c}`],a:[`${2*a}t-${b*2}`,`${2*a}t-${b*2}`]}[S.m];S.src[S.m]=ex[0];$('#fx',sim)._set(ex[1],ex[0]);S.v0=c;S.s0=0;S.t=rint(1,4);build();fit();if(!sim.matches('.q-image,.q-words'))mode('q-words');render()};
  build();fit();render();return()=>{loop.stop();plane.stop()}}});
}
