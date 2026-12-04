import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { setupReport } from "./fmcgReportEffects";
import reportStyles from "./fmcgReportStyles";
import "./FmcgPatentCaseStudy.css";
const categories = [{name:"Home care",share:14.3},{name:"Oral care",share:12.9},{name:"Hair care",share:10.3},{name:"Odor control (home care)",share:6.2},{name:"Deodorant",share:4.8}];
const contacts = {
 email: {href:"mailto:storm@minervainnov.com",label:"storm@minervainnov.com",help:"Select the email address to compose an email.",image:"/images/fmcg/qr-email.svg",caption:"Scan to email Minnerva"},
 phone: {href:"tel:+918320262013",label:"+91 8320 262 013",help:"Select the phone number to open your dialer.",image:"/images/fmcg/qr-phone.svg",caption:"Scan to call Minnerva"}
};
function ReportContent() {
 const root = useRef(null);
 const [selected,setSelected] = useState(categories[0]);
 const [contactMethod,setContactMethod] = useState("email");

 const contact = contacts[contactMethod];
 useEffect(() => setupReport(root.current), []);
 useEffect(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const animation = root.current.querySelector(".result").animate([{opacity:.35,transform:"translateY(8px)"},{opacity:1,transform:"translateY(0)"}],{duration:350,easing:"ease-out"});
  return () => animation.cancel();
 }, [selected]);
 return <div ref={root} id="top" className="fmcg-case-study" data-testid="case-study-fmcg-patent-landscape">
 <style>{reportStyles}</style>
<header className="mast"><div className="read-progress" aria-hidden="true"></div>
  <div className="wrap mast-content">
    <a className="logo brand-logo" href="#top" aria-label="Minnerva home"><img src="/images/fmcg/brand.png" alt="Minnerva Innov — Creating new possibilities" width="2284" height="991" /></a>
    <nav aria-label="Article sections"><a href="#filings">Filing data</a><a href="#patterns">Key takeaways</a><a href="#rd-decisions">What&#8217;s next</a></nav>
  </div>
</header>


<main className="wrap">
  <article>
    <header className="hero">
      <div className="hero-vectors" aria-hidden="true">
 <div className="product-float float-bottle"><svg viewBox="0 0 100 150" fill="none"><rect x="28" y="44" width="48" height="90" rx="14"></rect><path d="M40 44V28h24v16M51 28V15h33v10H62M28 75h48M28 111h48"></path><path d="M46 87h13m-6-6v12"></path></svg><span>CARE</span></div>
 <div className="product-float float-tube"><svg viewBox="0 0 100 150" fill="none"><path d="M25 17h50l-8 102H33L25 17Z"></path><rect x="35" y="119" width="30" height="17" rx="4"></rect><path d="M27 28h46M39 69h22M43 79h14"></path><circle cx="50" cy="53" r="9"></circle></svg></div>
 <div className="product-float float-jar"><svg viewBox="0 0 130 110" fill="none"><rect x="20" y="39" width="90" height="56" rx="15"></rect><rect x="17" y="26" width="96" height="19" rx="6"></rect><path d="M20 58h90M51 73h28"></path></svg></div>
 <div className="product-float float-spray"><svg viewBox="0 0 100 150" fill="none"><path d="M38 42V29H25V17h45l11 12H53v13M35 42h23l15 30v53a9 9 0 0 1-9 9H28a9 9 0 0 1-9-9V79l16-37Z"></path><path d="M53 29v13l12 9M20 86h52M31 103h28M84 16h9m-8 13 8 5"></path></svg></div>
 <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
 <span className="hero-spark spark-one"></span><span className="hero-spark spark-two"></span><span className="hero-spark spark-three"></span>
