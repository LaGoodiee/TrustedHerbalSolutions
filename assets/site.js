/* ============================================================
   META PIXEL: paste your Pixel ID between the quotes below.
   Example: var META_PIXEL_ID = '123456789012345';
   ============================================================ */
var META_PIXEL_ID = '';

(function(){
  document.documentElement.classList.remove('no-js');
  // ---- Cookie consent + Meta Pixel ----
  function store(k,v){ try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v); }catch(e){ return null; } }
  function loadPixel(){
    if(!META_PIXEL_ID || window.fbq) return;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', META_PIXEL_ID);
    fbq('track', 'PageView');
  }
  window.trackEvent = function(name, params){ if(window.fbq) fbq('track', name, params||{}); };
  var bar = document.getElementById('cookie');
  var choice = store('ths_cookie');
  if(META_PIXEL_ID){
    if(choice === 'yes') loadPixel();
    else if(choice !== 'no' && bar){ bar.classList.add('show'); }
  }
  if(bar){
    bar.querySelector('[data-c=yes]').addEventListener('click', function(){ store('ths_cookie','yes'); bar.classList.remove('show'); loadPixel(); });
    bar.querySelector('[data-c=no]').addEventListener('click', function(){ store('ths_cookie','no'); bar.classList.remove('show'); });
  }
  // Track WhatsApp and phone clicks as "Contact"
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a'); if(!a) return;
    if(a.href.indexOf('wa.me/') > -1) trackEvent('Contact', {content_name: 'WhatsApp ' + (a.getAttribute('data-cta') || 'link')});
    else if(a.href.indexOf('tel:') === 0) trackEvent('Contact', {content_name: 'Phone call'});
  });

  // ---- Mobile menu ----
  var mb = document.getElementById('menu-btn'), nav = document.getElementById('nav');
  if(mb && nav){
    mb.addEventListener('click', function(){
      var open = nav.classList.toggle('open');
      mb.setAttribute('aria-expanded', open ? 'true' : 'false');
      mb.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }

  // ---- Contact form -> WhatsApp ----
  var f = document.getElementById('wa-form');
  if(f){
    f.addEventListener('submit', function(e){
      e.preventDefault();
      if(!f.reportValidity()) return;
      var d = new FormData(f), lines = ['Hello Trusted Herbal Solutions,'];
      lines.push('Name: ' + d.get('name'));
      if(d.get('phone')) lines.push('Phone: ' + d.get('phone'));
      if(d.get('state')) lines.push('State: ' + d.get('state'));
      lines.push('Topic: ' + d.get('topic'));
      lines.push('Message: ' + d.get('message'));
      trackEvent('Lead', {content_name: 'Contact form'});
      window.location.href = 'https://wa.me/2348027790303?text=' + encodeURIComponent(lines.join('\n'));
    });
  }

  // ---- Sticky order bar + video (home and reviews) ----
  (function(){

  // Sticky order bar: show whenever the main order button is off screen, hide near the final call-to-action
  var s=document.getElementById('sticky'), hero=document.querySelector('[data-cta=hero]'), fin=document.querySelector('.final');
  if('IntersectionObserver' in window && s){
    var heroOut=false, finIn=false;
    function upd(){ var on=heroOut&&!finIn; s.classList.toggle('show',on); s.setAttribute('aria-hidden',on?'false':'true'); s.querySelector('a').tabIndex=on?0:-1; }
    if(hero){ new IntersectionObserver(function(e){ heroOut=e[0].intersectionRatio<1; upd(); },{threshold:[0,1]}).observe(hero); } else { heroOut=true; upd(); }
    new IntersectionObserver(function(e){ finIn=e[0].isIntersecting; upd(); }).observe(fin);
  }
  // Video: load only near view, autoplay muted when half visible
  var v=document.getElementById('vt'), b=document.getElementById('vt-sound');
  if(!v) return;
  var loaded=false, saveData=navigator.connection&&navigator.connection.saveData;
  function load(){ if(loaded) return; loaded=true; v.src=v.getAttribute('data-src'); v.load(); }
  function play(){ var p=v.play(); if(p&&p.catch) p.catch(function(){ v.controls=true; }); }
  if(!('IntersectionObserver' in window)||saveData){ v.preload='metadata'; load(); v.controls=true; }
  else{
    new IntersectionObserver(function(e){ if(e[0].isIntersecting) load(); },{rootMargin:'200px 0px'}).observe(v);
    new IntersectionObserver(function(e){ if(e[0].isIntersecting){ load(); play(); } else v.pause(); },{threshold:.5}).observe(v);
  }
  b.addEventListener('click',function(){
    if(v.muted){ v.muted=false; v.currentTime=0; play(); b.textContent='Mute'; }
    else{ v.muted=true; b.textContent='Tap for sound'; }
  });
  v.addEventListener('ended',function(){ v.controls=true; });
  })();
})();
