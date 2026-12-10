import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const triggers = ['Friction', 'Light', 'Heat', 'Moisture', 'Time', 'pH', 'Enzyme', 'Pressure', 'Air'];
export function ActivationVisual({ index = 0, large = false }) {
  const reduced = useReducedMotion();
  const type = index % 9;
  const symbols = [
    <path d="M28 51h48l-10-9m10 9-10 9M76 77H28l10-9m-10 9 10 9" />,
    <><circle cx="52" cy="64" r="15" /><path d="M52 34v9m0 42v9M22 64h9m42 0h9M31 43l6 6m30 30 6 6m0-42-6 6M37 79l-6 6" /></>,
    <><path d="M44 40v35a13 13 0 1 0 16 0V40a8 8 0 0 0-16 0Z" /><path d="M52 52v30" /><circle cx="52" cy="85" r="5" fill="currentColor" /></>,
    <path d="M52 33C43 49 32 61 32 74a20 20 0 0 0 40 0c0-13-11-25-20-41ZM42 74q0 9 10 10" />,
    <><circle cx="52" cy="64" r="27" /><path d="M52 43v22l14 9" /></>,
    <><path d="M43 36h18m-15 0v24L30 88q-3 7 5 7h34q8 0 5-7L58 60V36M39 77h26" /><text x="52" y="88" textAnchor="middle" stroke="none" fill="currentColor" fontSize="11">pH</text></>,
    <><path d="m52 35 26 15v29L52 94 26 79V50Z" /><path d="m41 64 8 8 15-19" /></>,
    <><path d="M52 30v25m-9-9 9 9 9-9M52 98V73m-9 9 9-9 9 9M28 61h48M28 68h48" /></>,
    <><path d="M24 52h43q17 0 10-13M24 65h52q17 0 9 13M24 78h29q17 0 9 13" /></>
  ];
  return <figure className={`activation-visual ${large ? 'activation-large' : ''}`}>
    <svg viewBox="0 0 360 150" role="img" aria-label={`${triggers[type]} activation, conceptual mechanism illustration`}>
      <rect x="1" y="1" width="358" height="148" rx="20" fill="#003ca6" />
      <g stroke="#f8efe0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">{symbols[type]}</g>
      <path d="M100 65h35m-8-6 8 6-8 6" stroke="#f9f9f9" fill="none" />
      <motion.g initial={false} whileInView={reduced ? {} : { scale: [1, 1.07, 1] }} viewport={{ once: true }} transition={{ duration: 2.5, repeat: 1 }} style={{ transformOrigin: '180px 64px' }}>
        <circle cx="180" cy="64" r="30" fill="#f8efe01a" stroke="#f8efe0" strokeWidth="2" strokeDasharray={type === 0 || type === 7 ? '15 6' : undefined} />
        <circle cx="180" cy="64" r="19" fill="#f8efe0" opacity=".85" />
      </motion.g>
      <path d="M221 65h31m-8-6 8 6-8 6" stroke="#f9f9f9" fill="none" />
      {[0,1,2,3,4,5].map(i => <motion.circle key={i} cx={273 + (i % 3) * 22} cy={43 + Math.floor(i / 3) * 33} r={4 + i % 3} fill={i % 2 ? '#f8efe0' : '#f8efe0'} initial={false} whileInView={reduced ? {} : { y: [8, -8, 8], opacity: [.35, 1, .35] }} viewport={{ once: true }} transition={{ duration: 2.4, delay: i * .12, repeat: 1 }} />)}
      <g fill="#f8efe0" fontSize="11" textAnchor="middle"><text x="52" y="125">{triggers[type]}</text><text x="180" y="125">Delivery system</text><text x="297" y="125">Fragrance</text></g>
    </svg>
    <figcaption>Conceptual illustration · not measured data</figcaption>
  </figure>;
}

export function LandscapeGraph({ counts, active, onSelect }) {
  const reduced = useReducedMotion();
  return <figure className="landscape-graph">
    <figcaption><strong>Technology landscape at a glance</strong><span>Number of routes in this report · categories overlap</span></figcaption>
    {counts.map(({ id, label, count }, i) => <button key={id} type="button" className="landscape-row" aria-pressed={active === id} onClick={() => onSelect(active === id ? 'all' : id)}>
      <span>{label}</span><span className="landscape-track"><motion.span style={{ background: ['#f8efe0','#e2ab2d','#f8efe0'][i], width: `${count / 9 * 100}%` }} initial={reduced ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: .8, delay: i * .12 }} /></span><strong>{count}<small> / 9</small></strong>
    </button>)}
  </figure>;
}

export function LaundryScene({ stage }) {
  const reduced = useReducedMotion();
  return <figure className="laundry-scene">
    <svg viewBox="0 0 680 220" role="img" aria-label="Illustrative laundry bottle, washing machine and scented garment">
      <ellipse cx="340" cy="197" rx="295" ry="12" fill="#f8efe010" />
      <g stroke="#e2ab2d" strokeWidth="2" fill="#14274c"><path d="M63 61h68l10 23v100q0 10-10 10H63q-10 0-10-10V84Z" /><rect x="70" y="42" width="54" height="20" rx="4" fill="#f8efe0" /><rect x="67" y="105" width="60" height="61" rx="9" fill="#f8efe0" /><path d="M97 116q-20 25 0 34 20-9 0-34" fill="#003ca6" stroke="none" /></g>
      <path d="M168 120h54m-10-8 10 8-10 8M408 120h52m-10-8 10 8-10 8" stroke="#e2ab2d" strokeWidth="2" fill="none" strokeDasharray="4 5" />
      <rect x="246" y="35" width="136" height="160" rx="16" fill="#f8efe0" /><path d="M247 72h134" stroke="#e2ab2d" /><circle cx="268" cy="54" r="5" fill="#003ca6" /><rect x="317" y="48" width="47" height="12" rx="4" fill="#14274c" />
      <motion.g animate={reduced ? {} : { rotate: Number(stage) === 0 ? 360 : 0 }} transition={{ duration: 4, ease: 'easeInOut' }} style={{ transformOrigin: '314px 132px' }}><circle cx="314" cy="132" r="46" fill="#14274c" stroke="#e2ab2d" strokeWidth="7" /><path d="M278 132q20-34 37 0t35 0q-12 43-40 35t-32-35" fill="#f8efe0" opacity=".8" /></motion.g>
      <motion.g animate={reduced ? {} : { y: [0,-5,0] }} transition={{ duration: 3, repeat: 1 }}><path d="m526 51-41 24 18 37 20-11v88h91v-88l20 11 18-37-41-24q-40 22-85 0Z" fill="#f8efe0" stroke="#e2ab2d" strokeWidth="2" /><path d="M550 60q18 12 39 0" fill="none" stroke="#003ca6" strokeWidth="3" /></motion.g>
      {[0,1,2].map(i=><motion.path key={i} d={`M${546+i*20} 155q-10-15 0-30t0-30`} fill="none" stroke="#f8efe0" strokeWidth="2" initial={false} animate={reduced ? {} : { opacity: [.2,1,.2], y:[5,-5,5] }} transition={{ duration: 2, delay:i*.2, repeat:1 }} />)}
    </svg><figcaption>Illustrative product formats · not branded product designs</figcaption>
  </figure>;
}
