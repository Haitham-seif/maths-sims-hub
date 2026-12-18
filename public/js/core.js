/* Shared tools used by every simulator. */
const SIMS=[];                       // every simulator adds itself here
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const num=(v,d=2)=>{v=+v.toFixed(d);if(Object.is(v,-0))v=0;return String(v).replace('-','−')};
const pt=(x,y)=>`(${num(x)}, ${num(y)})`;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(a,b)=>`<span class="frac"><span>${a}</span><span>${b}</span></span>`;
const ratio=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?num(n):(n<0?'−':'')+frac(Math.abs(n),d)};
const piText=v=>{let n=Math.round(v/Math.PI*12),d=12;if(!n)return'0';const g=gcd(n,d);n/=g;d/=g;return(n<0?'−':'')+(Math.abs(n)===1?'':Math.abs(n))+'π'+(d===1?'':'/'+d)};
const colour=(el,name)=>{const s=document.createElement('span');s.style.color=`var(${name})`;el.parentNode.append(s);const c=getComputedStyle(s).color;s.remove();return c};

/* Reads a typed function such as 2x^2 - 3 or sin(x)/x. Never runs typed text as code. */
function readFunction(src,vars){const used=new Set,isVar=s=>vars&&/^[a-df-wz]$/.test(s||'')&&s!=='x';
  const t=src.toLowerCase().replace(/\s+/g,'').replace(/−/g,'-').replace(/[×·]/g,'*').replace(/÷/g,'/').replace(/π/g,'pi').replace(/²/g,'^2').replace(/³/g,'^3').replace(/√/g,'sqrt').match(/\d*\.?\d+|sqrt|root|sin|cos|tan|abs|ln|log|exp|pi|[xe]|[-+*/^()|]|./g)||[];
  let i=0,trig=false;const fn={sqrt:Math.sqrt,abs:Math.abs,ln:Math.log,log:Math.log10,exp:Math.exp};
  const isNum=s=>/^\d*\.?\d+$/.test(s||''),starts=s=>isNum(s)||isVar(s)||/^(root|sqrt|sin|cos|tan|abs|ln|log|exp|pi|x|e|\()$/.test(s||'');
  const need=c=>{if(t[i++]!==c)throw Error(`I expected “${c}”`)};
  const sum=()=>{let a=prod();while(t[i]==='+'||t[i]==='-'){const o=t[i++],l=a,r=prod();a=o==='+'?(x,u)=>l(x,u)+r(x,u):(x,u)=>l(x,u)-r(x,u)}return a};
  const prod=()=>{let a=neg();for(;;){const l=a;if(t[i]==='*'){i++;const r=neg();a=(x,u)=>l(x,u)*r(x,u)}else if(t[i]==='/'){i++;const r=neg();a=(x,u)=>l(x,u)/r(x,u)}else if(starts(t[i])){const r=pow();a=(x,u)=>l(x,u)*r(x,u)}else return a}};
  const neg=()=>{if(t[i]==='-'){i++;const a=neg();return(x,u)=>-a(x,u)}if(t[i]==='+'){i++;return neg()}return pow()};
  const pow=()=>{const a=atom();if(t[i]==='^'){i++;const b=neg();return(x,u)=>a(x,u)**b(x,u)}return a};
  const atom=()=>{const s=t[i++];if(s===undefined)throw Error('The function is not finished');
    if(isNum(s)){const v=+s;return()=>v}if(s==='x')return x=>x;if(s==='pi')return()=>Math.PI;if(s==='e')return()=>Math.E;
    if(s==='('){const a=sum();need(')');return a}
    if(s==='root'){need('(');const n=sum();need(')');need('(');const a=sum();need(')');return(x,u)=>{const v=a(x,u),k=n(x,u);return v<0&&Math.round(k)%2?-((-v)**(1/k)):v**(1/k)}}if(s==='|'){const a=sum();need('|');return(x,u)=>Math.abs(a(x,u))}
    if(/^(sin|cos|tan)$/.test(s)||fn[s]){let a,pw=null;if(t[i]==='^'){i++;pw=atom()}if(t[i]==='('){i++;a=sum();need(')')}else{a=pow();while(isNum(t[i])||/^(x|pi|e)$/.test(t[i]||'')){const l=a,r=pow();a=(x,u)=>l(x,u)*r(x,u)}}
      const g=fn[s]?(x,u)=>fn[s](a(x,u)):(trig=true,(x,u)=>Math[s](a(x,u)*u));return pw?(x,u)=>g(x,u)**pw(x,u):g}
    if(isVar(s)){used.add(s);return()=>vars[s]??1}
    throw Error(`I don't understand “${s}”`)};
  const f=sum();if(i<t.length)throw Error(`I don't understand “${t[i]}”`);return{f,trig,used}}

/* A Desmos-style maths box, in place of a plain text box.
   The plain box stays as a fallback and keeps the typed function as text. */
let mlLoad=null;
const mathlive=()=>window.MathfieldElement?Promise.resolve():mlLoad||(mlLoad=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/mathlive@0.111.4/mathlive.min.js';s.onload=ok;s.onerror=()=>{mlLoad=null;no()};document.head.append(s)}));
/* The site's own maths keyboard. It opens under the box when you click in it. */
const KEYS=[['x','x','<i>x</i>'],['y','y','<i>y</i>'],['\\pi','π','π'],['e','e','<i>e</i>'],['(','(','('],[')',')',')'],
 ['7'],['8'],['9'],['\\div','÷','÷'],['#@^{2}','squared','<i>x</i>²'],['#@^{#?}','power','<i>x</i><sup>n</sup>'],
 ['4'],['5'],['6'],['\\times','×','×'],['\\frac{#@}{#?}','fraction','<span class="frac"><span>a</span><span>b</span></span>'],['\\sqrt{#0}','square root','√'],
 ['1'],['2'],['3'],['-','minus','−'],['\\left|#0\\right|','modulus','|<i>x</i>|'],['e^{#0}','e to the power','<i>e</i><sup>x</sup>'],
 ['0'],['.','point','.'],['+','plus','+'],['\\sin\\left(#0\\right)','sin','sin'],['\\cos\\left(#0\\right)','cos','cos'],['\\tan\\left(#0\\right)','tan','tan'],
 ['\\ln\\left(#0\\right)','ln','ln'],['\\sqrt[#?]{#0}','nth root','<sup>n</sup>√'],['@left','left','←'],['@right','right','→'],['@back','delete','⌫'],['@done','close the keyboard','Done']];
function mathBox(input,latex){let mf=null;input._set=(lx,txt)=>{input.value=txt;if(mf)mf.value=lx};
  mathlive().then(()=>{if(!input.isConnected)return;MathfieldElement.soundsDirectory=null;MathfieldElement.fontsDirectory='https://cdn.jsdelivr.net/npm/mathlive@0.111.4/fonts';
    mf=new MathfieldElement();mf.value=latex;mf.mathVirtualKeyboardPolicy='manual';
    mf.setAttribute('aria-label',$(`label[for=${input.id}]`)?.textContent||'Function');input.hidden=true;
    const pad=document.createElement('div');pad.className='keypad';pad.hidden=true;pad.setAttribute('role','group');pad.setAttribute('aria-label','Maths keyboard');
    pad.innerHTML=KEYS.map(([k,n,l],i)=>`<button type="button" data-i="${i}" aria-label="${n||k}"${k[0]==='@'?' class="kp-do"':''}>${l||k}</button>`).join('');
    input.after(mf,pad);
    const send=()=>{input.value=mf.getValue('ascii-math');input.dispatchEvent(new Event('input'))};
    mf.addEventListener('input',send);mf.addEventListener('focusin',()=>pad.hidden=false);
    pad.addEventListener('pointerdown',e=>e.preventDefault());  // keep the cursor in the box
    pad.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=KEYS[b.dataset.i][0];
      if(k==='@done'){pad.hidden=true;mf.blur();return}
      if(k==='@left')mf.executeCommand('moveToPreviousChar');else if(k==='@right')mf.executeCommand('moveToNextChar');
      else if(k==='@back')mf.executeCommand('deleteBackward');else mf.executeCommand(['insert',k,{focus:true,format:'latex',mode:'math'}]);
      mf.focus();send()});
    document.addEventListener('pointerdown',e=>{if(!pad.hidden&&!pad.contains(e.target)&&e.target!==mf)pad.hidden=true});
  }).catch(()=>{})}
