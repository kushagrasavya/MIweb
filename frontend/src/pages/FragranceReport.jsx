import React, { createElement, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { animate, LayoutGroup, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import content from './fragranceReportContent';
import sourceStyles from './fragranceReportStyles';
import motionStyles from './fragranceMotionStyles';
import paletteStyles from './fragrancePalette';
import './FragranceReport.css';
import { ActivationVisual, LandscapeGraph, LaundryScene } from './FragranceVisuals';
import FragranceCharacter from './FragranceCharacters';

const spring = { stiffness: 120, damping: 20 };
const textOf = node => typeof node === 'string' ? node : node.children.map(textOf).join('');
const has = (node, name) => (node.props.className || '').split(' ').includes(name);
const illustrationColor = value => {
  if (typeof value !== 'string' || !/^#[0-9a-f]{6}$/i.test(value)) return value;
  const rgb = value.slice(1).match(/../g).map(n => parseInt(n, 16));
  const brightness = rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722;
  return brightness > 220 ? '#f8efe0' : brightness > 160 ? '#e2ab2d' : brightness > 95 ? '#e2ab2d' : brightness > 55 ? '#003ca6' : '#14274c';
};

function TiltCard({ children, ...props }) {
  const reduced = useReducedMotion();
  const rx = useSpring(0, spring), ry = useSpring(0, spring);
  const gx = useMotionValue('50%'), gy = useMotionValue('50%');
  return <motion.article {...props} style={{ ...props.style, rotateX: rx, rotateY: ry, transformPerspective: 1000, '--glow-x': gx, '--glow-y': gy }} onPointerMove={event => {
    if (reduced || event.pointerType !== 'mouse') return;
    const b = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - b.left) / b.width, y = (event.clientY - b.top) / b.height;
    rx.set((.5 - y) * 5); ry.set((x - .5) * 5); gx.set(`${x * 100}%`); gy.set(`${y * 100}%`);
  }} onPointerLeave={() => { rx.set(0); ry.set(0); }}>{children}</motion.article>;
}

function MagneticCTA({ children, ...props }) {
  const reduced = useReducedMotion();
  const x = useSpring(0, spring), y = useSpring(0, spring);
  return <motion.a {...props} style={{ x, y }} onPointerMove={event => {
    if (reduced || event.pointerType !== 'mouse') return;
    const b = event.currentTarget.getBoundingClientRect();
    x.set(Math.max(-7, Math.min(7, (event.clientX - b.left - b.width / 2) * .1)));
    y.set(Math.max(-5, Math.min(5, (event.clientY - b.top - b.height / 2) * .15)));
  }} onPointerLeave={() => { x.set(0); y.set(0); }} onBlur={() => { x.set(0); y.set(0); }}>{children}</motion.a>;
}

function Parallax({ children, ...props }) {
  const ref = useRef(null), reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [16, -16]);
  return <motion.div {...props} ref={ref} style={{ y: reduced ? 0 : y }}>{children}</motion.div>;
}

function StackCard({ children, index }) {
  const ref = useRef(null), reduced = useReducedMotion();
  const [desktop, setDesktop] = useState(false);
  useEffect(() => { const query = matchMedia('(min-width: 900px) and (min-height: 700px)'); const update = () => setDesktop(query.matches); update(); query.addEventListener('change', update); return () => query.removeEventListener('change', update); }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 25%', 'end 10%'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, .97]);
  return <div ref={ref} className="stack-stage" style={{ '--stack-index': index }}><motion.div style={{ scale: reduced || !desktop ? 1 : scale, transformOrigin: 'top center' }}>{children}</motion.div></div>;
}

function Counter() {
  const ref = useRef(null), visible = useInView(ref, { once: true }), reduced = useReducedMotion();
  const [value, setValue] = useState(20);
  useEffect(() => {
    if (!visible || reduced) { setValue(20); return; }
    const control = animate(0, 20, { duration: 1.2, ease: 'easeOut', onUpdate: n => setValue(Math.round(n)) });
    return () => control.stop();
  }, [visible, reduced]);
  return <strong ref={ref} aria-label="20 days"><span aria-hidden="true">{value} days</span></strong>;
}

function Marquee({ items }) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const hover = useRef(false), speed = useRef(0), position = useRef(0);
  const x = useMotionValue('0%'), reverse = useMotionValue('-50%');
  useAnimationFrame((_, delta) => {
    const target = reduced || paused || hover.current ? 0 : 1;
    speed.current += (target - speed.current) * Math.min(delta / 140, 1);
    if (reduced) { x.set('0%'); reverse.set('0%'); return; }
    position.current = (position.current + Math.min(delta, 40) * .0011 * speed.current) % 50;
    x.set(`${-position.current}%`); reverse.set(`${position.current - 50}%`);
  });
  return <div className="supplier-marquee" onMouseEnter={() => { hover.current = true; }} onMouseLeave={() => { hover.current = false; }} onFocusCapture={() => { hover.current = true; }} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) hover.current = false; }}>
    <button className="marquee-control" type="button" aria-label={paused ? 'Resume supplier ticker' : 'Pause supplier ticker'} aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? '▶' : 'Ⅱ'}</button>
    {[false, true].map((backwards, row) => <div className="marquee-window" key={row} aria-hidden={backwards || undefined} inert={backwards ? '' : undefined}>
      <motion.div className="marquee-track" style={{ x: backwards ? reverse : x }}>
        <div className="marquee-group suppliers">{items}</div>
        <div className="marquee-group suppliers marquee-copy" aria-hidden="true" inert="">{items}</div>
      </motion.div>
    </div>)}
  </div>;
}

