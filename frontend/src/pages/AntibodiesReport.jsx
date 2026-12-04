import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import reportStyles from "./antibodiesReportStyles";
import "./AntibodiesReport.css";

const fontUrl = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap";
function ReportContent() {
  const root = useRef(null);
  useEffect(() => {
    const oldTitle = document.title;
    document.title = "Next-Generation Antibodies · Part 1 of 3 · December 2026 · Minnerva Innov";
    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href = fontUrl;
    document.head.append(fontLink);
    const report = root.current;
    const navigate = event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const target = report.querySelector(link.hash);
      if (!target) return;
      event.preventDefault();
      history.replaceState(null, "", link.hash);
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 70, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    };
    window.scrollTo({ top: 0, behavior: "instant" });
    report.addEventListener("click", navigate);
    return () => { document.title = oldTitle; fontLink.remove(); report.removeEventListener("click", navigate); };
  }, []);
  return <div ref={root} className="antibodies-report" data-testid="antibodies-report"><style>{reportStyles}</style>
<svg width="0" height="0" style={{"position": "absolute"}} aria-hidden="true"><defs>
<linearGradient id="gA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2DE1C2"></stop><stop offset="1" stopColor="#0E9F8A"></stop></linearGradient>
<linearGradient id="gB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FF8A5C"></stop><stop offset="1" stopColor="#F0442A"></stop></linearGradient>
<linearGradient id="gC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#A99BFF"></stop><stop offset="1" stopColor="#6A55F5"></stop></linearGradient>
<linearGradient id="gF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3B4A78"></stop><stop offset="1" stopColor="#1D2850"></stop></linearGradient>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" result="b"></feGaussianBlur><feMerge><feMergeNode in="b"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge></filter>
<g id="arm"><rect x="-26" y="-118" width="52" height="58" rx="16"></rect><rect x="-26" y="-56" width="52" height="56" rx="16" opacity=".78"></rect></g>
<g id="fc"><rect x="-56" y="0" width="52" height="56" rx="16" fill="url(#gF)"></rect><rect x="4" y="0" width="52" height="56" rx="16" fill="url(#gF)" opacity=".85"></rect>
<rect x="-56" y="62" width="52" height="56" rx="16" fill="url(#gF)"></rect><rect x="4" y="62" width="52" height="56" rx="16" fill="url(#gF)" opacity=".85"></rect>
<circle cx="0" cy="90" r="7" fill="#FFC857"></circle></g>
<g id="ab"><use href="#fc"></use><g transform="translate(-34,-6) rotate(-38)" fill="url(#gA)"><use href="#arm"></use></g><g transform="translate(34,-6) rotate(38)" fill="url(#gB)"><use href="#arm"></use></g>
<path d="M-30 -4 H30" stroke="#5B6A9A" strokeWidth="6" strokeLinecap="round"></path></g>
<g id="tri"><use href="#fc"></use><g transform="translate(-34,-6) rotate(-42)" fill="url(#gA)"><use href="#arm"></use></g><g transform="translate(34,-6) rotate(42)" fill="url(#gB)"><use href="#arm"></use></g>
<g transform="translate(0,-40)" fill="url(#gC)"><use href="#arm"></use></g><path d="M-30 -4 H30" stroke="#5B6A9A" strokeWidth="6" strokeLinecap="round"></path></g>
</defs></svg>
<nav className="top"><div className="w"><a className="brand" href="#top"><img className="nlogo" src="/images/antibodies/nav-logo.png" alt="Minnerva Innov" /><span className="bsep"></span><span className="btxt">Next-Gen Antibodies<small>Part 1 of 3</small></span></a>
<div className="links"><a href="#brief">3-minute brief</a><a href="#wave">Approvals</a><a href="#leaders">Leaders</a><a href="#targets">Targets</a><a href="#p3">Phase III</a><a href="#contact" className="ncta">Talk to us</a></div></div></nav>

