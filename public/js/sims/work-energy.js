/* Work, kinetic energy, the principle of work and energy, potential energy and power, for a body pulled up a slope. */
{
SIMS.push({id:'work-energy',title:'Work, energy and power',topic:'Mechanics',
 about:'A body pulled along a slope: work done by each force, kinetic and potential energy, the work–energy principle, and power.',
 words:'work done force displacement kinetic energy potential energy principle of work and energy T − T0 = W power watt resistance friction inclined plane slope dynamics mechanics',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M20 170L320 170L320 50Z" fill="var(--tint)" stroke="var(--ink)" stroke-width="3"/><rect x="150" y="80" width="50" height="40" fill="var(--blue)" transform="rotate(-21.8 175 100)"/><path d="M200 90L270 62" stroke="var(--red)" stroke-width="5"/><rect x="30" y="20" width="22" height="60" fill="#16a34a"/><rect x="60" y="45" width="22" height="35" fill="var(--yellow)"/></svg>`,
 open(root){
  const S={m:5,al:30,F:60,th:30,R:5,v0:0,s:4,f:1,res:true};
  const sim=simFrame(root,{title:'Work, energy and power',ask:['Hide the energy bars','Hide the working'],key:'The body is pulled up the slope through distance s. Red: the pulling force F. Black: the weight mg. Grey: the resistance R. Purple: the two components of F. The bars show the work done and the energy.',
   controls:`<div class="two"><label>Mass <i>m</i> (kg)<input type="number" id="m" step="1" min="0.1"></label><label>Slope angle (°)<input type="number" id="al" step="5" min="0" max="80"></label>
   <label>Pulling force <i>F</i> (N)<input type="number" id="F" step="5" min="0"></label><label>Angle of <i>F</i> with the slope (°)<input type="number" id="th" step="5" min="0" max="80"></label>
   <label>Resistance <i>R</i> (N)<input type="number" id="R" step="1" min="0"></label><label>Starting speed <i>v</i><sub>0</sub> (m/s)<input type="number" id="v0" step="1" min="0"></label>
   <label>Distance <i>s</i> (m)<input type="number" id="s" step="1" min="0.1"></label></div>
   <div class="seg"><button id="res" aria-pressed="true">Resolve <i>F</i> into two components</button></div>
   <div class="two"><button class="main-btn" id="play">Play</button><button id="reset">Back to the start</button></div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words lines" id="say" aria-live="polite"></div></div>`});
  const rad=d=>d*Math.PI/180;
  const calc=()=>{const Fc=S.F*Math.cos(rad(S.th)),wg=S.m*G*Math.sin(rad(S.al)),net=Fc-S.R-wg,a=net/S.m;let s=S.s,v2=S.v0**2+2*a*S.s,stop=false;
    if(v2<0){stop=true;s=a<0?S.v0**2/(-2*a):0;v2=0}const v=Math.sqrt(v2),time=Math.abs(a)>1e-9?(v-S.v0)/a:(S.v0>0?s/S.v0:0);
    return{Fc,wg,a,s,v,stop,WF:Fc*s,WR:-S.R*s,Wg:-wg*s,h:s*Math.sin(rad(S.al)),T0:S.m*S.v0**2/2,T:S.m*v2/2,time}};
  const B=pictureBoard(sim,$('#board',sim),(g,w,h,c)=>{const k=calc(),al=rad(S.al),bx0=50,by0=h-40,L=w<600?Math.min(w*.82,(h-230)/Math.max(.2,Math.sin(al))):Math.min(w*.62,(h-90)/Math.max(.2,Math.sin(al))*.95),ex=bx0+L*Math.cos(al),ey=by0-L*Math.sin(al);
    g.fillStyle=c.tint;g.strokeStyle=c.ink;g.lineWidth=3;g.beginPath();g.moveTo(bx0,by0);g.lineTo(ex,by0);g.lineTo(ex,ey);g.closePath();g.fill();g.stroke();
    const sc=(L*.8)/Math.max(S.s,1e-9),d=k.s*S.f*sc,ux=Math.cos(al),uy=-Math.sin(al),start=[bx0+L*.06*ux,by0+L*.06*uy],P=[start[0]+d*ux,start[1]+d*uy],nx=-uy,ny=ux;
    g.save();g.translate(P[0],P[1]);g.rotate(-al);g.fillStyle=c.blue;g.fillRect(-22,-40,44,40);g.restore();
    const ctr=[P[0]-20*nx*-1,P[1]-20*ny*-1];const cx=P[0]+20*Math.sin(al),cy=P[1]-20*Math.cos(al);
    const fs=Math.min(1.4,90/Math.max(S.F,S.m*G,1));if(S.F){const ang=-al-rad(S.th);parrow(g,cx,cy,cx+S.F*fs*Math.cos(ang),cy+S.F*fs*Math.sin(ang),c.red,4);ptext(g,'F',cx+S.F*fs*Math.cos(ang)+10,cy+S.F*fs*Math.sin(ang),c.red,'left','italic 500 20px "STIX Two Text",serif');
      if(S.res&&S.th>0){const t=rad(S.th),A=S.F*fs*Math.cos(t),Bn=S.F*fs*Math.sin(t),n=[-Math.sin(al),-Math.cos(al)],a1=[cx+A*ux,cy+A*uy],b1=[cx+Bn*n[0],cy+Bn*n[1]],tip=[a1[0]+Bn*n[0],a1[1]+Bn*n[1]];
        g.save();g.setLineDash([5,4]);g.strokeStyle=c.purple;g.lineWidth=1.5;g.beginPath();g.moveTo(a1[0],a1[1]);g.lineTo(tip[0],tip[1]);g.lineTo(b1[0],b1[1]);g.stroke();g.restore();
        parrow(g,cx,cy,a1[0],a1[1],c.purple,3.5);parrow(g,cx,cy,b1[0],b1[1],c.purple,3.5);
        ptext(g,'F cos θ',a1[0]+8,a1[1]+20,c.purple,'left','italic 500 17px "STIX Two Text",serif',c.tint);ptext(g,'F sin θ',b1[0]-8,b1[1]-6,c.purple,'right','italic 500 17px "STIX Two Text",serif',c.panel)}}
    parrow(g,cx,cy,cx,cy+S.m*G*fs,c.ink,3);ptext(g,'mg',cx+8,cy+S.m*G*fs,c.ink,'left','italic 500 18px "STIX Two Text",serif');if(S.R){parrow(g,cx,cy,cx-ux*S.R*fs*2,cy-uy*S.R*fs*2,c.soft,3);ptext(g,'R',cx-ux*S.R*fs*2-12,cy-uy*S.R*fs*2,c.soft,'right','italic 500 18px "STIX Two Text",serif')}
    const endP=[start[0]+k.s*sc*ux,start[1]+k.s*sc*uy];g.setLineDash([5,5]);g.strokeStyle=c.soft;g.lineWidth=1.5;g.beginPath();g.moveTo(start[0]+12*nx*0,start[1]+14);g.lineTo(endP[0],endP[1]+14);g.stroke();g.setLineDash([]);ptext(g,'s = '+num(k.s,2)+' m',(start[0]+endP[0])/2,(start[1]+endP[1])/2+34,c.soft,'center','14px Lexend, sans-serif');
    ptext(g,'v = '+num(Math.sqrt(Math.max(0,S.v0**2+2*k.a*k.s*S.f)),2)+' m/s',20,26,c.ink,'left','600 16px Lexend, sans-serif');ptext(g,'α = '+num(S.al)+'°',ex-14,by0-10,c.ink,'right','14px Lexend, sans-serif');
    if(!sim.classList.contains('q-image')){const bars=[['W by F',k.WF,c.red],['W by R',k.WR,c.soft],['W by mg',k.Wg,c.ink],['T − T₀',k.T-k.T0,c.green]],bx=w-250,bw=40,base=150,M=Math.max(1,...bars.map(b=>Math.abs(b[1]))),Hm=100;
      g.strokeStyle=c.line;g.beginPath();g.moveTo(bx-10,base);g.lineTo(bx+4*55,base);g.stroke();bars.forEach(([n,v,col],i)=>{const x=bx+i*55,hh=v/M*Hm*S.f;g.fillStyle=col;g.fillRect(x,Math.min(base,base-hh),bw,Math.abs(hh));ptext(g,n,x+bw/2,base+(v>=0?18:-Math.abs(hh)-10+ (hh<0?Math.abs(hh)+28:0)),c.ink,'center','12px Lexend, sans-serif');ptext(g,num(v*S.f,1)+' J',x+bw/2,v>=0?base-Math.abs(hh)-6:base+Math.abs(hh)+16,col,'center','600 12px Lexend, sans-serif')})}});
  const loop=looper(dt=>{const k=calc();S.f+=dt/Math.max(.6,Math.min(4,k.time||2));if(S.f>=1){S.f=1;B.paint();return false}B.paint()});
  function render(){$('#res',sim).setAttribute('aria-pressed',S.res);for(const k of['m','al','F','th','R','v0','s']){const e=$('#'+k,sim);if(e!==document.activeElement)e.value=S[k]}const k=calc();
    $('#say',sim).innerHTML=(k.stop?`<p style="color:var(--red)"><b>${k.s>0?`The body stops after ${num(k.s,3)} m, before reaching ${num(S.s)} m.`:'The pulling force is not enough to move the body up the slope.'}</b></p>`:'')+
     (S.th>0?`<p class="m">Resolving <i>F</i>: along the slope <i>F</i> cos ${num(S.th)}° = ${num(k.Fc,3)} N, perpendicular to the slope <i>F</i> sin ${num(S.th)}° = ${num(S.F*Math.sin(rad(S.th)),3)} N</p>
     <p>Only <i>F</i> cos θ does work. <i>F</i> sin θ is perpendicular to the motion, so it does no work, but it lifts the body slightly: reaction <i>N</i> = <i>mg</i> cos ${num(S.al)}° − <i>F</i> sin ${num(S.th)}° = ${num(S.m*G*Math.cos(rad(S.al))-S.F*Math.sin(rad(S.th)),3)} N</p>`:'')+
     `<p class="m">Work by <i>F</i> = <i>F</i> cos ${num(S.th)}° × <i>s</i> = ${num(k.WF,2)} J</p><p class="m">Work against <i>R</i> = −<i>R s</i> = ${num(k.WR,2)} J</p><p class="m">Work by the weight = −<i>mg</i> sin ${num(S.al)}° × <i>s</i> = −<i>mgh</i> = ${num(k.Wg,2)} J</p>
     <p class="m"><i>T</i><sub>0</sub> = ½<i>mv</i><sub>0</sub>² = ${num(k.T0,2)} J, &nbsp;<i>T</i> = ½<i>mv</i>² = ${num(k.T,2)} J</p><div class="big" style="font-size:20px"><i>T</i> − <i>T</i><sub>0</sub> = <i>W</i> = ${num(k.T-k.T0,2)} J, so <i>v</i> = ${num(k.v,3)} m/s</div>
     <p>Gain in potential energy = <i>mgh</i> = ${num(S.m)} × 9.8 × ${num(k.h,3)} = ${num(-k.Wg,2)} J (height gained ${num(k.h,3)} m)</p>
     <p class="m">Power of <i>F</i> at the end = <i>F</i> cos ${num(S.th)}° × <i>v</i> = ${num(k.Fc*k.v,2)} W${k.time>0?`, average power = ${frac('work by <i>F</i>','time')} = ${num(k.WF/k.time,2)} W (time ${num(k.time,3)} s)`:''}</p>`;B.paint()}
  const mode=wireFrame(sim,B.view,()=>B.paint());
  $('#play',sim).onclick=()=>{S.f=0;loop.start()};$('#res',sim).onclick=()=>{S.res=!S.res;render()};$('#reset',sim).onclick=()=>{loop.stop();S.f=0;B.paint()};
  for(const k of['m','al','F','th','R','v0','s'])$('#'+k,sim).oninput=e=>{const v=+e.target.value;if(e.target.value===''||!Number.isFinite(v))return;S[k]=Math.max(k==='m'||k==='s'?.1:0,Math.min(['al','th'].includes(k)?80:1000,v));S.f=1;render()};
  $('#rnd',sim).onclick=()=>{loop.stop();S.m=rint(2,10);S.al=[0,10,20,30,45][rint(0,4)];S.F=rint(4,16)*5;S.th=[0,0,30,60][rint(0,3)];S.R=rint(0,10);S.v0=rint(0,4);S.s=rint(2,10);S.f=1;if(!sim.matches('.q-image,.q-words'))mode('q-words');render()};
  render();return()=>{loop.stop();B.stop()}}});
}
