import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Decorative product-inspired characters; these are not product photographs.
export function GummyCharacter({ pose = 0 }) {
  const reduced = useReducedMotion();
  const colors = ['#ffbfcf', '#b6edda', '#f5e99e', '#c8baff', '#9ee5f4', '#ffd0a0'];
  const hands = [
    ['M49 91 29 77 23 48', 'M112 91 130 77 136 48'],
    ['M49 90 27 96 18 89', 'M112 91 135 69 136 39'],
    ['M49 91 28 76 30 53', 'M112 91 130 76 145 78'],
    ['M49 91 29 109 20 108', 'M112 91 137 84 145 58'],
    ['M49 91 24 81 21 61', 'M112 91 133 105 148 103'],
    ['M49 91 28 69 18 68', 'M112 91 132 61 135 45'],
  ][pose % 6];
  return <motion.svg className={`gummy-character pose-${pose}`} viewBox="0 0 170 170" aria-hidden="true" initial={false} whileInView={reduced ? {} : { y: [0,-7,0], rotate: [0,pose % 2 ? 4 : -4,0] }} viewport={{once:true}} transition={{duration:1.4,repeat:1}}>
    <ellipse cx="83" cy="155" rx="47" ry="6" fill="#000" opacity=".15" />
    <g stroke={colors[pose % 6]} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={hands[0]}/><path d={hands[1]}/><path d="M66 126v21H55m43-21v21h11"/>
      {pose % 3 === 0 ? <path d="m23 48-7-7m7 7 5-10m108 10-5-10m5 10 7-6"/> : pose % 3 === 1 ? <path d="m136 39-7 5m7-5 5 7m-5-7 1-9"/> : <path d="m30 53-6-4m6 4 5-6m110 31 8-6"/>}
    </g>
    <path d={pose % 3 === 0 ? 'M82 28C30 21 33 76 46 113Q78 147 113 119C143 91 123 34 82 28Z' : pose % 3 === 1 ? 'M79 29C92 5 125 31 122 57C152 76 123 130 93 132C55 150 28 106 43 80C25 51 54 17 79 29Z' : 'M52 38Q83 17 112 39L131 95Q130 133 85 135Q37 135 37 99Z'} fill={colors[pose % 6]} stroke="#fff" strokeOpacity=".65" strokeWidth="2"/>
    <path d="M53 58q3-17 21-20" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".65"/>
    <g stroke="#18392f" strokeWidth="3" strokeLinecap="round" fill="none">
      {pose % 3 === 0 ? <path d="m61 80 5-5 5 5m24 0 5-5 5 5"/> : <><path d="M65 76v7"/>{pose % 3 === 1 ? <path d="m96 80 9-3"/> : <path d="M101 76v7"/>}</>}
      {pose % 3 === 2 ? <ellipse cx="83" cy="98" rx="5" ry="7"/> : <path d="M72 96q12 15 24-1"/>}
    </g><g fill="#ed7992" opacity=".55"><ellipse cx="59" cy="92" rx="7" ry="3"/><ellipse cx="108" cy="92" rx="7" ry="3"/></g>
  </motion.svg>;
}

function Ring({ value, total, label, children }) {
  const reduced = useReducedMotion();
  return <figure className="data-ring" aria-label={label}><svg viewBox="0 0 180 180" role="img" aria-label={label}><circle cx="90" cy="90" r="70" fill="none" stroke="#ffffff17" strokeWidth="16"/><motion.circle cx="90" cy="90" r="70" pathLength="1" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeDasharray="1" initial={{strokeDashoffset:reduced ? 1-value/total : 1}} whileInView={{strokeDashoffset:1-value/total}} viewport={{once:true}} transition={{duration:1.5,ease:'easeOut'}} transform="rotate(-90 90 90)"/><text x="90" y="99" textAnchor="middle" fill="currentColor" fontSize="29" fontWeight="800">{children}</text></svg></figure>;
}

export function SurveyVisual() {
  return <div className="survey-visual"><Ring value={49} total={100} label="49% of women aged 15–29 in Shiseido’s 2024 survey skipped morning cleanser.">49%</Ring><GummyCharacter pose={1}/></div>;
}
export function AgingVisual() {
  const reduced = useReducedMotion();
  return <div className="aging-visual" role="img" aria-label="40 days: Shiseido Honeycake’s reported aging process. Each dot represents one day."><div className="aging-cells">{Array.from({length:40},(_,i)=><motion.span key={i} initial={reduced ? false : {opacity:.15,scale:.5}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{delay:i*.022,duration:.3}} />)}</div><div className="aging-axis"><span>Day 1</span><span>Day 40</span></div></div>;
}
export function PatentVisual() {
  const reduced = useReducedMotion();
  return <figure className="patent-bars" aria-label="Six published documents across five jurisdictions: Japan 2; US, Europe, South Korea and Taiwan 1 each.">{[['Japan',2],['US',1],['Europe',1],['South Korea',1],['Taiwan',1]].map(([label,count],i)=><div className="patent-bar-row" key={label}><span>{label}</span><div>{Array.from({length:count},(_,j)=><motion.i key={j} initial={reduced ? false : {scaleX:0}} whileInView={{scaleX:1}} viewport={{once:true}} transition={{delay:i*.1+j*.1,duration:.5}} />)}</div><strong>{count}</strong></div>)}</figure>;
}
export function SafetyVisual() {
  return <Ring value={454} total={481} label="454 of 481 US laundry-pod exposures with a known age involved children five or younger, in one month of CDC reporting in 2012.">454 / 481</Ring>;
}
