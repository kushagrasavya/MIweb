import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import reportStyles from "./scalpCareReportStyles";
import scalpCareMotion from "./scalpCareMotion";
import "./ScalpCareReport.css";

function ReportContent() {
  const root = useRef(null);
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Emerging Scalp-Care Technologies | Minnerva Innov";
    const report = root.current;
    const cleanupMotion = scalpCareMotion(report);
    const navigate = event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const target = report.querySelector(link.hash) || (link.hash === "#top" ? report : null);
      if (!target) return;
      event.preventDefault();
      history.replaceState(null, "", link.hash);
      window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - 88), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      if (link.classList.contains("skip")) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    };
    window.scrollTo({ top: 0, behavior: "instant" });
    report.addEventListener("click", navigate);
    return () => { cleanupMotion(); document.title = previousTitle; report.removeEventListener("click", navigate); };
  }, []);
  return <div id="top" ref={root} className="scalp-care-report" data-testid="scalp-care-report"><style>{reportStyles}</style>

<a className="skip" href="#signals">Skip to the technologies</a>
<header className="masthead"><div className="wrap">
<a href="#top" aria-label="Minnerva Innov, back to top"><img className="wordmark" src="/images/scalp-care/asset-01.png" alt="Minnerva Innov" /></a>
<nav aria-label="Page navigation"><a href="#signals">Scalp-Care Technologies</a><a href="#priorities">Key takeaways</a></nav>
</div></header>
<main className="wrap">
<section className="hero" aria-labelledby="title">
<div className="hero-text">
<h1 id="title">Emerging <em>scalp-care</em> technologies</h1>
<p className="lead">What are competitors trying to protect before the benefits reach the shelf?</p>
<a className="primary" href="#signals">Explore the six technologies ↓</a>
</div>
<figure className="hero-art">
<svg viewBox="0 0 630 500" role="img" aria-label="Illustration of scalp surface, hair follicles and an animated scan line">
<defs>
  <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#81a89d" opacity=".15"></path></pattern>
  <linearGradient id="tissue" x2=".12" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#489981"></stop><stop offset=".22" stopColor="#28564b"></stop><stop offset="1" stopColor="#122427"></stop></linearGradient>
  <linearGradient id="hair" x2="1" y2=".82"><stop stopColor="#ecffde"></stop><stop offset=".47" stopColor="#8cd3ad"></stop><stop offset="1" stopColor="#2c6659"></stop></linearGradient>
  <radialGradient id="target-glow"><stop stopColor="#e1ff65" stopOpacity=".2"></stop><stop offset="1" stopColor="#e1ff65" stopOpacity="0"></stop></radialGradient>
  <linearGradient id="beam"><stop stopColor="#cdfc8f" stopOpacity="0"></stop><stop offset=".49" stopColor="#cdfc8f" stopOpacity=".9"></stop><stop offset="1" stopColor="#cdfc8f" stopOpacity="0"></stop></linearGradient>
  <clipPath id="diagram-bounds"><rect x="40" y="37" width="550" height="425" rx="16"></rect></clipPath>
