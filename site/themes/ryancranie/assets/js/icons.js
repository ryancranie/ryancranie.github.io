// The service icons hop once when they scroll into view.
{const v=document.querySelector('.sv'),o=new IntersectionObserver(e=>{if(e[0].isIntersecting){v.classList.add('go');o.disconnect()}},{threshold:.25});o.observe(v)}
