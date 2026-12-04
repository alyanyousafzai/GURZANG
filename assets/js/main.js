(function(){
 const header=document.querySelector(".site-header"),toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav-links");
 function syncHeader(){header&&header.classList.toggle("scrolled",window.scrollY>40)}
 syncHeader();window.addEventListener("scroll",syncHeader,{passive:true});
 if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));document.body.style.overflow=open?"hidden":""});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");document.body.style.overflow=""}));document.addEventListener("keydown",e=>{if(e.key==="Escape"){nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");document.body.style.overflow="";toggle.focus()}})}
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
 document.querySelectorAll(".reveal,.clip-reveal").forEach(el=>observer.observe(el));
 document.querySelectorAll("img").forEach(img=>img.addEventListener("error",()=>{if(img.dataset.fallback)return;img.dataset.fallback="true";img.src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'%3E%3Crect width='100%25' height='100%25' fill='%23DCE8D9'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' fill='%23103F32' font-family='Georgia' font-size='38'%3EGURZANG%3C/text%3E%3C/svg%3E";img.alt="GURZANG image placeholder"},{once:true}));
})();