</defs>
<g clipPath="url(#diagram-bounds)">
<rect x="40" y="37" width="550" height="425" fill="url(#grid)"></rect>
<path d="M39 265c95-39 152 16 238-8s176-18 313-4v204H39z" fill="url(#tissue)" stroke="#75d6b3" strokeWidth="2"></path>
<path d="M40 283c79-29 166 11 239-10s167-17 313-3M40 422c106-27 174 23 261 4s165-43 290-15" fill="none" stroke="#7ebeab" opacity=".4"></path>
<g stroke="#457e6d" strokeWidth="1" opacity=".65" fill="none">
<path d="M41 309c43-20 74-15 132 0s86 7 116-5 84-24 129-18 114 15 173 11m-550 37c52-14 91-17 135 3s84 16 120 0 82-28 128-20 112 5 166 8m-549 36c28-11 75-18 125 3s94 20 132 4 82-36 124-21 110 5 168 5"></path>
<circle cx="92" cy="391" r="15"></circle><circle cx="519" cy="388" r="19"></circle><circle cx="306" cy="399" r="8"></circle>
</g>
<g strokeLinecap="round" fill="none">
<path d="M140 250c-13 38-21 84-15 114 10 42 33 38 45 11 6-22-2-51-1-77 1-19 7-31 14-50" stroke="#8addbd" opacity=".58" strokeWidth="2"></path>
<path d="M325 247c-16 46-25 96-17 137 6 40 30 42 46 9 11-27-3-64-1-91 1-17 8-41 13-55" stroke="#a0efc8" opacity=".75" strokeWidth="2"></path>
<path d="M482 246c-20 44-23 93-13 121 10 28 33 29 44-3s-10-66 5-116" stroke="#8addbd" opacity=".58" strokeWidth="2"></path>
<path d="M150 369c-11-67 13-118 38-173 20-44 27-82 26-109M335 383c-15-69 9-134 34-186 24-51 27-103 20-141M493 358c-13-39-4-78 17-119 25-49 31-94 27-128" stroke="url(#hair)" strokeWidth="9"></path>
<path d="M147 366c-10-67 11-115 36-170m148 182c-16-67 8-128 32-181m127 157c-11-36-3-76 15-111" stroke="#d0ffdb" opacity=".32" strokeWidth="2"></path>
</g>
<g fill="#a4ecc7">
<circle className="pulse" cx="79" cy="244" r="4"></circle><circle className="pulse" cx="119" cy="235" r="3"></circle><circle className="pulse" cx="218" cy="244" r="5"></circle><circle className="pulse" cx="267" cy="242" r="3"></circle><circle className="pulse" cx="420" cy="228" r="4"></circle><circle className="pulse" cx="452" cy="235" r="3"></circle><circle className="pulse" cx="553" cy="237" r="5"></circle>
</g>
<circle cx="350" cy="246" r="108" fill="url(#target-glow)"></circle>
<g fill="none" stroke="#e1ff65" className="pulse"><circle cx="350" cy="246" r="61" opacity=".40"></circle><circle cx="350" cy="246" r="38" opacity=".7" strokeDasharray="3 5"></circle><path d="M350 177v19m0 100v19m-69-69h19m100 0h19" opacity=".8"></path></g>
<path className="scan-line" d="M40 157h550" stroke="url(#beam)" strokeWidth="2"></path>
<g fill="#fff" fontFamily="monospace" fontSize="21" fontWeight="700" letterSpacing="1.1">
<text x="60" y="70">SCALP SURFACE</text><text x="59" y="442">HAIR FOLLICLES</text>
</g>
</g>
</svg><figcaption>Scalp cross-section</figcaption></figure>
</section>
<nav className="jump-nav" aria-label="Jump to a technology"><a href="#itch"><span className="tile-number" aria-hidden="true">01</span><span className="tile-title">Itch biomarkers</span></a><a href="#deposition"><span className="tile-number" aria-hidden="true">02</span><span className="tile-title">Active deposition</span></a><a href="#selectivity"><span className="tile-number" aria-hidden="true">03</span><span className="tile-title">Selective dandruff control</span></a><a href="#leave-on"><span className="tile-number" aria-hidden="true">04</span><span className="tile-title">Leave-on dandruff care</span></a><a href="#colour"><span className="tile-number" aria-hidden="true">05</span><span className="tile-title">Post-colour recovery</span></a><a href="#sebum"><span className="tile-number" aria-hidden="true">06</span><span className="tile-title">Device-assisted oil removal</span></a></nav>
<section id="signals" aria-labelledby="signals-title">
<div className="section-head"><h2 id="signals-title">Six patent signals to watch</h2></div>
<div className="signal-grid">
<article className="signal" id="itch" aria-labelledby="title-itch">
  <div className="signal-heading"><div className="company-mark"><img src="/images/scalp-care/asset-02.webp" alt="Henkel logo" /></div><h3 id="title-itch">Microbial test for scalp itch <span className="signal-date">(Feb 2026)</span></h3></div>
  <div className="tech"><div className="tech-copy"><div className="claim-block"><p className="label">Patent claim</p><p className="claim">A <strong className="claim-emphasis">scalp swab checks a bacterial ratio</strong> that may signal itch.</p></div><div className="proof"><p className="label">R&amp;D test</p><p>Does the ratio predict who gets itch relief?</p></div></div><figure className="product">
      <div className="product-visual henkel ">
        <img loading="lazy" decoding="async" className="pack" src="/images/scalp-care/product-03-cutout.png" alt="Bonacure Scalp Soothing Serum" />
        <img loading="lazy" decoding="async" className="logo henkel-logo" src="/images/scalp-care/asset-04.webp" alt="BC Bonacure logo" />
      </div>
      <figcaption>
        
        <h4><a className="" href="https://www.schwarzkopf-professional.com/com/en/care/bonacure/scalp-care.html" target="_blank" rel="noopener noreferrer">Bonacure Scalp Soothing Serum <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a></h4>
      </figcaption>
    </figure></div>
  <div className="links"><a className="pill-link" href="https://patents.google.com/patent/WO2026040072A1/en" target="_blank" rel="noopener noreferrer">Patent · WO2026040072A1 <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a></div>
  <details className="evidence"><summary>Evidence notes<span className="sr-only"> for Microbial test for scalp itch</span></summary><p className="evidence-extra">A scalp swab measures the ratio of <i>Cutibacterium</i> to <i>Staphylococcus</i> as a potential marker of itch.</p><div className="mechanism"><div className="mech-row"><div className="mech-step"><svg viewBox="0 0 46 42" aria-hidden="true" fill="none" stroke="#71eac4" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M12 32 36 8"></path><path d="m34 12-4-4 5-5a4 4 0 0 1 6 6l-5 5z"></path><path d="M4 34c7-3 12-3 19 0" opacity=".5"></path></svg><span>Scalp swab</span></div><div className="mech-step"><svg viewBox="0 0 46 42" aria-hidden="true" fill="none" stroke="#71eac4" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><circle cx="15" cy="16" r="6"></circle><circle cx="30" cy="15" r="4"></circle><circle cx="27" cy="29" r="6"></circle><path d="m12 14 4 4m8 12 5-3"></path><circle className="pulse" cx="10" cy="31" r="2" fill="currentColor"></circle></svg><span>Microbial profile</span></div><div className="mech-step"><svg viewBox="0 0 46 42" aria-hidden="true" fill="none" stroke="#71eac4" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M5 33h35M6 33V7m2 18 7-3 5 2 6-14 5 9 7-4"></path><circle className="pulse" cx="26" cy="10" r="3" fill="currentColor"></circle></svg><span>Itch response</span></div></div></div><p className="evidence-extra">Leave-on serum for dry, sensitive scalps.</p><ul className="source-list"><li><a className="" href="https://patents.google.com/patent/WO2026040072A1/en" target="_blank" rel="noopener noreferrer">Patent · WO2026040072A1 <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>Published application. Claims cover microbial comparison, a test kit and approaches to addressing itch.</p></li><li><a className="" href="https://pubmed.ncbi.nlm.nih.gov/39846105/" target="_blank" rel="noopener noreferrer">Peer-reviewed · Li et al., 2025 <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>Same research collaboration. Itchy and reference scalps had different microbial profiles. The association supports biomarker exploration.</p></li><li><a className="" href="https://www.schwarzkopf-professional.com/com/en/care/bonacure/scalp-care.html" target="_blank" rel="noopener noreferrer">Brand source · Bonacure Scalp Soothing Serum <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>Commercial benchmark or publicly shown technology. Product imagery is shown for reference.</p></li></ul><p className="gap"><b>Evidence gap.</b> Validate whether the marker predicts itch relief in a separate population, including people with itch but minimal visible flakes.</p></details>