<header className="hero" id="top"><div className="w hgrid"><div className="htext">
<p className="hk"><span></span>Landscape brief · Part 1 of 3 · December 2026</p>
<h1>Bispecifics have gone mainstream.<br /><em>China now sets the pace.</em></h1>
<p className="hsub">One molecule, two or three targets. A niche format a decade ago is now a 25-drug market with 19 more in Phase III, and the next wave of approvals and deals is coming from China.</p>
<div className="hcta"><a href="#brief" className="btn">Read the 3-minute brief</a><a href="#leaders" className="btn ghost">Jump to who’s leading →</a></div>
</div><svg className="hero-art" viewBox="0 0 640 640" aria-hidden="true">
<g opacity=".35" fill="none" stroke="#2A3A6E"><circle cx="330" cy="330" r="290"></circle><circle cx="330" cy="330" r="215"></circle><circle cx="330" cy="330" r="140"></circle></g>
<g opacity=".18"><use href="#ab" transform="translate(110,150) scale(.42) rotate(-20)"></use><use href="#ab" transform="translate(560,170) scale(.36) rotate(25)"></use><use href="#tri" transform="translate(540,560) scale(.4) rotate(-15)"></use><use href="#ab" transform="translate(95,540) scale(.33) rotate(30)"></use></g>
<g filter="url(#glow)"><circle cx="168" cy="118" r="20" fill="#2DE1C2" opacity=".9"></circle><path d="M478 100 l24 40 h-48z" fill="#FF6A45" opacity=".9"></path></g>
<path d="M168 138 C 190 180, 220 200, 236 222" stroke="#2DE1C2" strokeWidth="2" strokeDasharray="3 7" fill="none" opacity=".7"></path>
<path d="M478 142 C 460 180, 440 200, 424 222" stroke="#FF6A45" strokeWidth="2" strokeDasharray="3 7" fill="none" opacity=".7"></path>
<use href="#ab" transform="translate(330,360) scale(1.55)"></use>
<g fontFamily="Space Grotesk, sans-serif" fontSize="13" letterSpacing="2" fill="#9FB0E0"><text x="120" y="80">TARGET A</text><text x="440" y="76">TARGET B</text><text x="276" y="610">ONE MOLECULE</text></g>
</svg></div>
<div className="w"><div className="hstats">
<div><b>25</b><span>bispecifics and multispecifics approved across FDA, EMA, NMPA and PMDA</span></div>
<div><b>19</b><span>more in Phase III: 8 global, 11 from China</span></div>
<div><b>84%</b><span>of all approvals came in 2022–2026</span></div>
<div className="cn"><b>4 of 5</b><span>first-in-world approvals in 2026 were Chinese</span></div></div></div></header>
<section className="series"><div className="w"><p className="sk">A three-part series</p><div className="sgrid">
<a className="sp now" href="#part1"><span className="sn2">Part 1 · You are here</span><b>The global market</b><em>Approvals, leaders, targets and Phase III</em></a>
<div className="sp"><span className="sn2">Part 2 · Coming next</span><b>New formats and China rising</b><em>Nine architectures, and China’s 17 late-stage assets</em></div>
<div className="sp"><span className="sn2">Part 3 · Coming soon</span><b>Where to play in 2027</b><em>Crowded spaces, rising areas and the deal playbook</em></div></div></div></section>

