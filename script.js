const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
const nav=$('nav'),mb=$('.menu');
mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
$$('nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded','false')}));
const tr=$('.track');tr.innerHTML+=tr.innerHTML;
const rv=$$('.rv');
if('IntersectionObserver' in window&&!calm){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
  $$('.tiles .rv,.steps .rv').forEach((el,i)=>el.style.setProperty('--d',(i%3)*.12+'s'));
  rv.forEach(el=>io.observe(el));
}else rv.forEach(el=>el.classList.add('in'));
const tilt=(el,t,max)=>{
  if(calm)return;
  el.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    t.style.animation='none';
    t.style.transform=`rotateX(${-y*max}deg) rotateY(${x*max}deg)`;
  });
  el.addEventListener('pointerleave',()=>{t.style.transform='';t.style.animation=''});
};
tilt($('.stage'),$('.tilt'),22);
$$('.tile').forEach(t=>tilt(t,t.firstElementChild,10));
const pg=$('#pg'),px=$('.pxi'),sh=$('.show');
const onScroll=()=>{
  const m=document.documentElement.scrollHeight-innerHeight;
  pg.style.transform=`scaleX(${m>0?scrollY/m:0})`;
  if(!calm){const r=sh.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)px.style.setProperty('--py',(r.top+r.height/2-innerHeight/2)*-.14+'px')}
};
addEventListener('scroll',onScroll,{passive:true});onScroll();
const G=[['pt','50% 50%','cover','Steel racks'],['ps','15% 75%','230%','Coated sheets'],['pp','35% 85%','210%','Pipes and tubes'],['pf','60% 60%','210%','Nuts and bolts'],['pc','30% 75%','cover','Cement'],['ph','25% 45%','200%','Hardware wall']];
const R2=[['pt','12% 92%','230%','Steel sections'],['ph','50% 50%','cover','Hardware shelves'],['ps','50% 60%','cover','Roofing sheets'],['pf','35% 25%','240%','Fastener bins'],['pp','55% 45%','cover','Plumbing pipes'],['pc','20% 55%','210%','Cement on site']];
const mk=(rows,el)=>{el.innerHTML=[...rows,...rows].map(([k,p,s,t])=>`<button class="g" style="--im:var(--${k});--pos:${p};--sz:${s}" aria-label="Enlarge photo: ${t}"><span>${t}</span></button>`).join('')};
mk([...G,['pr','50% 50%','cover','Steel bars']],$('#r1'));mk([...R2,['pq','50% 40%','cover','Reinforcement bars']],$('#r2'));
const lb=$('#lb'),lbi=lb.firstElementChild;
$$('.g').forEach(g=>g.addEventListener('click',()=>{lbi.style.setProperty('--im',g.style.getPropertyValue('--im'));lb.classList.add('on')}));
lb.addEventListener('click',()=>lb.classList.remove('on'));
addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});
const hero=$('.hero');
if(!calm)hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--mx',e.clientX-r.left+'px');hero.style.setProperty('--my',e.clientY-r.top+'px')});
const nums=$$('[data-n]');
if(!calm&&'IntersectionObserver' in window){
  nums.forEach(n=>n.textContent='0');
  const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const n=e.target,end=+n.dataset.n,d=+n.dataset.d||0,t0=performance.now();const f=t=>{const p=Math.min((t-t0)/1400,1);n.textContent=(end*(1-Math.pow(1-p,3))).toFixed(d);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6});
  nums.forEach(n=>co.observe(n));
}
$$('[data-cat]').forEach(b=>b.addEventListener('click',()=>{
  $('#cat').value=b.dataset.cat;
  $('#quote').scrollIntoView({behavior:'smooth'});
  setTimeout(()=>$('#name').focus({preventScroll:true}),600);
}));
$('#qf').addEventListener('submit',e=>{
  e.preventDefault();
  const f=e.target,v=n=>f.elements[n].value.trim();
  const text=`Hello Ashirwad Hardware, I would like a quote.\nName: ${v('name')}\nPhone: ${v('phone')}\nMaterial: ${v('cat')}\nSize and quantity: ${v('details')||'Not given'}`;
  const mail=e.submitter&&e.submitter.value==='mail';
  const url=mail
    ?`mailto:ashirwadhardware.ah@gmail.com?subject=${encodeURIComponent('Quote request: '+v('cat'))}&body=${encodeURIComponent(text)}`
    :`https://wa.me/919479435618?text=${encodeURIComponent(text)}`;
  $('#msg').textContent=mail?'Opening your email app. Press send there to finish.':'Opening WhatsApp. Press send there to finish.';
  if(mail){location.href=url}else if(!window.open(url,'_blank','noopener')){location.href=url}
});