/* Writes a typed function neatly, e.g. (x^2)/(2) as x²/2 */
const prettyFn=s=>{s=s.replace(/\s+/g,'');let o;do{o=s;s=s.replace(/\(([A-Za-z0-9.]+(\^[A-Za-z0-9.]+)?)\)/g,'$1')}while(s!==o);
  return s.replace(/\^2/g,'²').replace(/\^3/g,'³').replace(/sqrt/g,'√').replace(/pi/g,'π').replace(/\*/g,'×').replace(/-/g,'−')};
/* A squared-paper plane: axes, grid, zoom, pan, and things to drag. */
class Plane{
  constructor(cv,opt){this.cv=cv;this.g=cv.getContext('2d');this.draw=()=>{};this.grab=()=>null;this.ptrs=new Map;this.home(opt);
    this.ro=new ResizeObserver(()=>this.size());this.ro.observe(cv);
    this.mo=new MutationObserver(()=>this.theme());this.mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    this.mq=matchMedia('(prefers-color-scheme:dark)');this.onmq=()=>this.theme();this.mq.addEventListener('change',this.onmq);
    const at=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left-cv.clientLeft,e.clientY-r.top-cv.clientTop]};
    cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);const p=at(e);this.ptrs.set(e.pointerId,p);this.drag=this.ptrs.size===1?this.grab(...p,e.pointerType==='mouse'?16:26):null};
    cv.onpointermove=e=>{const p=at(e),o=this.ptrs.get(e.pointerId);
      if(!o){cv.style.cursor=this.grab(...p,16,true)?'pointer':'grab';return}
      if(this.ptrs.size===2){const q=[...this.ptrs].find(([id])=>id!==e.pointerId)[1],d=a=>Math.hypot(a[0]-q[0],a[1]-q[1]);this.zoom(d(p)/(d(o)||1),(p[0]+q[0])/2,(p[1]+q[1])/2)}
      else if(this.drag)this.drag(this.ux(p[0]),this.uy(p[1]));
      else{this.cx-=(p[0]-o[0])/this.sx;this.cy+=(p[1]-o[1])/this.sy;this.moved=true;this.paint()}
      this.ptrs.set(e.pointerId,p)};
    cv.onpointerup=cv.onpointercancel=e=>{this.ptrs.delete(e.pointerId);this.drag=null};
    cv.addEventListener('wheel',e=>{e.preventDefault();this.zoom(Math.exp(-e.deltaY*.0012),...at(e))},{passive:false})}
  home(o){if(o)this.opt=o;this.moved=false;this.fit()}
  fit(){const o=this.opt,w=this.w||1,h=this.h||1;this.cx=o.cx||0;this.cy=o.cy||0;
    if(o.equal){this.sx=this.sy=Math.min(w/o.w,h/o.h)}else{this.sx=w/o.w;this.sy=h/o.h}this.paint()}
  size(){const r=devicePixelRatio||1;this.w=this.cv.clientWidth;this.h=this.cv.clientHeight;if(!this.w)return;this.cv.width=this.w*r;this.cv.height=this.h*r;this.g.setTransform(r,0,0,r,0,0);this.theme(1);this.moved?this.paint():this.fit()}
  theme(quiet){this.c={};for(const n of['ink','soft','line','grid','panel','blue','red','yellow'])this.c[n]=colour(this.cv,'--'+n);if(!quiet)this.paint()}
  zoom(k,x=this.w/2,y=this.h/2){const nx=this.sx*k,base=this.w/this.opt.w;if(nx<base/12||nx>base*12)return;const X=this.ux(x),Y=this.uy(y);this.sx*=k;this.sy*=k;this.cx=X-(x-this.w/2)/this.sx;this.cy=Y+(y-this.h/2)/this.sy;this.moved=true;this.paint()}
  px(x){return this.w/2+(x-this.cx)*this.sx} py(y){return this.h/2-(y-this.cy)*this.sy}
  ux(p){return this.cx+(p-this.w/2)/this.sx} uy(p){return this.cy-(p-this.h/2)/this.sy}
  steps(kind,s){const P=Math.PI,all=kind==='deg'?[5,10,15,30,45,90,180,360,720,1440]:kind==='pi'?[P/12,P/6,P/4,P/2,P,2*P,4*P,8*P,16*P]:[-2,-1,0,1,2,3].flatMap(e=>[1,2,5].map(m=>m*10**e));
    const pick=m=>all.find(v=>v*s>=m)||all.at(-1);const m=pick(15);return[kind==='num'&&this.opt.equal&&s<70?Math.max(1,m):m,pick(kind==='num'?34:46)]}
  paint(){if(this.w&&this.c&&!this.req)this.req=requestAnimationFrame(()=>{this.req=0;this.grid();this.draw(this)})}
  line(a,b,c,w=1,dash=[]){const g=this.g;g.strokeStyle=c;g.lineWidth=w;g.setLineDash(dash);g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();g.setLineDash([])}
  grid(){const{g,w,h,c}=this,kind=this.opt.xkind||'num',ax=this.px(0),ay=this.py(0);g.clearRect(0,0,w,h);
    const[mx,lx]=this.steps(kind,this.sx),[my,ly]=this.steps('num',this.sy);
    const each=(s,a,b,f)=>{for(let i=Math.ceil(a/s);i*s<=b;i++)f(i*s,i)};
    const x0=this.ux(0),x1=this.ux(w),y0=this.uy(h),y1=this.uy(0);
    each(mx,x0,x1,v=>this.line([this.px(v),0],[this.px(v),h],c.grid));each(my,y0,y1,v=>this.line([0,this.py(v)],[w,this.py(v)],c.grid));
    each(lx,x0,x1,v=>this.line([this.px(v),0],[this.px(v),h],c.line));each(ly,y0,y1,v=>this.line([0,this.py(v)],[w,this.py(v)],c.line));
    this.line([0,ay],[w,ay],c.ink,1.8);this.line([ax,0],[ax,h],c.ink,1.8);
    g.font='14px Lexend, sans-serif';const yy=Math.min(Math.max(ay+17,16),h-8),xx=Math.min(Math.max(ax-7,34),w-6);
    each(lx,x0,x1,(v,i)=>{if(i)this.text(kind==='pi'?piText(v):num(v)+(kind==='deg'?'°':''),this.px(v),yy,c.soft,'center')});
    each(ly,y0,y1,(v,i)=>{if(i)this.text(num(v),xx,this.py(v)+5,c.soft,'right')});
    this.text('O',ax-7,ay+17,c.soft,'right')}
  text(s,x,y,c,al='left',font){const g=this.g;g.save();if(font)g.font=font;g.textAlign=al;g.lineWidth=4;g.lineJoin='round';g.strokeStyle=this.c.panel;g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y);g.restore()}
  dot(x,y,c,r=7){const g=this.g;g.beginPath();g.arc(this.px(x),this.py(y),r,0,7);g.fillStyle=c;g.fill();g.lineWidth=2.5;g.strokeStyle=this.c.panel;g.stroke()}
  curve(f,c,w=3,dash=[]){const{g}=this,H=this.h,Y=v=>Math.max(-9e3,Math.min(9e3,this.py(v))),ok=Number.isFinite;g.save();g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.setLineDash(dash);g.beginPath();let pen=false,lx,ly;
    const edge=(bad,good)=>{for(let i=0;i<45;i++){const m=(bad+good)/2;ok(f(m))?good=m:bad=m}return good};
    for(let p=-1;p<=this.w+1;p+=.5){const x=this.ux(p),y=f(x);
      if(!ok(y)){if(pen){const e=edge(x,lx);g.lineTo(this.px(e),Y(f(e)))}pen=false;lx=x;continue}
      if(!pen){if(lx!==undefined){const e=edge(lx,x);g.moveTo(this.px(e),Y(f(e)));g.lineTo(p,Y(y))}else g.moveTo(p,Y(y));pen=true}
      else{const a=this.py(ly),b=this.py(y);(a<0&&b>H||a>H&&b<0)&&Math.abs(a-b)>2*H?g.moveTo(p,Y(y)):g.lineTo(p,Y(y))}
      lx=x;ly=y}
    g.stroke();g.restore()}
  stop(){this.ro.disconnect();this.mo.disconnect();this.mq.removeEventListener('change',this.onmq);cancelAnimationFrame(this.req);this.draw=()=>{}}
}

