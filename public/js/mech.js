/* Shared drawing for the mechanics simulators. */
const cross2=(a,b)=>a[0]*b[1]-a[1]*b[0];
const MF='italic 500 21px "STIX Two Text",serif';
/* an arrow on the squared board from one point to another, with an optional label */
function farrow(p,from,to,col,w=4,label,dash=[]){const[x0,y0]=[p.px(from[0]),p.py(from[1])],[x1,y1]=[p.px(to[0]),p.py(to[1])],L=Math.hypot(x1-x0,y1-y0);if(L<2)return;
  const ux=(x1-x0)/L,uy=(y1-y0)/L,h=Math.min(16+w,L*.45),g=p.g;p.line([x0,y0],[x1-ux*h*.8,y1-uy*h*.8],col,w,dash);
  g.beginPath();g.moveTo(x1,y1);g.lineTo(x1-ux*h-uy*h*.5,y1-uy*h+ux*h*.5);g.lineTo(x1-ux*h+uy*h*.5,y1-uy*h-ux*h*.5);g.closePath();g.fillStyle=col;g.fill();
  if(label)p.text(label,x1+ux*14-uy*12,y1+uy*14+ux*12+7,col,'center',MF)}
/* a curved arrow round a point showing the sense of turning: +1 anticlockwise, −1 clockwise */
function turnArrow(p,c,sense,col,r=34){if(!sense)return;const g=p.g,X=p.px(c[0]),Y=p.py(c[1]),a0=-.4,a1=Math.PI*1.25;g.save();g.strokeStyle=col;g.lineWidth=3;g.beginPath();
  if(sense>0)g.arc(X,Y,r,-a0,-a1,true);else g.arc(X,Y,r,-a1,-a0,false);g.stroke();const end=sense>0?-a1:-a0,ex=X+r*Math.cos(end),ey=Y+r*Math.sin(end),t=sense>0?[Math.sin(end),-Math.cos(end)]:[-Math.sin(end),Math.cos(end)];
  g.beginPath();g.moveTo(ex+t[0]*12,ey+t[1]*12);g.lineTo(ex-t[1]*6,ey+t[0]*6);g.lineTo(ex+t[1]*6,ey-t[0]*6);g.closePath();g.fillStyle=col;g.fill();g.restore()}
/* the foot of the perpendicular from point o to the line through a with direction d */
const foot2=(o,a,d)=>{const t=((o[0]-a[0])*d[0]+(o[1]-a[1])*d[1])/(d[0]**2+d[1]**2||1);return[a[0]+t*d[0],a[1]+t*d[1]]};
const pr=v=>v<0?`(${num(v)})`:num(v);
const sense=m=>Math.abs(m)<1e-9?'no turning (the line of action passes through the point)':m>0?'anticlockwise (positive)':'clockwise (negative)';

/* A plain picture board (no squared paper) for pictures such as a lift or a pulley. draw(g,w,h,c) paints it. */
function pictureBoard(sim,cv,draw){const g=cv.getContext('2d');let w=0,h=0,req=0;const c={};
  const paint=()=>{if(!w||req)return;req=requestAnimationFrame(()=>{req=0;g.setTransform(devicePixelRatio||1,0,0,devicePixelRatio||1,0,0);g.clearRect(0,0,w,h);draw(g,w,h,c)})};
  const theme=()=>{for(const n of['ink','soft','line','grid','panel','blue','red','yellow','tint'])c[n]=colour(cv,'--'+n);c.green='#16a34a';c.purple='#9333ea';paint()};
  const size=()=>{const r=devicePixelRatio||1;w=cv.clientWidth;h=cv.clientHeight;if(!w)return;cv.width=w*r;cv.height=h*r;paint()};
  const ro=new ResizeObserver(size),mo=new MutationObserver(theme),mq=matchMedia('(prefers-color-scheme:dark)');ro.observe(cv);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});mq.addEventListener('change',theme);
  theme();const z=$('.zoom',sim);if(z)z.hidden=true;cv.style.cursor='default';
  return{paint,view:{zoom(){},home(){}},stop(){ro.disconnect();mo.disconnect();mq.removeEventListener('change',theme);cancelAnimationFrame(req)}}}
/* text with a light halo, and an arrow, on a plain picture */
function ptext(g,s,x,y,col,al='center',font='500 16px Lexend, sans-serif',halo){g.save();g.font=font;g.textAlign=al;g.lineJoin='round';if(halo){g.lineWidth=5;g.strokeStyle=halo;g.strokeText(s,x,y)}g.fillStyle=col;g.fillText(s,x,y);g.restore()}
function parrow(g,x0,y0,x1,y1,col,w=4){const L=Math.hypot(x1-x0,y1-y0);if(L<3)return;const ux=(x1-x0)/L,uy=(y1-y0)/L,h=Math.min(14+w,L*.5);g.save();g.strokeStyle=col;g.fillStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1-ux*h*.8,y1-uy*h*.8);g.stroke();
  g.beginPath();g.moveTo(x1,y1);g.lineTo(x1-ux*h-uy*h*.5,y1-uy*h+ux*h*.5);g.lineTo(x1-ux*h+uy*h*.5,y1-uy*h-ux*h*.5);g.closePath();g.fill();g.restore()}
const G=9.8;
/* a play loop: tick(dt) returns false to stop */
function looper(tick){let raf=0,last=0;const step=t=>{const dt=last?Math.min(.05,(t-last)/1000):0;last=t;if(tick(dt)!==false)raf=requestAnimationFrame(step);else{raf=0;last=0}};
  return{start(){if(!raf){last=0;raf=requestAnimationFrame(step)}},stop(){cancelAnimationFrame(raf);raf=0;last=0},get on(){return!!raf}}}
