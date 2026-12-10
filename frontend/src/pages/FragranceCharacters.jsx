import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Decorative companions: expressions respond to navigation, not scientific results.
export default function FragranceCharacter({ kind = 'scientist', reaction = 'hello', light = false, variant }) {
  const reduced = useReducedMotion();
  const pose = variant ?? ({ hello: 0, touch: 1, light: 2, microbial: 3, physical: 4, chemical: 5, carrier: 6, all: 7, capsule: 8, delayed: 3, free: 1 }[reaction] ?? (Number(reaction) % 9 || 0));
  const curious = [3,5,6].includes(pose);
  const excited = [2,4,8].includes(pose);
  const arms = [
    'M39 88 22 78V52m-7 5 7 5 7-6M120 88l13 16 10-3',
    'M39 88 24 103l-9-2M120 88l14-15h15m-7-6 7 6-7 6',
    'M39 88 24 66V45m-6 6 6 6 6-6M120 88l15-22V45m-6 6 6 6 6-6',
    'M39 88 24 105l16 7M120 88l11 13-23 7',
    'M39 88 24 93l-7-9M120 88l15-9V59m0 12 9-5 4 11-13 4',
    'M39 88 22 74l9-14M120 88l17 16 11-2',
    'M39 88 24 105l-10-3M120 88l13-21V49m0 12 8-3',
    'M39 88 20 85l-6-9m6 9-9 5M120 88l20-3 7-9m-7 9 9 5',
    'M39 88 24 72l-6-17m6 17 4-19M120 88l15-16 6-17m-6 17-4-19'
  ];
  const ink = '#14274c';
  const bounce = reduced ? {} : { y: [0, -7, 0], rotate: [0, excited ? -6 : 3, 0] };
  return <span className={`fragrance-character ${light ? 'character-on-light' : ''}`} data-character={kind} data-reaction={reaction} data-pose={pose} aria-hidden="true">
    <svg viewBox="0 0 160 160" focusable="false">
      <ellipse cx="80" cy="144" rx="43" ry="7" fill={light ? '#19364a18' : '#f8efe016'} />
      <motion.g key={reaction} initial={false} whileInView={bounce} viewport={{ once: true, amount: .5 }} transition={{ duration: .9, ease: 'easeInOut', repeat: 1 }}>
        <g stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M60 125v14H49m50-14v14h12" fill="none" stroke={light ? ink : '#003ca6'} />
          <path d={arms[pose]} fill="none" stroke={light ? ink : '#f8efe0'} />
          {kind === 'bottle' ? <>
            <path d="M55 36h50v22l13 15v46q0 13-13 13H55q-13 0-13-13V73l13-15Z" fill="#f8efe0" />
            <rect x="53" y="23" width="54" height="18" rx="5" fill="#f8efe0" />
            <path d="M63 27v10m12-10v10m12-10v10m12-10v10" strokeWidth="2" />
            <rect x="51" y="73" width="58" height="47" rx="12" fill="#f8efe0" stroke="none" />
          </> : kind === 'sun' ? <>
            <g stroke="#f8efe0"><path d="M80 13v13m0 96v12M20 73h13m94 0h13M37 30l9 9m68 68 9 9M123 30l-9 9m-68 68-9 9" /></g>
            <circle cx="80" cy="74" r="43" fill="#f8efe0" />
          </> : kind === 'capsule' ? <>
            <rect x="46" y="28" width="68" height="104" rx="34" fill="#e2ab2d" />
            <path d="M47 81h66v17a33 33 0 0 1-66 0Z" fill="#f8efe0" stroke="none" />
            <path d="M47 81h66" strokeWidth="2" /><path d="M58 48q5-9 13-9" stroke="#fff" opacity=".6" />
          </> : <>
            <path d="M48 91h64l10 40H38Z" fill="#f8efe0" />
            <path d="m66 93 14 18 14-18M80 111v19" fill="none" strokeWidth="2" />
            <rect x="39" y="34" width="82" height="66" rx="26" fill="#f8efe0" />
            <path d="M51 35q8-19 25-9m-4 8q12-21 26-6" fill="none" stroke="#f8efe0" />
            <path d="M102 113v10h10" fill="none" strokeWidth="2" />
          </>}
          {kind === 'scientist' && <g fill="#fff8" strokeWidth="2.5"><rect x="45" y="54" width="30" height="25" rx="9" /><rect x="85" y="54" width="30" height="25" rx="9" /><path d="M75 64h10" /></g>}
          {pose === 0 || pose === 7 ? <g strokeWidth="3"><path d="m58 68 10-2" /><ellipse cx="97" cy="68" rx="3.6" ry="4.5" fill={ink} stroke="none" /></g> : excited ? <g fill="none" strokeWidth="3"><path d="m58 69 5-5 5 5m24 0 5-5 5 5" /></g> : <g fill={ink} stroke="none"><ellipse cx="63" cy="68" rx="3.6" ry={curious ? 6 : 4.5} /><ellipse cx="97" cy="68" rx="3.6" ry="4.5" /></g>}
          {curious ? <><path d="m56 53 13-3" fill="none" strokeWidth="2.5" /><ellipse cx="80" cy="88" rx="5" ry="6" fill={ink} stroke="none" /></> : <path d={excited ? 'M68 84q12 22 24 0Z' : 'M70 85q10 10 20 0'} fill={excited ? ink : 'none'} strokeWidth="2.5" />}
          <g fill="#e2ab2d" stroke="none" opacity=".65"><ellipse cx="53" cy="80" rx="5" ry="3" /><ellipse cx="107" cy="80" rx="5" ry="3" /></g>
        </g>
      </motion.g>
      <motion.g key={`spark-${reaction}`} initial={false} whileInView={reduced ? {} : { opacity: [.2, 1, .2], scale: [.8, 1.1, .8] }} viewport={{ once: true }} transition={{ duration: 1.8, repeat: 1 }} style={{ transformOrigin: '130px 32px' }} fill="none" stroke={light ? '#003ca6' : '#f8efe0'} strokeWidth="2" strokeLinecap="round"><path d="M132 17v14m-7-7h14M24 38v8m-4-4h8" /><circle cx="143" cy="43" r="3" /></motion.g>
    </svg>
  </span>;
}
