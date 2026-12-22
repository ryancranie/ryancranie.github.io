// Favourites: a sideways scroller drawn as cover flow. The titles come from the hub (site/data/favourites.yaml).
{const D=JSON.parse(document.getElementById('favs').textContent);
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const car=$('.car'),F=[...car.children];let cur=-1;
const to=(i,b)=>{i=Math.max(0,Math.min(F.length-1,i));const f=F[i];car.scrollTo({left:f.offsetLeft+f.offsetWidth/2-car.clientWidth/2,behavior:calm||b?'instant':'smooth'})};
const X=a=>a<=1?.57*a:.57+1.3*(1-Math.pow(.77,a-1));
function draw(){const m=car.scrollLeft+car.clientWidth/2,c=F.map(f=>f.offsetLeft+f.offsetWidth/2),h=F[0].offsetHeight;let j=0;while(j<c.length-2&&c[j+1]<m)j++;const p=F.length<2?0:j+(m-c[j])/(c[j+1]-c[j]),best=Math.max(0,Math.min(F.length-1,Math.round(p)));
F.forEach((f,i)=>{const d=i-p,a=Math.abs(d),s=Math.sign(d),t=Math.min(1,a);f.style.zIndex=100-Math.round(a*10);const g=f.firstElementChild;g.style.transform=`translateX(${s*X(a)*h-(c[i]-m)}px) perspective(1100px) scale(${1-.16*t-.3*(1-Math.pow(.85,Math.max(0,a-1)))}) rotateY(${-s*t*48}deg)`;g.style.filter=`brightness(${1-Math.min(.6,a*.17)})`});
if(best!==cur){cur=best;$("#pv").disabled=!cur;$("#nx").disabled=cur===F.length-1;const d=D[cur];$('.cap h2').textContent=d.t;$('.by').textContent=d.by||'';$('.mt').replaceChildren(...[d.y,d.g].filter(Boolean).map(x=>Object.assign(document.createElement('span'),{textContent:x})));$('.cm').textContent=d.c||'';document.querySelectorAll('.kinds button').forEach(b=>b.classList.toggle('on',b.dataset.k===d.k))}}
let q=0;car.addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(()=>{q=0;draw()})},{passive:true});addEventListener('resize',()=>{to(cur,1);draw()});
F.forEach((f,i)=>f.onclick=()=>to(i));$('#pv').onclick=()=>to(cur-1);$('#nx').onclick=()=>to(cur+1);car.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();to(cur+1)}if(e.key==='ArrowLeft'){e.preventDefault();to(cur-1)}};
document.querySelectorAll('.kinds button').forEach(b=>b.onclick=()=>to(D.findIndex(d=>d.k===b.dataset.k)));to(Math.min(2,F.length-1),1);draw()}