</article>
<article className="signal" id="deposition" aria-labelledby="title-deposition">
  <div className="signal-heading"><div className="company-mark pg-company"><img src="/images/scalp-care/asset-05.svg" alt="Procter & Gamble logo" /></div><h3 id="title-deposition">Higher active deposition after rinsing <span className="signal-date">(Jan 2026)</span></h3></div>
  <div className="tech"><div className="tech-copy"><div className="claim-block"><p className="label">Patent claim</p><p className="claim">The compact <strong className="claim-emphasis">shampoo claims <strong>1.2–2×</strong> the active deposition efficiency</strong> of its liquid control.</p></div><div className="proof"><p className="label">R&amp;D test</p><p>How much active stays on the scalp after rinsing?</p></div></div><figure className="product">
      <div className="product-visual pg ">
        <img loading="lazy" decoding="async" className="pack" src="/images/scalp-care/product-06-cutout.png" alt="Head & Shoulders BARE Pure Clean" />
        <img loading="lazy" decoding="async" className="logo pg-logo" src="/images/scalp-care/asset-07.webp" alt="Head & Shoulders logo" />
      </div>
      <figcaption>
        <p className="label">India</p>
        <h4><a className="" href="https://www.headandshoulders.co.in/en-in/dandruff-shampoo/dandruff-shampoobare-pure-clean-anti-dandruff-shampoo" target="_blank" rel="noopener noreferrer">Head &amp; Shoulders BARE Pure Clean <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a></h4>
      </figcaption>
    </figure></div>
  <div className="links"><a className="pill-link" href="https://patents.google.com/patent/US20260000591A1/en" target="_blank" rel="noopener noreferrer">Patent · US20260000591A1 <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a></div>
  <details className="evidence"><summary>Evidence notes<span className="sr-only"> for Higher active deposition after rinsing</span></summary><p className="evidence-extra">A compact sulfate-free shampoo claims <strong>1.2–2×</strong> active deposition efficiency versus the patent’s liquid control.</p><div className="mechanism"><div className="mech-row"><div className="mech-step"><svg viewBox="0 0 46 42" aria-hidden="true" fill="none" stroke="#71eac4" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M23 5c-3 5-10 13-10 19a10 10 0 0 0 20 0c0-6-7-14-10-19z"></path><path d="M18 25c0 4 2 6 5 7"></path></svg><span>Compact dose</span></div><div className="mech-step"><svg viewBox="0 0 46 42" aria-hidden="true" fill="none" stroke="#71eac4" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10h30M8 17h18m-10 7v6m9-9v11m9-12v7"></path><circle className="flowdot" cx="25" cy="12" r="2" fill="currentColor"></circle></svg><span>Rinse</span></div><div className="mech-step"><svg viewBox="0 0 46 42" aria-hidden="true" fill="none" stroke="#71eac4" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M4 25q9-5 19 0t18 0M4 31q9-5 19 0t18 0"></path><circle className="pulse" cx="12" cy="16" r="3" fill="currentColor"></circle><circle className="pulse" cx="22" cy="13" r="3" fill="currentColor"></circle><circle className="pulse" cx="34" cy="17" r="3" fill="currentColor"></circle></svg><span>Retained active</span></div></div></div><p className="evidence-extra">Sulfate-free piroctone olamine shampoo.</p><ul className="source-list"><li><a className="" href="https://patents.google.com/patent/US20260000591A1/en" target="_blank" rel="noopener noreferrer">Patent · US20260000591A1 <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>Claim 1 specifies the deposition-efficiency comparison against a liquid control. This figure quantifies delivery.</p></li><li><a className="" href="https://pubmed.ncbi.nlm.nih.gov/36573829/" target="_blank" rel="noopener noreferrer">Peer-reviewed · Piroctone olamine retention <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>Published research links improved piroctone olamine retention to better anti-dandruff performance in the formulations studied.</p></li><li><a className="" href="https://www.headandshoulders.co.in/en-in/dandruff-shampoo/dandruff-shampoobare-pure-clean-anti-dandruff-shampoo" target="_blank" rel="noopener noreferrer">Brand source · Head &amp; Shoulders BARE Pure Clean <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>Commercial benchmark or publicly shown technology. Product imagery is shown for reference.</p></li></ul><p className="gap"><b>Evidence gap.</b> Compare at a realistic dose against a current market benchmark and test whether the deposition gain translates into longer flake control.</p></details>
