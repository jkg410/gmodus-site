/* G Modus LLC — small progressive enhancements. Site works fully without JS. */
(function(){
  var root=document.documentElement;
  root.classList.remove('no-js');
  // Theme toggle (initial theme is set inline in <head> to avoid a flash)
  var t=document.querySelector('.theme-toggle');
  if(t){
    var sync=function(){var dark=root.getAttribute('data-theme')==='dark'||(!root.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme: dark)').matches);t.setAttribute('aria-pressed',dark?'true':'false');};
    sync();
    t.addEventListener('click',function(){
      var dark=root.getAttribute('data-theme')==='dark'||(!root.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme: dark)').matches);
      var next=dark?'light':'dark';root.setAttribute('data-theme',next);
      try{localStorage.setItem('gm-theme',next)}catch(e){}
      sync();
    });
  }
  // Mobile menu
  var m=document.querySelector('.menu-btn'),links=document.getElementById('nav-links');
  if(m&&links){
    m.addEventListener('click',function(){var o=links.classList.toggle('open');m.setAttribute('aria-expanded',o?'true':'false');});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&links.classList.contains('open')){links.classList.remove('open');m.setAttribute('aria-expanded','false');m.focus();}});
  }
  // Reveal on scroll
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(el){io.observe(el)});
  }else{els.forEach(function(el){el.classList.add('in')});}
  // Year
  document.querySelectorAll('[data-year]').forEach(function(el){el.textContent=new Date().getFullYear()});
  // Contact form: uses Formspree once configured; otherwise falls back to an email draft.
  var f=document.getElementById('contact-form');
  if(f){
    var status=document.getElementById('form-status');
    f.addEventListener('submit',function(ev){
      ev.preventDefault();
      if(f.querySelector('.hp input').value){return;}
      var d=new FormData(f);
      var action=f.getAttribute('action')||'';
      var email=f.getAttribute('data-email');
      if(action.indexOf('YOUR_FORM_ID')!==-1){
        var body='Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\nCompany: '+(d.get('company')||'')+'\nInterest: '+d.get('topic')+'\n\n'+d.get('message');
        location.href='mailto:'+email+'?subject='+encodeURIComponent('Project inquiry: '+d.get('topic'))+'&body='+encodeURIComponent(body);
        status.className='form-status ok';status.textContent='Opening your email app…';
        return;
      }
      status.className='form-status';status.textContent='Sending…';
      fetch(action,{method:'POST',body:d,headers:{'Accept':'application/json'}}).then(function(r){
        if(r.ok){f.reset();status.className='form-status ok';status.textContent='Thanks. Your message was sent, and we will reply soon.';}
        else{throw new Error()}
      }).catch(function(){status.className='form-status err';status.innerHTML='Something went wrong. Please email us at <a href="mailto:'+email+'">'+email+'</a>.';});
    });
  }
})();
