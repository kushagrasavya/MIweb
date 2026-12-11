import React, { createElement, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { animate, LayoutGroup, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { TiltCard, MagneticCTA, Parallax } from './FragranceReport';
import content from './hadagumiContent';
import sourceStyles from './hadagumiStyles';
import motionStyles from './hadagumiMotionStyles';
import './HadagumiReport.css';
import { GummyCharacter } from './HadagumiVisuals';

const has = (n, c) => typeof n !== 'string' && (n.props.className || '').split(' ').includes(c);
const textOf = n => typeof n === 'string' ? n : n.children.map(textOf).join('');
const find = (nodes, predicate) => nodes.flatMap(n => typeof n === 'string' ? [] : [...(predicate(n) ? [n] : []), ...find(n.children, predicate)]);
const sections = find(content, n => n.tag === 'main')[0].children.filter(n => typeof n !== 'string');
const logos = find(content, n => has(n, 'brand-mark'));

function Counter({ text }) {
  const ref = useRef(null), visible = useInView(ref, { once: true }), reduced = useReducedMotion();
  const target = parseInt(text, 10), [value, setValue] = useState(target);
  useEffect(() => {
    if (!visible || reduced) return;
    const control = animate(0, target, { duration: 1.25, ease: 'easeOut', onUpdate: v => setValue(Math.round(v)) });
    return () => control.stop();
  }, [visible, reduced, target]);
  return <span ref={ref} aria-label={text}><span aria-hidden="true">{value}{text.slice(String(target).length)}</span></span>;
}

function ReportBody() {
  const root = useRef(null), reduced = useReducedMotion();
  const [present, setPresent] = useState(false), [slide, setSlide] = useState(0), [contact, setContact] = useState('contact-by-email');
  const { scrollYProgress } = useScroll();
  const x = useMotionValue(-700), y = useMotionValue(-700);
  const gx = useSpring(x, { stiffness: 70, damping: 25 }), gy = useSpring(y, { stiffness: 70, damping: 25 });
  const mx = useTransform(gx, [0, 1600], [-14, 14]), my = useTransform(gy, [0, 1000], [-10, 10]);
  useEffect(() => {
    const previous = document.title;
    const fonts = document.createElement('link');
    fonts.rel = 'stylesheet';
    fonts.href = 'https://fonts.googleapis.com/css2?family=Urbanist:wght@400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap';
    document.head.appendChild(fonts);
    document.title = 'Shiseido Hadagumi | Gummy Cleanser R&D Briefing | Minnerva';
    window.scrollTo(0, 0);
    return () => { document.title = previous; fonts.remove(); };
  }, []);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const bar = root.current.querySelector('.top');
      const boundary = bar.getBoundingClientRect().bottom + 32;
      const active = present ? sections[slide].props.id : sections.reduce((id, section) => root.current.querySelector(`#${section.props.id}`).getBoundingClientRect().top <= boundary ? section.props.id : id, sections[0].props.id);
      bar.querySelectorAll('a[href^="#"]').forEach(link => {
        if (link.hash === `#${active}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      bar.style.setProperty('--reading-progress', present ? (slide + 1) / sections.length : window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update(); window.addEventListener('scroll', schedule, { passive: true }); window.addEventListener('resize', schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); };
  }, [present, slide]);
  useEffect(() => {
    if (!present) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
    root.current.querySelectorAll('video').forEach(video => { if (video.closest('section').hidden) video.pause(); });
    const keydown = e => {
      if (e.key === 'Escape') setPresent(false);
      if (e.composedPath().some(n => ['VIDEO','INPUT','BUTTON','A'].includes(n.tagName))) return;
      if (['ArrowLeft', 'ArrowRight'].includes(e.key)) { e.preventDefault(); setSlide(v => Math.max(0, Math.min(sections.length - 1, v + (e.key === 'ArrowRight' ? 1 : -1)))); }
    };
    window.addEventListener('keydown', keydown);
    return () => window.removeEventListener('keydown', keydown);
  }, [present, slide]);
  function togglePresent() {
    if (!present) {
      const visible = sections.map(n => root.current.querySelector(`#${n.props.id}`)).reduce((index, n, i) => n.getBoundingClientRect().top < 160 ? i : index, 0);
      setSlide(visible);
    }
    setPresent(!present);
    if (present) requestAnimationFrame(() => { root.current.querySelector(`#${sections[slide].props.id}`).scrollIntoView(); root.current.querySelector('#present').focus({ preventScroll: true }); });
  }
  let word = 0;
  function masked(n, key) {
    if (typeof n === 'string') return n.split(/(\s+)/).map((part, i) => /^\s+$/.test(part) ? part : <span className="word-mask" key={`${key}-${i}`}><motion.span initial={reduced ? false : { y: '110%' }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 20, delay: word++ * .055 }}>{part}</motion.span></span>);
    return createElement(n.tag, { ...n.props, key }, n.children.map((child, i) => masked(child, `${key}-${i}`)));
  }
  function render(n, key, parent = '') {
    if (typeof n === 'string') return n;
    const p = { ...n.props }, cls = p.className || '';
    const children = n.children.map((child, i) => render(child, `${key}-${i}`, cls));
    if (p.id === 'present') return <button key={key} {...p} hidden={false} aria-pressed={present} onClick={togglePresent}>{present ? 'Exit presentation' : 'Present'}</button>;
    if (p.id === 'presenter') return <div key={key} {...p} hidden={!present}><button className="button ghost" disabled={!slide} onClick={() => setSlide(slide - 1)}>Previous</button><span aria-live="polite">{slide + 1} / {sections.length}</span><button className="button" disabled={slide === sections.length - 1} onClick={() => setSlide(slide + 1)}>Next</button></div>;
    if (n.tag === 'section' && sections.includes(n)) p.hidden = present && sections[slide] !== n;
    if (n.tag === 'h1') return <h1 key={key} aria-label={textOf(n)}><span aria-hidden="true">{n.children.map((child, i) => masked(child, `title-${i}`))}</span></h1>;
    if (n.tag === 'strong' && ['49%', '40 days', '5 jurisdictions'].includes(textOf(n))) return <strong key={key}><Counter text={textOf(n)} /></strong>;
    if (n.tag === 'a' && has(n, 'button')) return <MagneticCTA key={key} {...p}>{children}</MagneticCTA>;
    if (has(n, 'hero-media')) return <Parallax key={key} {...p}>{children}</Parallax>;
    if (has(n, 'hero')) return <div key={key} {...p}><motion.div className="ambient-mesh" aria-hidden="true" style={{ x: reduced ? 0 : mx, y: reduced ? 0 : my }}><div /></motion.div>{children}</div>;
    if (parent === 'strip' && n.tag === 'div') {
      return <div key={key} {...p} className="stat-summary">{children}</div>;
    }
    if (has(n, 'benchmark')) {
      const pose = textOf(n).includes('Konnyaku') ? 0 : textOf(n).includes('Boscia') ? 1 : 2;
      return <TiltCard key={key} {...p}><div className="card-companion"><GummyCharacter pose={pose}/></div>{children}</TiltCard>;
    }
    if (has(n, 'test') && !has(n, 'benchmark')) {
      return <article key={key} {...p}>{children}</article>;
    }
    if (has(n, 'benchmark-grid')) return <React.Fragment key={key}>{createElement(n.tag, p, children)}<div className="brand-motion brand-strip" role="region" aria-label="Brands referenced in this report" tabIndex={0}>{logos.map((logo, i) => <article key={i}>{createElement('img', { ...logo.props })}</article>)}</div></React.Fragment>;
    if (has(n, 'tests')) return <div key={key} {...p}>{children}</div>;
    if (n.tag === 'input' && p.name === 'contact-mode') { delete p.defaultChecked; p.checked = contact === p.id; p.onChange = () => setContact(p.id); }
    if (n.tag === 'label' && parent === 'contact-options') return <label key={key} {...p}>{contact === p.htmlFor && <motion.span className="contact-pill" layoutId="contact-pill" transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 20 }} />}<span className="contact-label">{children}</span></label>;
    if (has(n, 'section-title')) return <motion.div key={key} {...p} initial={reduced || present ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .5 }}>{children}</motion.div>;
    if (['img','input','br','hr','source'].includes(n.tag)) return createElement(n.tag, { ...p, key });
    return createElement(n.tag, { ...p, key }, children);
  }
  return <LayoutGroup id="hadagumi"><div ref={root} className={`hadagumi-report${present ? ' present' : ''}`} onPointerMove={e => { if (!reduced && e.pointerType === 'mouse') { x.set(e.clientX); y.set(e.clientY); } }} onPointerLeave={() => { x.set(-700); y.set(-700); }} onClick={e => {
    const link = e.target.closest('a[href^="#"]'); if (!link) return;
    const target = root.current.querySelector(link.hash); if (!target) return;
    e.preventDefault();
    if (present) { const i = sections.findIndex(s => s.props.id === target.id); if (i >= 0) setSlide(i); }
    else { history.replaceState(null, '', link.hash); window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - root.current.querySelector('.top').getBoundingClientRect().height - 12, behavior: reduced ? 'instant' : 'smooth' }); }
  }}><style>{sourceStyles + motionStyles}</style><motion.div className="reading-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} /><motion.div className="cursor-glow" aria-hidden="true" style={{ x: gx, y: gy }} />{content.map((n, i) => render(n, `source-${i}`))}</div></LayoutGroup>;
}

export default function HadagumiReport() {
  const host = useRef(null), [container, setContainer] = useState(null);
  useLayoutEffect(() => { setContainer(host.current.shadowRoot || host.current.attachShadow({ mode: 'open' })); }, []);
  return <div ref={host} className="hadagumi-report-host">{container && createPortal(<ReportBody />, container)}</div>;
}
