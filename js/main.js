var WA="5521967680412";
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* rolagem lenta até a seção */
function slowTo(y,ms){
 if(reduce){scrollTo(0,y);return}
 var s=pageYOffset,d=y-s,t0=null;
 function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
 function step(t){if(t0===null)t0=t;var p=Math.min((t-t0)/ms,1);scrollTo(0,s+d*ease(p));if(p<1)requestAnimationFrame(step)}
 requestAnimationFrame(step);
}
document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener("click",function(e){
 var el=document.querySelector(a.getAttribute("href"));if(!el)return;
 e.preventDefault();
 var y=a.getAttribute("href")==="#topo"?0:el.getBoundingClientRect().top+pageYOffset;
 slowTo(y,Math.min(2200,900+Math.abs(y-pageYOffset)*.6));
})});
/* aparecer devagar */
var items=document.querySelectorAll(".rv");
if("IntersectionObserver"in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){var tg=x.target;tg.classList.add("on");io.unobserve(tg);if(tg.classList.contains("card"))setTimeout(function(){tg.classList.add("done")},3000)}})},{threshold:.15});
 items.forEach(function(i){io.observe(i)});
}else{items.forEach(function(i){i.classList.add("on","done")})}
document.querySelectorAll("[data-open]").forEach(function(b){b.addEventListener("click",function(){document.getElementById(b.dataset.open).showModal()})});
document.querySelectorAll("[data-close]").forEach(function(b){b.addEventListener("click",function(){b.closest("dialog").close()})});
var ck=document.getElementById("cookies"),seen=false;
try{seen=localStorage.getItem("cookies-ok")==="1"}catch(e){}
if(!seen)ck.style.display="flex";
document.getElementById("ok").addEventListener("click",function(){ck.style.display="none";try{localStorage.setItem("cookies-ok","1")}catch(e){}});
document.getElementById("f").addEventListener("submit",function(e){
 e.preventDefault();
 var n=document.getElementById("nome").value.trim(),t=document.getElementById("tel").value.trim(),err=document.getElementById("err");
 if(n.length<2){err.textContent="Digite seu nome.";return}
 if(t.replace(/\D/g,"").length<10){err.textContent="Digite seu telefone com DDD.";return}
 err.textContent="";
 var msg="Olá! Meu nome é "+n+" e meu telefone é "+t+". Gostaria de agendar um horário na José Novo Barbershop. Quais horários estão disponíveis?";
 window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(msg),"_blank","noopener");
});