<section className="brief" id="brief"><div className="w">
<p className="kick">The 3-minute brief</p><h2>Three shifts are reshaping the field, and they point to four deal moves for 2027</h2>
<div className="bgrid"><div className="shifts">
<article><span className="sn">1</span><div><h3>Innovation is moving East</h3><p>China produced 4 of 2026’s 5 first-in-world approvals, and now has 17 assets approved or in Phase III.</p></div></article>
<article><span className="sn">2</span><div><h3>Formats are going beyond two arms</h3><p>Trispecifics, bispecific ADCs and Nanobody fusions are reaching late-stage trials as first-generation T-cell engagers hit resistance.</p></div></article>
<article><span className="sn">3</span><div><h3>New therapy areas are opening</h3><p>Solid tumours, chronic immunology and rare neurology are where bispecifics now expand fastest.</p></div></article>
</div>
<aside className="moves"><p className="mk">BD moves for 2027</p><ol>
<li><span><b>In-license unpartnered Chinese Phase III assets</b> such as HB0025, IBI3003 and QLS31905</span></li>
<li><span><b>Repurpose oncology T-cell engagers</b> for B-cell-driven autoimmune disease</span></li>
<li><span><b>Partner on bispecific ADC platforms</b> and linker-payloads</span></li>
<li><span><b>Take regional rights</b> to the 11 drugs approved in just one market</span></li></ol>
<span className="soon">The full playbook arrives in Part 3</span></aside></div></div></section>

<section className="divider d1" id="part1"><div className="w dgrid"><div>
<span className="dno">01</span><p className="dpart">Part one · Global commercial and clinical landscape</p><h2>From a 12-year trickle to a 25-drug market</h2><p className="dsub">Who approved what, who leads, where the targets cluster and what is in Phase III.</p>
<div className="inside"><span>Inside</span><span className="chip dark">Approval wave</span><span className="chip dark">Who leads</span><span className="chip dark">Target map</span><span className="chip dark">Phase III</span></div></div><svg className="div-art" viewBox="0 0 460 340" aria-hidden="true"><rect x="40" y="286" width="30" height="14" rx="6" fill="#7C8CFF" opacity=".9"></rect><rect x="86" y="286" width="30" height="14" rx="6" fill="#2F6BFF" opacity=".9"></rect><rect x="132" y="286" width="30" height="14" rx="6" fill="#2F6BFF" opacity=".9"></rect><rect x="178" y="286" width="30" height="14" rx="6" fill="#2F6BFF" opacity=".9"></rect><rect x="224" y="216" width="30" height="84" rx="6" fill="#14C2A3" opacity=".9"></rect><rect x="270" y="244" width="30" height="56" rx="6" fill="#2F6BFF" opacity=".9"></rect><rect x="316" y="230" width="30" height="70" rx="6" fill="#FF5A3C" opacity=".9"></rect><rect x="362" y="286" width="30" height="14" rx="6" fill="#7C8CFF" opacity=".9"></rect><rect x="408" y="230" width="30" height="70" rx="6" fill="#FF5A3C" opacity=".9"></rect><path d="M55 296 L101 290 L147 284 L193 278 L239 240 L285 214 L331 182 L377 176 L423 144" stroke="#FFC857" strokeWidth="3" fill="none"></path><circle cx="423" cy="144" r="7" fill="#FFC857"></circle><use href="#ab" transform="translate(330,120) scale(.55) rotate(12)" opacity=".9"></use></svg></div></section>

