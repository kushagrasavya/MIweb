import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import reportStyles from "./deodorantReportStyles";
import { animateDeodorantReport } from "./deodorantReportEffects";
import "./DeodorantReport.css";

function ReportContent() {
  const root = useRef(null);
  const [activeMoment, setActiveMoment] = useState(null);
  useEffect(() => animateDeodorantReport(root.current), []);
  const chooseMoment = index => {
    setActiveMoment(index);
    const card = root.current.querySelector(`#deo-brand-${index}`);
    card.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
    card.focus({ preventScroll: true });
  };
  return <div ref={root} className="mn-sweat" data-testid="deodorant-report">
    <style>{reportStyles}</style>
    <div className="mn-reading-progress" aria-hidden="true"><span /></div>
    <div className="mn-report-nav"><Link to="/lab-notes/fmcg?topic=deodorant">Back to Deodorant research</Link><span>Deodorant Signals</span></div>

<article className="mn-article mn-shell" aria-labelledby="mn-title">
  <header>
    <div className="mn-mast">
      <img className="mn-brand-logo" src="/images/deodorant/brand.png" width="460" height="200" alt="Minnerva Innov - Creating new possibilities" />
      <p className="mn-kicker">Deodorant Signals</p>
    </div>
    <div className="mn-hero">
      <div>
        <h1 id="mn-title"><span>Did you know?</span> Three brands are tackling sweat at three different moments in the day.</h1>
        <p>Which would you design for first?</p>
        <ol className="mn-moments">
          <li><button type="button" onClick={() => chooseMoment(0)} aria-pressed={activeMoment === 0}>A <span className="mn-moment-highlight">sweat mark</span> before a presentation</button></li>
          <li><button type="button" onClick={() => chooseMoment(1)} aria-pressed={activeMoment === 1}>A <span className="mn-moment-highlight">shirt that clings</span> after a commute</button></li>
          <li><button type="button" onClick={() => chooseMoment(2)} aria-pressed={activeMoment === 2}><span className="mn-moment-highlight">Damp underarms</span> overnight</button></li>
        </ol>
      </div>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 350" role="img" aria-label="An illustrated arrangement of three sweat-care products" focusable="false">
        <defs>
          <linearGradient id="mn-hero-loop" x1="37" y1="301" x2="396" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#62c9a1" stopOpacity=".05"></stop>
            <stop offset=".48" stopColor="#a7e5b2" stopOpacity=".62"></stop>
            <stop offset="1" stopColor="#e2fba8" stopOpacity=".86"></stop>
          </linearGradient>
          <linearGradient id="mn-hero-peach" x1="28" y1="0" x2="151" y2="13" gradientUnits="userSpaceOnUse">
            <stop stopColor="#e88f6f"></stop><stop offset=".31" stopColor="#ffc2a1"></stop><stop offset=".67" stopColor="#fff1cd"></stop><stop offset="1" stopColor="#e6a783"></stop>
          </linearGradient>
          <linearGradient id="mn-hero-green" x1="174" y1="0" x2="293" y2="15" gradientUnits="userSpaceOnUse">
            <stop stopColor="#64baa0"></stop><stop offset=".27" stopColor="#a4e4c3"></stop><stop offset=".65" stopColor="#f0f9c6"></stop><stop offset="1" stopColor="#8ec8a0"></stop>
          </linearGradient>
          <linearGradient id="mn-hero-purple" x1="281" y1="0" x2="393" y2="8" gradientUnits="userSpaceOnUse">
            <stop stopColor="#a271aa"></stop><stop offset=".29" stopColor="#d9a9d5"></stop><stop offset=".65" stopColor="#ffe3eb"></stop><stop offset="1" stopColor="#bb8abe"></stop>
          </linearGradient>
          <radialGradient id="mn-hero-glow">
            <stop stopColor="#a6d798" stopOpacity=".26"></stop>
            <stop offset="1" stopColor="#5b9c80" stopOpacity="0"></stop>
          </radialGradient>
        </defs>
      
        <ellipse cx="233" cy="177" rx="209" ry="157" fill="url(#mn-hero-glow)"></ellipse>
        <g fill="none" strokeLinecap="round">
          <ellipse cx="221" cy="179" rx="201" ry="88" transform="rotate(-27 221 179)" stroke="url(#mn-hero-loop)" strokeWidth="2"></ellipse>
          <ellipse cx="218" cy="179" rx="175" ry="112" transform="rotate(-27 218 179)" stroke="#abdbc0" opacity=".31" strokeDasharray="1 8"></ellipse>
          <path d="M34 266c-14-29 22-81 94-130M306 77c48-15 89-17 107-3" stroke="#e5f8b8" strokeWidth="2" opacity=".68"></path>
        </g>
        <g fill="#18372e" opacity=".55">
          <ellipse cx="206" cy="279" rx="117" ry="11"></ellipse>
          <ellipse cx="342" cy="309" rx="59" ry="8"></ellipse>
          <ellipse cx="113" cy="261" rx="60" ry="7"></ellipse>
        </g>
      
        <g transform="rotate(-31 93 189)">
          <path d="M45 136v-27c0-19 16-34 35-34h18c19 0 35 15 35 34v27Z" fill="#ffddbd" stroke="#fff2d3" strokeWidth="1.4"></path>
          <path d="M60 112c2-12 11-20 25-21" fill="none" stroke="#fff8e2" strokeWidth="3" strokeLinecap="round"></path>
          <rect x="37" y="124" width="104" height="131" rx="25" fill="url(#mn-hero-peach)" stroke="#ffe5c5" strokeWidth="1.4"></rect>
          <path d="M38 228h102v6c0 12-9 21-22 21H60c-12 0-22-9-22-21Z" fill="#9e5e59" opacity=".88"></path>
          <path d="M46 143v61m19 32h48" fill="none" stroke="#fff0d2" strokeOpacity=".75" strokeWidth="2.2" strokeLinecap="round"></path>
          <path d="M73 178c13 5 23 1 34-7m-32 16c12 4 22 0 29-6" fill="none" stroke="#985b50" strokeLinecap="round" opacity=".55"></path>
        </g>
      
        <g transform="rotate(17 232 184)">
          <path d="M202 86V61a11 11 0 0 1 11-11h39a9 9 0 0 1 9 9v7h-16v20Z" fill="#f1f8d7" stroke="#b4dec1" strokeWidth="1.5"></path>
          <path d="M251 58h10" stroke="#4d8a76" strokeWidth="3" strokeLinecap="round"></path>
          <rect x="197" y="81" width="63" height="29" rx="8" fill="#70a893" stroke="#b0d8ad" strokeWidth="1.4"></rect>
          <path d="M172 128c0-15 12-27 27-27h62c15 0 27 12 27 27v114c0 16-12 26-27 26h-62c-15 0-27-10-27-26Z" fill="url(#mn-hero-green)" stroke="#d6f2cb" strokeWidth="1.5"></path>
          <path d="M183 129v105" stroke="#f5ffe6" strokeWidth="3" strokeOpacity=".84" strokeLinecap="round"></path>
          <path d="M195 219c23-15 48-14 73-34m-72 45c25-12 50-14 73-34m-73 44c24-10 47-14 73-34" stroke="#4f967f" strokeWidth="1.5" opacity=".55" fill="none" strokeLinecap="round"></path>
          <path d="M277 129v59" stroke="#407c63" strokeWidth="1.6" strokeOpacity=".42" strokeLinecap="round"></path>
          <g className="mn-hero-spray" fill="#ddf9cb">
            <circle cx="273" cy="59" r="2.4"></circle><circle cx="284" cy="56" r="1.9"></circle><circle cx="282" cy="66" r="2.1"></circle>
            <circle cx="297" cy="50" r="1.7"></circle><circle cx="300" cy="61" r="2.4"></circle><circle cx="299" cy="72" r="1.5"></circle><circle cx="313" cy="65" r="1.7"></circle>
          </g>
        </g>
      
        <g transform="rotate(32 341 247)">
          <path d="M300 214v-12a40 40 0 0 1 80 0v12Z" fill="#f8d7ed" stroke="#ffe8ee" strokeWidth="1.4"></path>
          <path d="M312 199c2-13 12-22 26-23" stroke="#fff0f4" strokeWidth="2.8" fill="none" strokeLinecap="round"></path>
          <path d="M292 219c0-8 6-15 15-15h66c9 0 15 7 15 15v60c0 20-14 33-34 33h-28c-20 0-34-13-34-33Z" fill="url(#mn-hero-purple)" stroke="#f6d7ec" strokeWidth="1.5"></path>
          <path d="M293 215c1-6 6-11 14-11h66c8 0 13 5 14 11Z" fill="#825887"></path>
          <path d="M305 231v46" stroke="#fff2f8" strokeWidth="2.6" strokeLinecap="round" opacity=".8"></path>
          <path d="M330 259a10 10 0 1 1 20 0 10 10 0 1 1-20 0Z" fill="none" stroke="#8b5d8a" opacity=".7"></path>
          <path d="M336 259h8m-4-4v8" stroke="#8b5d8a" strokeLinecap="round" opacity=".64"></path>
        </g>
      
        <path d="M33 268c32 39 153 13 260-41 41-21 78-46 103-70" stroke="url(#mn-hero-loop)" fill="none" strokeWidth="2" strokeLinecap="round"></path>
        <g fill="none" strokeLinecap="round">
          <path d="M63 63h15m-7.5-7.5v15m294 42h15m-7.5-7.5v15" stroke="#ccecaf" strokeWidth="1.6"></path>
          <path d="M57 292h27m-16 9h36m277-55h23m-16 9h32" stroke="#a7d2af" strokeWidth="1.4" opacity=".58"></path>
        </g>
        <circle cx="120" cy="58" r="4.3" fill="#ffcc9e"></circle><circle cx="326" cy="111" r="4.2" fill="#e8f7b9"></circle>
        <circle cx="387" cy="192" r="4.5" fill="#f2b9d5"></circle><circle cx="151" cy="307" r="3.2" fill="#b8e4ac"></circle>
      </svg>
    </div>
  </header>

  <section className="mn-benchmarks" aria-labelledby="mn-benchmarks">
    <h2 id="mn-benchmarks">Where would you invest?</h2>
    <div className="mn-grid">
      <section className="mn-card" id="deo-brand-0" data-selected={activeMoment === 0} tabIndex={-1} style={{"--tint": "#f3ded3", "--accent": "#813b2e"}}>
        <figure className="mn-figure">
          <svg viewBox="0 0 360 142" aria-hidden="true" focusable="false" fill="none">
            <path d="M0 111h360M180 0v142" stroke="currentColor" opacity=".16"></path>
            <circle cx="180" cy="70" r="53" stroke="currentColor" opacity=".3"></circle>
            <circle cx="180" cy="70" r="44" fill="#e8ad91" opacity=".6"></circle>
            <path d="m162 37-16 5-22 18 15 20 15-7v36h52V73l15 7 15-20-22-18-16-5c-4 10-10 15-18 15s-14-5-18-15Z" fill="#fff3e9" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round"></path>
            <path d="M155 72c10 0 16 8 16 18-8 1-12-1-16-4m50-14c-10 0-16 8-16 18 8 1 12-1 16-4" fill="#e8ad91" stroke="currentColor" strokeWidth="1.45" strokeDasharray="2 3"></path>
            <path d="M129 94h21m61 0h21M129 89v10m103-10v10M95 39h13m-6.5-6.5v13m155 58h10m-5-5v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
          </svg>
        </figure>
        <div className="mn-body">
          <p className="mn-kicker mn-kicker-prominent">Before sweat shows</p>
          <h3>Dove Clinical + Care</h3>
          <div className="mn-product-logo">
            <img src="/images/deodorant/dove-logo.png" width="178" height="76" alt="Dove logo" />
          </div>
          <figure className="mn-pack">
            <a href="https://produto.mercadolivre.com.br/MLB-6545820330-desodorante-antitranspirante-stick-dove-clinical-care-for-_JM" aria-label="Photo source for Dove Clinical + Care">
              <img src="/images/deodorant/dove-product.webp" width="243" height="340" alt="Dove Clinical + Care Cool Essentials antiperspirant stick and carton" decoding="async" />
            </a>
          </figure>
          <p className="mn-claim">Dove claims 96-hour protection against sweat triggered by heat, stress and hormonal changes.</p>
          <ul className="mn-claim-details">
            <li><strong>Launch</strong> · 2026, U.S.</li>
            <li><strong>Sweat-control active</strong> · 17% aluminum sesquichlorohydrate in the Cool Essentials Invisible Solid Stick.</li>
          </ul>
          <div className="mn-claim-sources">
            <a href="https://www.prnewswire.com/news-releases/dove-deodorant-partners-with-hannah-berner-to-rally-the-sweaty-sisterhood-and-deliver-96-hour-sweat-protection-with-new-clinical--care-launch-302704742.html">Dove launch and claim&nbsp;↗</a>
            <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=40317c7b-9f29-1911-e063-6394a90a537b">Drug Facts label&nbsp;↗</a>
          </div>
          <div className="mn-move">
            <p className="mn-kicker">Key takeaway</p>
            <strong>Prove premium sweat protection by showing consumers smaller shirt marks under heat and stress.</strong>
          </div>
        </div>
      </section>

      <section className="mn-card" id="deo-brand-1" data-selected={activeMoment === 1} tabIndex={-1} style={{"--tint": "#dceee3", "--accent": "#21594b"}}>
        <figure className="mn-figure">
          <svg viewBox="0 0 360 142" aria-hidden="true" focusable="false" fill="none">
            <path d="M0 111h360M180 0v142" stroke="currentColor" opacity=".16"></path>
            <circle cx="180" cy="70" r="53" stroke="currentColor" opacity=".3"></circle>
            <circle cx="180" cy="70" r="44" fill="#a3d3bd" opacity=".62"></circle>
            <path d="M122 91c37-17 77 13 117-5v7c-38 18-82-12-117 5Z" fill="#6bb499" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"></path>
            <path d="M122 71c32-22 63 9 117-19v8c-51 27-87-4-117 19Z" fill="#f5fff7" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round"></path>
            <path d="M191 77V48m-6 6 6-6 6 6m24 17V39m-6 6 6-6 6 6" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"></path>
            <path d="M159 76c-2 4-6 8-6 11a6 6 0 0 0 12 0c0-3-4-7-6-11Z" fill="#fcfff4" stroke="currentColor" strokeWidth="1.4"></path>
            <path d="M95 39h13m-6.5-6.5v13m152 58h10m-5-5v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
          </svg>
        </figure>
        <div className="mn-body">
          <p className="mn-kicker mn-kicker-prominent">After sweat forms</p>
          <h3>Bioré Zero Mist</h3>
          <div className="mn-product-logo">
            <img src="/images/deodorant/biore-logo.png" width="210" height="62" alt="Bioré logo" />
          </div>
          <figure className="mn-pack">
            <a href="https://prtimes.jp/main/html/rd/p/000000600.000070897.html" aria-label="Photo source for Bioré Zero Mist">
              <img src="/images/deodorant/biore-product.webp" width="333" height="340" alt="Bioré Zero Mist spray bottle and retail pack" decoding="async" />
            </a>
          </figure>
          <p className="mn-claim">Kao’s mist promises fast relief from sticky skin and clothes that cling after sweating.</p>
          <ul className="mn-claim-details">
            <li><strong>Launch</strong> · 2026, Japan and select Asian markets.</li>
            <li><strong>Drying technology</strong> · The mist spreads sweat into a thin layer so it evaporates faster. A textured, water-repellent film helps with stickiness when sweating resumes.</li>
          </ul>
          <div className="mn-claim-sources">
            <a href="https://www.kao.com/jp/newsroom/news/release/2025/20251210-002/">Kao launch and product technology&nbsp;↗</a>
          </div>
          <div className="mn-move">
            <p className="mn-kicker">Key takeaway</p>
            <strong>After a sweaty commute, a mist should relieve fabric cling faster than a wipe.</strong>
          </div>
        </div>
      </section>

      <section className="mn-card" id="deo-brand-2" data-selected={activeMoment === 2} tabIndex={-1} style={{"--tint": "#eee1ef", "--accent": "#693c6e"}}>
        <figure className="mn-figure">
          <svg viewBox="0 0 360 142" aria-hidden="true" focusable="false" fill="none">
            <path d="M0 111h360M180 0v142" stroke="currentColor" opacity=".16"></path>
            <circle cx="180" cy="70" r="53" stroke="currentColor" opacity=".3"></circle>
            <circle cx="180" cy="70" r="44" fill="#d5b6dc" opacity=".62"></circle>
            <path d="M184 35c-19 5-32 19-32 37 0 20 16 36 36 36 12 0 22-6 29-15-22 2-40-14-40-35 0-8 2-15 7-23Z" fill="#fdf4ff" stroke="currentColor" strokeWidth="2.25" strokeLinejoin="round"></path>
            <path d="M220 38v19m-9.5-9.5h19m8 21v10m-5-5h10M95 39h13m-6.5-6.5v13m155 58h10m-5-5v10" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round"></path>
            <circle cx="134" cy="59" r="2.3" fill="currentColor"></circle>
          </svg>
        </figure>
        <div className="mn-body">
          <p className="mn-kicker mn-kicker-prominent">Day and night</p>
          <h3>Sanex Derma Care+ Menopause</h3>
          <div className="mn-product-logo">
            <img src="/images/deodorant/sanex-logo.png" width="171" height="76" alt="Sanex logo" />
          </div>
          <figure className="mn-pack">
            <a href="https://www.sanex.co.uk/content/dam/cp-sites-aem/personal-care/sanex-redesign/en_gb/products/antiperspirants/derma-care-menopause-roll-on/derma-care-menopause-roll-on-product.png" aria-label="Photo source for Sanex Derma Care+ Menopause">
              <img src="/images/deodorant/sanex-product.webp" width="157" height="340" alt="Sanex Derma Care+ Menopause Day & Night antiperspirant roll-on" decoding="async" />
            </a>
          </figure>
          <p className="mn-claim">Sanex positions its antiperspirant for day-and-night underarm protection during perimenopause and menopause.</p>
          <ul className="mn-claim-details">
            <li><strong>Launch</strong> · 2026 in-store rollout, reported by GenM.</li>
            <li><strong>Wetness-control actives</strong> · Aluminum chlorohydrate and aluminum sesquichlorohydrate in the roll-on.</li>
          </ul>
          <div className="mn-claim-sources">
            <a href="https://www.linkedin.com/posts/gen-mofficial_march-2026-has-been-a-truly-legacy-making-activity-7444762202235899904-GVBG">GenM launch recap&nbsp;↗</a>
            <a href="https://www.sanex.fr/products/anti-perspirant/sanex-derma-care-plus-menopause-roll-on">Sanex claim and formula&nbsp;↗</a>
          </div>
          <div className="mn-move">
            <p className="mn-kicker">Key takeaway</p>
            <strong>A menopause roll-on earns its place if users wake up drier and their skin stays comfortable.</strong>
          </div>
        </div>
      </section>
    </div>
  </section>

  <aside className="mn-data" aria-labelledby="mn-data-title">
    <div className="mn-stat">≈33%</div>
    <div>
      <h2 id="mn-data-title">Shorter evaporation time in Kao’s prototype test</h2>
      <p>Kao timed 60% evaporation of artificial sweat at 30°C and 60% relative humidity. The comparison used an untreated sample.</p>
      <a href="https://www.kao.com/global/en/newsroom/news/release/2026/20260115-001/">Kao R&amp;D method and results&nbsp;↗</a>
    </div>
  </aside>

  <footer className="mn-close">
    <fieldset className="mn-feedback-picker">
      <legend className="mn-feedback-hidden">Contact method</legend>
      <div className="mn-feedback-grid">
        <div className="mn-feedback-copy">
          <p className="mn-kicker mn-feedback-eyebrow">Let’s talk innovation</p>
          <h2>What would you like to see next?</h2>
          <p>A claim you’d like us to unpack, a format you’d like us to compare, or a brand you’re watching?</p>
        </div>
        <input className="mn-feedback-hidden" type="radio" name="mn-feedback-contact" id="mn-feedback-email" defaultChecked />
        <input className="mn-feedback-hidden" type="radio" name="mn-feedback-contact" id="mn-feedback-phone" />
        <div className="mn-feedback-tabs">
          <label htmlFor="mn-feedback-email">Email us</label>
          <label htmlFor="mn-feedback-phone">Call us</label>
        </div>
        <div className="mn-feedback-direct">
          <a className="mn-feedback-email" href="mailto:storm@minervainnov.com">storm@minervainnov.com</a>
          <a className="mn-feedback-phone" href="tel:+918320262013">+91 8320 262 013</a>
        </div>
        <figure className="mn-feedback-qr">
          <a href="https://wa.me/qr/SNTAFJJF4JKBN1?s=t" aria-label="Open WhatsApp chat">
            <img src="/images/deodorant/whatsapp.webp" alt="WhatsApp QR code" width="152" height="150" />
          </a>
          <figcaption>Scan to chat on WhatsApp</figcaption>
        </figure>
      </div>
    </fieldset>
  </footer>
</article>
<footer className="mn-site-footer">
  <div className="mn-site-footer-inner">
    <img className="mn-brand-logo" src="/images/deodorant/brand.png" width="460" height="200" alt="Minnerva Innov - Creating new possibilities" />
    <div className="mn-contact">
      <h2>Get in touch</h2>
      <address>
        <a href="mailto:storm@minervainnov.com">storm@minervainnov.com</a><br />
        <a href="tel:+918320262013">+91 8320 262 013</a>
        <p>D2-1501, The Meadows, Adani Shantigram<br />
          Near Adani Corporate House<br />
          Ahmedabad, 382 421</p>
      </address>
    </div>
  </div>
</footer>

  </div>;
}
export default function DeodorantReport() {
  const host = useRef(null);
  const [container, setContainer] = useState(null);
  useLayoutEffect(() => { setContainer(host.current.shadowRoot || host.current.attachShadow({mode:"open"})); }, []);
  return <div ref={host} className="deodorant-report-host">{container && createPortal(<ReportContent />, container)}</div>;
}
