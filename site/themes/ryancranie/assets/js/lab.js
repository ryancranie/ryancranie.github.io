// The lab drawing: starts as a closed stack, the layers open as you scroll past.
{const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lays=[...document.querySelectorAll('.lay')].map(el=>({el,gap:+el.dataset.gap,svg:el.querySelector('svg'),g:[...el.querySelectorAll('.ly')],ln:[...el.querySelectorAll('.ln')],k:el.querySelector('.pkt'),tx:[...el.querySelectorAll('.lt div')],t:[0,0,0,0,0],p:0}));
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=x=>1-Math.pow(1-x,3);let run=false,first=true;
function frame(){let busy=false;for(const L of lays){const r=L.svg.getBoundingClientRect();if(!r.width)continue;const s=r.width/360,vh=innerHeight,pos=[0];
 for(let n=0;n<5;n++){const y=r.top+(116+n*L.gap)*s,want=n?cl((vh*.7-y)/(vh*.34)):1;L.t[n]+=first?want-L.t[n]:(want-L.t[n])*.13;if(Math.abs(want-L.t[n])>.001)busy=true;if(n)pos[n]=pos[n-1]+48+(L.gap-48)*ease(L.t[n])}
 L.g.forEach(g=>g.setAttribute('transform',`translate(0 ${pos[g.dataset.n]})`));
 L.ln.forEach(l=>{const n=+l.dataset.n;l.setAttribute('y1',116+pos[n]);l.setAttribute('y2',Math.max(116+pos[n],104+pos[n+1]))});
 L.tx.forEach((d,n)=>{const v=n?cl((L.t[n]-.45)/.5):1;d.style.opacity=v;d.style.transform=`translateY(calc(-50% + ${(pos[n]-n*L.gap)*s*.35}px))`});
 const go=cl((vh*.4-r.top-116*s)/(L.gap*4*s));L.p+=first?go-L.p:(go-L.p)*.1;if(Math.abs(go-L.p)>.001)busy=true;L.k.setAttribute('cy',116+L.p*pos[4]);L.k.setAttribute('opacity',cl(L.p*30)*cl((1-L.p)*30))}
 first=false;run=busy;if(busy)requestAnimationFrame(frame)}
const kick=()=>{if(!run){run=true;requestAnimationFrame(frame)}};
if(!calm){addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);frame()}}
