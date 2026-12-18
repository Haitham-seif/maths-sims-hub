/* Moving graphs: y = a f(b(x − h)) + k */
{
/* Reads a typed function such as 2x^2 - 3 or sin(x)/x. Never runs typed text as code. */
function readFunction(src){
  const t=src.toLowerCase().replace(/\s+/g,'').replace(/−/g,'-').replace(/[×·]/g,'*').replace(/÷/g,'/').replace(/π/g,'pi').replace(/²/g,'^2').replace(/³/g,'^3').replace(/√/g,'sqrt').match(/\d*\.?\d+|sqrt|sin|cos|tan|abs|ln|log|exp|pi|[xe]|[-+*/^()|]|./g)||[];
  let i=0,trig=false;const fn={sqrt:Math.sqrt,abs:Math.abs,ln:Math.log,log:Math.log10,exp:Math.exp};
  const isNum=s=>/^\d*\.?\d+$/.test(s||''),starts=s=>isNum(s)||/^(sqrt|sin|cos|tan|abs|ln|log|exp|pi|x|e|\()$/.test(s||'');
  const need=c=>{if(t[i++]!==c)throw Error(`I expected “${c}”`)};
  const sum=()=>{let a=prod();while(t[i]==='+'||t[i]==='-'){const o=t[i++],l=a,r=prod();a=o==='+'?(x,u)=>l(x,u)+r(x,u):(x,u)=>l(x,u)-r(x,u)}return a};
  const prod=()=>{let a=neg();for(;;){const l=a;if(t[i]==='*'){i++;const r=neg();a=(x,u)=>l(x,u)*r(x,u)}else if(t[i]==='/'){i++;const r=neg();a=(x,u)=>l(x,u)/r(x,u)}else if(starts(t[i])){const r=pow();a=(x,u)=>l(x,u)*r(x,u)}else return a}};
  const neg=()=>{if(t[i]==='-'){i++;const a=neg();return(x,u)=>-a(x,u)}if(t[i]==='+'){i++;return neg()}return pow()};
  const pow=()=>{const a=atom();if(t[i]==='^'){i++;const b=neg();return(x,u)=>a(x,u)**b(x,u)}return a};
  const atom=()=>{const s=t[i++];if(s===undefined)throw Error('The function is not finished');
    if(isNum(s)){const v=+s;return()=>v}if(s==='x')return x=>x;if(s==='pi')return()=>Math.PI;if(s==='e')return()=>Math.E;
    if(s==='('){const a=sum();need(')');return a}if(s==='|'){const a=sum();need('|');return(x,u)=>Math.abs(a(x,u))}
    if(/^(sin|cos|tan)$/.test(s)||fn[s]){let a;if(t[i]==='('){i++;a=sum();need(')')}else{a=pow();while(isNum(t[i])||/^(x|pi|e)$/.test(t[i]||'')){const l=a,r=pow();a=(x,u)=>l(x,u)*r(x,u)}}
      if(fn[s])return(x,u)=>fn[s](a(x,u));trig=true;return(x,u)=>Math[s](a(x,u)*u)}
    throw Error(`I don't understand “${s}”`)};
  const f=sum();if(i<t.length)throw Error(`I don't understand “${t[i]}”`);return{f,trig}}

const X='<i>x</i>',wrap=(s,simple)=>simple?s:`(${s})`;
/* n: name, f: rule, w: how to write it when x is replaced by s */
const F={
 sq:{n:'x²',f:x=>x*x,w:(s,p)=>wrap(s,p)+'²'},cu:{n:'x³',f:x=>x**3,w:(s,p)=>wrap(s,p)+'³'},
 rt:{n:'√x',f:x=>Math.sqrt(x),w:(s,p)=>'√'+wrap(s,p)},re:{n:'1/x',f:x=>1/x,over:true},ab:{n:'|x|',f:x=>Math.abs(x),w:s=>`|${s}|`},
 sin:{n:'sin x',trig:1,f:(x,u)=>Math.sin(x*u),w:(s,p)=>'sin '+wrap(s,p)},cos:{n:'cos x',trig:1,f:(x,u)=>Math.cos(x*u),w:(s,p)=>'cos '+wrap(s,p)},tan:{n:'tan x',trig:1,f:(x,u)=>Math.tan(x*u),w:(s,p)=>'tan '+wrap(s,p)},
 two:{n:'2ˣ',f:x=>2**x,w:s=>`2<sup>${s}</sup>`},ex:{n:'eˣ',f:x=>Math.exp(x),w:s=>`<i>e</i><sup>${s}</sup>`},ln:{n:'ln x',f:x=>Math.log(x),w:(s,p)=>'ln '+wrap(s,p)},
 own:{n:'Type your own',own:1}};

SIMS.push({id:'moving-graphs',title:'Moving graphs',topic:'Algebra and graphs',
 about:'Move, stretch and reflect the graph of any function, and see the new equation.',
 words:'graph transformation function translate translation shift stretch reflect reflection quadratic cubic parabola modulus reciprocal exponential logarithm log trigonometry sin cos tan sine cosine tangent f(x) f(x+a) af(x) f(ax)',
 picture:`<svg viewBox="0 0 340 190" aria-hidden="true"><path d="M0 150H340M120 0V190" stroke="var(--soft)" stroke-width="2"/><path d="M50 10Q120 290 190 10" fill="none" stroke="var(--blue)" stroke-width="4" stroke-dasharray="9 7"/><path d="M160 -30Q230 230 300 -30" fill="none" stroke="var(--red)" stroke-width="5"/><path d="M134 150L214 106M214 106l-15 1M214 106l-8 12" stroke="var(--ink)" stroke-width="3" fill="none"/></svg>`,
 open(root){
  const S={fn:'sq',own:'x^2 - 2x',deg:true,a:1,b:1,h:2,k:1,p:1};let own=readFunction(S.own),err='';
  const sim=simFrame(root,{title:'Moving graphs',ask:['Hide the new graph','Hide the equation'],key:'Blue dashed: the first graph. Red: the new graph. Drag point P along the blue graph to see where it goes. Drag the paper to move it.',
   controls:`<div class="full"><label for="fn">First graph, <span class="m">y = f(<i>x</i>)</span></label><select id="fn">${Object.entries(F).map(([k,f])=>`<option value="${k}">${f.own?f.n:'y = '+f.n}</option>`).join('')}</select>
   <div id="ownbox" style="margin-top:8px"><label for="own">Your function, f(x) =</label><input type="text" id="own" autocomplete="off" spellcheck="false"><p class="err" id="err" role="alert"></p></div>
   <div class="seg" id="unit" style="margin-top:8px"><button data-u="1">Degrees</button><button data-u="">Radians</button></div></div>
   <div class="eq"><p class="ask">Ask the class, then press “Show everything”.</p><div class="words"><div class="sub" id="fe"></div><div class="big" id="eq"></div><div id="say" aria-live="polite"></div></div><p class="ans words m" id="pp" style="margin-top:8px;font-size:18px"></p></div>
   <div class="rows words">${slider('a','<span><i>a</i>, stretch up and down</span>')}${slider('b','<span><i>b</i>, stretch sideways</span>')}${slider('h','<span><i>h</i>, move left and right</span>')}${slider('k','<span><i>k</i>, move up and down</span>')}
   <div class="seg"><button id="rx">Reflect in the x-axis</button><button id="ry">Reflect in the y-axis</button><button id="zero">Start again</button></div></div>`});
  const plane=new Plane($('#board',sim),{w:20,h:14,cy:2,equal:true});
  const isTrig=()=>F[S.fn].own?own.trig:!!F[S.fn].trig,u=()=>S.deg?Math.PI/180:1,f=x=>{const y=(F[S.fn].own?own.f:F[S.fn].f)(x,u());return Math.abs(y)>1e12?NaN:y};
  const hs=()=>isTrig()?(S.deg?{step:15,m:180}:{step:Math.PI/12,m:Math.PI}):{step:.5,m:6};
  const showX=v=>isTrig()?(S.deg?num(v)+'°':piText(v)):num(v);
  const change=(k,v)=>{S[k]=v;render()};
  const fixed=[wireSlider(sim,'a',{min:-4,max:4,step:.25,skip0:1,get:()=>S.a,set:v=>change('a',v),show:v=>num(v)}),wireSlider(sim,'b',{min:-4,max:4,step:.25,skip0:1,get:()=>S.b,set:v=>change('b',v),show:v=>num(v)}),wireSlider(sim,'k',{min:-6,max:6,step:.5,get:()=>S.k,set:v=>change('k',v),show:v=>num(v)})];
  let hr;const setH=()=>{const{step,m}=hs();hr=wireSlider(sim,'h',{min:-m,max:m,step,get:()=>S.h,set:v=>change('h',Math.abs(v)<1e-9?0:v),show:showX})};
  const view=()=>plane.home(isTrig()?{w:S.deg?800:4.4*Math.PI,h:12,xkind:S.deg?'deg':'pi'}:{w:20,h:14,cy:2,equal:true});
  const reset=()=>{const{step}=hs();Object.assign(S,{a:1,b:1,h:0,k:0,p:isTrig()?step*3:1})};
  const kind=()=>{reset();setH();view();render()};

  function words(){const L=[],{a,b,h,k}=S,n=Math.round(b*4);
    if(b<0)L.push('Reflection in the <i>y</i>-axis');
    if(Math.abs(b)!==1)L.push(`Stretch parallel to the <i>x</i>-axis, scale factor ${ratio(4,Math.abs(n))}`);
    if(a<0)L.push('Reflection in the <i>x</i>-axis');
    if(Math.abs(a)!==1)L.push(`Stretch parallel to the <i>y</i>-axis, scale factor ${num(Math.abs(a))}`);
    if(h||k)L.push(`Translation by <span class="vec"><span>${showX(h)}</span><span>${num(k)}</span></span>`);
    return L.length?(L.length>1?`<ol>${L.map(x=>`<li>${x}</li>`).join('')}</ol>`:`<p style="margin-top:8px">${L[0]}</p>`):'<p style="margin-top:8px">The graph has not moved. Use the sliders.</p>'}
  function equations(){const{a,b,h,k}=S,A=Math.abs(a),B=Math.abs(b),sg=a<0?'−':'',co=A===1?'':num(A);
    const sh=h?`${X} ${h<0?'+':'−'} ${showX(Math.abs(h))}`:X,bc=b===1?'':b===-1?'−':num(b);
    const inner=bc?(h?`${bc}(${sh})`:bc+X):sh,tail=k?` ${k<0?'−':'+'} ${num(Math.abs(k))}`:'',fe=`<i>y</i> = ${sg}${co}f(${inner})${tail}`,d=F[S.fn];
    $('#fe',sim).innerHTML=fe;$('#eq',sim).innerHTML=d.own?fe:`<i>y</i> = ${sg}${d.over?frac(num(A),inner):co+(!co?'':S.fn==='two'?' × ':isTrig()||S.fn==='ln'?' ':'')+d.w(inner,inner===X)}${tail}`;$('#fe',sim).hidden=!!d.own}
  function render(){fixed.forEach(r=>r());hr();$('#fn',sim).value=S.fn;$('#ownbox',sim).hidden=!F[S.fn].own;$('#unit',sim).hidden=!isTrig();$$('#unit button',sim).forEach(b=>b.setAttribute('aria-pressed',!!b.dataset.u===S.deg));
    $('#err',sim).textContent=err;equations();$('#say',sim).innerHTML=words();
    const y=f(S.p);$('#pp',sim).innerHTML=Number.isFinite(y)?`P (${showX(S.p)}, ${num(y)}) → P′ (${isTrig()&&!S.deg?num((S.p/S.b+S.h)/Math.PI,3)+'π':showX(S.p/S.b+S.h)}, ${num(S.a*y+S.k)})`:'';plane.paint()}
  plane.draw=p=>{const c=p.c,{a,b,h,k}=S,hideNew=sim.classList.contains('q-image'),hideP=sim.classList.contains('q-words'),y=f(S.p);
    p.curve(f,c.blue,3,[9,6]);if(!hideNew)p.curve(x=>a*f(b*(x-h))+k,c.red,4);
    if(Number.isFinite(y)&&!hideP){const X2=S.p/b+h,Y2=a*y+k;if(!hideNew){p.line([p.px(S.p),p.py(y)],[p.px(X2),p.py(Y2)],c.ink,1.5,[4,5]);p.dot(X2,Y2,c.red);p.text('P′',p.px(X2)+11,p.py(Y2)-9,c.red,'left','italic 500 21px "STIX Two Text",serif')}
      p.dot(S.p,y,c.blue,8);p.text('P',p.px(S.p)-11,p.py(y)-9,c.blue,'right','italic 500 21px "STIX Two Text",serif')}};
  plane.grab=(x,y,r)=>{const Y=f(S.p);if(sim.classList.contains('q-words')||!Number.isFinite(Y)||Math.hypot(plane.px(S.p)-x,plane.py(Y)-y)>r)return null;
    const st=isTrig()?hs().step:.25;return X=>{const v=Math.round(X/st)*st;if(Number.isFinite(f(v))){S.p=v;render()}}};
  const mode=wireFrame(sim,plane,()=>plane.paint());
  $('#fn',sim).onchange=e=>{S.fn=e.target.value;err='';kind()};
  $('#own',sim).value=S.own;$('#own',sim).oninput=e=>{try{const was=isTrig();own=readFunction(e.target.value);err='';if(was!==isTrig())kind();else render()}catch(x){err=e.target.value.trim()?x.message+'. Example: 2x^2 - 3':'Type a function of x.';render()}};
  $$('#unit button',sim).forEach(b=>b.onclick=()=>{S.deg=!!b.dataset.u;kind()});
  $('#rx',sim).onclick=()=>{S.a=-S.a;S.k=S.k?-S.k:0;render()};$('#ry',sim).onclick=()=>{S.b=-S.b;S.h=S.h?-S.h:0;render()};$('#zero',sim).onclick=()=>{reset();render()};
  $('#rnd',sim).onclick=()=>{const pick=a=>a[Math.floor(Math.random()*a.length)],{step}=hs(),t=isTrig();reset();
    const jobs=[()=>S.h=pick([-4,-3,-2,2,3,4])*(t?step*(S.deg?1:1):1),()=>S.k=pick([-3,-2,-1,1,2,3]),()=>S.a=pick([-1,2,3,.5]),()=>S.b=pick([-1,2,.5])];
    jobs.sort(()=>Math.random()-.5).slice(0,pick([1,2])).forEach(j=>j());if(!sim.matches('.q-image,.q-words'))mode('q-words');render()};
  setH();render();return()=>plane.stop()}});
}