/* The frame around every simulator: title, board, zoom, question modes. */
const ASK=['Show everything','Hide the answer','Hide the description'];
function simFrame(root,{title,controls,key,ask}){
  root.innerHTML=`<section class="sim"><header><h1>${title}</h1><button id="full">Full screen</button></header><div class="work"><div class="board"><canvas id="board" aria-label="${title}: squared board"></canvas>
  <div class="zoom"><button id="zin" aria-label="Zoom in">+</button><button id="zout" aria-label="Zoom out">−</button><button id="zhome">Reset view</button></div>
  <div class="under"><div class="seg" id="mode" role="group" aria-label="What students can see">${['Show everything',ask[0],ask[1]].map((t,i)=>`<button data-m="${['','q-image','q-words'][i]}" aria-pressed="${!i}">${t}</button>`).join('')}</div><button class="main-btn" id="rnd">New question</button></div></div><div class="ctl" tabindex="0" role="region" aria-label="Controls">${controls}</div><p class="key">${key}</p></div></section>`;
  const sim=$('.sim',root);
  $('#full',root).onclick=()=>{(document.fullscreenElement?document.exitFullscreen():sim.requestFullscreen?.())?.catch?.(()=>{})};
  return sim}
function wireFrame(sim,plane,repaint){
  $('#zin',sim).onclick=()=>plane.zoom(1.3);$('#zout',sim).onclick=()=>plane.zoom(1/1.3);$('#zhome',sim).onclick=()=>plane.home();
  const set=m=>{sim.classList.remove('q-image','q-words');if(m)sim.classList.add(m);$$('#mode button',sim).forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));repaint()};
  $$('#mode button',sim).forEach(b=>b.onclick=()=>set(b.dataset.m));return set}
/* A slider with minus and plus buttons. skip0 jumps over zero. */
const slider=(id,label)=>`<div class="row"><label for="${id}"><span>${label}</span><output id="${id}-o"></output></label><div><button data-for="${id}" data-d="-1" aria-label="Decrease">−</button><input type="range" id="${id}"><button data-for="${id}" data-d="1" aria-label="Increase">+</button></div></div>`;
function wireSlider(sim,id,{min,max,step,get,set,show,skip0}){const r=$('#'+id,sim);
  const put=(v,dir)=>{v=Math.min(max,Math.max(min,Math.round(v/step)*step));if(skip0&&Math.abs(v)<step/2)v=step*(dir||1);set(v)};
  r.oninput=()=>put(+r.value,+r.value<get()?-1:1);$$(`[data-for=${id}]`,sim).forEach(b=>b.onclick=()=>put(get()+b.dataset.d*step,+b.dataset.d));
  return()=>{r.min=min;r.max=max;r.step=step;r.value=get();const t=show(get());$(`#${id}-o`,sim).innerHTML=t;r.setAttribute('aria-valuetext',num(get()))}}