</div><div className="hero-copy"><p className="eyebrow">Innovation intelligence / 2016–2026</p>
        <h1>One FMCG category accounted for over half of patent filings. Where did yours rank?</h1>
        <a className="hero-action" href="#filings">Explore the filing data</a></div>
      <figure className="hero-art">
        <img src="/images/fmcg/hero.webp" width="1200" height="800" alt="Unbranded products representing skin and body care, home care, oral care, hair care, home odor control, and deodorant" />
      </figure>
    </header>
    <div className="kpis" aria-label="Landscape highlights">
      <div className="kpi feature"><strong>51.5%</strong><span>of counted filings were in skin and body care</span></div>
      <div className="kpi"><strong>37.5%</strong><span>combined share of the three middle-ranked categories</span></div>
      <div className="kpi"><strong>11.0%</strong><span>combined share of the two lowest-ranked categories</span></div>
    </div>
    <section id="filings" aria-labelledby="filings-heading">
      <h2 id="filings-heading">FMCG Category: Patent Filings (10 yrs..2016–2026)</h2>
      <p className="lede">Each bar shows a category’s share of total patent filings across the six FMCG categories studied, rounded to one decimal place.</p>
      <figure className="plot">
        <figcaption>Six FMCG categories, 2016–2026</figcaption>
        <table className="chart" aria-label="Share of FMCG patent filings by category">
          <thead><tr><th scope="col">Category</th><th scope="col" aria-label="Bar"></th><th className="value" scope="col">Patent filing share</th></tr></thead>
          <tbody>
            <tr className="top"><th className="label" scope="row"><span className="category-label"><svg className="category-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><rect x="4" y="8" width="16" height="12" rx="3"></rect><path d="M4 11h16M7 8V5h10v3m-7 7h4"></path></svg><span>Skin and body care</span></span></th><td><div className="track" aria-hidden="true"><span className="bar" style={{"--width": "51.5%"}}></span></div></td><td className="value">51.5%</td></tr>
            <tr><th className="label" scope="row"><span className="category-label"><svg className="category-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M10 8V6H7V3h9l2 2v1h-5v2m-4 0h5l2 5v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-5l3-6Zm8 1 1 2m2-7h1m-1 3 1 1M6 15h10"></path></svg><span>Home care (laundry, surface and air)</span></span></th><td><div className="track" aria-hidden="true"><span className="bar" style={{"--width": "14.3%"}}></span></div></td><td className="value">14.3%</td></tr>
            <tr><th className="label" scope="row"><span className="category-label"><svg className="category-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M4 15h15a2 2 0 0 1 0 4H5a2 2 0 0 1-2-2v-2Zm0 0V9m2 6V8m2 7V8m2 7v-5"></path></svg><span>Oral care</span></span></th><td><div className="track" aria-hidden="true"><span className="bar" style={{"--width": "12.9%"}}></span></div></td><td className="value">12.9%</td></tr>
            <tr><th className="label" scope="row"><span className="category-label"><svg className="category-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3H3V9Zm2 3v5m3-5v6m3-6v5m3-5v6m3-6v5m3-5v6"></path></svg><span>Hair care</span></span></th><td><div className="track" aria-hidden="true"><span className="bar" style={{"--width": "10.3%"}}></span></div></td><td className="value">10.3%</td></tr>
            <tr><th className="label" scope="row"><span className="category-label"><svg className="category-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M9 11h6v3l3 2v3a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-3l3-2v-3Zm2 0L8 4m4 7V3m1 8 4-7M6 17h12"></path></svg><span>Odor control (home care)</span></span></th><td><div className="track" aria-hidden="true"><span className="bar" style={{"--width": "6.2%"}}></span></div></td><td className="value">6.2%</td></tr>
            <tr><th className="label" scope="row"><span className="category-label"><svg className="category-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M7 11V8a5 5 0 0 1 10 0v3m-9 0h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2Zm-2 7h12"></path></svg><span>Deodorant</span></span></th><td><div className="track" aria-hidden="true"><span className="bar" style={{"--width": "4.8%"}}></span></div></td><td className="value">4.8%</td></tr>
            <tr className="axis-line" aria-hidden="true"><td></td><td><div className="axis"><span style={{"--tick": "0%"}}>0%</span><span style={{"--tick": "25%"}}>25%</span><span style={{"--tick": "50%"}}>50%</span><span style={{"--tick": "75%"}}>75%</span><span style={{"--tick": "100%"}}>100%</span></div></td><td></td></tr>
          </tbody>
        </table>
        <div className="split">
          <h3>What stands out in the ranking?</h3>
          <p>One category accounts for just over half of the six-category total</p>
          <div className="split-bar">
            <span><strong>51.5%</strong>Skin and body care</span>
            <span><strong>48.5%</strong>Other five categories</span>
          </div>
        </div>
        <p className="chart-note">Source: Minnerva Internal Research</p>
      </figure>
      <div className="findings" id="patterns">
        <ul role="list">
          <li>
            <svg className="finding-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"></circle><path d="M12 3A9 9 0 1 1 11.15 20.96L12 12Z" fill="currentColor" stroke="none"></path></svg>
            <p><strong>From 2016 to 2026, skin and body care led the six categories studied, accounting for 51.5% of patent filings.</strong> It accounted for more filings than the other five categories combined (48.5%).</p>
          </li>
          <li>
            <svg className="finding-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M4 3v18"></path><rect x="4" y="4" width="16" height="3" rx="1"></rect><rect x="4" y="10.5" width="14" height="3" rx="1"></rect><rect x="4" y="17" width="11" height="3" rx="1"></rect></svg>
            <p><strong>The next three categories had similar filing shares.</strong> Home care accounted for 14.3%, oral care for 12.9%, and hair care for 10.3%.</p>
          </li>
        </ul>
      </div>
    </section>
    <section className="compare" aria-labelledby="compare-heading">
      <div>
        <h2 id="compare-heading">Patent Filings by Category Over the Past 10 Years</h2>
        <p>How does each category’s filing share compare with skin and body care?</p>
        <div className="category-picker" role="group" aria-label="Select a category to visualize">{categories.map(category => <button key={category.name} type="button" className="category-choice" aria-pressed={selected.name === category.name} onClick={() => setSelected(category)}><span className="choice-name">{category.name}</span><span className="choice-value">{category.share.toFixed(1)}%</span><span className="choice-state">{selected.name === category.name ? "Selected" : "Compare category"}</span></button>)}</div>
      </div>
      <div className="result">
