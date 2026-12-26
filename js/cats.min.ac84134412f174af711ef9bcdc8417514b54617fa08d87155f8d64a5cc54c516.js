{const e=[...document.querySelectorAll(".cat,.bg,.cr pre")],t=matchMedia("(prefers-reduced-motion: reduce)").matches,n=[[`   /\\_/\\
  ( o.o )
   > ^ <
  /     \\
 (  | |  )__
  \\_|_|_/___)`,[[`   /\\_/\\
  ( -.- )
   > ^ <
  /     \\
 (  | |  )__
  \\_|_|_/___)`],[`   /\\_/\\
  ( o.o )
   > ^ <
  /     \\
 (  | |  )  )
  \\_|_|_/__/ `,`   /\\_/\\
  ( o.o )
   > ^ <
  /     \\
 (  | |  )__
  \\_|_|_/___)`,`   /\\_/\\
  ( o.o )
   > ^ <
  /     \\
 (  | |  )  )
  \\_|_|_/__/ `],[`   /\\_/|
  ( o.o )
   > ^ <
  /     \\
 (  | |  )__
  \\_|_|_/___)`,`   /\\_/\\
  ( o.o )
   > ^ <
  /     \\
 (  | |  )__
  \\_|_|_/___)`,`   /\\_/|
  ( o.o )
   > ^ <
  /     \\
 (  | |  )__
  \\_|_|_/___)`]]],[` /\\_/\\
( o.o )
 > ^ <
 |   |
 (_|_)~`,[[` /\\_/\\
( -.- )
 > ^ <
 |   |
 (_|_)~`],[` /\\_/\\
( o.o )
 > ^ <
 |   |
 (_|_)-`,` /\\_/\\
( o.o )
 > ^ <
 |   |
 (_|_)_`,` /\\_/\\
( o.o )
 > ^ <
 |   |
 (_|_)-`],[` /\\_/|
( o.o )
 > ^ <
 |   |
 (_|_)~`,` /\\_/\\
( o.o )
 > ^ <
 |   |
 (_|_)~`,` /\\_/|
( o.o )
 > ^ <
 |   |
 (_|_)~`]]],[`   /\\_/\\
  ( -.- )________
   > ^ <         \\
  (               )~~
   \\__)__)_______/`,[[`   /\\_/\\
  ( -.- )________
   > ^ <         \\
  (               )~-
   \\__)__)_______/`,`   /\\_/\\
  ( -.- )________
   > ^ <         \\
  (               )-~
   \\__)__)_______/`,`   /\\_/\\
  ( -.- )________
   > ^ <         \\
  (               )~-
   \\__)__)_______/`],[`   /\\_/\\  z
  ( -.- )________
   > ^ <         \\
  (               )~~
   \\__)__)_______/`,`   /\\_/\\  z Z
  ( -.- )________
   > ^ <         \\
  (               )~~
   \\__)__)_______/`,`   /\\_/\\    Z z
  ( -.- )________
   > ^ <         \\
  (               )~~
   \\__)__)_______/`]]],[`  /\\_/\\
 ( o.o )__
 (________)`,[[`  /\\_/\\
 ( -.- )__
 (________)`],[`  /\\_/|
 ( o.o )__
 (________)`,`  /\\_/\\
 ( o.o )__
 (________)`,`  /\\_/|
 ( o.o )__
 (________)`],[`  /\\_/\\
 ( o.o )_~
 (________)`,`  /\\_/\\
 ( o.o )__
 (________)`,`  /\\_/\\
 ( o.o )_~
 (________)`]]],[`  /\\_/\\        /
 ( o.o )______/
  \\          /
   ||-----||`,[[`  /\\_/\\        /
 ( -.- )______/
  \\          /
   ||-----||`],[`  /\\_/\\        /
 ( o.o )______/
  \\          /
   /|-----|\\`,`  /\\_/\\        /
 ( o.o )______/
  \\          /
   |\\-----/|`,`  /\\_/\\        /
 ( o.o )______/
  \\          /
   /|-----|\\`,`  /\\_/\\        /
 ( o.o )______/
  \\          /
   |\\-----/|`],[`  /\\_/\\       |
 ( o.o )______/
  \\          /
   ||-----||`,`  /\\_/\\        /
 ( o.o )______/
  \\          /
   ||-----||`,`  /\\_/\\       |
 ( o.o )______/
  \\          /
   ||-----||`]]],[`  /\\ /\\
 (     )
 (     )
  \\___/~~~`,[[`  /\\ /\\
 (     )
 (     )
  \\___/~-~`,`  /\\ /\\
 (     )
 (     )
  \\___/-~-`,`  /\\ /\\
 (     )
 (     )
  \\___/~-~`]]],[`            __
  /\\_/\\    /  \\~
 ( -.- )__/   |
  \\_________|_|`,[[`            __
  /\\_/\\    /  \\-
 ( -.- )__/   |
  \\_________|_|`,`            __
  /\\_/\\    /  \\~
 ( -.- )__/   |
  \\_________|_|`,`            __
  /\\_/\\    /  \\-
 ( -.- )__/   |
  \\_________|_|`]]]];t||e.forEach((e,t)=>{const o=e.textContent,s=(n.find(e=>e[0]===o)||[])[1];if(!s)return;let r=t%s.length;const i=e=>setTimeout(e,900+Math.random()*1700),a=()=>{const t=s[r++%s.length];let n=0;const c=()=>{n<t.length?(e.textContent=t[n++],setTimeout(c,t.length===1?170:320)):(e.textContent=o,i(a))};c()};i(a)})}{const e=[...document.querySelectorAll(".bg")],a=matchMedia("(prefers-reduced-motion: reduce)").matches;let n=[],t=0;const r=()=>{e.forEach(e=>{e.style.transform="",e.style.visibility=""});const t=[...document.querySelectorAll(".lt div")],o=t.map(e=>e.style.transform);t.forEach(e=>e.style.transform="");const i=[...document.querySelectorAll("b,p,h2,h3,.lay svg,.cat,h1:not(:has(b)),nav a,.links a,button")].map(e=>{if(e.matches("p,h2,h3")){const t=document.createRange();return t.selectNodeContents(e),t.getBoundingClientRect()}return e.getBoundingClientRect()}).filter(e=>e.width),s=[];t.forEach((e,t)=>e.style.transform=o[t]),e.forEach((e,t)=>{const o=e.getBoundingClientRect(),a=e.closest(".top")?8:22;n[t]=o.top+scrollY+o.height/2;const r=e=>o.left<e.right+14&&o.right>e.left-14&&o.top<e.bottom+a&&o.bottom>e.top-a,c=!o.width||o.left<0||o.right>document.documentElement.clientWidth||i.some(r)||s.some(r);e.style.visibility=c?"hidden":"",c||s.push(o)})},s=()=>{t=0,a||e.forEach((e,t)=>{const s=(n[t]-scrollY-innerHeight/2)*e.dataset.d;e.style.transform=`translateY(${Math.max(-18,Math.min(18,s*.6))}px)`})},o=()=>{r(),s()};document.fonts.ready.then(o);let i;addEventListener("resize",()=>{clearTimeout(i),i=setTimeout(o,120)}),addEventListener("scroll",()=>{t||(t=requestAnimationFrame(s))},{passive:!0})}