</article>
<article className="signal" id="selectivity" aria-labelledby="title-selectivity">
  <div className="signal-heading"><div className="company-mark"><img src="/images/scalp-care/asset-08.webp" alt="L’Oréal Groupe logo" /></div><h3 id="title-selectivity">Selective targeting of dandruff yeast <span className="signal-date">(Sep 2026)</span></h3></div>
  <div className="tech"><div className="tech-copy"><div className="claim-block"><p className="label">Patent claim</p><p className="claim">In lab tests, <strong className="claim-emphasis">short-chain fatty acids inhibited dandruff yeast</strong> while sparing some scalp bacteria.</p></div><div className="proof"><p className="label">R&amp;D test</p><p>Can it reduce visible flakes while sparing those bacteria?</p></div></div><figure className="product">
      <div className="product-visual kera ">
        <img loading="lazy" decoding="async" className="pack" src="/images/scalp-care/product-09-cutout.png" alt="Kérastase Symbiose Night Serum" />
        <img loading="lazy" decoding="async" className="logo kera-logo" src="/images/scalp-care/asset-10.svg" alt="Kérastase logo" />
      </div>
      <figcaption>
        
        <h4><a className="" href="https://www.kerastase.com/products/symbiose/serum" target="_blank" rel="noopener noreferrer">Kérastase Symbiose Night Serum <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a></h4>
      </figcaption>
    </figure></div>
  <div className="links"><a className="pill-link" href="https://patents.google.com/patent/JP2026143596A/en" target="_blank" rel="noopener noreferrer">Patent · JP2026143596A <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a></div>
  <details className="evidence"><summary>Evidence notes<span className="sr-only"> for Selective targeting of dandruff yeast</span></summary><p className="evidence-extra">In patent lab tests, selected short-chain fatty acids inhibited <i>Malassezia restricta</i> while sparing certain resident bacteria.</p><div className="mechanism"><div className="mech-row"><div className="mech-step"><svg viewBox="0 0 46 42" aria-hidden="true" fill="none" stroke="#71eac4" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><circle cx="23" cy="21" r="13"></circle><circle cx="23" cy="21" r="5"></circle><path d="M23 4v5m0 24v5M6 21h5m24 0h5"></path></svg><span>Target yeast</span></div><div className="mech-step"><svg viewBox="0 0 46 42" aria-hidden="true" fill="none" stroke="#71eac4" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="m23 6 12 5v9c0 9-6 13-12 16-6-3-12-7-12-16v-9z"></path><path d="m17 21 4 5 8-10"></path></svg><span>Selected commensals</span></div></div></div><p className="evidence-extra">Overnight serum with piroctone olamine, salicylic acid and Bifida ferment lysate.</p><ul className="source-list"><li><a className="" href="https://patents.google.com/patent/JP2026143596A/en" target="_blank" rel="noopener noreferrer">Patent · JP2026143596A <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>Japanese application from an earlier priority family. Selectivity was reported in laboratory tests on selected organisms.</p></li><li><a className="" href="https://pubmed.ncbi.nlm.nih.gov/30338244/" target="_blank" rel="noopener noreferrer">Peer-reviewed · Saxena et al., 2018 <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>Indian scalp cohort links differences in microbial communities with dandruff status and provides context for measuring commensals.</p></li><li><a className="" href="https://pubmed.ncbi.nlm.nih.gov/38196163/" target="_blank" rel="noopener noreferrer">Peer-reviewed · Hu et al., 2024 <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>A controlled piroctone olamine shampoo study linked changes in the microbiome to improved adherent flaking scores. It provides an endpoint benchmark for future trials.</p></li><li><a className="" href="https://patents.google.com/patent/FR3124077B1/en" target="_blank" rel="noopener noreferrer">Related French grant · FR3124077B1 <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>Related French grant, May 2025, with L’Oréal, National University of Singapore and Nanyang Technological University listed on the record.</p></li><li><a className="" href="https://www.kerastase.com/products/symbiose/serum" target="_blank" rel="noopener noreferrer">Brand source · Kérastase Symbiose Night Serum <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>Commercial benchmark or publicly shown technology. Product imagery is shown for reference.</p></li><li><a className="" href="https://www.daugoicaocap.vn/serum-kerastase-symbiose" target="_blank" rel="noopener noreferrer">Pack image · retailer <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>Pack image source. Ingredient and product positioning are taken from Kérastase.</p></li></ul><p className="gap"><b>Evidence gap.</b> Test the short-chain fatty acid system in people against an established active and predefine which resident microbes should be preserved.</p></details>
