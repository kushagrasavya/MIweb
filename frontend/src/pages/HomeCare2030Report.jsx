
import { animate, motion, useInView, useReducedMotion, useScroll } from 'framer-motion';
import { useEffect } from 'react';
import React, { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styles, { reportLayout } from './homeCare2030Styles';
import './HomeCare2030Report.css';

function Count({ value }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!visible || reduced) return;
    const el = ref.current;
    const animation = animate(0, value, {
      duration: 1.2, ease: 'easeOut',
      onUpdate: n => { el.textContent = Math.round(n); }
    });
    return () => { animation.stop(); el.textContent = value; };
  }, [visible, reduced, value]);
  return <span ref={ref} aria-label={String(value)}>{value}</span>;
}

function Findings() {
  return <div className="findings">
    <div><strong><Count value={15}/> min</strong>Zero-rinse wash time reported by Lion</div>
    <div><strong>~<Count value={50}/>%</strong>Less water and electricity in Lion’s tests versus two rinses</div>
    <div><strong>+<Count value={16}/>%</strong>More detergent dosed on average with a larger measuring aid in a 97-person study</div>
  </div>;
}

export default function HomeCare2030Report() {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  const [brief, setBrief] = useState(0);
  const host = useRef(null);
  const [root, setRoot] = useState(null);
  useLayoutEffect(() => {
    const previous = document.title;
    document.title = "Home Care in 2030 | Which cleaning step can shoppers skip and still get the results they expect?";
    setRoot(host.current.shadowRoot || host.current.attachShadow({ mode: 'open' }));
    window.scrollTo(0, 0);
    return () => { document.title = previous; };
  }, []);
  function followAnchor(event) {
    const link = event.target.closest('a[href^="#"]');
    const target = link && root.getElementById(link.hash.slice(1));
    if (target) {
      event.preventDefault();
      target.scrollIntoView();
      history.replaceState(null, '', link.hash);
    }
  }
  return <div ref={host} className="home-care-report-host">{root && createPortal(
    <div className="home-care-report" onClick={followAnchor}>
      <style>{styles + reportLayout}</style>
      <motion.div className="reading-progress" aria-hidden="true" style={{scaleX: scrollYProgress}}/>
      <svg width="0" height="0" aria-hidden="true" style={{position:"absolute"}}><defs><clipPath id="hc-nanox" clipPathUnits="objectBoundingBox"><polygon points="0.0082,0.2853 0.0410,0.2720 0.2705,0.2480 0.2787,0.2267 0.2213,0.2267 0.2623,0.1040 0.2869,0.0960 0.2869,0.0320 0.3361,0.0107 0.4180,0.0027 0.5984,0.0027 0.6967,0.0160 0.7213,0.0347 0.7213,0.0960 0.7459,0.1067 0.7787,0.2240 0.7295,0.2267 0.7377,0.2480 0.9508,0.2720 0.9918,0.2853 0.9836,0.9653 0.9590,0.9893 0.8934,0.9973 0.0984,0.9973 0.0246,0.9840 0.0164,0.9600" /></clipPath><clipPath id="hc-charmy" clipPathUnits="objectBoundingBox"><polygon points="0.0022,0.0800 0.0871,0.0693 0.3504,0.0720 0.3594,0.0827 0.3571,0.3333 0.3460,0.3440 0.2969,0.3520 0.3371,0.5840 0.3616,0.8587 0.3438,0.9307 0.3192,0.9893 0.2946,0.9973 0.1228,0.9973 0.0759,0.9680 0.0826,0.9307 0.1250,0.7600 0.1406,0.5920 0.1607,0.3680 0.0848,0.3787 0.0804,0.3653 0.0804,0.2773 0.0558,0.3360 0.0469,0.3280 0.0737,0.2427 0.0759,0.1627 0.0045,0.1413" /><polygon points="0.4487,0.3813 0.4665,0.2960 0.4665,0.2080 0.5402,0.1200 0.4911,0.0667 0.5179,0.0347 0.5670,0.0853 0.6384,0.0027 0.9576,0.0027 0.9799,0.0240 0.9821,0.3040 0.9978,0.3867 0.9978,0.9440 0.9821,0.9680 0.8326,0.9947 0.6339,0.9947 0.4643,0.9733 0.4487,0.9520" /></clipPath><clipPath id="hc-persil" clipPathUnits="objectBoundingBox"><polygon points="0.2809,0.0960 0.2946,0.0853 0.3495,0.0853 0.3633,0.0987 0.3702,0.1413 0.3862,0.1493 0.3931,0.2320 0.4228,0.3173 0.4480,0.4533 0.4595,0.6133 0.4595,0.7627 0.4457,0.8560 0.4205,0.9547 0.4045,0.9707 0.3221,0.9760 0.2396,0.9707 0.2236,0.9547 0.1961,0.8427 0.1847,0.7307 0.1870,0.5787 0.2076,0.4427 0.2328,0.3173 0.2396,0.2667 0.2557,0.2267 0.2602,0.1467 0.2740,0.1387" /><polygon points="0.5475,0.0773 0.5617,0.0667 0.6185,0.0667 0.6327,0.0800 0.6398,0.1413 0.6563,0.1493 0.6634,0.2320 0.6941,0.3173 0.7202,0.4533 0.7320,0.6133 0.7320,0.7627 0.7178,0.8560 0.6918,0.9547 0.6752,0.9707 0.5901,0.9760 0.5050,0.9707 0.4884,0.9547 0.4600,0.8427 0.4482,0.7307 0.4506,0.5787 0.4718,0.4427 0.4979,0.3173 0.5050,0.2667 0.5215,0.2267 0.5262,0.1467 0.5404,0.1387" /><polygon points="0.8198,0.0960 0.8333,0.0853 0.8874,0.0853 0.9009,0.0987 0.9077,0.1413 0.9234,0.1493 0.9302,0.2320 0.9595,0.3173 0.9842,0.4533 0.9955,0.6133 0.9955,0.7627 0.9820,0.8560 0.9572,0.9547 0.9414,0.9707 0.8604,0.9760 0.7793,0.9707 0.7635,0.9547 0.7365,0.8427 0.7252,0.7307 0.7275,0.5787 0.7477,0.4427 0.7725,0.3173 0.7793,0.2667 0.7950,0.2267 0.7995,0.1467 0.8131,0.1387" /></clipPath></defs></svg>
      
<div className={"wrap"}>
<header className={"mast"}>
<img className={"logo"} src={"/images/home-care-2030/c0bcf36234174a17.png"} width={"460"} height={"200"} alt={"Minnerva Innov"} />
<span className={"label"}>{"Home Care in 2030"}</span>
</header>
<main>
<article>
<header className={"hero"}>
<div className="hero-copy">
<h1>{"Which cleaning step can shoppers "}<strong>{"skip"}</strong>{" and still get the results they expect?"}</h1>
<p className={"lead"}>{"Three product moves put a familiar chore to the test. "}<strong><u>{"How much time and water can you save while still getting the job done in one go?"}</u></strong></p>
</div>
<svg className="home-scene" viewBox="0 0 560 500" aria-hidden="true">
  <defs>
    <linearGradient id="room-wall" x2="0" y2="1"><stop stopColor="#548775"/><stop offset="1" stopColor="#214b41"/></linearGradient>
    <linearGradient id="enamel" x2=".8" y2="1"><stop stopColor="#fffbee"/><stop offset="1" stopColor="#b4cebb"/></linearGradient>
    <radialGradient id="glass"><stop stopColor="#457b72"/><stop offset="1" stopColor="#102c29"/></radialGradient>
    <clipPath id="drum-window"><circle cx="188" cy="344" r="60"/></clipPath>
    <path id="glint" d="M0-17Q2-2 14 0Q2 2 0 17Q-2 2-14 0Q-2-2 0-17" fill="#ffe582"/>
  </defs>
  <path d="M63 439V238a217 217 0 0 1 434 0v201Z" fill="url(#room-wall)"/>
  <path d="M48 438V238a232 232 0 0 1 464 0v200" fill="none" stroke="#c4dbaf" opacity=".35"/>
  <ellipse cx="281" cy="445" rx="261" ry="22" fill="#09241e" opacity=".55"/>
  <g stroke="#c2dfc9" opacity=".17"><path d="M67 200H493M79 155H481M100 110H460M110 102V232M158 58V232M206 35V232M254 24V232M302 24V232M350 34V232M398 57V232M446 98V232"/></g>
  <path d="M190 40v60" stroke="#162e28" strokeWidth="4"/>
  <ellipse cx="190" cy="120" rx="22" ry="19" fill="#fff3bc"/>
  <path d="M139 121q7-38 51-38t51 38Z" fill="#efc557"/>
  <path d="M144 122 98 224h186l-48-102" fill="#ffdf7b" opacity=".10"/>
  <rect x="293" y="85" width="121" height="111" rx="6" fill="#e3ecce"/>
  <path d="M301 93h105v95H301Z" fill="#9ecdc1"/>
  <circle cx="378" cy="119" r="15" fill="#ffe281"/>
  <path d="M301 158q35-42 69-5l36-12v47H301Z" fill="#679c79"/>
  <path d="M301 175q44-6 105-26v39H301Z" fill="#407460"/>
  <path d="M354 89v102M297 139h113" stroke="#f1efda" strokeWidth="6"/>
  <path d="M313 222v-32q0-18 17-18t17 18v7" fill="none" stroke="#153d34" strokeWidth="10"/>
  <path d="M313 222v-32q0-18 17-18t17 18v7" fill="none" stroke="#c9d9c8" strokeWidth="5"/>
  <g fill="#f5efd7" stroke="#bbccb2" strokeWidth="2"><path d="M365 219h61l-7 9h-47Z"/><path d="M365 210h61l-7 9h-47Z"/><path d="M365 201h61l-7 9h-47Z"/></g>
  <g fill="#9cc680"><path d="M462 198q-42-14-34-51 34 7 34 51"/><path d="M462 198q-10-51 16-69 16 36-16 69"/><path d="M462 198q16-36 44-28-8 27-44 28"/></g>
  <path d="M439 193h47l-6 33h-35Z" fill="#d99560"/>
  <rect x="60" y="232" width="441" height="208" rx="5" fill="#173d33"/>
  <rect x="291" y="243" width="199" height="187" rx="4" fill="#467762"/>
  <path d="M390 243v187M293 289h195" stroke="#1d493b" strokeWidth="4"/>
  <path d="M368 261h44M376 305v26M404 305v26" stroke="#efd079" strokeWidth="6" strokeLinecap="round"/>
  <rect x="77" y="241" width="202" height="199" rx="9" fill="url(#enamel)"/>
  <path d="M79 277h198" stroke="#96b5a4" strokeWidth="2"/>
  <rect x="94" y="254" width="48" height="9" rx="3" fill="#94afa0"/>
  <circle cx="188" cy="259" r="12" fill="#416c60"/><path d="m188 259 5-7" stroke="#fff" strokeWidth="3"/>
  <rect x="221" y="252" width="42" height="14" rx="4" fill="#153f37"/>
  <g fill="#bcf7c6"><circle cx="231" cy="259" r="2"/><circle cx="239" cy="259" r="2"/><circle cx="247" cy="259" r="2"/></g>
  <g transform="translate(-10 11)">
    <circle cx="188" cy="344" r="73" fill="#7ca397"/><circle cx="188" cy="344" r="68" fill="#f7f7df"/>
    <circle cx="188" cy="344" r="61" fill="url(#glass)"/>
    <g clipPath="url(#drum-window)"><g className="wash-spin">
      <path d="M118 337q36-28 71 6t70-13v81H118Z" fill="#80c9b8"/>
      <path d="M115 371q42-42 78-4t72-14v62H115Z" fill="#398b80"/>
      <path d="M133 382q12-44 42-22t49 32l-25 20Z" fill="#edd278"/>
      <g fill="#e2fff5"><circle cx="147" cy="336" r="6"/><circle cx="165" cy="326" r="3"/><circle cx="206" cy="351" r="5"/><circle cx="223" cy="343" r="3"/></g>
    </g></g>
    <path d="M144 329q6-23 31-30" stroke="white" opacity=".58" strokeWidth="8" strokeLinecap="round" fill="none"/>
  </g>
  <rect x="42" y="223" width="477" height="17" rx="6" fill="#eed6a0"/>
  <path d="M47 235h467" stroke="#c69c66" strokeWidth="4"/>
  <g strokeWidth="15" strokeLinecap="round"><path d="M104 214h99" stroke="#e9c861"/><path d="M111 198h92" stroke="#b8dbbd"/><path d="M104 182h90" stroke="#f6eeda"/></g>
  <path d="M340 372h121l-12 79h-97Z" fill="#daa960"/>
  <path d="M347 394h108m-104 19h100m-98 18h96M365 380l6 70m29-70v70m35-70-6 70" stroke="#a46f37" strokeWidth="4" opacity=".65"/>
  <path d="M345 376q2-28 26-25 13-30 38-7 26-8 46 32Z" fill="#fbf2d8"/>
  <rect x="334" y="369" width="133" height="12" rx="6" fill="#f7cd7b"/>
  <path d="M392 367q20-31 44 0v44q-23 8-44 0Z" fill="#79b7a2"/>
  <path d="M394 399h40" stroke="#bde2c8" strokeWidth="4"/>
  <g className="wash-spark"><use href="#glint" x="60" y="155"/><use href="#glint" x="495" y="101"/><use href="#glint" x="300" y="330"/></g>
  <g fill="none" stroke="#bcf5e0" strokeWidth="2" opacity=".72" className="wash-bubbles"><circle cx="46" cy="309" r="16"/><circle cx="24" cy="275" r="7"/><circle cx="516" cy="313" r="11"/><circle cx="535" cy="284" r="6"/></g>
</svg>

</header>
<section className={"section"} aria-labelledby={"steps"}>
<h2 id={"steps"}>{"Three steps brands are trying to remove"}</h2>
<Findings/>
<div className={"cards"}>
<motion.section className="card" initial={reduced ? false : {opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.08}} transition={{duration:.5,delay:0.0}}>
<svg className="visual" viewBox="0 0 300 140" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
<rect x="105" y="19" width="90" height="101" rx="12"></rect><path d="M106 45h88m-72-13h21m29 0h7"></path><circle cx="150" cy="83" r="25"></circle><path d="M126 85q12-8 24 0t24 0m-46 7q11-5 22 1t21 0"></path><path d="M222 37c5 11 11 17 11 24a11 11 0 0 1-22 0c0-7 6-13 11-24Zm-16 33 32-34" strokeWidth="2.5"></path>
</svg>
<header className={"card-head"}>
<h3>{"Skip the laundry rinse"}</h3>
<div className={"brands"}><a href={"https://www.lion.co.jp/ja/img/logo.png"} title={"Lion logo source"}><img src={"/images/home-care-2030/58286e1e6f07ac66.png"} alt={"Lion"} width={"252"} height={"115"} /></a></div><p className={"brand"}>{"NANOX one Antibacterial × Quick Wash · Japan "}<time dateTime={"2026-03-18"} title={"Japan launch date"}>{"(March 2026)"}</time></p>
</header>
<figure className={"packshots"}><a href={"https://www.lion.co.jp/ja/products/select/01.php"} title={"Photo source"}><img src={"/images/home-care-2030/f16ff9c4a805db78.jpeg"} alt={"Lion NANOX one Antibacterial × Quick Wash detergent bottle"} width={"156"} height={"480"} loading={"lazy"} decoding={"async"} /></a></figure>
<div className={"card-body"}>
<p>{"Lion reports "}<strong><u><Count value={15}/> minutes with zero rinses</u></strong>{" and about "}<strong><u><Count value={50}/>% less water and electricity</u></strong>{" versus its two-rinse comparison on tested washers."}</p>
<p className={"takeaway"}><strong>{"Key takeaway"}</strong>{"A zero-rinse formula saves water only if users finish the load without adding a rinse or rewashing."}</p>
<div className={"sources"}><a href={"https://www.lion.co.jp/en/newsroom/news/2026/5086"}>{"Lion launch and test conditions ↗"}</a></div>
</div>
</motion.section>
<motion.section className="card" initial={reduced ? false : {opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.08}} transition={{duration:.5,delay:0.1}}>
<svg className="visual" viewBox="0 0 300 140" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
<path d="M79 112h48V67l-10-11H91L79 67Zm14-56V39h20v17m-17-17V27h34l10 8-7 8h-20m20 0-3 13"></path><circle cx="197" cy="80" r="35"></circle><circle cx="197" cy="80" r="23"></circle><path d="m148 33 13-5m-10 13 14 1m-15 7 11 7"></path><circle cx="185" cy="66" r="3"></circle><circle cx="206" cy="86" r="4"></circle>
</svg>
<header className={"card-head"}>
<h3>{"Replace the sink pre-rinse"}</h3>
<div className={"brands"}><a href={"https://www.lion.co.jp/ja/img/logo.png"} title={"Lion logo source"}><img src={"/images/home-care-2030/58286e1e6f07ac66.png"} alt={"Lion"} width={"252"} height={"115"} /></a></div><p className={"brand"}>{"CHARMY Crysta Pre-Wash Foam Spray · Japan "}<time dateTime={"2026-09-09"} title={"Japan launch date"}>{"(September 2026)"}</time></p>
</header>
<figure className={"packshots"}><a href={"https://prtimes.jp/main/html/rd/p/000000294.000039983.html"} title={"Photo source"}><img src={"/images/home-care-2030/887c8481074476f7.jpeg"} alt={"Lion CHARMY Crysta Pre-Wash Foam Spray packaging"} width={"573"} height={"480"} loading={"lazy"} decoding={"async"} /></a></figure>
<div className={"card-body"}>
<p><strong><u>{"Spray, then load."}</u></strong>{" Lion’s foam replaces scrubbing and rinsing at the sink. The usual dishwasher detergent still runs in the machine."}</p>
<p className={"takeaway"}><strong>{"Key takeaway"}</strong>{"A pre-wash spray earns its place when it saves sink time versus rinsing and cleans soils that scraping alone leaves behind."}</p>
<div className={"sources"}><a href={"https://www.lion.co.jp/ja/newsroom/news/2026/5146"}>{"Lion launch and use directions ↗"}</a></div>
</div>
</motion.section>
<motion.section className="card" initial={reduced ? false : {opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.08}} transition={{duration:.5,delay:0.2}}>
<svg className="visual" viewBox="0 0 300 140" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
<rect x="90" y="34" width="120" height="61" rx="10"></rect><path d="M90 51h120m-96-8h26m11-7v58m-56-19q14-6 28 0t28 0m22 5 8 8 14-15"></path><path d="M124 109v9m52-9v9m-2-2h6m-57 0h6"></path>
</svg>
<header className={"card-head"}>
<h3>{"Automate detergent measuring"}</h3>
<div className={"brands"}><a href={"https://www.kedglobal.com/companies/newsView/ked202410310002"} title={"Samsung logo source"}><img src={"/images/home-care-2030/380f26305aa43c89.png"} alt={"Samsung"} width={"260"} height={"42"} /></a><a href={"https://fmcgmoment.com/"} title={"Unilever logo source"}><img src={"/images/home-care-2030/b468a8f80a31d5d1.png"} alt={"Unilever"} width={"104"} height={"115"} /></a></div><p className={"brand"}>{"Samsung Auto Dispense · Unilever collaboration "}<time dateTime={"2024-07-22"} title={"Collaboration announcement date"}>{"(July 2024)"}</time></p>
</header>
<figure className={"packshots pair"}><a href={"https://pricespy.co.uk/product.php?p=14820666"} title={"Photo source"}><img src={"/images/home-care-2030/72b96fd8815f0273.jpeg"} alt={"Samsung Bespoke AI front-load washer with Auto Dispense"} width={"348"} height={"480"} loading={"lazy"} decoding={"async"} /></a><a href={"https://www.persil.com/uk/laundry/detergent/wonder-wash.html"} title={"Photo source"}><img src={"/images/home-care-2030/eee6217dca8dc549.jpeg"} alt={"Persil Wonder Wash short-cycle detergents"} width={"568"} height={"480"} loading={"lazy"} decoding={"async"} /></a><figcaption>{"Samsung Bespoke AI washer and Persil Wonder Wash, which Unilever tested for short cycles on Samsung washers."}</figcaption></figure>
<div className={"card-body"}>
<p>{"Samsung meters liquid detergent from a reservoir. Unilever supplied product data for Samsung’s "}<strong><u>{"barcode-based dose guidance"}</u></strong>{"."}</p>
<p className={"takeaway"}><strong>{"Key takeaway"}</strong>{"Auto-dose removes a decision from every load. The benefit depends on consistent delivery between refills."}</p>
<div className={"sources"}><a href={"https://www.samsung.com/uk/support/home-appliances/how-do-i-use-the-detergent-drawer-compartments-in-my-washing-machine/"}>{"Samsung Auto Dispense ↗"}</a><a href={"https://www.unilever.com/news/news-search/2024/unilever-partners-with-samsung-to-explore-the-future-of-laundry/"}>{"Unilever collaboration ↗"}</a></div>
</div>
</motion.section>
</div>
</section>
<section className={"section evidence"} aria-labelledby={"evidence-title"}>
<h2 id={"evidence-title"}>{"What recent research adds to the three briefs"}</h2>
<p className={"evidence-intro"}>{"Three patent applications show approaches worth tracking. Three studies suggest how to measure the result. The patent examples are technology references, with commercial claims linked on the product cards above."}</p>
<div className="brief-picker" role="group" aria-label="Research topic">
  {['Laundry rinse','Sink pre-rinse','Detergent measuring'].map((name,i) =>
    <button type="button" key={name} aria-pressed={brief===i} onClick={()=>setBrief(i)}>{name}</button>)}
</div>
<div className="evidence-grid">
<section className="evidence-card" hidden={brief !== 0}>
<h3>{"Laundry rinse"}</h3>
<div className={"evidence-entry"}>
<p className={"label"}>{"Patent application · June 2025"}</p>
<p><strong><u>{"Low-foam, easy-rinse detergent."}</u></strong>{" Funing Yuebai describes a laundry detergent that blends several defoamers to help foam collapse."}</p>
<div className={"patent-ref"}><a href={"https://patents.google.com/patent/CN120137735A/en"}>{"CN120137735A ↗"}</a><span className={"assignee-mark"} title={"Funing Yuebai New Materials Technology Co., Ltd."}><span className={"assignee-name"}>{"Funing Yuebai"}</span></span></div>
</div>
<div className={"evidence-entry"}>
<p className={"label"}>{"Research paper · October 2025"}</p>
<p><strong><u>{"Test loads change with use."}</u></strong>{" A study found that the age of standard laundry loads can affect measured washing-machine performance."}</p>
<a href={"https://doi.org/10.1038/s41598-025-22047-6"}>{"Scientific Reports ↗"}</a>
</div>
</section>
<section className="evidence-card" hidden={brief !== 1}>
<h3>{"Sink pre-rinse"}</h3>
<div className={"evidence-entry"}>
<p className={"label"}>{"Patent application · December 2025"}</p>
<p><strong><u>{"Spray-on dish cleaning."}</u></strong>{" P&G describes a dishware spray that can make scrubbing optional for light soils. Its disclosed method still ends with a rinse."}</p>
<div className={"patent-ref"}><a href={"https://patents.google.com/patent/US20250388833A1/en"}>{"US20250388833A1 ↗"}</a><span className={"assignee-mark"} title={"Procter & Gamble"}><img src={"/images/home-care-2030/379767e48bd39224.png"} alt={"P&G"} width={"180"} height={"180"} /></span></div>
</div>
<div className={"evidence-entry"}>
<p className={"label"}>{"Research paper · May 2026"}</p>
<p><strong><u>{"Detecting food left after a cycle."}</u></strong>{" Researchers used fluorescence imaging to classify oatmeal residue on bowls and quantify how much soil remained."}</p>
<a href={"https://doi.org/10.1016/j.foodres.2026.118853"}>{"Food Research International ↗"}</a>
</div>
</section>
<section className="evidence-card" hidden={brief !== 2}>
<h3>{"Detergent measuring"}</h3>
<div className={"evidence-entry"}>
<p className={"label"}>{"Patent application · September 2025"}</p>
<p><strong><u>{"Dispensing that adapts to concentration."}</u></strong>{" Samsung describes a washer that detects changes in detergent concentration and adjusts the quantity it supplies."}</p>
<div className={"patent-ref"}><a href={"https://patents.google.com/patent/US20250283262A1/en"}>{"US20250283262A1 ↗"}</a><span className={"assignee-mark"} title={"Samsung Electronics"}><img src={"/images/home-care-2030/380f26305aa43c89.png"} alt={"Samsung"} width={"260"} height={"42"} /></span></div>
</div>
<div className={"evidence-entry"}>
<p className={"label"}>{"Research paper · July 2025"}</p>
<p><strong><u>{"The measuring aid changes the dose."}</u></strong> In a <Count value={97}/>-person lab study, participants dosed <strong><Count value={16}/>% more</strong> on average with the larger measuring aid.</p>
<a href={"https://doi.org/10.1515/tsd-2025-2678"}>{"Tenside Surfactants Detergents ↗"}</a>
</div>
</section>
</div>
<aside className={"evidence-core"} aria-labelledby={"core-message-title"}>
<p className={"label"}>{"Core message for R&D"}</p>
<h3 id={"core-message-title"}>{"A step is only gone if consumers never need to add it back"}</h3>
<div className={"core-points"}>
<section aria-labelledby={"core-patents"}>
<h4 id={"core-patents"}>{"A. What the patents propose"}</h4>
<ol>
<li><strong>{"Control laundry foam"}</strong>{" with a low-foam, easy-rinse formula."}</li>
<li><strong>{"Loosen food residue"}</strong>{" with a spray-on dish cleaner."}</li>
<li><strong>{"Adjust the detergent dose"}</strong>{" when the concentration changes."}</li>
</ol>
</section>
<section aria-labelledby={"core-studies"}>
<h4 id={"core-studies"}>{"B. What the studies show"}</h4>
<ol>
<li><strong>{"Test-load age matters."}</strong>{" As a standard load ages, measured washing performance can change."}</li>
<li><strong>{"Food can remain after a cycle."}</strong>{" Check for residue on the dishes after one wash."}</li>
<li><strong>{"Measuring aids change the dose."}</strong>{" In one study, participants used 16% more detergent on average with the larger aid."}</li>
</ol>
</section>
</div>
<p><strong className={"scale-lead"}><u>{"Before scaling, prove three outcomes"}</u></strong>{"Clean laundry with acceptable residue after zero rinses, clean dishes in one cycle without a sink rinse, and the intended dose from the first load to the last before a refill."}</p>
</aside>
</section>
<section className={"closing"} aria-labelledby={"question"}>
<h2 id={"question"}>{"Which cleaning step would you eliminate by 2030, and what would your team have to prove before consumers could confidently skip it?"}</h2>
</section>
</article>
</main>
<footer className={"footer"}>
<img className={"logo"} src={"/images/home-care-2030/c0bcf36234174a17.png"} width={"460"} height={"200"} alt={"Minnerva Innov"} />
<figure className={"footer-qr"}>
<div className={"footer-qr-image"}><img src={"/images/home-care-2030/7e4e183c461d29b0.webp"} alt={"Minnerva WhatsApp QR code"} width={"402"} height={"357"} /></div>
<figcaption>{"Scan to chat on WhatsApp"}</figcaption>
</figure>
<section className={"footer-contact"} aria-labelledby={"contact-heading"}>
<h2 id={"contact-heading"}>{"Get in touch"}</h2>
<a href={"mailto:storm@minervainnov.com"}>{"storm@minervainnov.com"}</a>
<a href={"tel:+918320262013"}>{"+91 8320 262 013"}</a>
<address>{"D2-1501, The Meadows, Adani Shantigram"}<br />{"Near Adani Corporate House"}<br />{"Ahmedabad, 382 421, India"}</address>
</section>
</footer>
</div>

    </div>, root
  )}</div>;
}
