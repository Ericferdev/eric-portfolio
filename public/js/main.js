(function(){
  var links=[].slice.call(document.querySelectorAll("#nav a"));
  var secs=links.map(function(a){return document.querySelector(a.getAttribute("href"))});
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)})}
    })},{rootMargin:"-30% 0px -60% 0px"});
    secs.forEach(function(s){io.observe(s)});
  }
  var t=document.getElementById("typed"),txt=t.textContent;
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches){
    t.textContent="";var i=0;
    (function go(){t.textContent=txt.slice(0,++i);if(i<txt.length)setTimeout(go,55)})();
  }
  var C=["26/02|Bem-vindo à Experiência do seu Bootcamp Jornada para o Futuro|1|c","05/03|A Era da IA: Machine Learning, LLMs, IA Generativa e Agentes|1|c","24/03|Usando IA Como Copiloto para Criar Novas Features no Seu Projeto|1|p","27/03|Instalando Ambiente de Desenvolvimento Node.js|1|c","27/03|Introdução ao Node.js|1|c","27/03|Bem-Vindo ao Mundo do Node.js|1|c","14/04|Simulador de Corridas do Mario Kart com Node.js|2|p","16/04|Carrinho de Compras da Shopee com Node.js|2|p","17/04|Criando um Gerador de QR Codes para E-commerces com Node.js|2|p","29/04|Aplicações e Impacto da IA no Mundo Atual|1|c","29/04|O que são IAs Generativas|1|c","30/04|Utilizando Copilotos de Desenvolvimento de Software|1|c","30/04|Introdução a TypeScript e Supersets|1|c","30/04|Criando uma Minimal API da Fórmula 1 com Node.js e Fastify|1|p","30/04|Fundamentos Node.js|6|m","30/04|Node Modules|7|m","30/04|Gerenciando Pacotes no Node.js com NPM|5|m","30/04|NPM Scripts em Node.js|1|c","30/04|Typescript para Devs Node.js|4|m","30/04|Gerenciando Pacotes com Node|1|c","30/04|Como configurar TypeScript em Projetos Node.js|1|c","30/04|Inicializando Projetos Node.js|1|c","30/04|Gerenciando Variáveis de Ambientes com NPM|1|c","30/04|Recriando a API da Champions League com Node.js e Express|5|p","30/04|Gerenciador de Podcasts - API NodeJS Com Typescript e HTTP Module|2|p","30/04|Modularização com EcmaScript Modules|3|c","30/04|Debugging com Node.js|1|c","30/04|Introdução ao desenvolvimento de API|1|c","30/04|Princípios de Desenvolvimento Com Inteligência Artificial|7|m","30/04|Modularização de Projetos Node.js com CommonJS|2|c","30/04|Criando APIs com Node.js|9|m"],T={c:"curso",m:"módulo",p:"projeto"},ul=document.getElementById("certs");
  C.reverse().forEach(function(r){var p=r.split("|"),li=document.createElement("li"),a=document.createElement("span"),n=document.createElement("span"),e=document.createElement("em");
    a.textContent=p[0];n.textContent=p[1];e.textContent=T[p[3]]+" · "+p[2]+"h";if(p[3]==="p")e.className="p";
    li.appendChild(a);li.appendChild(n);li.appendChild(e);ul.appendChild(li)});
  var b=document.getElementById("theme"),r=document.documentElement,m=["auto","claro","escuro"],x=0;
  b.addEventListener("click",function(){
    x=(x+1)%3;
    if(x===0)r.removeAttribute("data-theme");else r.setAttribute("data-theme",x===1?"light":"dark");
    b.textContent="tema: "+m[x];
  });
})();
