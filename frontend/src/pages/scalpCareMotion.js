export default function scalpCareMotion(root) {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const animations = new Set();
  const play = (element, frames, options) => {
    if (preference.matches) return;
    const animation = element.animate(frames, options);
    animations.add(animation);
    animation.onfinish = () => animations.delete(animation);
    animation.oncancel = () => animations.delete(animation);
  };
  const pending = new Map();
  const reveal = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting);
    visible.forEach(({ target }) => {
      pending.get(target)?.play();
      pending.delete(target);
      reveal.unobserve(target);
    });
  }, { threshold: 0, rootMargin: '0px 0px 60px 0px' });
  // Animate each card as a single unit. Prepare only offscreen elements so
  // visible content never flashes away when an observer callback arrives.
  root.querySelectorAll('.section-head, .signal, .priority-grid, .closing').forEach(el => {
    if (preference.matches || el.getBoundingClientRect().top < innerHeight + 60) return;
    const animation = el.animate([
      { opacity: 0, transform: 'translateY(16px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], { duration: 450, fill: 'both', easing: 'cubic-bezier(.22,1,.36,1)' });
    animation.pause();
    animations.add(animation);
    pending.set(el, animation);
    animation.onfinish = () => { animation.cancel(); animations.delete(animation); };
    animation.oncancel = () => animations.delete(animation);
    reveal.observe(el);
  });

  const links = [...root.querySelectorAll('.jump-nav a')];
  const cards = [...root.querySelectorAll('.signal')];
  let currentCard;
  const updateActive = () => {
    const visible = cards.filter(card => card.getBoundingClientRect().top <= innerHeight * .45);
    const selectedCard = visible[visible.length - 1];
    if (selectedCard === currentCard) return;
    currentCard = selectedCard;
    links.forEach(link => {
      const selected = link.hash === `#${selectedCard?.id}`;
      link.classList.toggle('is-current', selected);
      if (selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  let frame;
  const progress = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const height = document.documentElement.scrollHeight - innerHeight;
      root.style.setProperty('--reading-progress', height > 0 ? Math.min(1, Math.max(0, scrollY / height)) : 0);
      updateActive();
    });
  };
  const toggle = event => {
    if (!event.target.matches('details') || !event.target.open) return;
    [...event.target.children].filter(el => el.tagName !== 'SUMMARY').forEach((el, index) => {
      play(el, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 360, delay: Math.min(index * 40, 160), fill: 'backwards', easing: 'ease-out' });
    });
  };
  const reduce = () => { if (preference.matches) { animations.forEach(animation => animation.cancel()); pending.clear(); reveal.disconnect(); } };
  const focus = event => {
    for (const [element, animation] of pending) {
      if (element.contains(event.target)) {
        animation.cancel(); pending.delete(element); reveal.unobserve(element);
      }
    }
  };
  root.addEventListener('focusin', focus);
  root.addEventListener('toggle', toggle, true);
  window.addEventListener('scroll', progress, { passive: true });
  window.addEventListener('resize', progress);
  preference.addEventListener('change', reduce);
  progress();
  return () => {
    reveal.disconnect(); pending.clear();
    animations.forEach(animation => animation.cancel());
    cancelAnimationFrame(frame);
    root.removeEventListener('toggle', toggle, true);
    root.removeEventListener('focusin', focus);
    window.removeEventListener('scroll', progress);
    window.removeEventListener('resize', progress);
    preference.removeEventListener('change', reduce);
  };
}
