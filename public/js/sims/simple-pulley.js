/* Motion of connected bodies over a simple pulley, and what happens when the string is cut. */
{
SIMS.push({id:'simple-pulley',title:'Simple pulley',topic:'Mechanics',
 about:'Two masses connected by a string over a smooth pulley: their acceleration, the tension, the pressure on the pulley, and cutting the string.',
 words:'motion of connected bodies simple pulley two masses string tension acceleration pressure on the pulley P = 2T cut the string newton dynamics mechanics',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M170 0V30" stroke="var(--ink)" stroke-width="4"/><circle cx="170" cy="45" r="28" fill="var(--tint)" stroke="var(--ink)" stroke-width="4"/><path d="M142 45V120M198 45V80" stroke="var(--ink)" stroke-width="3"/><rect x="117" y="120" width="50" height="50" fill="var(--blue)"/><rect x="178" y="80" width="40" height="40" fill="var(--red)"/></svg>`,
 open(root){
  const S={m1:3,m2:2,t:0,cut:false,tc:1};
  const sim=simFrame(root,{title:'Simple pulley',ask:['Hide the forces','Hide the working'],key:'Blue: the heavier mass m₁. Red: the lighter mass m₂. Green: the tension T in the string. Press Play to release them from rest.',
   controls:`<div class="two"><label>Mass <i>m</i><sub>1</sub> (kg)<input type="number" id="m1" step="0.1" min="0.1"></label><label>Mass <i>m</i><sub>2</sub> (kg)<input type="number" id="m2" step="0.1" min="0.1"></label></div>
   ${slider('tt','Time since release')}<div class="two"><button class="main-btn" id="play">Play</button><button id="reset">Back to the start</button></div>
   <div class="seg"><button id="cut" aria-pressed="false">Cut the string</button></div><div id="cbox"><label>Cut it at <i>t</i> = (s)<input type="number" id="tc" step="0.1" min="0"></label></div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words lines" id="say" aria-live="polite"></div></div>`});
  const acc=()=>(S.m1-S.m2)*G/(S.m1+S.m2),ten=()=>S.m2*(G+acc()),TMAX=3;
  /* how far each mass has moved down (+) at time t */
  const pos=t=>{const a=acc();if(!S.cut||t<=S.tc)return[a*t*t/2,-a*t*t/2];const v=a*S.tc,d=a*S.tc*S.tc/2,u=t-S.tc;return[d+v*u+G*u*u/2,-(d+v*u-G*u*u/2)]};
  const B=pictureBoard(sim,$('#board',sim),(g,w,h,c)=>{const cx=w*.45,r=Math.min(46,w*.07),py=60,sc=Math.min(60,(h-170)/4.5),hide=sim.classList.contains('q-image'),[d1,d2]=pos(S.t),cutNow=S.cut&&S.t>S.tc;
    g.strokeStyle=c.ink;g.lineWidth=4;g.beginPath();g.moveTo(cx-80,10);g.lineTo(cx+80,10);g.moveTo(cx,10);g.lineTo(cx,py);g.stroke();g.fillStyle=c.tint;g.beginPath();g.arc(cx,py,r,0,7);g.fill();g.stroke();g.fillStyle=c.ink;g.beginPath();g.arc(cx,py,5,0,7);g.fill();
    const base=py+150,s1=Math.min(Math.max(10,22*Math.cbrt(S.m1)),50),s2=Math.min(Math.max(10,22*Math.cbrt(S.m2)),50),y1=base+d1*sc,y2=base+d2*sc,gy=h-24;
    g.fillStyle=c.soft;g.fillRect(0,gy,w,24);
    g.lineWidth=2.5;g.beginPath();g.moveTo(cx-r,py);g.lineTo(cx-r,cutNow?py+60:Math.min(y1,gy-2*s1));g.moveTo(cx+r,py);g.lineTo(cx+r,cutNow?py+60:Math.min(y2,gy-2*s2));g.stroke();
    if(cutNow){g.beginPath();g.moveTo(cx-r,Math.min(y1,gy-2*s1));g.lineTo(cx-r,Math.min(y1,gy-2*s1)-30);g.moveTo(cx+r,Math.min(y2,gy-2*s2));g.lineTo(cx+r,Math.min(y2,gy-2*s2)-30);g.stroke()}
    const Y1=Math.min(y1,gy-2*s1),Y2=Math.min(y2,gy-2*s2);g.fillStyle=c.blue;g.fillRect(cx-r-s1,Y1,2*s1,2*s1);g.fillStyle=c.red;g.fillRect(cx+r-s2,Y2,2*s2,2*s2);
    ptext(g,'m₁ = '+num(S.m1)+' kg',cx-r-s1-10,Y1+s1+6,c.blue,'right',undefined,c.panel);ptext(g,'m₂ = '+num(S.m2)+' kg',cx+r+s2+10,Y2+s2+6,c.red,'left',undefined,c.panel);
    if(!hide&&!cutNow&&Math.abs(S.m1-S.m2)>=0){const k=Math.min(4,90/Math.max(S.m1*G,1)),T=ten();parrow(g,cx-r,Y1,cx-r,Y1-T*k,c.green,4);parrow(g,cx+r,Y2,cx+r,Y2-T*k,c.green,4);ptext(g,'T',cx-r+12,Y1-T*k+16,c.green,'left','italic 500 20px "STIX Two Text",serif');
      parrow(g,cx-r,Y1+2*s1,cx-r,Y1+2*s1+S.m1*G*k,c.ink,3);parrow(g,cx+r,Y2+2*s2,cx+r,Y2+2*s2+S.m2*G*k,c.ink,3);ptext(g,'m₁g',cx-r+8,Y1+2*s1+S.m1*G*k,c.ink,'left','italic 500 18px "STIX Two Text",serif');ptext(g,'m₂g',cx+r+8,Y2+2*s2+S.m2*G*k,c.ink,'left','italic 500 18px "STIX Two Text",serif')}
    ptext(g,'t = '+num(S.t,2)+' s',w-20,30,c.ink,'right','600 16px Lexend, sans-serif');if(cutNow)ptext(g,'string cut at t = '+num(S.tc)+' s',w-20,54,c.red,'right','14px Lexend, sans-serif')});
  const st=wireSlider(sim,'tt',{min:0,max:TMAX,step:.05,get:()=>S.t,set:v=>{loop.stop();S.t=v;render()},show:v=>num(v)+' s'});
  const loop=looper(dt=>{S.t+=dt*.7;if(S.t>=TMAX){S.t=TMAX;render();return false}render()});
  function render(){st();for(const k of['m1','m2','tc']){const e=$('#'+k,sim);if(e!==document.activeElement)e.value=S[k]}$('#cut',sim).setAttribute('aria-pressed',S.cut);$('#cbox',sim).hidden=!S.cut;
    const a=acc(),T=ten(),t=S.t,eq=Math.abs(S.m1-S.m2)<1e-9;let x='';
    x=`<p class="m"><i>m</i><sub>1</sub>: <i>m</i><sub>1</sub><i>g</i> − <i>T</i> = <i>m</i><sub>1</sub><i>a</i> &nbsp; (1)</p><p class="m"><i>m</i><sub>2</sub>: <i>T</i> − <i>m</i><sub>2</sub><i>g</i> = <i>m</i><sub>2</sub><i>a</i> &nbsp; (2)</p>
     <p class="m">Adding: <i>a</i> = ${frac('<i>m</i><sub>1</sub> − <i>m</i><sub>2</sub>','<i>m</i><sub>1</sub> + <i>m</i><sub>2</sub>')} × <i>g</i> = ${frac(`${num(S.m1)} − ${num(S.m2)}`,`${num(S.m1)} + ${num(S.m2)}`)} × 9.8</p>
     <div class="big" style="font-size:20px"><i>a</i> = ${num(a,3)} m/s², <i>T</i> = ${num(T,3)} N</div><p class="m">Pressure on the pulley <i>P</i> = 2<i>T</i> = ${num(2*T,3)} N</p>`;
    if(eq)x+='<p><b>The masses are equal: the system stays at rest (or moves uniformly).</b></p>';else if(a<0)x+=`<p><b><i>a</i> is negative: <i>m</i><sub>2</sub> is the heavier mass, so it goes down.</b></p>`;
    const tt=S.cut?Math.min(t,S.tc):t;x+=`<p class="m">After ${num(tt,2)} s: <i>v</i> = <i>at</i> = ${num(Math.abs(a)*tt,3)} m/s, <i>s</i> = ½<i>at</i>² = ${num(Math.abs(a)*tt*tt/2,3)} m; the masses are ${num(Math.abs(a)*tt*tt,3)} m apart vertically (2<i>s</i>).</p>`;
    if(S.cut&&t>S.tc){const v=Math.abs(a)*S.tc,u=t-S.tc,up=v*v/(2*G);x+=`<p style="margin-top:6px"><b>After the string is cut:</b> the heavier mass falls with acceleration <i>g</i>, starting at ${num(v,3)} m/s. The lighter mass keeps rising, slowing down by <i>g</i>, rises another ${num(up,3)} m (in ${num(v/G,3)} s), then falls freely.</p>`}
    $('#say',sim).innerHTML=x;B.paint()}
  const mode=wireFrame(sim,B.view,()=>B.paint());
  $('#play',sim).onclick=()=>{if(S.t>=TMAX-1e-9)S.t=0;loop.start()};$('#reset',sim).onclick=()=>{loop.stop();S.t=0;render()};$('#cut',sim).onclick=()=>{S.cut=!S.cut;render()};
  for(const k of['m1','m2','tc'])$('#'+k,sim).oninput=e=>{const v=+e.target.value;if(e.target.value===''||!Number.isFinite(v))return;S[k]=k==='tc'?Math.max(0,Math.min(TMAX,v)):Math.max(.05,Math.min(500,v));render()};
  $('#rnd',sim).onclick=()=>{loop.stop();const p=[[3,2],[5,3],[2.8,2.1],[7,3],[4,1],[0.1,0.075],[6,4]][rint(0,6)];[S.m1,S.m2]=p;S.t=[.5,1,1.5,2][rint(0,3)];S.cut=false;if(!sim.matches('.q-image,.q-words'))mode('q-words');render()};
  render();return()=>{loop.stop();B.stop()}}});
}
