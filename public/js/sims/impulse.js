/* Impulse: I = F t = change in momentum, for a force on a body or a ball hitting a wall. */
{
SIMS.push({id:'impulse',title:'Impulse and momentum',topic:'Mechanics',
 about:'Impulse as force × time and as change in momentum: a force pushing a body, or a ball rebounding from a wall.',
 words:'impulse momentum change in momentum force time I = F t m v − m u ball rebounds wall collision newton second law dynamics mechanics',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M20 70H320" stroke="var(--ink)" stroke-width="3"/><rect x="120" y="30" width="50" height="40" fill="var(--blue)"/><path d="M60 50H115" stroke="var(--red)" stroke-width="5"/><path d="M40 170H320M40 90V180" stroke="var(--soft)" stroke-width="2"/><rect x="40" y="110" width="150" height="60" fill="var(--yellow)" opacity=".8"/></svg>`,
 open(root){
  const S={mode:'force',m:2,u:3,F:4,t:2,bm:.2,bu:10,bv:8,dt:.05,tau:0};
  const sim=simFrame(root,{title:'Impulse and momentum',ask:['Hide the impulse','Hide the working'],key:'Top: the motion. Bottom: the force–time graph, where the shaded area is the impulse I. Press Play.',
   controls:`<div class="seg" id="md"><button data-m="force">A force on a body</button><button data-m="wall">A ball hits a wall</button></div>
   <div id="fb" class="two"><label>Mass <i>m</i> (kg)<input type="number" id="m" step="0.5" min="0.1"></label><label>Starting velocity <i>u</i> (m/s)<input type="number" id="u" step="1"></label><label>Force <i>F</i> (N)<input type="number" id="F" step="1"></label><label>For time <i>t</i> (s)<input type="number" id="t" step="0.5" min="0"></label></div>
   <div id="wb" class="two"><label>Mass (kg)<input type="number" id="bm" step="0.05" min="0.01"></label><label>Speed before (m/s)<input type="number" id="bu" step="1" min="0"></label><label>Speed after rebound (m/s)<input type="number" id="bv" step="1" min="0"></label><label>Contact time (s)<input type="number" id="dt" step="0.01" min="0.001"></label></div>
   <div class="two"><button class="main-btn" id="play">Play</button><button id="reset">Back to the start</button></div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words lines" id="say" aria-live="polite"></div></div>`});
  const D=()=>S.mode==='force'?S.t+2:2.4;
  const B=pictureBoard(sim,$('#board',sim),(g,w,h,c)=>{const hide=sim.classList.contains('q-image'),ty=h*.3,L=40,R=w-40;g.strokeStyle=c.ink;g.lineWidth=3;g.beginPath();g.moveTo(L,ty);g.lineTo(R,ty);g.stroke();const tau=S.tau;
    if(S.mode==='force'){const v=t=>S.u+S.F/S.m*Math.min(t,S.t),x=t=>{const a=S.F/S.m,t1=Math.min(t,S.t);return S.u*t1+a*t1*t1/2+(t>S.t?v(S.t)*(t-S.t):0)};
      const xs=[0,D()].map(x),span=Math.max(1,Math.max(...xs,0)-Math.min(...xs,0)),X=q=>L+30+(R-L-110)*(q-Math.min(...xs,0))/span,bx=X(x(tau));
      g.fillStyle=c.blue;g.fillRect(bx-25,ty-44,50,44);ptext(g,num(S.m)+' kg',bx,ty-16,'#fff','center','600 13px Lexend, sans-serif');
      if(tau<S.t&&S.F){parrow(g,S.F>0?bx-95:bx+95,ty-22,S.F>0?bx-28:bx+28,ty-22,c.red,5);ptext(g,'F',S.F>0?bx-60:bx+60,ty-34,c.red,'center','italic 500 20px "STIX Two Text",serif')}
      ptext(g,'v = '+num(v(tau),2)+' m/s',bx,ty+24,c.ink,'center');
      const gx=L+30,gw=R-L-60,gy=h-40,gh=h*.38,Fm=Math.max(1,Math.abs(S.F)),Tm=D(),PX=t=>gx+gw*t/Tm,PY=f=>gy-gh/2-(gh/2-8)*f/Fm;
      g.strokeStyle=c.soft;g.lineWidth=1.5;g.beginPath();g.moveTo(gx,PY(0));g.lineTo(gx+gw,PY(0));g.moveTo(gx,gy);g.lineTo(gx,gy-gh);g.stroke();ptext(g,'F (N)',gx-6,gy-gh-6,c.soft,'left','13px Lexend, sans-serif');ptext(g,'t (s)',gx+gw,PY(0)+20,c.soft,'right','13px Lexend, sans-serif');
      if(!hide){g.globalAlpha=.75;g.fillStyle=c.yellow;g.fillRect(PX(0),Math.min(PY(0),PY(S.F)),PX(S.t)-PX(0),Math.abs(PY(S.F)-PY(0)));g.globalAlpha=1;ptext(g,'I = '+num(S.F*S.t,2)+' N.s',(PX(0)+PX(S.t))/2,(PY(0)+PY(S.F))/2+6,c.ink,'center','600 15px Lexend, sans-serif')}
      g.strokeStyle=c.red;g.lineWidth=3;g.beginPath();g.moveTo(PX(0),PY(S.F));g.lineTo(PX(S.t),PY(S.F));g.lineTo(PX(S.t),PY(0));g.lineTo(PX(Tm),PY(0));g.stroke();g.strokeStyle=c.ink;g.lineWidth=1.5;g.setLineDash([5,5]);g.beginPath();g.moveTo(PX(tau),gy);g.lineTo(PX(tau),gy-gh);g.stroke();g.setLineDash([])}
    else{const wx=R-20,X0=L+40,tin=1,pos=t=>t<tin?X0+(wx-14-X0)*t/tin:wx-14-(wx-14-X0)*(t-tin)/tin*S.bv/Math.max(S.bu,1e-9),bx=Math.max(X0-40,pos(tau));
      g.fillStyle=c.soft;g.fillRect(wx,ty-90,16,96);g.fillStyle=c.red;g.beginPath();g.arc(bx,ty-14,14,0,7);g.fill();const before=tau<tin;ptext(g,(before?num(S.bu):num(S.bv))+' m/s',bx,ty-38,c.ink,'center');parrow(g,bx+(before?20:-20),ty-60,bx+(before?70:-70),ty-60,c.ink,3);
      const gx=L+30,gw=R-L-60,gy=h-40,gh=h*.38,I=S.bm*(S.bu+S.bv),Fav=I/S.dt;ptext(g,'During the very short contact time the wall pushes the ball back:',gx,gy-gh+10,c.soft,'left','14px Lexend, sans-serif');
      if(!hide){const bw=gw*.5;g.globalAlpha=.75;g.fillStyle=c.yellow;g.fillRect(gx,gy-gh*.55,bw,gh*.45);g.globalAlpha=1;ptext(g,'I = '+num(I,3)+' N.s',gx+bw/2,gy-gh*.3,c.ink,'center','600 16px Lexend, sans-serif');ptext(g,'average force = I ÷ t = '+num(Fav,2)+' N',gx+bw/2,gy-gh*.3+24,c.ink,'center','14px Lexend, sans-serif')}}});
  const loop=looper(dt=>{S.tau+=dt*(S.mode==='force'?1:.8);if(S.tau>=D()){S.tau=D();B.paint();return false}B.paint()});
  function render(){$$('#md button',sim).forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.mode));$('#fb',sim).hidden=S.mode!=='force';$('#wb',sim).hidden=S.mode!=='wall';
    for(const k of['m','u','F','t','bm','bu','bv','dt']){const e=$('#'+k,sim);if(e!==document.activeElement)e.value=S[k]}
    if(S.mode==='force'){const I=S.F*S.t,v=S.u+I/S.m;$('#say',sim).innerHTML=`<p class="m">Impulse <i>I</i> = <i>F</i> × <i>t</i> = ${num(S.F)} × ${num(S.t)}</p><div class="big" style="font-size:21px"><i>I</i> = ${num(I,3)} N.s</div>
      <p class="m"><i>I</i> = <i>mv</i> − <i>mu</i> &nbsp;⟹&nbsp; ${num(I,3)} = ${num(S.m)}<i>v</i> − ${num(S.m)} × ${pr(S.u)}</p><p class="m"><i>v</i> = ${num(v,3)} m/s</p>
      <p>Momentum before: ${num(S.m*S.u,3)} kg.m/s, after: ${num(S.m*v,3)} kg.m/s.</p><p>The impulse is the area under the force–time graph.</p>`}
    else{const I=S.bm*(S.bu+S.bv);$('#say',sim).innerHTML=`<p>Take the direction away from the wall as positive: before = −${num(S.bu)} m/s, after = +${num(S.bv)} m/s.</p>
      <p class="m"><i>I</i> = <i>m</i>(<i>v</i> − <i>u</i>) = ${num(S.bm)}(${num(S.bv)} − (−${num(S.bu)}))</p><div class="big" style="font-size:21px"><i>I</i> = ${num(I,3)} N.s (away from the wall)</div>
      <p class="m">Average force of the wall = ${frac('<i>I</i>','<i>t</i>')} = ${frac(num(I,3),num(S.dt))} = ${num(I/S.dt,2)} N</p>`}
    B.paint()}
  const mode=wireFrame(sim,B.view,()=>B.paint());
  $$('#md button',sim).forEach(b=>b.onclick=()=>{loop.stop();S.mode=b.dataset.m;S.tau=0;render()});$('#play',sim).onclick=()=>{if(S.tau>=D()-1e-9)S.tau=0;loop.start()};$('#reset',sim).onclick=()=>{loop.stop();S.tau=0;B.paint()};
  for(const k of['m','u','F','t','bm','bu','bv','dt'])$('#'+k,sim).oninput=e=>{const v=+e.target.value;if(e.target.value===''||!Number.isFinite(v))return;S[k]=['m','bm','dt'].includes(k)?Math.max(.001,v):['t','bu','bv'].includes(k)?Math.max(0,v):v;S.tau=0;render()};
  $('#rnd',sim).onclick=()=>{loop.stop();S.mode=Math.random()<.5?'force':'wall';S.m=rint(1,8);S.u=rint(-2,6);S.F=rint(-6,10)||4;S.t=rint(1,4);S.bm=[.1,.2,.25,.5][rint(0,3)];S.bu=rint(4,20);S.bv=rint(2,S.bu);S.dt=[.02,.05,.1][rint(0,2)];S.tau=0;if(!sim.matches('.q-image,.q-words'))mode('q-words');render()};
  render();return()=>{loop.stop();B.stop()}}});
}