<div className="comparison-caption">Share of patent filings <span>2016–2026</span></div>
<div className="score-pair">
<div className="score"><span className="score-tag">Selected category</span><h3 id="selected-name">{selected.name}</h3><strong id="selected-share">{selected.share.toFixed(1)}<span>%</span></strong></div>
<span className="versus" aria-hidden="true">vs</span>
<div className="score leader-score"><span className="score-tag">Category leader</span><h3>Skin and body care</h3><strong>51.5<span>%</span></strong></div>
</div>
<div className="comparison-bars" aria-hidden="true">
<div className="bar-label"><span>{selected.name}</span><span>{selected.share.toFixed(1)}%</span></div><div className="comparison-track"><span id="selected-bar" style={{width: `${selected.share}%`}}></span></div>
<div className="bar-label"><span>Skin and body care · Leader</span><span>51.5%</span></div><div className="comparison-track leader-track"><span style={{"width": "51.5%"}}></span></div>
<div className="comparison-axis"><span>0%</span><span>50%</span><span>100%</span></div>
</div>
<div className="gap-insight"><p><strong id="gap-value">{(51.5-selected.share).toFixed(1)} percentage points</strong><span> behind skin and body care</span></p><div className="leader-ratio"><b>{(51.5/selected.share).toFixed(1)}×</b> leader ÷ selected</div></div>
<div className="visually-hidden" aria-live="polite" aria-atomic="true"><strong id="compare-shares">{selected.share.toFixed(1)}% vs. 51.5%</strong><p id="compare-copy">{selected.name} accounted for {selected.share.toFixed(1)}% of filings compared with 51.5% for skin and body care.</p></div>
</div>
    </section>

    <section id="rd-decisions" className="leadership" aria-labelledby="leadership-heading">
      <div className="contact-cta-copy">