<section className="light" id="wave"><div className="w">
<p className="kick">1.1 · The approval wave</p><h2>21 of 25 approvals landed in the last five years</h2><p className="lede">After a slow start with catumaxomab in 2009, bispecifics took off in 2022. In 2026, China overtook the US and EU as the source of first approvals.</p>
<div className="cgrid"><div className="card chartcard"><svg viewBox="0 0 720 360" className="chart" role="img" aria-label="First-in-world approvals by year and agency, with cumulative total"><line x1="40" y1="300" x2="710" y2="300" stroke="#D5DBEA"></line><line x1="40" y1="223" x2="710" y2="223" stroke="#EEF1F7"></line><text x="30" y="227" className="ax" textAnchor="end">2</text><line x1="40" y1="146" x2="710" y2="146" stroke="#EEF1F7"></line><text x="30" y="150" className="ax" textAnchor="end">4</text><line x1="40" y1="69" x2="710" y2="69" stroke="#EEF1F7"></line><text x="30" y="73" className="ax" textAnchor="end">6</text><rect x="50" y="261" width="46" height="39" fill="#7C8CFF" rx="3"></rect><text x="73" y="320" className="ax" textAnchor="middle">2009</text><rect x="127" y="261" width="46" height="39" fill="#2F6BFF" rx="3"></rect><text x="150" y="320" className="ax" textAnchor="middle">2014</text><rect x="204" y="261" width="46" height="39" fill="#2F6BFF" rx="3"></rect><text x="226" y="320" className="ax" textAnchor="middle">2017</text><rect x="280" y="261" width="46" height="39" fill="#2F6BFF" rx="3"></rect><text x="303" y="320" className="ax" textAnchor="middle">2021</text><rect x="357" y="223" width="46" height="77" fill="#2F6BFF" rx="3"></rect><rect x="357" y="146" width="46" height="77" fill="#7C8CFF" rx="3"></rect><rect x="357" y="107" width="46" height="39" fill="#14C2A3" rx="3"></rect><rect x="357" y="69" width="46" height="39" fill="#FF5A3C" rx="3"></rect><text x="380" y="320" className="ax" textAnchor="middle">2022</text><text x="380" y="61" className="lbl" textAnchor="middle">6</text><rect x="434" y="146" width="46" height="154" fill="#2F6BFF" rx="3"></rect><text x="457" y="320" className="ax" textAnchor="middle">2023</text><rect x="510" y="184" width="46" height="116" fill="#2F6BFF" rx="3"></rect><rect x="510" y="146" width="46" height="39" fill="#7C8CFF" rx="3"></rect><rect x="510" y="107" width="46" height="39" fill="#FF5A3C" rx="3"></rect><text x="534" y="320" className="ax" textAnchor="middle">2024</text><rect x="587" y="261" width="46" height="39" fill="#7C8CFF" rx="3"></rect><text x="610" y="320" className="ax" textAnchor="middle">2025</text><rect x="664" y="261" width="46" height="39" fill="#14C2A3" rx="3"></rect><rect x="664" y="107" width="46" height="154" fill="#FF5A3C" rx="3"></rect><text x="687" y="320" className="ax" textAnchor="middle">2026</text><text x="687" y="99" className="lbl" textAnchor="middle">5</text><polyline fill="none" stroke="#0B1530" strokeWidth="2.5" points="73,290 150,281 226,271 303,261 380,204 457,165 534,117 610,107 687,59"></polyline><circle cx="73" cy="290" r="4.5" fill="#fff" stroke="#0B1530" strokeWidth="2"></circle><circle cx="150" cy="281" r="4.5" fill="#fff" stroke="#0B1530" strokeWidth="2"></circle><circle cx="226" cy="271" r="4.5" fill="#fff" stroke="#0B1530" strokeWidth="2"></circle><circle cx="303" cy="261" r="4.5" fill="#fff" stroke="#0B1530" strokeWidth="2"></circle><circle cx="380" cy="204" r="4.5" fill="#fff" stroke="#0B1530" strokeWidth="2"></circle><circle cx="457" cy="165" r="4.5" fill="#fff" stroke="#0B1530" strokeWidth="2"></circle><circle cx="534" cy="117" r="4.5" fill="#fff" stroke="#0B1530" strokeWidth="2"></circle><circle cx="610" cy="107" r="4.5" fill="#fff" stroke="#0B1530" strokeWidth="2"></circle><circle cx="687" cy="59" r="4.5" fill="#fff" stroke="#0B1530" strokeWidth="2"></circle><text x="675" y="47" className="big" textAnchor="end">25 approved</text><rect x="349" y="18" width="369" height="282" fill="#FFC857" opacity=".10" rx="10"></rect><text x="357" y="34" className="hl">2022–2026: 21 of 25 approvals</text></svg><div className="legend"><span><i style={{"background": "#2F6BFF"}}></i>US FDA first</span><span><i style={{"background": "#7C8CFF"}}></i>EU EMA first</span><span><i style={{"background": "#FF5A3C"}}></i>China NMPA first</span><span><i style={{"background": "#14C2A3"}}></i>Japan PMDA first</span><span><i className="ln"></i>Cumulative approved</span></div></div>
<div className="stackcol"><div className="card"><p className="ck">Cumulative approvals by agency</p><div className="hb"><div className="hbr"><span className="hbl">US FDA</span><span className="hbt"><i style={{"width": "100.0%", "background": "#2F6BFF"}}></i></span><b>16</b><em>64%</em></div><div className="hbr"><span className="hbl">EU EMA</span><span className="hbt"><i style={{"width": "93.8%", "background": "#7C8CFF"}}></i></span><b>15</b><em>60%</em></div><div className="hbr"><span className="hbl">Japan PMDA</span><span className="hbt"><i style={{"width": "75.0%", "background": "#14C2A3"}}></i></span><b>12</b><em>48%</em></div><div className="hbr"><span className="hbl">China NMPA</span><span className="hbt"><i style={{"width": "68.8%", "background": "#FF5A3C"}}></i></span><b>11</b><em>44%</em></div></div></div>
<div className="card era"><p className="ck">Two eras</p><p><b>2022–2024 · US and EU surge.</b> 15 first approvals, led by six BCMA × CD3 and CD20 × CD3 T-cell engagers, plus faricimab in ophthalmology.</p>
<p><b>2025–2026 · China takes the lead.</b> Four of five 2026 debuts were Chinese. The fifth, gefurulimab, won FDA approval as Klygefa on 13 Nov 2026.</p></div></div></div>
<div className="opp"><div className="oppl"><span className="otag">Licensing opportunity</span><h3>11 drugs are approved in only one market</h3><p>Each is a ready-made candidate for regional rights or bridging trials.</p>
<div className="hb"><div className="hbr"><span className="hbl">China</span><span className="hbt"><i style={{"width": "100.0%", "background": "#FF5A3C"}}></i></span><b>6</b></div><div className="hbr"><span className="hbl">EU</span><span className="hbt"><i style={{"width": "33.3%", "background": "#7C8CFF"}}></i></span><b>2</b></div><div className="hbr"><span className="hbl">Japan</span><span className="hbt"><i style={{"width": "33.3%", "background": "#14C2A3"}}></i></span><b>2</b></div><div className="hbr"><span className="hbl">US</span><span className="hbt"><i style={{"width": "16.7%", "background": "#2F6BFF"}}></i></span><b>1</b></div></div></div><div className="sjs"><span className="sj"><i style={{"background": "#FF5A3C"}}></i>Cadonilimab<em>CN</em></span><span className="sj"><i style={{"background": "#FF5A3C"}}></i>Ivonescimab<em>CN</em></span><span className="sj"><i style={{"background": "#FF5A3C"}}></i>Anbenitamab<em>CN</em></span><span className="sj"><i style={{"background": "#FF5A3C"}}></i>Izalontamab brengitecan<em>CN</em></span><span className="sj"><i style={{"background": "#FF5A3C"}}></i>Silevimig<em>CN</em></span><span className="sj"><i style={{"background": "#FF5A3C"}}></i>Velinotamig<em>CN</em></span><span className="sj"><i style={{"background": "#7C8CFF"}}></i>Catumaxomab (Korjuny)<em>EU</em></span><span className="sj"><i style={{"background": "#7C8CFF"}}></i>Odronextamab<em>EU</em></span><span className="sj"><i style={{"background": "#14C2A3"}}></i>Ozoralizumab<em>JP</em></span><span className="sj"><i style={{"background": "#14C2A3"}}></i>Gefurulimab<em>JP</em></span><span className="sj"><i style={{"background": "#2F6BFF"}}></i>Zenocutuzumab<em>US</em></span></div></div>
</div></section>