</article>
<article className="signal" id="leave-on" aria-labelledby="title-leave-on">
  <div className="signal-heading"><div className="company-mark reverse"><img src="/images/scalp-care/asset-11.svg" alt="Unilever logo" /></div><h3 id="title-leave-on">Leave-on glycine–magnesium dandruff care <span className="signal-date">(Jul 2026)</span></h3></div>
  <div className="tech"><div className="tech-copy"><div className="claim-block"><p className="label">Patent claim</p><p className="claim">A proposed <strong className="claim-emphasis">leave-on pairs glycine with magnesium salts</strong> to target dandruff yeast.</p></div><div className="proof"><p className="label">R&amp;D test</p><p>How long do flakes stay away, and does it leave residue?</p></div></div><figure className="product">
      <div className="product-visual clear landscape">
        <img loading="lazy" decoding="async" className="pack" src="/images/scalp-care/product-12-cutout.png" alt="Clear ScalpCeuticals Pro" />
        <img loading="lazy" decoding="async" className="logo clear-logo" src="/images/scalp-care/asset-11.svg" alt="Unilever logo" />
      </div>
      <figcaption>
        <p className="label">China</p>
        <h4><a className="" href="https://www.unilever.com/news/news-search/2025/the-skinification-of-scalp-care-unilevers-expertise-delivers-on-demand/" target="_blank" rel="noopener noreferrer">Clear ScalpCeuticals Pro <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a></h4>
      </figcaption>
    </figure></div>
  <div className="links"><a className="pill-link" href="https://patents.google.com/patent/EP4773932A1/en" target="_blank" rel="noopener noreferrer">Patent · EP4773932A1 <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a></div>
  <details className="evidence"><summary>Evidence notes<span className="sr-only"> for Leave-on glycine–magnesium dandruff care</span></summary><p className="evidence-extra">A glycine–magnesium salt system targets selected <i>Malassezia</i> species. The filing favours a leave-on format.</p><div className="mechanism"><div className="mech-row"><div className="mech-step"><svg viewBox="0 0 46 42" aria-hidden="true" fill="none" stroke="#71eac4" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M23 5c-3 5-10 13-10 19a10 10 0 0 0 20 0c0-6-7-14-10-19z"></path><path d="M18 25c0 4 2 6 5 7"></path></svg><span>Leave-on dose</span></div><div className="mech-step"><svg viewBox="0 0 46 42" aria-hidden="true" fill="none" stroke="#71eac4" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><circle cx="23" cy="21" r="14"></circle><path d="M23 12v10l8 4m-8-23v4"></path></svg><span>Between washes</span></div></div></div><p className="evidence-extra">Premium anti-dandruff range launched in China.</p><ul className="source-list"><li><a className="" href="https://patents.google.com/patent/EP4773932A1/en" target="_blank" rel="noopener noreferrer">Patent · EP4773932A1 <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>Claim 1 defines glycine, magnesium salt, their molar ratio and a serine limit. Claim 8 covers rinse-off or leave-on formats. WIPO publication WO2025051515A1 appeared in 2025.</p></li><li><a className="" href="https://pubmed.ncbi.nlm.nih.gov/42521217/" target="_blank" rel="noopener noreferrer">Peer-reviewed · Markos et al., 2026 <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>A 28-day piroctone olamine shampoo study in oily dandruff. It provides a clinical comparator for flaking and microbiome measurements. Evidence for the glycine–magnesium system in this scan comes from the patent.</p></li><li><a className="" href="https://www.unilever.com/news/news-search/2025/the-skinification-of-scalp-care-unilevers-expertise-delivers-on-demand/" target="_blank" rel="noopener noreferrer">Brand source · Clear ScalpCeuticals Pro <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>Commercial benchmark or publicly shown technology. Product imagery is shown for reference.</p></li></ul><p className="gap"><b>Evidence gap.</b> Measure the incremental benefit of adding the leave-on versus using an anti-dandruff shampoo alone. Track residue and adherence alongside efficacy.</p></details>
