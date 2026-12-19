/* Normal distribution: move the mean and standard deviation, and shade probabilities. */
{
const erf=x=>{const s=Math.sign(x),a=Math.abs(x),t=1/(1+.3275911*a),y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-a*a);return s*y};
const Phi=z=>.5*(1+erf(z/Math.SQRT2));
const T={lt:'P(X < b)',gt:'P(X > a)',btw:'P(a < X < b)'};
SIMS.push({id:'normal-distribution',title:'Normal distribution',topic:'Statistics',
 about:'Change the mean and standard deviation, shade an area and read the probability.',
 words:'normal distribution bell curve mean standard deviation sigma mu probability z score standardise standardize statistics gaussian shaded area',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M0 170H340" stroke="var(--soft)" stroke-width="2"/><path d="M170 20C215 20 230 170 330 168H170Z" fill="var(--yellow)"/><path d="M10 168C110 170 125 20 170 20S230 170 330 168" fill="none" stroke="var(--blue)" stroke-width="5"/><path d="M170 20V170" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 5"/></svg>`,
 open(root){
  const S={mu:0,sd:1,t:'btw',a:-1,b:1};
  const inp=(id,l)=>`<label for="${id}">${l}<input type="number" id="${id}" step="any"></label>`;
  const sim=simFrame(root,{title:'Normal distribution',ask:['Hide the shading','Hide the answer'],key:'Blue: the normal curve. Yellow: the probability, as an area. The dashed line is the mean.',
   controls:`<div class="two">${inp('mu','Mean, μ')}${inp('sd','Standard deviation, σ')}</div><p class="err" id="err" role="alert"></p>
   ${slider('mus','Move the mean')}${slider('sds','Stretch the curve (σ)')}
   <div><h2>Find</h2><div class="seg" id="ty">${Object.entries(T).map(([k,v])=>`<button data-t="${k}" class="m" style="font-size:17px">${v.replace(/([abX])/g,'<i>$1</i>')}</button>`).join('')}</div></div>
   <div class="two"><div id="abox">${inp('a','<i>a</i> =')}</div><div id="bbox">${inp('b','<i>b</i> =')}</div></div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words" id="say" aria-live="polite"></div></div>`});
  const plane=new Plane($('#board',sim),{w:10,h:.55,cy:.2});
  const pdf=x=>Math.exp(-(((x-S.mu)/S.sd)**2)/2)/(S.sd*Math.sqrt(2*Math.PI));
  const fit=()=>{const top=1/(S.sd*Math.sqrt(2*Math.PI));plane.home({w:10*S.sd,h:top*1.45,cx:S.mu,cy:top*.6})};
  const sl=[wireSlider(sim,'mus',{min:-100,max:200,step:.5,get:()=>S.mu,set:v=>{S.mu=v;render()},show:v=>num(v)}),wireSlider(sim,'sds',{min:.1,max:50,step:.1,get:()=>S.sd,set:v=>{S.sd=v;render()},show:v=>num(v)})];
  const range=()=>[S.t==='gt'?S.a:S.t==='btw'?S.a:-Infinity,S.t==='lt'?S.b:S.t==='btw'?S.b:Infinity];
  function say(){const[lo,hi]=range(),z=x=>(x-S.mu)/S.sd,p=Phi(z(hi))-Phi(z(lo)),Z=x=>`${frac(`${num(x)} − ${num(S.mu)}`,num(S.sd))} = ${num(z(x),3)}`;
    if(S.t==='btw'&&!(S.b>S.a)){$('#say',sim).innerHTML='<p><i>b</i> must be bigger than <i>a</i>.</p>';return}
    const zs=[S.t!=='lt'?`<p class="m">z for <i>a</i>: ${Z(S.a)}</p>`:'',S.t!=='gt'?`<p class="m">z for <i>b</i>: ${Z(S.b)}</p>`:''].join('');
    const name=T[S.t].replace('a',num(S.a)).replace('b',num(S.b)).replace('X','<i>X</i>');
    $('#say',sim).innerHTML=`<p class="m" style="font-size:18px"><i>X</i> ~ N(${num(S.mu)}, ${num(S.sd)}²)</p>${zs}<div class="big">${name} = ${p.toFixed(4)}</div><p>That is about ${num(p*100,1)}% of the area under the curve.</p>`}
  function render(){sl.forEach(f=>f());$$('#ty button',sim).forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===S.t));$('#abox',sim).hidden=S.t==='lt';$('#bbox',sim).hidden=S.t==='gt';
    for(const k of['mu','sd','a','b']){const e=$('#'+k,sim);if(e!==document.activeElement)e.value=S[k]}say();plane.paint()}
  plane.draw=p=>{const c=p.c,g=p.g,[lo,hi]=range(),x0=Math.max(lo,p.ux(0)),x1=Math.min(hi,p.ux(p.w));
    if(!sim.classList.contains('q-image')&&x1>x0){g.beginPath();g.moveTo(p.px(x0),p.py(0));for(let X=p.px(x0);X<=p.px(x1);X+=1)g.lineTo(X,p.py(pdf(p.ux(X))));g.lineTo(p.px(x1),p.py(pdf(x1)));g.lineTo(p.px(x1),p.py(0));g.closePath();g.globalAlpha=.8;g.fillStyle=c.yellow;g.fill();g.globalAlpha=1;
      for(const x of[lo,hi])if(Number.isFinite(x)){p.line([p.px(x),p.py(0)],[p.px(x),p.py(pdf(x))],c.ink,2);p.text(num(x),p.px(x),p.py(0)-8,c.ink,'center','500 15px Lexend, sans-serif')}}
    p.line([p.px(S.mu),p.py(0)],[p.px(S.mu),p.py(pdf(S.mu))],c.ink,1.5,[6,5]);p.text('μ',p.px(S.mu)+8,p.py(pdf(S.mu))-8,c.ink,'left','italic 500 20px "STIX Two Text",serif');
    p.curve(pdf,c.blue,3.5)};
  const mode=wireFrame(sim,plane,()=>plane.paint());
  for(const k of['mu','sd','a','b'])$('#'+k,sim).oninput=e=>{const v=+e.target.value;if(e.target.value===''||!Number.isFinite(v))return;if(k==='sd'&&v<=0){$('#err',sim).textContent='σ must be bigger than 0.';return}$('#err',sim).textContent='';S[k]=v;if(k==='mu'||k==='sd')fit();render()};
  $$('#ty button',sim).forEach(b=>b.onclick=()=>{S.t=b.dataset.t;render()});
  $('#zhome',sim).onclick=()=>fit();
  $('#rnd',sim).onclick=()=>{const p=a=>a[Math.floor(Math.random()*a.length)];S.mu=p([0,10,20,50,60,100,170]);S.sd=p([1,2,4,5,8,10,15]);if(S.mu===0)S.sd=1;S.t=p(Object.keys(T));
    const k=()=>p([-2,-1.5,-1,-.5,.5,1,1.5,2]);let A=k(),B=k();if(A>B)[A,B]=[B,A];if(A===B)B=A+1;S.a=S.mu+A*S.sd;S.b=S.mu+B*S.sd;fit();if(!sim.matches('.q-image,.q-words'))mode('q-words');render()};
  fit();render();return()=>plane.stop()}});
}
