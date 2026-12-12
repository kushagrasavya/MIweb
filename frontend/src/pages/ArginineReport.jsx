import React, { createElement, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import content from './arginineContent';
import styles from './arginineStyles';
import './ArginineReport.css';
const fullScreenStyles = `.cover .hero-image{inset:0 0 0 auto;width:min(100%,1440px);height:100%;object-fit:contain;object-position:right center;mask-image:linear-gradient(90deg,transparent,#000 20%);-webkit-mask-image:linear-gradient(90deg,transparent,#000 20%)}@media(max-width:700px){.cover .hero-image{inset:0;width:100%;height:65%;object-fit:contain;object-position:center top;mask-image:linear-gradient(#000 65%,transparent);-webkit-mask-image:linear-gradient(#000 65%,transparent)}}.arginine-report{min-height:100svh}.wrap{width:calc(100% - clamp(24px,5vw,96px));max-width:none}.stage{margin-top:16px}.enhanced .page-body,.enhanced .cover .page-body{min-height:calc(100svh - 220px)}@media(max-width:700px){.enhanced .page-body,.enhanced .cover .page-body{min-height:calc(100svh - 190px)}}`; 
const has=(n,c)=>typeof n!=='string'&&(n.props.className||'').split(' ').includes(c);
const find=(ns,test)=>ns.flatMap(n=>typeof n==='string'?[]:[...(test(n)?[n]:[]),...find(n.children,test)]);
const text=n=>typeof n==='string'?n:n.children.map(text).join('');
const pages=find(content,n=>has(n,'page'));
const headings=pages.map(n=>text(find(n.children,n=>['h1','h2'].includes(n.tag))[0]));
function Report(){
 const root=useRef(null),touch=useRef(null);
 const [active,setActive]=useState(0),[compare,setCompare]=useState('all'),[paused,setPaused]=useState(false),[reduced,setReduced]=useState(false);
 function show(index){
  index=(index+pages.length)%pages.length;
  const focused=root.current.getRootNode().activeElement;
  const hide=root.current.querySelectorAll('.page')[active]?.contains(focused)&&index!==active;
  const disabled=(focused?.classList.contains('next')&&index===pages.length-1)||(focused?.classList.contains('prev')&&index===0);
  setActive(index);if(hide||disabled)requestAnimationFrame(()=>root.current.querySelectorAll('.track button')[index]?.focus({preventScroll:true}));
 }
 useEffect(()=>{const old=document.title;document.title='Arginine in toothpaste | Minnerva';window.scrollTo(0,0);const m=matchMedia('(prefers-reduced-motion: reduce)'),update=()=>setReduced(m.matches);update();m.addEventListener('change',update);return()=>{document.title=old;m.removeEventListener('change',update);};},[]);
 useEffect(()=>{const key=e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();show(active+(e.key==='ArrowRight'?1:-1));}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);});
 function render(n,key){
  if(typeof n==='string')return n;const p={...n.props,key};
  if(has(n,'page'))p.hidden=pages.indexOf(n)!==active;
  if(has(n,'controls')||has(n,'start')||has(n,'legend'))p.hidden=false;
  if(has(n,'prev')){p.disabled=false;p.onClick=()=>show(active-1);}
  if(has(n,'next')){p.disabled=false;p.onClick=()=>show(active+1);}
  if(has(n,'start'))p.onClick=()=>show(1);
  if(has(n,'page-no'))return createElement(n.tag,p,`${active+1} / ${pages.length}`);
  if(has(n,'track'))return <div {...p}>{headings.map((h,i)=><button key={i} type="button" aria-label={`Card ${i+1} · ${h}`} aria-current={String(active===i)} onClick={()=>show(i)}/>)}</div>;
  if(has(n,'study'))p['data-highlight']=compare;
  if(p['data-compare']){p['aria-pressed']=compare===p['data-compare'];p.onClick=()=>setCompare(p['data-compare']);}
  if(has(n,'motion-toggle'))return createElement(n.tag,{...p,hidden:reduced,'aria-pressed':paused,onClick:()=>setPaused(!paused)},paused?'Resume motion':'Pause motion');
  if(p.id==='cards'){
   p.onTouchStart=e=>{const f=e.changedTouches[0];touch.current=[f.clientX,f.clientY];};
   p.onTouchEnd=e=>{if(!touch.current)return;const f=e.changedTouches[0],dx=f.clientX-touch.current[0],dy=f.clientY-touch.current[1];touch.current=null;if(Math.abs(dx)>45&&Math.abs(dx)>1.5*Math.abs(dy))show(active+(dx<0?1:-1));};
   p.onTouchCancel=()=>{touch.current=null;};
  }
  return createElement(n.tag,p,...(['img','br','hr','input','source','wbr'].includes(n.tag)?[]:n.children.map((c,i)=>render(c,`${key}-${i}`))));
 }
 return <div ref={root} className={`arginine-report enhanced${paused?' motion-paused':''}`}><style>{styles + fullScreenStyles}</style>{content.map((n,i)=>render(n,`source-${i}`))}</div>;
}
export default function ArginineReport(){const host=useRef(null),[container,setContainer]=useState(null);useLayoutEffect(()=>{setContainer(host.current.shadowRoot||host.current.attachShadow({mode:'open'}));},[]);return <div ref={host} className="arginine-report-host" style={{display:'block',cursor:'auto'}}>{container&&createPortal(<Report/>,container)}</div>;}