<section className="tint" id="leaders"><div className="w">
<p className="kick">1.2 · Who is leading</p><h2>Platform owners lead the field, not one-off asset buyers</h2><p className="lede">The leaders invested early in their own chain-pairing technology. That platform now produces asset after asset.</p>
<div className="cos"><article className="co"><div className="cohead"><b>4</b><span>approved</span></div><h4>Roche / Genentech / Chugai</h4><p className="coa">Emicizumab, Faricimab, Mosunetuzumab, Glofitamab</p>
<p className="plat">Knobs-into-holes · CrossMab · Common light chain</p><p className="edge">Non-oncology blockbusters: Hemlibra and Vabysmo</p><p className="next"><span>Next:</span> Label-expansion Phase IIIs</p></article><article className="co"><div className="cohead"><b>3</b><span>approved</span></div><h4>Johnson &amp; Johnson</h4><p className="coa">Amivantamab, Teclistamab, Talquetamab</p>
<p className="plat">Genmab DuoBody</p><p className="edge">Leads in multiple myeloma and EGFR-mutated NSCLC</p><p className="next"><span>Next:</span> Ramantamig (trispecific)</p></article><article className="co"><div className="cohead"><b>2</b><span>approved</span></div><h4>Amgen</h4><p className="coa">Blinatumomab, Tarlatamab</p>
<p className="plat">BiTE · HLE-BiTE · XmAb 2+1</p><p className="edge">Validated DLL3 in SCLC and STEAP1 in prostate cancer</p><p className="next"><span>Next:</span> Xaluritamig</p></article><article className="co"><div className="cohead"><b>2</b><span>approved</span></div><h4>Regeneron</h4><p className="coa">Linvoseltamab, Odronextamab</p>
<p className="plat">VelocImmune common light chain</p><p className="edge">Native human IgG4, low immunogenicity, simpler CMC</p><p className="next"><span>Next:</span> Global confirmatory Phase IIIs</p></article><article className="co"><div className="cohead"><b>2</b><span>approved</span></div><h4>Akeso (+ Summit)</h4><p className="coa">Cadonilimab, Ivonescimab</p>
<p className="plat">Tetrabody 2+2 IgG-scFv</p><p className="edge">PD-1 × VEGF-A leader challenging Keytruda</p><p className="next"><span>Next:</span> Global HARMONi Phase III</p></article><article className="co"><div className="cohead"><b>1</b><span>approved</span></div><h4>AstraZeneca / Alexion</h4><p className="coa">Gefurulimab (Klygefa)</p>
<p className="plat">DuetMab · IgG4 · Ablynx VHH</p><p className="edge">Spans solid tumours, blood cancers and rare neurology</p><p className="next"><span>Next:</span> Rilvegostomig, Surovatamig</p></article><article className="co"><div className="cohead"><b>1</b><span>approved</span></div><h4>Biokin / SystImmune (+ BMS)</h4><p className="coa">Izalontamab brengitecan</p>
<p className="plat">2+2 IgG-scFv + Top1 payload</p><p className="edge">First EGFR × HER3 bispecific ADC; $8.4B BMS deal</p><p className="next"><span>Next:</span> Global breast and NSCLC Phase III</p></article></div></div></section>

