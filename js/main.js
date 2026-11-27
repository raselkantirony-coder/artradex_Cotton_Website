$(function(){
  var motionQuery=window.matchMedia('(prefers-reduced-motion: reduce)'),reduce=motionQuery.matches;motionQuery.addEventListener?.('change',function(e){reduce=e.matches;req();});

  
  $('.yr').text(new Date().getFullYear());
  var $h=$('#hdr'),$t=$('.totop'),$pb=$('#pbar'),els=$('[data-speed]').toArray(),vh=window.innerHeight,tick=false;
  function frame(){
    tick=false;var y=window.scrollY,max=document.documentElement.scrollHeight-vh;
    $h.toggleClass('scrolled',y>40);$t.toggleClass('show',y>600);$pb.css('width',(max>0?Math.max(0,Math.min(100,y/max*100)):0)+'%');
    if(!reduce&&!document.documentElement.classList.contains('motion-paused')){els.forEach(function(el){var p=el.parentElement.getBoundingClientRect();if(p.bottom<-200||p.top>vh+200)return;
      var c=p.top+p.height/2-vh/2;el.style.setProperty('--py',(-c*parseFloat(el.getAttribute('data-speed'))).toFixed(1));});}
  }
  function req(){if(!tick){tick=true;requestAnimationFrame(frame);}}
  $(window).on('scroll resize',function(){vh=window.innerHeight;req();});frame();
  $t.on('click',function(){window.scrollTo({top:0,behavior:reduce||document.documentElement.classList.contains('motion-paused')?'auto':'smooth'});});
  $('#printProfile').on('click',function(){window.print();});
  // mouse depth on hero
  var $s=$('.scene');
  if($s.length&&window.matchMedia('(hover:hover)').matches){
    $('.hero').on('mousemove',function(e){if(reduce||document.documentElement.classList.contains('motion-paused'))return;var r=this.getBoundingClientRect();
      $s[0].style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));$s[0].style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3));});
  }
  // reveal
  if('IntersectionObserver' in window && !reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){$(e.target).addClass('in');io.unobserve(e.target);}});},{threshold:.1});
    $('.rv').each(function(){io.observe(this);});
    // counters
    var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);
      var $e=$(e.target),n=+$e.data('count'),s=Date.now();(function step(){var k=reduce||document.documentElement.classList.contains('motion-paused')?1:Math.min(1,(Date.now()-s)/1400);$e.text(Math.round(n*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(step);})();});},{threshold:.5});
    $('[data-count]').each(function(){co.observe(this);});

  }else{$('.rv').addClass('in');$('[data-count]').each(function(){$(this).text($(this).data('count'));});}
});
