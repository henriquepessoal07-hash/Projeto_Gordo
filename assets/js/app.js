// Aplica tema ANTES de pintar (evita flash).
      // Padrão CLARO: quem nunca escolheu nada entra no claro (nem o tema do sistema manda aqui).
      // Quem já escolheu, manda: a escolha dele vale sempre.
      (function() {
        try {
          const stored = localStorage.getItem('feedads:theme');
          if (stored === 'dark') document.documentElement.classList.add('dark');
        } catch {}
      })();

(function(){
  try{
    var els=document.querySelectorAll('[data-animate]:not([data-animate="none"]):not([data-animate=""])');
    if('IntersectionObserver' in window && els.length){
      var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:0.06});
      els.forEach(function(el){io.observe(el);});
      setTimeout(function(){els.forEach(function(el){el.classList.add('is-visible');});},4500);
    } else { for(var i=0;i<els.length;i++) els[i].classList.add('is-visible'); }
  }catch(e){try{var a=document.querySelectorAll('[data-animate]');for(var j=0;j<a.length;j++)a[j].classList.add('is-visible');}catch(x){}}
  try{
    var nodes=document.querySelectorAll('[data-sho-countdown]');
    if(nodes.length){
      var M=['Janeiro','Fevereiro','Marco','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
      var pad=function(n){return(n<10?'0':'')+n;};
      var tick=function(){
        var now=new Date(),end=new Date(now);end.setHours(23,59,59,999);
        var diff=Math.max(0,end-now),h=Math.floor(diff/3600000)%24,m=Math.floor(diff/60000)%60,s=Math.floor(diff/1000)%60;
        var d2=new Date(now);d2.setDate(now.getDate()-1);var d1=new Date(now);d1.setDate(now.getDate()-2);
        var dt='nos dias '+d1.getDate()+', '+d2.getDate()+' e '+now.getDate()+' de '+M[now.getMonth()];
        for(var k=0;k<nodes.length;k++){(function(node){var set=function(sel,v){var t=node.querySelector(sel);if(t)t.textContent=v;};set('[data-sho="h"]',pad(h));set('[data-sho="m"]',pad(m));set('[data-sho="s"]',pad(s));set('[data-sho="dates"]',dt);})(nodes[k]);}
      };
      tick();setInterval(tick,1000);
    }
  }catch(e){}
  // UTMs → checkout. A página estática NÃO carrega o app (o bundle é removido de propósito, é o que
  // deixa ela rápida), então o [lib/traffic.ts] nunca roda aqui. Sem este bloco a venda chega na
  // plataforma de pagamento SEM origem e o anúncio não recebe crédito. Mesmas chaves e mesmo
  // localStorage do módulo do app, pros dois caminhos se comportarem igual.
  try{
    var K=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','gclid','ttclid'];
    var q=new URLSearchParams(location.search), u={}, achou=false;
    for(var i=0;i<K.length;i++){var v=q.get(K[i]);if(v){u[K[i]]=v;achou=true;}}
    if(achou){try{localStorage.setItem('nexlo:utms',JSON.stringify(u));}catch(e){}}
    else{try{var s=localStorage.getItem('nexlo:utms');if(s)u=JSON.parse(s)||{};}catch(e){}}
    var ks=Object.keys(u);
    if(ks.length){
      var aqui=location.host;
      var aplicar=function(){
        var as=document.querySelectorAll('a[href^="http"]');
        for(var j=0;j<as.length;j++){
          try{
            var url=new URL(as[j].href);
            if(url.host===aqui) continue;            // link interno não é checkout
            for(var n=0;n<ks.length;n++){ if(!url.searchParams.has(ks[n])) url.searchParams.set(ks[n],u[ks[n]]); }
            as[j].href=url.toString();
          }catch(e){}
        }
      };
      aplicar();
      setTimeout(aplicar,1200);                      // links que aparecem depois
    }
  }catch(e){}
})();