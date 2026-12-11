import React, { createElement, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import content from './hadagumiContent';
import sourceStyles from './hadagumiStyles';
import './HadagumiReport.css';

const find = (nodes, predicate) => nodes.flatMap(n => typeof n === 'string' ? [] : [...(predicate(n) ? [n] : []), ...find(n.children, predicate)]);
const sections = find(content, n => n.tag === 'main')[0].children.filter(n => typeof n !== 'string');

function ReportBody() {
  const root = useRef(null);
  const [present, setPresent] = useState(false), [slide, setSlide] = useState(0), [contact, setContact] = useState('contact-by-email');
  useEffect(() => {
    const previous = document.title;
    document.title = 'Shiseido Hadagumi | Gummy Cleanser R&D Briefing | Minnerva';
    window.scrollTo(0, 0);
    return () => { document.title = previous; };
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
  function render(n, key) {
    if (typeof n === 'string') return n;
    const p = { ...n.props };
    const children = n.children.map((child, i) => render(child, `${key}-${i}`));
    if (p.id === 'present') return <button key={key} {...p} hidden={false} aria-pressed={present} onClick={togglePresent}>{present ? 'Exit presentation' : 'Present'}</button>;
    if (p.id === 'presenter') return <div key={key} {...p} hidden={!present}><button className="button ghost" disabled={!slide} onClick={() => setSlide(slide - 1)}>Previous</button><span aria-live="polite">{slide + 1} / {sections.length}</span><button className="button" disabled={slide === sections.length - 1} onClick={() => setSlide(slide + 1)}>Next</button></div>;
    if (n.tag === 'section' && sections.includes(n)) { p.hidden = present && sections[slide] !== n; if (present && !p.hidden) p.className = `${p.className || ''} enter`; }
    if (n.tag === 'input' && p.name === 'contact-mode') { delete p.defaultChecked; p.checked = contact === p.id; p.onChange = () => setContact(p.id); }
    if (['img','input','br','hr','source'].includes(n.tag)) return createElement(n.tag, { ...p, key });
    return createElement(n.tag, { ...p, key }, children);
  }
  return <div ref={root} className={`hadagumi-report${present ? ' present' : ''}`} onClick={e => {
    const link = e.target.closest('a[href^="#"]'); if (!link) return;
    const target = root.current.querySelector(link.hash); if (!target) return;
    e.preventDefault();
    if (present) { const i = sections.findIndex(s => s.props.id === target.id); if (i >= 0) setSlide(i); }
    else { history.replaceState(null, '', link.hash); window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - root.current.querySelector('.top').getBoundingClientRect().height - 12, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); }
  }}><style>{sourceStyles}</style>{content.map((n, i) => render(n, `source-${i}`))}</div>;
}

export default function HadagumiReport() {
  const host = useRef(null), [container, setContainer] = useState(null);
  useLayoutEffect(() => { setContainer(host.current.shadowRoot || host.current.attachShadow({ mode: 'open' })); }, []);
  return <div ref={host} className="hadagumi-report-host">{container && createPortal(<ReportBody />, container)}</div>;
}
