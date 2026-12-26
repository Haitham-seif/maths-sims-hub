/* Lift motion: the reaction of the floor (or the tension in a spring scale) when a lift accelerates. */
{
const C={rest:['At rest or uniform velocity',0,0],upfast:['Going up, speeding up',1,1],upslow:['Going up, slowing down',1,-1],downfast:['Going down, speeding up',-1,-1],downslow:['Going down, slowing down',-1,1]};
SIMS.push({id:'lift-motion',title:'Lift motion',topic:'Mechanics',
 about:'A body in an accelerating lift: the reaction of the floor or the scale reading, and real and apparent weight.',
 words:'lift elevator motion reaction pressure on the floor spring scale tension apparent weight real weight newton second law acceleration dynamics mechanics N = m(g+a)',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><rect x="110" y="15" width="120" height="165" rx="6" fill="var(--tint)" stroke="var(--ink)" stroke-width="4"/><rect x="145" y="110" width="50" height="45" fill="var(--blue)"/><path d="M170 105V40" stroke="#16a34a" stroke-width="5"/><path d="M170 160V185" stroke="var(--red)" stroke-width="5"/><path d="M265 140V50" stroke="var(--ink)" stroke-width="4"/><path d="M265 44l-9 16h18z" fill="var(--ink)"/></svg>`,
 open(root){
  const S={m:60,a:2,c:'upfast',hang:false};let y=0;
  const sim=simFrame(root,{title:'Lift motion',ask:['Hide the forces','Hide the working'],key:'Blue: the body. Red: its weight mg. Green: the reaction N of the floor (or the tension T in the spring scale). The black arrow is the lift’s acceleration.',
   controls:`<div><h2>The lift is</h2><div class="rows" id="cs" style="gap:6px">${Object.entries(C).map(([k,v])=>`<button data-c="${k}">${v[0]}</button>`).join('')}</div></div>
   <div class="two"><label>Mass of the body (kg)<input type="number" id="m" step="1" min="0"></label><label>Acceleration (m/s²)<input type="number" id="a" step="0.1" min="0"></label></div>
   <div class="seg"><button data-h="">Body on the floor</button><button data-h="1">Hanging from a spring scale</button></div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words lines" id="say" aria-live="polite"></div></div>`});
  const up=()=>C[S.c][2]*(S.c==='rest'?0:S.a),R=()=>S.m*(G+up());
  const B=pictureBoard(sim,$('#board',sim),(g,w,h,c)=>{const cx=w*.42,cw=Math.min(240,w*.42),ch=Math.min(h*.8,360),top=(h-ch)/2,x0=cx-cw/2,hide=sim.classList.contains('q-image');
    g.strokeStyle=c.line;g.lineWidth=1.5;for(let k=-1;k<12;k++){const yy=((k*60+y)%720+720)%720-60;g.beginPath();g.moveTo(x0-40,yy);g.lineTo(x0-14,yy);g.moveTo(x0+cw+14,yy);g.lineTo(x0+cw+40,yy);g.stroke()}
    g.fillStyle=c.tint;g.strokeStyle=c.ink;g.lineWidth=4;g.beginPath();g.roundRect(x0,top,cw,ch,8);g.fill();g.stroke();g.beginPath();g.moveTo(cx,0);g.lineTo(cx,top);g.stroke();
    const bw=70,bh=60;let by;
    if(S.hang){by=top+ch*.42;g.lineWidth=2;g.beginPath();g.moveTo(cx,top);for(let i=0;i<10;i++)g.lineTo(cx+(i%2?10:-10),top+12+i*((by-top-70)/10));g.lineTo(cx,by-50);g.stroke();g.fillStyle=c.panel;g.fillRect(cx-28,by-50,56,40);g.strokeRect(cx-28,by-50,56,40);ptext(g,num(R()/G,1),cx,by-23,c.ink,'center','600 15px Lexend, sans-serif');g.beginPath();g.moveTo(cx,by-10);g.lineTo(cx,by);g.stroke()}
    else{by=top+ch-bh-22;g.fillStyle=c.soft;g.fillRect(cx-50,top+ch-22,100,18);ptext(g,num(R()/G,1)+' kg.wt',cx,top+ch-8,c.panel,'center','600 13px Lexend, sans-serif')}
    g.fillStyle=c.blue;g.fillRect(cx-bw/2,by,bw,bh);ptext(g,num(S.m)+' kg',cx,by+bh/2+6,'#fff','center','600 15px Lexend, sans-serif');
    if(!hide){const k=Math.min(1.1,(ch*.32)/Math.max(R(),S.m*G));parrow(g,cx,by+bh/2,cx,by+bh/2+S.m*G*k,c.red,5);ptext(g,'mg = '+num(S.m*G,1)+' N',cx+16,by+bh/2+S.m*G*k-4,c.red,'left',undefined,c.tint);
      if(R()>1e-9){parrow(g,cx,by+bh/2,cx,by+bh/2-R()*k,c.green,5);ptext(g,(S.hang?'T = ':'N = ')+num(R(),1)+' N',cx+16,by+bh/2-R()*k+12,c.green,'left',undefined,c.tint)}}
    const ax=x0+cw+70,u=up();if(Math.abs(u)>1e-9){parrow(g,ax,h/2+(u>0?40:-40),ax,h/2+(u>0?-40:40),c.ink,4);ptext(g,'a = '+num(Math.abs(u))+' m/s²',ax+14,h/2+5,c.ink,'left')}else ptext(g,'a = 0',ax,h/2,c.ink,'left');
    const v=C[S.c][1];ptext(g,v>0?'moving up':v<0?'moving down':'at rest or steady',ax,h/2+80,c.soft,'left','14px Lexend, sans-serif')});
  const loop=looper(dt=>{y+=C[S.c][1]*dt*90;B.paint()});
  function render(){$$('#cs button',sim).forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===S.c));$$('[data-h]',sim).forEach(b=>b.setAttribute('aria-pressed',!!b.dataset.h===S.hang));for(const k of['m','a']){const e=$('#'+k,sim);if(e!==document.activeElement)e.value=S[k]}
    const u=up(),r=R(),F=S.hang?'<i>T</i>':'<i>N</i>',a=num(S.a);
    const eq=u>0?`${F} − <i>mg</i> = <i>ma</i> &nbsp;⟹&nbsp; ${F} = <i>m</i>(<i>g</i> + <i>a</i>) = ${num(S.m)}(9.8 + ${a})`:u<0?`<i>mg</i> − ${F} = <i>ma</i> &nbsp;⟹&nbsp; ${F} = <i>m</i>(<i>g</i> − <i>a</i>) = ${num(S.m)}(9.8 − ${a})`:`${F} = <i>mg</i> = ${num(S.m)} × 9.8`;
    $('#say',sim).innerHTML=`<p class="m">${eq}</p><div class="big" style="font-size:21px">${F} = ${num(r,2)} N = ${num(r/G,2)} kg.wt</div>
     <p>Real weight: ${num(S.m*G,1)} N (${num(S.m)} kg.wt). The scale shows the <b>apparent weight</b>: ${num(r/G,2)} kg.wt.</p>
     <p>${Math.abs(u)<1e-9?'Apparent weight = real weight.':u>0?'Apparent weight is <b>more</b> than the real weight (acceleration upwards).':r<=1e-9?'<b>N = 0: the body is weightless (the lift falls freely).</b>':'Apparent weight is <b>less</b> than the real weight (acceleration downwards).'}</p>${S.hang?'':`<p>The pressure of the body on the floor is equal to <i>N</i>.</p>`}`;
    if(r<-1e-9)$('#say',sim).innerHTML='<p>The acceleration downwards is more than g, so the body would leave the floor. Use a smaller acceleration.</p>';B.paint()}
  const mode=wireFrame(sim,B.view,()=>B.paint());
  $$('#cs button',sim).forEach(b=>b.onclick=()=>{S.c=b.dataset.c;render()});$$('[data-h]',sim).forEach(b=>b.onclick=()=>{S.hang=!!b.dataset.h;render()});
  for(const k of['m','a'])$('#'+k,sim).oninput=e=>{const v=+e.target.value;if(e.target.value===''||!Number.isFinite(v))return;S[k]=Math.max(0,Math.min(k==='m'?1000:20,v));render()};
  $('#rnd',sim).onclick=()=>{S.c=Object.keys(C)[rint(0,4)];S.m=rint(4,16)*5;S.a=[.5,1,1.4,2,2.45,4.9][rint(0,5)];S.hang=Math.random()<.4;if(!sim.matches('.q-image,.q-words'))mode('q-words');render()};
  render();loop.start();return()=>{loop.stop();B.stop()}}});
}
