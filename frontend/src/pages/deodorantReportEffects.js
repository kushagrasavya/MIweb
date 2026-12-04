export function animateDeodorantReport(root) {
  const oldTitle = document.title;
  document.title = 'Did you know? Three brands are tackling sweat at three different moments in the day. | Minnerva';
  window.scrollTo({ top: 0, behavior: 'instant' });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const animations = new Set();
  const play = (element, frames, options) => {
    if (reduced.matches || !element) return;
    const animation = element.animate(frames, options);
    animations.add(animation);
    animation.finished.then(() => animations.delete(animation)).catch(() => {});
  };
  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    play(el, [{opacity:0,transform:'translateY(32px)'},{opacity:1,transform:'translateY(0)'}], {duration:750,delay:Number(el.dataset.revealDelay || 0),easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
    reveal.unobserve(el);
  }), {threshold:.08});
  root.querySelectorAll('.mn-card, .mn-data, .mn-close, .mn-benchmarks > h2').forEach((el,index) => {
    el.dataset.revealDelay = el.classList.contains('mn-card') ? (index % 3)*100 : 0;
    reveal.observe(el);
  });
  const hero = root.querySelector('.mn-hero > svg');
  play(hero,[{translate:'0 0',rotate:'0deg'},{translate:'0 -14px',rotate:'2deg'},{translate:'0 0',rotate:'0deg'}],{duration:4000,easing:'ease-in-out'});
  root.querySelectorAll('.mn-moments li').forEach((el,index) => play(el,[{opacity:0,transform:'translateX(-20px)'},{opacity:1,transform:'translateX(0)'}],{duration:650,delay:250+index*130,fill:'backwards',easing:'ease-out'}));
  const stat = root.querySelector('.mn-stat');
  let counterFrame;
  const counter = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    counter.unobserve(stat);
    if(reduced.matches) return;
    const start = performance.now();
    const tick = now => {
      const progress = Math.min(1,(now-start)/1100);
      stat.textContent = `≈${Math.round(33*(1-Math.pow(1-progress,3)))}%`;
      if(progress<1) counterFrame=requestAnimationFrame(tick);
    };
    counterFrame=requestAnimationFrame(tick);
  }), {threshold:.5});
  counter.observe(stat);
  const progress = root.querySelector('.mn-reading-progress span');
  let scrollFrame;
  const updateProgress = () => {
    const distance = document.documentElement.scrollHeight-innerHeight;
    progress.style.transform = `scaleX(${distance>0?Math.min(1,Math.max(0,scrollY/distance)):0})`;
    scrollFrame=undefined;
  };
  const onScroll = () => { if(scrollFrame===undefined) scrollFrame=requestAnimationFrame(updateProgress); };
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  updateProgress();
  const motionChanged = () => {
    if(reduced.matches) { animations.forEach(animation=>animation.cancel());animations.clear();cancelAnimationFrame(counterFrame);stat.textContent='≈33%'; }
  };
  reduced.addEventListener('change',motionChanged);
  return () => {
    reveal.disconnect();counter.disconnect();animations.forEach(animation=>animation.cancel());
    cancelAnimationFrame(counterFrame);cancelAnimationFrame(scrollFrame);
    reduced.removeEventListener('change',motionChanged);
    window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);
    document.title=oldTitle;
  };
}