function ReportContent() {
  const root = useRef(null), reduced = useReducedMotion();
  const [decision, setDecision] = useState('touch'), [stage, setStage] = useState('0');
  const [filter, setFilter] = useState('all'), [profile, setProfile] = useState('all');
  const { scrollYProgress } = useScroll();
  const px = useSpring(-500, { stiffness: 65, damping: 25 }), py = useSpring(-500, { stiffness: 65, damping: 25 });
  const driftX = useTransform(px, [0, 1800], [-12, 12]), driftY = useTransform(py, [0, 1000], [-8, 8]);
  useEffect(() => {
    const previous = document.title;
    const fonts = document.createElement('link');
    fonts.rel = 'stylesheet';
    fonts.href = 'https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Urbanist:wght@400;500;600;700;800;900&display=swap';
    document.head.appendChild(fonts);
    document.title = 'Fragrance Activation Technologies | Minnerva Innov';
    window.scrollTo({ top: 0, behavior: 'instant' });
    const click = event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const target = root.current.querySelector(link.hash);
      if (!target) return;
      event.preventDefault(); history.replaceState(null, '', link.hash);
      const header = root.current.querySelector('.top').getBoundingClientRect().height;
      window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + scrollY - header - 14), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      if (link.classList.contains('skip')) { target.tabIndex = -1; target.focus({ preventScroll: true }); }
    };
    const el = root.current; el.addEventListener('click', click);
    const header = el.querySelector('.top');
    const measureHeader = () => el.style.setProperty('--header-height', `${header.getBoundingClientRect().height}px`);
    const observer = new ResizeObserver(measureHeader);
    observer.observe(header); measureHeader();
    return () => { fonts.remove(); observer.disconnect(); document.title = previous; el.removeEventListener('click', click); };
  }, []);

  let wordIndex = 0;
  let mechanismIndex = 0;
  function masked(node, key) {
    if (typeof node === 'string') return node.split(/(\s+)/).map((word, i) => /^\s+$/.test(word) ? word : <span className="word-mask" key={`${key}-${i}`}><motion.span initial={reduced ? false : { y: '110%' }} animate={{ y: 0 }} transition={{ type: 'spring', ...spring, delay: wordIndex++ * .055 }}>{word}</motion.span></span>);
    return createElement(node.tag, { ...node.props, key }, node.children.map((child, i) => masked(child, `${key}-${i}`)));
  }
  function render(node, key, parent = '') {
    if (typeof node === 'string') return node;
    const p = { ...node.props }, cls = p.className || '';
    if (has(node, 'contact-logo')) return <img key={key} className="contact-logo" src="/images/Minnerva_Logo.png" alt="Minnerva Innov" width="2284" height="991" />;
    for (const color of ['fill', 'stroke', 'stopColor']) if (p[color]) p[color] = illustrationColor(p[color]);
    let children = node.children.map((child, i) => render(child, `${key}-${i}`, cls));
    if (has(node, 'brand')) {
      p['aria-label'] = 'Minnerva Innov, back to top';
      children = <img src="/images/Minnerva_Logo.png" alt="Minnerva Innov — Creating new possibilities" width="2284" height="991" />;
    }
    if (p['data-filter']) { p['aria-pressed'] = filter === p['data-filter']; p.onClick = () => setFilter(p['data-filter']); }
    if (has(node, 'mech')) p.hidden = filter !== 'all' && !p['data-group'].split(' ').includes(filter);
    if (p.id === 'filter-status') children = `${countTechnologies(content, filter)} technologies shown`;
    if (p['data-stage'] !== undefined) { p['aria-pressed'] = stage === p['data-stage']; p.onClick = () => setStage(p['data-stage']); }
    if (p['data-note'] !== undefined) p.hidden = stage !== p['data-note'];
    if (p['data-chart-stage'] !== undefined) p.className = stage === p['data-chart-stage'] ? 'is-active' : '';
    if (p.role === 'tab') {
      const name = p.id.replace('decision-tab-', '');
      p['aria-selected'] = decision === name; p.tabIndex = decision === name ? 0 : -1;
      p.onClick = () => setDecision(name);
      p.onKeyDown = event => {
        const names = ['touch', 'light', 'microbial'], index = names.indexOf(name);
        const next = { ArrowRight: (index + 1) % 3, ArrowLeft: (index + 2) % 3, Home: 0, End: 2 }[event.key];
        if (next === undefined) return;
        event.preventDefault(); setDecision(names[next]); root.current.querySelector(`#decision-tab-${names[next]}`).focus();
      };
      if (decision === name) children.unshift(<motion.span key="indicator" className="active-route" layoutId="fragrance-route" transition={reduced ? { duration: 0 } : { type: 'spring', ...spring }} aria-hidden="true" />);
    }
    if (p.role === 'tabpanel') p.hidden = p.id !== `decision-${decision}`;
    if (has(node, 'profile-chart')) p['data-profile'] = profile;
    if (p['data-profile-choice']) { p['aria-pressed'] = profile === p['data-profile-choice']; p.onClick = () => setProfile(p['data-profile-choice']); }
    if (node.tag === 'h1') return <h1 key={key} {...p} aria-label={textOf(node)}><span aria-hidden="true">{node.children.map((child, i) => masked(child, `word-${i}`))}</span></h1>;
    if (node.tag === 'h2' && p.id !== 'contact-title') {
      const title = textOf(node);
      const companion = title.includes('Trigger') ? ['scientist', decision, true]
        : title.includes('Stages') ? ['bottle', stage, true]
        : title.includes('9 ways') ? ['capsule', filter, false]
        : title.includes('Market') ? ['bottle', 'hello', true]
        : title.includes('Supplier') ? ['sun', 'light', false]
        : title.includes('Shifts') ? ['scientist', 'chemical', false]
        : title.includes('Takeaways') ? ['capsule', 'capsule', false] : null;
      if (companion) return <div key={key} className="character-heading">{createElement(node.tag, p, children)}<FragranceCharacter kind={companion[0]} reaction={companion[1]} light={companion[2]} /></div>;
    }
    if (has(node, 'hero-actions')) children.push(<FragranceCharacter key="hero-buddy" kind="bottle" reaction="hello" />);
    if (has(node, 'profile-head')) children.push(<FragranceCharacter key="chart-buddy" kind="scientist" reaction={profile} light />);
    if (has(node, 'cta')) return <MagneticCTA key={key} {...p}>{children}</MagneticCTA>;
    if (has(node, 'hero-visual')) return <Parallax key={key} {...p}>{children}</Parallax>;
    if (has(node, 'hero')) children.unshift(<motion.div key="mesh" className="ambient-mesh" aria-hidden="true" style={{ x: reduced ? 0 : driftX, y: reduced ? 0 : driftY }}><div /></motion.div>);
    if (has(node, 'mech')) {
      const index = mechanismIndex++;
      const description = [], primary = [];
      node.children.forEach((child, i) => {
        if (typeof child !== 'string' && (child.tag === 'p' || has(child, 'mini'))) description.push(children[i]);
        else primary.push(children[i]);
      });
      return <TiltCard key={key} {...p}><div className="card-companion"><FragranceCharacter kind={['capsule','sun','scientist','bottle'][index % 4]} variant={index} reaction={`card-${index}`} /></div>{primary}<ActivationVisual index={index} /><details className="mechanism-details"><summary>How it works &amp; sources</summary>{description}</details></TiltCard>;
    }
    if (has(node, 'filters')) children.push(<LandscapeGraph key="graph" counts={[
      { id: 'physical', label: 'Physical release', count: countTechnologies(content, 'physical') },
      { id: 'chemical', label: 'Chemical release', count: countTechnologies(content, 'chemical') },
      { id: 'carrier', label: 'Sustained release', count: countTechnologies(content, 'carrier') }
    ]} active={filter} onSelect={setFilter} />);
    if (has(node, 'journey')) return <React.Fragment key={key}><LaundryScene stage={stage} />{createElement(node.tag, { ...p }, children)}</React.Fragment>;
    if (has(node, 'decision-summary')) children.unshift(<ActivationVisual key="route-diagram" index={decision === 'touch' ? 0 : decision === 'light' ? 1 : 6} large />);
    if (node.tag === 'path' && parent.includes('profile-series') && p.fill === 'none') return <motion.path key={key} {...p} initial={reduced ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease: 'easeInOut' }} />;
    if (has(node, 'suppliers')) return <Marquee key={key} items={children.filter(child => typeof child !== 'string')} />;
    if (parent.includes('signal-stat') && node.tag === 'strong' && textOf(node) === '20 days') return <Counter key={key} />;
    if (has(node, 'takeaway-grid')) children = node.children.filter(child => typeof child !== 'string').map((child, i) => <StackCard key={i} index={i}>{render(child, `${key}-stack-${i}`)}</StackCard>);
    if (['img','br','hr','input','wbr'].includes(node.tag)) return createElement(node.tag, { ...p, key });
    return createElement(node.tag, { ...p, key }, children);
  }
  return <LayoutGroup id="fragrance-report"><div ref={root} id="top" className="fragrance-report" onPointerMove={event => { if (!reduced && event.pointerType === 'mouse') { px.set(event.clientX); py.set(event.clientY); } }} onPointerLeave={() => { px.set(-500); py.set(-500); }}>
    <style>{sourceStyles + motionStyles + paletteStyles}</style>
    <motion.div className="cursor-spotlight" aria-hidden="true" style={{ x: px, y: py }} />
    <motion.div className="reading-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
    {content.map((node, i) => render(node, `source-${i}`))}
  </div></LayoutGroup>;
}

function countTechnologies(nodes, filter) {
  return nodes.reduce((count, node) => typeof node === 'string' ? count : count + (has(node, 'mech') && (filter === 'all' || node.props['data-group'].split(' ').includes(filter)) ? 1 : 0) + countTechnologies(node.children, filter), 0);
}

export default function FragranceReport() {
  const host = useRef(null), [container, setContainer] = useState(null);
  useLayoutEffect(() => { setContainer(host.current.shadowRoot || host.current.attachShadow({ mode: 'open' })); }, []);
  return <div className="fragrance-report-host" ref={host}>{container && createPortal(<ReportContent />, container)}</div>;
}