<section className="light" id="targets"><div className="w">
<p className="kick">1.3 · Target map</p><h2>Blood cancers still dominate: BCMA × CD3 and CD20 × CD3 hold 5 assets each</h2><p className="lede">Trispecific myeloma programmes, checkpoint combinations and solid-tumour T-cell engagers signal the next wave.</p>
<div className="tmgrid"><div className="card"><div className="tg"><p className="tgl">Multiple myeloma</p><div className="tr"><span className="tp">BCMA × CD3</span><span className="dots"><i className="da"></i><i className="da"></i><i className="da"></i><i className="da"></i><i className="dp"></i></span><b>5</b></div><div className="tr"><span className="tp">GPRC5D × CD3</span><span className="dots"><i className="da"></i><i className="dp"></i></span><b>2</b></div><div className="tr"><span className="tp">BCMA × GPRC5D × CD3</span><span className="dots"><i className="dp"></i><i className="dp"></i></span><b>2</b></div></div><div className="tg"><p className="tgl">B-cell lymphoma / ALL</p><div className="tr"><span className="tp">CD20 × CD3</span><span className="dots"><i className="da"></i><i className="da"></i><i className="da"></i><i className="da"></i><i className="dp"></i></span><b>5</b></div><div className="tr"><span className="tp">CD19 × CD3</span><span className="dots"><i className="da"></i><i className="dp"></i></span><b>2</b></div><div className="tr"><span className="tp">CD20 × CD47</span><span className="dots"><i className="dp"></i></span><b>1</b></div></div><div className="tg"><p className="tgl">Solid tumours</p><div className="tr"><span className="tp">HER2 × HER2 (biparatopic)</span><span className="dots"><i className="da"></i><i className="da"></i><i className="dp"></i><i className="dp"></i></span><b>4</b></div></div><div className="legend"><span><i className="da"></i>Approved</span><span><i className="dp"></i>Phase III</span></div></div>
<div className="also"><div className="card"><p className="ck">Also in play · solid tumours</p><div className="chips"><span className="chip ">EGFR × HER3</span><span className="chip ">EGFR × MET</span><span className="chip ">DLL3 × CD3</span><span className="chip ">CLDN18.2 × CD3</span><span className="chip ">EpCAM × CD3</span><span className="chip ">STEAP1 × CD3</span><span className="chip ">gp100 × CD3</span></div></div>
<div className="card"><p className="ck">Also in play · beyond oncology</p><div className="chips"><span className="chip ">TNF-α / IL-17 / C5</span><span className="chip ">VEGF-A × Ang-2</span><span className="chip ">FIXa × FX</span><span className="chip ">Viral glycoprotein</span></div></div></div></div></div></section>

