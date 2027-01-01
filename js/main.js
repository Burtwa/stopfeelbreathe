(function(){
  var orb=document.getElementById('orb'),label=document.getElementById('label'),btn=document.getElementById('toggle');
  var still=matchMedia('(prefers-reduced-motion: reduce)'),timer=null,running=false;
  function move(size,seconds){
    orb.style.transition=still.matches?'none':'transform '+seconds+'s ease-in-out';
    orb.style.transform='scale('+(still.matches?0.55:size)+')';
  }
  function inhale(){label.textContent='In';move(1,4);timer=setTimeout(exhale,4000)}
  function exhale(){label.textContent='Out';move(0.55,6);timer=setTimeout(inhale,6000)}
  btn.addEventListener('click',function(){
    clearTimeout(timer);running=!running;
    btn.textContent=running?'Pause':'Begin';
    if(running){inhale()}else{label.textContent='Ready';move(0.55,1)}
  });
})();
