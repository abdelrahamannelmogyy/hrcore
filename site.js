
const D=window.SITE;
function pick(i){document.querySelectorAll('.step').forEach((b,k)=>{b.setAttribute('aria-selected',k==i);b.tabIndex=k==i?0:-1});
 const s=D.stages[i];document.getElementById('st-tag').className='tag '+(s.ok?'ok':'part');document.getElementById('st-tag').textContent=s.tag;
 document.getElementById('st-h').textContent=s.h;document.getElementById('st-p').textContent=s.p;
 document.getElementById('st-l').innerHTML=s.l.map(x=>'<li>'+x+'</li>').join('');
 const im=document.getElementById('st-img');im.src=s.img;im.alt=s.alt}
document.querySelectorAll('.step').forEach((b,i)=>{b.addEventListener('click',()=>pick(i));
 b.addEventListener('keydown',e=>{const n=document.querySelectorAll('.step').length,d=(e.key=='ArrowRight'?1:e.key=='ArrowLeft'?-1:0)*(document.dir=='rtl'?-1:1);if(d){const k=(i+d+n)%n;pick(k);document.querySelectorAll('.step')[k].focus()}})});
pick(0);
if(window.CALC)window.CALC();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