</article>
<article className="signal" id="colour" aria-labelledby="title-colour">
  <div className="signal-heading"><div className="company-mark reverse"><img src="/images/scalp-care/asset-13.webp" alt="Wella Company logo" /></div><h3 id="title-colour">Scalp microbiome recovery after colouring <span className="signal-date">(Nov 2025)</span></h3></div>
  <div className="tech"><div className="tech-copy"><div className="claim-block"><p className="label">Patent claim</p><p className="claim">A pre-colour primer claims <strong className="claim-emphasis">scalp microbiome recovery within five days</strong>.</p></div><div className="proof"><p className="label">R&amp;D test</p><p>Track scalp comfort and microbial recovery after colouring.</p></div></div><figure className="product">
      <div className="product-visual wella ">
        <img loading="lazy" decoding="async" className="pack" src="/images/scalp-care/product-14-cutout.png" alt="Wella Marula Oil Blend Scalp Primer" />
        <img loading="lazy" decoding="async" className="logo wella-logo" src="/images/scalp-care/asset-13.webp" alt="Wella Professionals logo" />
      </div>
      <figcaption>
        
        <h4><a className="" href="https://uk.wella.professionalstore.com/product/marula-oil-blend-scalp-primer-150ml/000000099350094581" target="_blank" rel="noopener noreferrer">Wella Marula Oil Blend Scalp Primer <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a></h4>
      </figcaption>
    </figure></div>
  <div className="links"><a className="pill-link" href="https://patents.google.com/patent/EP4649939A1/en" target="_blank" rel="noopener noreferrer">Patent · EP4649939A1 <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a></div>
  <details className="evidence"><summary>Evidence notes<span className="sr-only"> for Scalp microbiome recovery after colouring</span></summary><p className="evidence-extra">An oil-and-wax primer is claimed to support scalp microbiome recovery. A dependent claim specifies recovery within five days.</p><div className="mechanism"><div className="mech-row"><div className="mech-step"><svg viewBox="0 0 46 42" aria-hidden="true" fill="none" stroke="#71eac4" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="m23 6 12 5v9c0 9-6 13-12 16-6-3-12-7-12-16v-9z"></path><path d="m17 21 4 5 8-10"></path></svg><span>Pre-colour primer</span></div><div className="mech-step"><svg viewBox="0 0 46 42" aria-hidden="true" fill="none" stroke="#71eac4" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="m8 10 6-5 18 21-6 5zM26 31l5 6 6-5-5-6M13 12l3-3m0 7 3-3m0 7 3-3"></path></svg><span>Colour service</span></div><div className="mech-step"><svg viewBox="0 0 46 42" aria-hidden="true" fill="none" stroke="#71eac4" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><circle cx="15" cy="16" r="6"></circle><circle cx="30" cy="15" r="4"></circle><circle cx="27" cy="29" r="6"></circle><path d="m12 14 4 4m8 12 5-3"></path><circle className="pulse" cx="10" cy="31" r="2" fill="currentColor"></circle></svg><span>Recovery</span></div></div></div><p className="evidence-extra">Pre-colour primer positioned for immediate scalp comfort.</p><ul className="source-list"><li><a className="" href="https://patents.google.com/patent/EP4649939A1/en" target="_blank" rel="noopener noreferrer">Patent · EP4649939A1 <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>Describes a pre-colour oil-and-wax composition and reports microbial abundance before and after dyeing. Recovery within five days is specified in claim 2.</p></li><li><a className="" href="https://pubmed.ncbi.nlm.nih.gov/37664975/" target="_blank" rel="noopener noreferrer">Peer-reviewed · Jacksch et al., 2024 <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>Scalp microbiome methods and response to shampoo formulations. Direct evidence for post-colour recovery in this scan comes from the Wella application.</p></li><li><a className="" href="https://uk.wella.professionalstore.com/product/marula-oil-blend-scalp-primer-150ml/000000099350094581" target="_blank" rel="noopener noreferrer">Brand source · Wella Marula Oil Blend Scalp Primer <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>Commercial benchmark or publicly shown technology. Product imagery is shown for reference.</p></li></ul><p className="gap"><b>Evidence gap.</b> Use a controlled salon study to link microbial recovery to how the scalp feels after colour or lightening.</p></details>
