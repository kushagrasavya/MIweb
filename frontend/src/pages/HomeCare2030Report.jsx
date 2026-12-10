import React, { createElement, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { animate, LayoutGroup, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { TiltCard, MagneticCTA, Parallax, StackCard, Marquee } from './FragranceReport';
import content from './homeCare2030Content';
import sourceStyles from './homeCare2030Styles';
import motionStyles from './homeCare2030MotionStyles';
import './HomeCare2030Report.css';

const has = (n, c) => typeof n !== 'string' && (n.props.className || '').split(' ').includes(c);
const textOf = n => typeof n === 'string' ? n : n.children.map(textOf).join('');
function findAll(nodes, predicate) { return nodes.flatMap(n => typeof n === 'string' ? [] : [...(predicate(n) ? [n] : []), ...findAll(n.children, predicate)]); }
const cards = findAll(content, n => has(n, 'card'));
const evidence = findAll(content, n => has(n, 'evidence-card'));
const logos = [...new Map(findAll(content, n => has(n, 'brands')).flatMap(n => findAll(n.children, x => x.tag === 'img')).map(n => [n.props.alt, n])).values()];
const title = 'What if the best innovations remove a step from cleaning? | Minnerva Innov';

function CountPhrase({ text }) {
  const ref = useRef(null), reduced = useReducedMotion(), visible = useInView(ref, { once: true });
  const amount = parseInt(text, 10), [value, setValue] = useState(amount);
  useEffect(() => {
    if (reduced || !visible) { setValue(amount); return; }
    const control = animate(0, amount, { duration: 1.2, ease: 'easeOut', onUpdate: n => setValue(Math.round(n)) });
    return () => control.stop();
  }, [amount, reduced, visible]);
  return <span ref={ref} aria-label={text}><span aria-hidden="true">{value}{text.slice(String(amount).length)}</span></span>;
}

function ReportBody() {
  const ref = useRef(null), reduced = useReducedMotion(), [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll();
  const x = useMotionValue(-600), y = useMotionValue(-600);
  const glowX = useSpring(x, { stiffness: 70, damping: 25 }), glowY = useSpring(y, { stiffness: 70, damping: 25 });
  const meshX = useTransform(glowX, [0, 1600], [-12, 12]), meshY = useTransform(glowY, [0, 1000], [-8, 8]);
  useEffect(() => {
    const oldTitle = document.title; document.title = title; window.scrollTo({ top: 0, behavior: 'instant' });
    const el = ref.current;
    const click = e => {
      const link = e.target.closest('a[href^="#"]'); if (!link) return;
      const target = el.querySelector(link.hash); if (!target) return;
      e.preventDefault(); history.replaceState(null, '', link.hash);
      window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - 24, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    };
    el.addEventListener('click', click);
    return () => { document.title = oldTitle; el.removeEventListener('click', click); };
  }, []);

  let word = 0;
  function masked(node, key) {
    if (typeof node === 'string') return node.split(/(\s+)/).map((part, i) => /^\s+$/.test(part) ? part : <span className="word-mask" key={`${key}-${i}`}><motion.span initial={reduced ? false : { y: '110%' }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 20, delay: word++ * .055 }}>{part}</motion.span></span>);
    return createElement(node.tag, { ...node.props, key }, node.children.map((n, i) => masked(n, `${key}-${i}`)));
  }
  function render(node, key, parent = '') {
    if (typeof node === 'string') {
      if (['15 minutes with zero rinses', '50% less water and electricity'].includes(node)) return <CountPhrase key={key} text={node} />;
      return node;
    }
    const p = { ...node.props }, cls = p.className || '';
    if (parent === 'mast' && has(node, 'label')) return null;
    const children = node.children.map((n, i) => render(n, `${key}-${i}`, cls));
    if (node.tag === 'h1') return <h1 key={key} aria-label={textOf(node)}><span aria-hidden="true">{node.children.map((n, i) => masked(n, `headline-${i}`))}</span></h1>;
    if (has(node, 'hero')) return <header key={key} {...p}>
      <motion.div className="ambient-mesh" aria-hidden="true" style={{ x: reduced ? 0 : meshX, y: reduced ? 0 : meshY }}><div /></motion.div>
      {children}<MagneticCTA className="cta" href="#steps">Three steps brands are trying to remove <span aria-hidden="true">↓</span></MagneticCTA>
      <Parallax className="hero-products"><div className="hero-products-inner" aria-hidden="true" inert="">{cards.map((card, i) => {
        const pack = findAll(card.children, n => has(n, 'packshots'))[0];
        const img = findAll(pack.children, n => n.tag === 'img')[0];
        return <div key={i} className="hero-product">{createElement('img', { ...img.props, alt: '', loading: 'eager', key: i })}<span>{textOf(findAll(card.children, n => n.tag === 'h3')[0])}</span></div>;
      })}</div></Parallax>
    </header>;
    if (has(node, 'card')) return <TiltCard key={key} {...p}>{children}</TiltCard>;
    if (has(node, 'evidence-grid')) return <div key={key} className="research-switcher">
      <div role="tablist" aria-label="Research briefs" className="research-tabs">{evidence.map((entry, i) => <button key={i} type="button" role="tab" id={`research-tab-${i}`} aria-controls={`research-panel-${i}`} aria-selected={active === i} tabIndex={active === i ? 0 : -1} onClick={() => setActive(i)} onKeyDown={e => {
        const next = { ArrowRight: (i + 1) % 3, ArrowLeft: (i + 2) % 3, Home: 0, End: 2 }[e.key];
        if (next === undefined) return; e.preventDefault(); setActive(next); ref.current.querySelector(`#research-tab-${next}`).focus();
      }}>{active === i && <motion.span layoutId="home-care-tab" className="tab-highlight" aria-hidden="true" transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 20 }} />}<span>{textOf(findAll(entry.children, n => n.tag === 'h3')[0])}</span></button>)}</div>
      {evidence.map((entry, i) => <div key={i} id={`research-panel-${i}`} role="tabpanel" aria-labelledby={`research-tab-${i}`} hidden={active !== i} tabIndex={0}>{render(entry, `research-${i}`)}</div>)}
    </div>;
    if (has(node, 'core-points')) return <div key={key} {...p}>{node.children.filter(n => typeof n !== 'string').map((n, i) => <StackCard key={i} index={i}>{render(n, `${key}-stack-${i}`)}</StackCard>)}</div>;
    if (has(node, 'mast')) return <React.Fragment key={key}>{createElement(node.tag, p, children)}</React.Fragment>;
    if (has(node, 'evidence')) return createElement(node.tag, { ...p, key }, <><div className="brand-motion" aria-label="Brands referenced in this report"><Marquee items={logos.map((logo, i) => <article key={i}>{createElement('img', { ...logo.props, key: i })}</article>)} /></div>{children}</>);
    if (['img', 'br', 'hr'].includes(node.tag)) return createElement(node.tag, { ...p, key });
    return createElement(node.tag, { ...p, key }, children);
  }
  return <LayoutGroup id="home-care-2030"><div ref={ref} className="home-care-report" onPointerMove={e => { if (!reduced && e.pointerType === 'mouse') { x.set(e.clientX); y.set(e.clientY); } }} onPointerLeave={() => { x.set(-600); y.set(-600); }}>
    <style>{sourceStyles + motionStyles}</style>
    <motion.div className="reading-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
    <motion.div className="cursor-glow" aria-hidden="true" style={{ x: glowX, y: glowY }} />
    {content.map((n, i) => render(n, `source-${i}`))}
  </div></LayoutGroup>;
}

export default function HomeCare2030Report() {
  const host = useRef(null), [container, setContainer] = useState(null);
  useLayoutEffect(() => { setContainer(host.current.shadowRoot || host.current.attachShadow({ mode: 'open' })); }, []);
  return <div ref={host} className="home-care-report-host">{container && createPortal(<ReportBody />, container)}</div>;
}
