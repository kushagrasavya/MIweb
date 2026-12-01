export function setupReport(root) {
  const previousTitle = document.title;
  document.title = 'One FMCG category accounted for over half of patent filings. Where did yours rank? | Minnerva';
  window.scrollTo({top:0,behavior:'instant'});
  const query = selector => root.querySelector(selector);
  const all = selector => [...root.querySelectorAll(selector)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const setMotion = () => root.classList.toggle('motion-off', reduced.matches);
  setMotion();
  reduced.addEventListener('change', setMotion);
  all('.kpi').forEach((el,i) => el.style.setProperty('--delay', i*100+'ms'));
  all('.bar').forEach((el,i) => el.style.setProperty('--bar-delay', i*95+'ms'));
  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if(entry.isIntersecting) { entry.target.classList.add('reveal-in'); reveal.unobserve(entry.target); }
  }), {threshold:.12});
  all('.kpi, section > h2, section > .lede, .plot, .compare, .split, .reading, .leadership').forEach(el=>reveal.observe(el));
  const article = query('main > article');
  const originals = all('.hero-vectors .product-float svg');
  const field = document.createElement('div');
  field.className = 'page-vector-field';
  field.setAttribute('aria-hidden','true');
  article.prepend(field);
  const items = [];
  all('main > article > .kpis, main > article > section').forEach((section,index)=>{
    for(let side=0;side<2;side++) {
      const vector=document.createElement('div');
      vector.className='page-vector';
      vector.append(originals[(index+side)%originals.length].cloneNode(true));
      vector.style.width=(side===0?88:105)+'px';
      vector.style.animationDelay=(-index*2.3-side*4)+'s';
      vector.style.animationDuration=(10+index%3*2)+'s';
      vector.style[side===0?'left':'right']='max(-18px, calc((100% - 1430px) / 2))';
      field.append(vector); items.push({vector,section,side});
    }
  });
  const position=()=>{
    const top=article.getBoundingClientRect().top;
    items.forEach(({vector,section,side})=>{
      const rect=section.getBoundingClientRect();
      vector.style.top=(rect.top-top+(side===0?-20:Math.max(20,rect.height*.6)))+'px';
    });
  };
  position();
  const resize=new ResizeObserver(position); resize.observe(article);
  const vectors=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('in-view',entry.isIntersecting)),{rootMargin:'60px'});
  items.forEach(({vector})=>vectors.observe(vector));
  const hero=query('.hero'); let heroVisible=true;
  const visibility=()=>{root.classList.toggle('page-inactive',document.hidden);hero.classList.toggle('scene-paused',document.hidden||!heroVisible);};
  const heroObserver=new IntersectionObserver(entries=>{heroVisible=entries[0].isIntersecting;visibility();});
  heroObserver.observe(hero); document.addEventListener('visibilitychange',visibility);visibility();
  const progress=query('.read-progress'); const links=all('nav a'); let frame;
  const updateScroll=()=>{
    const distance=document.documentElement.scrollHeight-innerHeight;
    progress.style.transform=`scaleX(${distance>0?Math.min(1,scrollY/distance):0})`;
    let active='';
    links.forEach(link=>{if(query(link.hash)?.getBoundingClientRect().top<innerHeight*.45) active=link.hash;});
    links.forEach(link=>{if(link.hash===active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
    frame=undefined;
  };
  const onScroll=()=>{if(frame===undefined)frame=requestAnimationFrame(updateScroll);};
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',updateScroll);updateScroll();
  // Fragment targets live inside the shadow root, so route local anchors explicitly.
  const anchorClick=event=>{
    const anchor=event.target.closest('a[href^="#"]');
    if(!anchor) return;
    const target=anchor.hash==='#top'?root:query(anchor.hash);
    if(!target) return;
    event.preventDefault();
    const top=target.getBoundingClientRect().top+scrollY-(anchor.hash==='#top'?0:128);
    history.replaceState(null,'',anchor.hash);
    window.scrollTo({top,behavior:reduced.matches?'instant':'smooth'});
  };
  root.addEventListener('click',anchorClick);
  return ()=>{
    reveal.disconnect();resize.disconnect();vectors.disconnect();heroObserver.disconnect();field.remove();
    reduced.removeEventListener('change',setMotion);document.removeEventListener('visibilitychange',visibility);
    window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',updateScroll);
    root.removeEventListener('click',anchorClick);if(frame!==undefined)cancelAnimationFrame(frame);
    document.title=previousTitle;
  };
}