<section className="tint" id="p3"><div className="w">
<p className="kick">1.4 · Global Phase III pipeline</p><h2>8 global late-stage programmes, and one high-profile setback</h2><p className="lede">Excluding China-only programmes. AstraZeneca stopped volrustomig in lung cancer in August 2026 and is shifting weight to rilvegostomig.</p>
<div className="p3s"><article className="p3 go"><div className="p3top"><span className="ta onc">Oncology</span><span className="st go">Phase III</span></div>
<h4>Rilvegostomig <small>AZD2936</small></h4><p className="sp">AstraZeneca</p><p className="tg2">PD-1 × TIGIT</p><p className="fmt">IgG1 1+1</p><p className="tri">Broad: NSCLC, HER2+ gastric, BTC, HCC</p></article><article className="p3 go"><div className="p3top"><span className="ta heme">Haematology</span><span className="st go">Phase III</span></div>
<h4>Ramantamig <small>JNJ-79635322</small></h4><p className="sp">Johnson &amp; Johnson</p><p className="tg2">BCMA × GPRC5D × CD3</p><p className="fmt">Trispecific TCE</p><p className="tri">TRIlogy-4, -5, -7 in myeloma</p></article><article className="p3 go"><div className="p3top"><span className="ta onc">Oncology</span><span className="st go">Phase III</span></div>
<h4>Xaluritamig <small>AMG 509</small></h4><p className="sp">Amgen</p><p className="tg2">STEAP1 × CD3</p><p className="fmt">XmAb 2+1</p><p className="tri">Chemo-naïve mCRPC + abiraterone</p></article><article className="p3 go"><div className="p3top"><span className="ta onc">Oncology</span><span className="st go">Phase III</span></div>
<h4>Petosemtamab <small>MCLA-158</small></h4><p className="sp">Merus (Genmab)</p><p className="tg2">EGFR × LGR5</p><p className="fmt">Biclonics IgG1</p><p className="tri">1L and 2L/3L head and neck (LiGeR-HN1/2)</p></article><article className="p3 go"><div className="p3top"><span className="ta heme">Haematology</span><span className="st go">Phase III</span></div>
<h4>Surovatamig <small>AZD0486</small></h4><p className="sp">AstraZeneca</p><p className="tg2">CD19 × CD3</p><p className="fmt">IgG4 1+1</p><p className="tri">1L follicular lymphoma + rituximab</p></article><article className="p3 go"><div className="p3top"><span className="ta imm">Immunology</span><span className="st go">Phase III</span></div>
<h4>Sonelokimab <small>M1095</small></h4><p className="sp">MoonLake</p><p className="tg2">IL-17A × IL-17F × HSA</p><p className="fmt">Trivalent Nanobody</p><p className="tri">Hidradenitis suppurativa (VELA), PsA (IZAR)</p></article><article className="p3 new"><div className="p3top"><span className="ta onc">Oncology</span><span className="st new">Entering Phase III</span></div>
<h4>Gocatamig <small>MK-6070</small></h4><p className="sp">Merck / Daiichi Sankyo</p><p className="tg2">DLL3 × CD3 × HSA</p><p className="fmt">TriTAC 1+1+1</p><p className="tri">Entering Phase III in SCLC + durvalumab (Dec 2026)</p></article><article className="p3 stop"><div className="p3top"><span className="ta onc">Oncology</span><span className="st stop">Halted in NSCLC</span></div>
<h4>Volrustomig <small>MEDI5752</small></h4><p className="sp">AstraZeneca</p><p className="tg2">PD-1 × CTLA-4</p><p className="fmt">DuetMab 1+1</p><p className="tri">eVOLVE-Lung02 stopped for futility, Aug 2026</p></article></div></div></section>