</article>
<article className="signal" id="sebum" aria-labelledby="title-sebum">
  <div className="signal-heading"><div className="company-mark"><img src="/images/scalp-care/asset-08.webp" alt="L’Oréal Groupe logo" /></div><h3 id="title-sebum">Device-assisted scalp sebum removal <span className="signal-date">(Jul 2026)</span></h3></div>
  <div className="tech"><div className="tech-copy"><div className="claim-block"><p className="label">Patent claim</p><p className="claim">A <strong className="claim-emphasis">device uses formula, energy and suction</strong> to remove scalp oil.</p></div><div className="proof"><p className="label">R&amp;D test</p><p>Do roots stay fresh longer than with a clarifying shampoo?</p></div></div><figure className="product">
      <div className="product-visual spa ">
        <img loading="lazy" decoding="async" className="pack" src="/images/scalp-care/product-15-cutout.png" alt="Kérastase K-SPA" />
        <img loading="lazy" decoding="async" className="logo kera-logo" src="/images/scalp-care/asset-10.svg" alt="Kérastase logo" />
      </div>
      <figcaption>
        <p className="label">Salon demo</p>
        <h4><a className="" href="https://www.loreal.com/en/articles/science-and-technology/kspa/" target="_blank" rel="noopener noreferrer">Kérastase K-SPA <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a></h4>
      </figcaption>
    </figure></div>
  <div className="links"><a className="pill-link" href="https://patents.google.com/patent/US12672708B2/en" target="_blank" rel="noopener noreferrer">Patent · US12672708B2 <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a></div>
  <details className="evidence"><summary>Evidence notes<span className="sr-only"> for Device-assisted scalp sebum removal</span></summary><p className="evidence-extra">A patented device combines formula delivery, energy treatment and suction to collect scalp sebum.</p><div className="mechanism"><div className="mech-row"><div className="mech-step"><svg viewBox="0 0 46 42" aria-hidden="true" fill="none" stroke="#71eac4" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M23 5c-3 5-10 13-10 19a10 10 0 0 0 20 0c0-6-7-14-10-19z"></path><path d="M18 25c0 4 2 6 5 7"></path></svg><span>Apply formula</span></div><div className="mech-step"><svg viewBox="0 0 46 42" aria-hidden="true" fill="none" stroke="#71eac4" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9h33l-8 10h-7v16h-5V19h-5z"></path><path d="m10 29 4-5m20 6-4-6"></path><circle className="flowdot" cx="22" cy="3" r="2" fill="currentColor"></circle></svg><span>Energy + suction</span></div><div className="mech-step"><svg viewBox="0 0 46 42" aria-hidden="true" fill="none" stroke="#71eac4" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M17 5h12v6l4 6v15c0 3-2 4-4 4H17c-2 0-4-1-4-4V17l4-6zM15 24h16M17 11h12"></path></svg><span>Collect sebum</span></div></div></div><p className="evidence-extra">VivaTech 2026 showcase for salon scalp imaging and cleansing.</p><ul className="source-list"><li><a className="" href="https://patents.google.com/patent/US12672708B2/en" target="_blank" rel="noopener noreferrer">Patent · US12672708B2 <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>US grant for sebum reduction and removal hardware. The claims describe delivery, energy, suction and extraction components.</p></li><li><a className="" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7379596/" target="_blank" rel="noopener noreferrer">Peer-reviewed · Sebuprint regreasing study <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>In vivo method tracks how sebum spreads along hair. Useful for designing a comparison around the return of greasy roots.</p></li><li><a className="" href="https://www.loreal.com/en/articles/science-and-technology/kspa/" target="_blank" rel="noopener noreferrer">Brand source · Kérastase K-SPA <svg className="external-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></a><p>Commercial benchmark or publicly shown technology. Product imagery is shown for reference.</p></li></ul><p className="gap"><b>Evidence gap.</b> Determine whether device-assisted cleansing delays re-greasing enough to justify a salon step. The showcase materials leave the link to the patented device unconfirmed.</p></details>
