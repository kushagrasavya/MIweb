import React,{createElement,useEffect,useLayoutEffect,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import content from './arginineOralContent';
import styles from './arginineOralStyles';
import './ArginineReport.css';
import { CavityCharts, infographicStyles } from './ArginineInfographics';
const layout=`
.arginine-report{min-height:100svh;--page-gutter:clamp(24px,5vw,96px)}.wrap{width:calc(100% - var(--page-gutter));max-width:none}
.cover{margin-top:0}#article>.cover .page-body{min-height:calc(100svh - 180px);padding:clamp(28px,5vw,80px);justify-content:center}
#article .cover h1{max-width:11ch;font-size:clamp(3.5rem,7.2vw,8rem);line-height:1;letter-spacing:-.055em}.cover em{font-style:italic}.cover .hero-image{height:100%;object-fit:cover;object-position:center}
.contents{position:sticky;top:0;z-index:50;display:flex;justify-content:center;gap:clamp(8px,2vw,28px);overflow-x:auto;flex-wrap:nowrap;background:rgba(5,12,10,.95);backdrop-filter:blur(16px);padding:12px 16px;margin:12px 0 16px;border:1px solid #293c34;border-radius:14px;scrollbar-width:thin}
.contents a{flex:0 0 auto;white-space:nowrap;text-decoration:none;padding:10px 12px;border-radius:8px;color:#c5d6ce;transition:background .2s,color .2s}.contents a:hover,.contents a[aria-current="location"]{background:#a3ffd2;color:#09251b}
.page[id]{scroll-margin-top:var(--nav-height,85px)}.page-body>header h2{max-width:24ch}.motion-paused *{animation-play-state:paused!important}
@media(max-width:700px){.contents{justify-content:flex-start;gap:4px;padding:8px;margin-bottom:16px}.contents a{font-size:.85rem;padding:10px}#article>.cover .page-body{min-height:calc(100svh - 150px);justify-content:flex-end;padding:28px 22px 48px}#article .cover h1{font-size:clamp(3.2rem,12vw,5rem);max-width:12ch}.cover .hero-image{height:100%;object-position:60% center}.cover:after{background:linear-gradient(180deg,#0001,#0007 35%,#000 85%)}.page-body>header h2{font-size:clamp(2rem,8vw,3.5rem)}}
.arginine-report .contents{width:calc(100% + var(--page-gutter));max-width:none;margin-left:calc(var(--page-gutter) / -2);margin-right:calc(var(--page-gutter) / -2);border-radius:0;border-left:0;border-right:0}

.arginine-report .mast{position:sticky;top:0;z-index:60;width:calc(100% + var(--page-gutter));margin-left:calc(var(--page-gutter) / -2);margin-right:calc(var(--page-gutter) / -2);padding:12px calc(var(--page-gutter) / 2);display:grid;grid-template-columns:170px minmax(0,1fr) auto;gap:24px;min-height:90px;background:rgba(5,12,10,.97);backdrop-filter:blur(16px);border-bottom:1px solid #293c34}
.arginine-report .mast .contents{position:static;width:100%;margin:0;padding:0;border:0;background:transparent;backdrop-filter:none;gap:clamp(2px,.8vw,16px);justify-content:center}
.arginine-report .mast .contents a{padding:10px 8px;font-size:.9rem}
.arginine-report .mast .issue{font-size:.65rem;max-width:160px}
.arginine-report .mast-logo img{width:170px;height:auto}
#article>.cover .page-body{min-height:calc(100svh - 110px)}
@media(max-width:1150px){.arginine-report .mast{grid-template-columns:150px minmax(0,1fr);gap:12px}.arginine-report .mast .issue{grid-column:1;grid-row:2;max-width:none;font-size:.55rem;text-align:left}.arginine-report .mast .contents{grid-column:2;grid-row:1 / 3;justify-content:flex-start}.arginine-report .mast-logo img{width:150px}}
@media(max-width:700px){.arginine-report .mast{grid-template-columns:1fr auto;padding-top:8px;padding-bottom:8px;gap:8px}.arginine-report .mast-logo img{width:120px}.arginine-report .mast .issue{grid-column:2;grid-row:1;text-align:right;max-width:155px}.arginine-report .mast .contents{grid-column:1 / -1;grid-row:2}.arginine-report .mast .contents a{font-size:.8rem;padding:8px}#article>.cover .page-body{min-height:calc(100svh - 135px)}}
@media(prefers-reduced-motion:no-preference){
.scroll-reveal{opacity:0;transform:translateY(24px);transition:opacity .65s ease var(--reveal-delay,0ms),transform .65s cubic-bezier(.2,.7,.2,1) var(--reveal-delay,0ms)}
.scroll-reveal.is-revealed{opacity:1;transform:translateY(0)}
.number{font-variant-numeric:tabular-nums}.number.is-revealed{animation:metric-glow 1.4s ease-out}
@keyframes metric-glow{0%{text-shadow:0 0 0 transparent}40%{text-shadow:0 0 26px #a3ffd260}100%{text-shadow:0 0 0 transparent}}
.cover h1{animation:hero-enter .9s cubic-bezier(.2,.7,.2,1) both}.cover .start{animation:hero-enter .9s .18s both;transition:transform .25s,box-shadow .25s}.cover .start:hover{transform:translateY(-3px);box-shadow:0 8px 30px #a3ffd230}
@keyframes hero-enter{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
}
@media(prefers-reduced-motion:reduce){.scroll-reveal{opacity:1;transform:none;transition:none}}

#article>.cover .page-body{min-height:calc(100svh - var(--header-height,100px) - 16px);padding:clamp(24px,4vh,48px) clamp(24px,4vw,64px);gap:24px;justify-content:center}
#article .cover h1{font-size:clamp(2.6rem,min(5.8vw,10.5svh),6.5rem);line-height:1.03;max-width:13ch;text-wrap:balance}
#article .cover .start{flex-shrink:0;margin-top:0}
@media(max-width:700px){#article>.cover .page-body{padding:24px;justify-content:center;gap:24px}#article .cover h1{font-size:clamp(2.4rem,min(10vw,8svh),4rem);max-width:13ch}}
@media(prefers-reduced-motion:reduce){.contents a{transition:none}}`;
const has=(n,c)=>(n.props.className||'').split(' ').includes(c);
function ScrollNumber({tag,attributes,value}){
 const ref=useRef(null),[display,setDisplay]=useState(value);
 useEffect(()=>{
  const match=value.match(/^(\d+(?:\.\d+)?)(.*)$/);if(!match||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const target=Number(match[1]),digits=(match[1].split('.')[1]||'').length;let frame=0;
  const observer=new IntersectionObserver(entries=>{if(!entries.some(e=>e.isIntersecting))return;observer.disconnect();const start=performance.now();
   const tick=now=>{const progress=Math.min((now-start)/1200,1),ease=1-Math.pow(1-progress,3);setDisplay((target*ease).toFixed(digits)+match[2]);if(progress<1)frame=requestAnimationFrame(tick);};frame=requestAnimationFrame(tick);
  },{threshold:.65});observer.observe(ref.current);return()=>{observer.disconnect();cancelAnimationFrame(frame);};
 },[value]);
 return createElement(tag,{...attributes,ref,'aria-label':value},<span aria-hidden="true">{display}</span>);
}
function Report(){
 const root=useRef(null),[active,setActive]=useState(''),[paused,setPaused]=useState(false),[reduced,setReduced]=useState(false),[compare,setCompare]=useState('all');
 useEffect(()=>{
  const old=document.title;document.title='Arginine in oral care | Minnerva Innov';
  const media=matchMedia('(prefers-reduced-motion: reduce)'),update=()=>setReduced(media.matches);update();media.addEventListener('change',update);
  const el=root.current;
  const reveals=[...el.querySelectorAll('.page:not(.cover) .page-body>header,.tile,.stat,.number,.evidence-ladder article')];
  const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('is-revealed');observer.unobserve(entry.target);}},{threshold:.12});
  if(!media.matches)reveals.forEach((item,i)=>{item.classList.add('scroll-reveal');item.style.setProperty('--reveal-delay',`${(i%3)*70}ms`);observer.observe(item);});
  const nav=el.querySelector('.mast'),sections=[...el.querySelectorAll('.page[id]')];let frame=0;
  const track=()=>{frame=0;let current='';for(const sec of sections)if(sec.getBoundingClientRect().top<=nav.getBoundingClientRect().height+32)current=sec.id;setActive(current);};
  const scroll=()=>{if(!frame)frame=requestAnimationFrame(track);};
  const resize=new ResizeObserver(()=>{el.style.setProperty('--nav-height',`${nav.getBoundingClientRect().height+20}px`);el.style.setProperty('--header-height',`${nav.getBoundingClientRect().height}px`);scroll();});resize.observe(nav);window.addEventListener('scroll',scroll,{passive:true});
  const jump=id=>{const target=el.querySelector(id);if(target)window.scrollTo({top:target.getBoundingClientRect().top+window.scrollY-nav.getBoundingClientRect().height-20,behavior:media.matches?'instant':'smooth'});};
  const click=e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href');if(id.length<2||!el.querySelector(id))return;e.preventDefault();history.replaceState(null,'',id);jump(id);};
  el.addEventListener('click',click);if(window.location.hash)requestAnimationFrame(()=>jump(window.location.hash));else window.scrollTo(0,0);track();
  return()=>{observer.disconnect();document.title=old;media.removeEventListener('change',update);resize.disconnect();window.removeEventListener('scroll',scroll);el.removeEventListener('click',click);cancelAnimationFrame(frame);};
 },[]);
 useEffect(()=>{const nav=root.current.querySelector('.contents'),link=nav.querySelector('[aria-current="location"]');if(link)nav.scrollTo({left:link.offsetLeft-(nav.clientWidth-link.offsetWidth)/2,behavior:reduced?'instant':'smooth'});},[active,reduced]);
 function render(n,key,parent='',section=''){
  if(typeof n==='string')return n;const p={...n.props,key};
  if(n.tag==='section')section=p.id||'';
  if(has(n,'cavity-table'))return <React.Fragment key={key}><CavityCharts/><details className="fact"><summary>View the trial data table</summary>{createElement(n.tag,p,...n.children.map((c,i)=>render(c,`${key}-${i}`,'',section)))}</details></React.Fragment>;
  if(has(n,'number')||(parent==='stat'&&['b','strong'].includes(n.tag)))return <ScrollNumber key={key} tag={n.tag} attributes={n.props} value={n.children.filter(c=>typeof c==='string').join('')}/>;
  if(parent==='contents'&&n.tag==='a')p['aria-current']=p.href===`#${active}`?'location':undefined;
  if(has(n,'study'))p['data-highlight']=compare;
  if(p['data-compare']){p['aria-pressed']=compare===p['data-compare'];p.onClick=()=>setCompare(p['data-compare']);}
  if(has(n,'motion-toggle'))return createElement(n.tag,{...p,hidden:reduced,'aria-pressed':paused,onClick:()=>setPaused(v=>!v)},paused?'Resume motion':'Pause motion');
  return createElement(n.tag,p,...(['img','br','hr','input','source','wbr'].includes(n.tag)?[]:n.children.map((c,i)=>render(c,`${key}-${i}`,has(n,'contents')?'contents':has(n,'stat')?'stat':'',section))));
 }
 return <div ref={root} className={`arginine-report${paused?' motion-paused':''}`}><style>{styles+layout+infographicStyles}</style>{content.map((n,i)=>render(n,`source-${i}`))}</div>;
}
export default function ArginineReport(){const host=useRef(null),[container,setContainer]=useState(null);useLayoutEffect(()=>{setContainer(host.current.shadowRoot||host.current.attachShadow({mode:'open'}));},[]);return <div ref={host} className="arginine-report-host" style={{display:'block',cursor:'auto'}}>{container&&createPortal(<Report/>,container)}</div>;}