<p className="contact-eyebrow">LET’S TALK INNOVATION</p>
<h2 id="leadership-heading">What do you want to see next?</h2>
<p className="contact-intro">Share your questions or tell us which category you’d like to explore. Choose how you’d like to get in touch.</p>
<div className="contact-methods" role="group" aria-label="Choose contact method">{Object.keys(contacts).map(method => <button type="button" className="contact-method" key={method} aria-pressed={contactMethod === method} onClick={() => setContactMethod(method)}>{method === 'email' ? 'Email us' : 'Call us'}</button>)}</div><div className="contact-details" aria-live="polite"><a id="contact-direct" href={contact.href}>{contact.label}</a><p id="contact-help">{contact.help}</p></div></div><figure className="contact-qr-card"><div className="contact-qr-surface"><img id="contact-qr-whatsapp" src="/images/fmcg/qr-whatsapp.png" alt="QR code to contact Minnerva on WhatsApp" width="232" height="232" /></div><figcaption id="contact-qr-caption">Scan to chat on WhatsApp</figcaption><span className="contact-qr-note">Open your phone’s camera and scan</span></figure><div className="insight-character" aria-hidden="true"><svg viewBox="0 0 240 280" fill="none">
<defs><linearGradient id="bot-shell" x1="55" y1="65" x2="190" y2="210" gradientUnits="userSpaceOnUse"><stop stopColor="#dbf7ff"></stop><stop offset=".45" stopColor="#70c7e0"></stop><stop offset="1" stopColor="#28728d"></stop></linearGradient><linearGradient id="bot-glass"><stop stopColor="#394e5b"></stop><stop offset="1" stopColor="#202a32"></stop></linearGradient></defs>
<ellipse cx="120" cy="256" rx="68" ry="12" fill="#15191e" opacity=".2"></ellipse>
<path d="M80 195 72 232M154 195l14 37" stroke="#5296b0" strokeWidth="20" strokeLinecap="round"></path>
<ellipse cx="65" cy="235" rx="24" ry="12" fill="url(#bot-shell)"></ellipse><ellipse cx="173" cy="235" rx="24" ry="12" fill="url(#bot-shell)"></ellipse>
<rect x="65" y="147" width="108" height="70" rx="30" fill="url(#bot-shell)"></rect>
<path d="M120 46V28" stroke="#a4dceb" strokeWidth="7"></path><circle cx="120" cy="23" r="10" fill="#f4d348"></circle>
<rect x="40" y="48" width="160" height="119" rx="45" fill="url(#bot-shell)"></rect>
<rect x="55" y="65" width="130" height="79" rx="31" fill="url(#bot-glass)"></rect>
<path d="M69 79q22-12 47-9" stroke="white" strokeOpacity=".2" strokeWidth="5" strokeLinecap="round"></path>
<g className="character-eyes"><ellipse cx="93" cy="102" rx="9" ry="13" fill="#ffe16a"></ellipse><ellipse cx="147" cy="102" rx="9" ry="13" fill="#ffe16a"></ellipse></g>
<path d="M109 125q11 9 22 0" stroke="#ffe16a" strokeWidth="4" strokeLinecap="round"></path>
<circle cx="119" cy="184" r="12" fill="#244354"></circle><path d="m114 184 4 4 7-9" stroke="#f4d348" strokeWidth="3" strokeLinecap="round"></path>
<path d="M67 173q-27 5-35 30" stroke="url(#bot-shell)" strokeWidth="19" strokeLinecap="round"></path>
<g className="character-wave"><path d="M174 175q27-5 30-35" stroke="#75b7d1" strokeWidth="18" strokeLinecap="round"></path><ellipse cx="205" cy="130" rx="13" ry="18" fill="url(#bot-shell)"></ellipse></g>
</svg></div>
    </section>
  </article>
</main>
<footer className="site-footer">
 <div className="wrap footer-grid"><div className="footer-brand">
   <a className="logo brand-logo" href="#top" aria-label="Minnerva home"><img src="/images/fmcg/brand.png" alt="Minnerva Innov — Creating new possibilities" width="2284" height="991" /></a>
   <p className="footer-tagline">Creating new possibilities.</p>

  </div><div className="footer-navigation">
   <h2>Explore the report</h2>
   <nav aria-label="Footer navigation">
    <a href="#filings">Filing data</a>
    <a href="#patterns">Key takeaways</a>
    <a href="#rd-decisions">What&#8217;s next</a>
   </nav>
  </div><div className="footer-research">
   <h2>About this research</h2>
   <p>Six FMCG categories. Filing period: 2016–2026.</p>
   <p>Source: Minnerva Internal Research.</p>
   <p className="footer-note">Explore FMCG patent filing patterns with Minnerva’s research and interactive category comparisons.</p>
  </div><div className="footer-contact">
   <h2>Get in touch</h2>
   <a className="contact-link" href="mailto:storm@minervainnov.com">storm@minervainnov.com</a>
   <a className="contact-link" href="tel:+918320262013">+91 8320 262 013</a>
   <address>D2-1501, The Meadows, Adani Shantigram<br />Near Adani Corporate House<br />Ahmedabad, 382 421</address>
  </div></div><div className="wrap footer-bottom">
  <span>© 2026 Minnerva Innov</span>
  <span>Innovation intelligence</span>
  <a href="#top">Back to top</a>
 </div>
</footer>


</div>;
}

// A shadow root preserves the source report's CSS and browser defaults while
// keeping it a native React page with stateful comparisons and contact controls.
export default function FmcgPatentCaseStudy() {
 const host = useRef(null);
 const [container, setContainer] = useState(null);
 useLayoutEffect(() => {
  setContainer(host.current.shadowRoot || host.current.attachShadow({mode:"open"}));
 }, []);
 return <div ref={host} className="fmcg-report-host">{container && createPortal(<ReportContent />, container)}</div>;
}