</article></div>
</section>
<section id="priorities" aria-labelledby="decision-title">
  <div className="decision">
    <h2 id="decision-title">Key takeaways</h2>
    <div className="priority-grid">
      <article className="priority"><h3>Microbes serve two roles</h3><ol><li>Henkel explores a <span className="takeaway-underline">bacterial marker for itch</span>.</li><li>L’Oréal targets <span className="takeaway-underline">dandruff yeast while aiming to spare some resident bacteria</span>.</li></ol></article>
      <article className="priority"><h3>Active delivery takes two forms</h3><ol><li>P&amp;G seeks to <span className="takeaway-underline">leave more active on the scalp after rinsing</span>.</li><li>Unilever proposes <span className="takeaway-underline">a leave-on glycine–magnesium formula</span>.</li></ol></article>
      <article className="priority"><h3>Scalp care extends beyond washing</h3><ol><li>Wella targets <span className="takeaway-underline">microbiome recovery after colouring</span>.</li><li>L’Oréal’s patented device <span className="takeaway-underline">uses suction to collect scalp oil</span>.</li></ol></article>
    </div>
    <p className="scan-note">Selected public patent documents, research and product materials reviewed through 8 December 2026. Market examples serve as benchmarks. Patent claim scope and product correspondence are identified where supported by the cited material.</p>
  </div>
</section>
</main>
<footer className="footer wrap" aria-labelledby="contact-title">
  <div className="footer-brand">
    <a href="https://minervainnov.com/" aria-label="Minnerva Innov website"><img src="/images/scalp-care/asset-01.png" alt="Minnerva Innov" /></a>
  </div>
  <div className="footer-contact">
    <h2 id="contact-title">Get in touch</h2>
    <address>D2-1501, The Meadows, Adani Shantigram<br />Near Adani Corporate House<br />Ahmedabad, Gujarat 382 421, India</address>
    <a href="mailto:storm@minervainnov.com">storm@minervainnov.com</a>
    <a href="tel:+918320262013">+91 8320 262 013</a>
  </div>
  <a className="footer-qr" href="https://wa.me/qr/SNTAFJJF4JKBN1?s=t" target="_blank" rel="noopener noreferrer">
    <img src="/images/scalp-care/asset-16.png" alt="Minnerva Innov WhatsApp QR code" width="136" height="134" />
    <span>Scan to chat on WhatsApp</span>
  </a>
  <a className="footer-top" href="#top">Back to top ↑</a>
</footer>

  </div>;
}
export default function ScalpCareReport() {
  const host = useRef(null);
  const [container, setContainer] = useState(null);
  useLayoutEffect(() => { setContainer(host.current.shadowRoot || host.current.attachShadow({ mode: "open" })); }, []);
  return <div ref={host} className="scalp-care-report-host">{container && createPortal(<ReportContent />, container)}</div>;
}
