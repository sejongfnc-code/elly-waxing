(function(){
var hd=document.getElementById('hd');
function s(){hd.classList.toggle('solid',window.scrollY>40)}s();window.addEventListener('scroll',s,{passive:true});
document.querySelectorAll('.tabs button').forEach(function(b){b.addEventListener('click',function(){
 document.querySelectorAll('.tabs button').forEach(function(x){x.classList.toggle('on',x===b)});
 var w=b.dataset.t==='w';
 document.getElementById('pw').classList.toggle('on',w);document.getElementById('pm').classList.toggle('on',!w);
 document.getElementById('mw').style.display=w?'':'none';document.getElementById('mm').style.display=w?'none':'';
});});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});document.querySelectorAll('.rv').forEach(function(el){io.observe(el)})}else{document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')})}
var items=[].slice.call(document.querySelectorAll('#gg button')),cur=0,lb=document.getElementById('lb'),li=document.getElementById('lbi'),lc=document.getElementById('lbc');
function show(i){cur=(i+items.length)%items.length;var b=items[cur];li.src=b.dataset.full;li.alt=b.dataset.c;lc.textContent=b.dataset.c+'  ('+(cur+1)+'/'+items.length+')'}
function open(i){show(i);lb.classList.add('on');document.body.style.overflow='hidden'}
function close(){lb.classList.remove('on');document.body.style.overflow='';li.src=''}
items.forEach(function(b,i){b.addEventListener('click',function(){open(i)})});
document.querySelectorAll('[data-open="price"]').forEach(function(b){b.addEventListener('click',function(){var i=items.findIndex(function(x){return x.dataset.key==='price'});open(i<0?0:i)})});
lb.querySelector('.x').onclick=close;lb.querySelector('.pv').onclick=function(e){e.stopPropagation();show(cur-1)};lb.querySelector('.nx').onclick=function(e){e.stopPropagation();show(cur+1)};
lb.addEventListener('click',function(e){if(e.target===lb)close()});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
var x0=null;lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(cur+(d<0?1:-1));x0=null});
})();
