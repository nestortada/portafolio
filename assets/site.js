(function(){
  var root=document.documentElement, key='career-os-theme';
  try{var saved=localStorage.getItem(key); if(saved){root.setAttribute('data-theme',saved);}
    else if(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches){root.setAttribute('data-theme','dark');}}catch(e){}
  document.addEventListener('DOMContentLoaded',function(){
    var t=document.querySelector('.theme');
    if(t){t.addEventListener('click',function(){var next=root.getAttribute('data-theme')==='dark'?'light':'dark';
      root.setAttribute('data-theme',next); try{localStorage.setItem(key,next);}catch(e){}});}
    var bar=document.querySelector('.filters'); if(!bar){return;} bar.hidden=false;
    var chips=bar.querySelectorAll('.chip'), cards=document.querySelectorAll('.card');
    chips.forEach(function(chip){chip.addEventListener('click',function(){
      var f=chip.getAttribute('data-filter');
      chips.forEach(function(c){c.setAttribute('aria-pressed',c===chip?'true':'false');});
      cards.forEach(function(card){card.hidden=!(f==='*'||card.getAttribute('data-tags').split('|').indexOf(f)>-1);});
    });});
  });
})();