<section className="next" id="next"><div className="w">
<h2 className="nq">What will you want to see next?</h2>
<p className="nsub">Part 2 and Part 3 are on the way. Tell us what matters most to you, and we’ll dig there first.</p>
<div className="ngrid"><div className="nc"><span>Part 2</span><b>New formats and China rising</b><p>How engineers built nine kinds of bispecific, and how China won 4 of 2026’s 5 first-in-world approvals.</p></div>
<div className="nc"><span>Part 3</span><b>Where to play in 2027</b><p>Where it’s too crowded, where momentum is building, and four partnering moves.</p></div>
<div className="nc ask2"><span>Or something else?</span><b>A target, a company, a market</b><p>Ask us. If it matters to your next decision, we’ll go and find it.</p></div></div></div></section>

<section className="contact" id="contact"><div className="w"><div className="ccard">
<div className="cl"><img className="clogo" src="/images/antibodies/contact-logo.png" alt="Minnerva Innov · Creating new possibilities" />
<h2>Exciting things are waiting to be uncovered.</h2><p className="cs2">We’re just a call or a message away.</p>
<div className="cbtns"><a className="cb wa" href="https://wa.me/qr/SNTAFJJF4JKBN1?s=t"><span className="ci2">WhatsApp</span><b>Message us</b></a>
<a className="cb ph" href="tel:+918320262013"><span className="ci2">Call</span><b>+91 8320 262 013</b></a>
<a className="cb em" href="mailto:prashant.r@minervainnov.com?subject=Next-Gen%20Antibodies%20%C2%B7%20Part%201"><span className="ci2">Email</span><b>prashant.r@minervainnov.com</b></a></div></div>
<a className="cr" href="https://wa.me/qr/SNTAFJJF4JKBN1?s=t"><img src="/images/antibodies/whatsapp-qr.png" alt="WhatsApp QR code for Minnerva Innov" /><span>Scan to chat on WhatsApp</span></a>
</div></div></section>
<section className="sources" id="sources"><div className="w"><footer><span>Minnerva Innov · Creating new possibilities</span><span>Next-generation antibodies · Part 1 of 3 · December 2026</span></footer></div></section>

  </div>;
}

export default function AntibodiesReport() {
  const host = useRef(null);
  const [container, setContainer] = useState(null);
  useLayoutEffect(() => {
    setContainer(host.current.shadowRoot || host.current.attachShadow({ mode: "open" }));
  }, []);
  return <div ref={host} className="antibodies-report-host">{container && createPortal(<ReportContent />, container)}</div>;
}
