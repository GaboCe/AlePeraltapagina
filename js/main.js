(function(){
  var $=function(i){return document.getElementById(i)};
  var modo=document.documentElement.dataset.modo;
  var tam="mediana (6 a 9 m)";
  document.querySelectorAll(".opt").forEach(function(b){
    b.addEventListener("click",function(){
      document.querySelectorAll(".opt").forEach(function(o){o.setAttribute("aria-pressed",o===b)});
      tam=b.dataset.val;update();
    });
  });
  function barrio(){
    var v=$("barrio").value;
    $("otro-wrap").hidden=v!=="otro";
    return v==="otro"?$("otro").value.trim():v;
  }
  function update(){
    var n=$("nombre").value.trim(),z=barrio();
    var intro=modo==="espera"
      ?"Quiero anotarme en la lista de espera para el mantenimiento anual de mi pileta."
      :"Quiero consultar si tienen lugar para el mantenimiento anual de mi pileta.";
    var msg=["Hola Ale! "+(n?"Soy "+n+". ":"")+intro,
      "• Pileta: "+tam,
      z?"• Barrio: "+z:null].filter(Boolean).join("\n");
    $("msg").textContent=msg;
    $("wa").href="https://wa.me/5493541205900?text="+encodeURIComponent(msg);
  }
  var subir=$("subir");
  window.addEventListener("scroll",function(){subir.classList.toggle("visible",window.scrollY>600)},{passive:true});
  subir.addEventListener("click",function(){window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})});
  var quieto=matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".video").forEach(function(fig){
    var v=fig.querySelector("video"),b=fig.querySelector(".video__pausa");
    if(quieto)fig.classList.add("pausado");
    function marcar(p){fig.classList.toggle("pausado",p);b.setAttribute("aria-label",p?"Reproducir video":"Pausar video")}
    b.addEventListener("click",function(){
      if(v.paused){fig.dataset.manual="";v.play();marcar(false)}else{fig.dataset.manual="1";v.pause();marcar(true)}
    });
    if("IntersectionObserver" in window){
      new IntersectionObserver(function(es){es.forEach(function(e){
        if(e.isIntersecting&&!quieto&&!fig.dataset.manual){v.play().catch(function(){});marcar(false)}
        else if(!e.isIntersecting){v.pause()}
      })},{threshold:.35}).observe(v);
    }
  });
  $("f").addEventListener("input",update);
  $("f").addEventListener("change",update);
  $("f").addEventListener("submit",function(e){e.preventDefault()});
  update();
})();
