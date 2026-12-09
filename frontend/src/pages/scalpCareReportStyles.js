const reportStyles = String.raw`:host{all:initial;display:block;font:16px/normal Arial,sans-serif;cursor:auto;}
.scalp-care-report{color-scheme:dark;--bg:#090d0d;--panel:#11191a;--line:#2d3d3c;--ink:#f3f7f3;--muted:#b2c3bd;--lime:#e1ff65;--mint:#73dfbe;--mono:ui-monospace,Consolas,monospace;--wrap:1240px}
*{box-sizing:border-box}:host{scroll-behavior:smooth;scroll-padding-top:88px}.scalp-care-report{margin:0;background:radial-gradient(ellipse at 78% 4%,#16302a 0%,transparent 30rem),var(--bg);color:var(--ink);font-family:Inter,Arial,sans-serif;line-height:1.5}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline;text-underline-offset:4px}a:focus-visible,summary:focus-visible{outline:2px solid var(--lime);outline-offset:4px}h1,h2,h3,h4,p,figure{margin:0}svg{vertical-align:middle}.wrap{width:min(var(--wrap),calc(100% - clamp(32px,8vw,112px)));margin-inline:auto}.external-arrow{width:.77em;height:.77em;vertical-align:.09em;display:inline-block}.skip{position:fixed;left:16px;top:10px;z-index:10;background:var(--lime);color:#111;padding:8px 12px;transform:translateY(-160%)}.skip:focus{transform:none}
.masthead{position:sticky;top:0;z-index:5;background:#0a1010f4;border-bottom:1px solid var(--line);backdrop-filter:blur(14px)}.masthead .wrap{display:flex;align-items:center;justify-content:space-between;gap:24px;min-height:63px}.wordmark{display:block;width:auto;height:43px}.masthead nav{display:flex;gap:clamp(14px,3vw,36px);align-items:center;font-size:14px;font-weight:700}.masthead nav a:first-child{color:var(--mint)}
.hero{display:grid;grid-template-columns:1.03fr .97fr;gap:clamp(20px,6vw,78px);padding:clamp(35px,6vw,80px) 0 clamp(32px,5vw,60px);align-items:center}.hero-text{display:grid;gap:16px;justify-items:start}.eyebrow,.label,.tag{font:650 11px/1.4 var(--mono);letter-spacing:.075em;text-transform:uppercase;color:var(--mint)}.hero h1{font-size:clamp(46px,7.2vw,100px);letter-spacing:-.078em;line-height:.92;max-width:10ch}.hero h1 em{color:var(--lime);font-style:normal}.lead{font-size:clamp(18px,2.25vw,29px);line-height:1.23;letter-spacing:-.035em;max-width:24em}.summary{color:var(--muted);max-width:35em}.primary{background:var(--lime);color:#132000;padding:10px 15px;border-radius:8px;font-size:14px;font-weight:800}.hero-art{background:radial-gradient(circle at 58% 43%,#1d3932,#0e191b 72%);border:1px solid var(--line);border-radius:18px;overflow:hidden}.hero-art svg{width:100%;display:block;max-height:365px}.hero-art figcaption{padding:9px 13px;border-top:1px solid var(--line);color:#fff;font:700 16px var(--mono)}
.jump-nav{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:9px;padding:0 0 clamp(34px,6vw,60px)}
.jump-nav a{display:grid;align-content:center;gap:6px;min-height:74px;padding:10px 13px;border:1px solid var(--line);border-radius:8px;background:#111b1b;color:var(--ink);text-decoration:none}
.jump-nav a:hover,.jump-nav a:focus-visible{background:#1a2d29;border-color:var(--mint)}
.jump-nav .tile-number{color:var(--mint);font:650 11px/1.1 var(--mono)}
.jump-nav .tile-title{font-size:14px;font-weight:750;line-height:1.18}
@media(max-width:900px){.jump-nav{grid-template-columns:repeat(3,minmax(0,1fr))}}
.section-head{padding:0 0 19px}.section-head h2,.decision h2{font-size:clamp(34px,5.1vw,65px);letter-spacing:-.07em;line-height:1.02}.signal-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start}.signal{border:1px solid var(--line);border-radius:15px;background:linear-gradient(115deg,#14201e,#111718 70%);padding:clamp(15px,2.1vw,25px);min-width:0}.signal:target{border-color:var(--mint)}.signal-heading{display:grid;gap:9px;margin-bottom:14px}.tag{border:1px solid #41645a;color:#baead9;border-radius:6px;padding:3px 6px;display:inline-block;letter-spacing:.03em}.tag.grant{color:var(--lime);border-color:#777f43}.status-row{display:flex;flex-wrap:wrap;gap:7px;align-items:center}.status-row .eyebrow{letter-spacing:.04em}.signal h3{font-size:clamp(20px,2vw,26px);letter-spacing:-.055em;line-height:1.03}
.tech{display:grid;grid-template-columns:minmax(0,1.42fr) minmax(0,1fr);gap:13px}.tech-copy{display:flex;flex-direction:column;gap:13px}.claim{font-size:clamp(15px,1.45vw,18px);line-height:1.38}.claim strong{color:var(--lime);white-space:nowrap}.proof{border-left:2px solid var(--lime);padding-left:9px;font-size:14px;line-height:1.38}.proof .label{color:var(--lime);margin-bottom:4px}.mechanism{background:#101c1b;border:1px solid #304640;border-radius:8px;padding:6px 4px}.mech-row{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:4px}.mech-step{display:grid;place-items:center;text-align:center;font-size:10px;line-height:1.2;gap:4px;position:relative;min-width:0}.mech-step svg{width:29px;height:26px}.mech-step:not(:last-child):after{content:'→';position:absolute;right:-4px;top:7px;color:#89ad9e}
.product{overflow:hidden;align-self:start;border:1px solid var(--line);border-radius:10px;background:#0e1616}.product-visual{position:relative;background:#eaf0ed;height:155px}.product img.pack{width:100%;height:100%;object-fit:contain;display:block}.product-visual.wella .pack,.product-visual.pg .pack{mix-blend-mode:multiply}.product-visual.clear{background:#dce6f2}.product-visual.spa{background:#242827}.product-visual .logo{position:absolute;top:7px;left:7px;width:auto;max-width:64px;height:28px;padding:3px 5px;background:#fff;border:1px solid #dedfe0;border-radius:5px;object-fit:contain}.product-visual .wella-logo{background:#15191a;border-color:#474d4d}.product-visual .pg-logo{background:#12386a;border-color:#5678a4}.product figcaption{padding:9px;display:grid;gap:5px}.product figcaption .label{font-size:9px}.product h4{font-size:14px;line-height:1.24}.product figcaption p:not(.label){font-size:12px;color:var(--muted);line-height:1.3}
.links{display:flex;flex-wrap:wrap;gap:7px;margin-top:14px}.pill-link{display:inline-block;border:1px solid #435d54;background:#0f1e1b;border-radius:6px;padding:4px 7px;color:#bcead9;font-size:12px;font-weight:700}.evidence{margin-top:11px;border-top:1px solid var(--line)}summary{cursor:pointer;padding-top:9px;color:var(--muted);font-size:13px;font-weight:700}summary:hover,.evidence[open] summary{color:var(--mint)}.source-list{padding:0;list-style:none;display:grid;gap:8px}.source-list li{background:#101b1b;border-radius:6px;padding:8px 10px}.source-list a{color:var(--mint);font-weight:750;font-size:13px}.source-list p,.gap{color:var(--muted);font-size:13px;line-height:1.42}.gap b{color:var(--lime)}
.decision{display:grid;gap:15px;padding:clamp(36px,6vw,77px) 0 26px}.decision .lead{max-width:35em;color:var(--muted);font-size:clamp(16px,1.8vw,23px)}.priority-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.priority{padding:15px;background:#12201c;border:1px solid var(--line);border-top:2px solid var(--mint);border-radius:10px;display:grid;align-content:start;gap:9px}.priority:first-child{border-top-color:var(--lime)}.priority h3{color:var(--lime);font-size:clamp(21px,2.4vw,30px);line-height:1.08;letter-spacing:-.04em}.priority p{font-size:14px;color:var(--muted)}.priority .label{color:var(--mint);font-size:11px}.priority .metric{border-top:1px solid var(--line);padding-top:8px;color:var(--ink);font-weight:700}.priority a{font-size:13px;color:var(--mint)}.closing{border:1px solid #536735;background:#202b17;border-radius:9px;padding:11px 14px;color:var(--lime);font-size:clamp(17px,2.2vw,23px);font-weight:700}.scan-note{color:var(--muted);font-size:12px;max-width:85ch}.footer{display:flex;justify-content:space-between;align-items:center;gap:15px;border-top:1px solid var(--line);padding:16px 0 25px;color:var(--muted);font-size:13px}
.scan-line{animation:scan 5.6s ease-in-out infinite alternate}.pulse{animation:glow 2.7s ease-in-out infinite alternate}.pulse:nth-child(2n){animation-delay:-1.4s}.flowdot{animation:flow 2.4s ease-in-out infinite}.flowdot:nth-child(2n){animation-delay:-1.2s}
@keyframes glow{from{opacity:.4}to{opacity:1}}@keyframes scan{from{transform:translateY(0)}to{transform:translateY(210px)}}@keyframes flow{0%{transform:translateY(-5px);opacity:0}23%,80%{opacity:1}100%{transform:translateY(27px);opacity:0}}
@media(max-width:945px){.signal-grid{grid-template-columns:1fr}.signal{padding:18px}.tech{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr)}}
@media(max-width:620px){.hero{grid-template-columns:1fr;gap:22px}.hero h1{font-size:clamp(46px,11vw,68px)}.hero-art svg{max-height:235px}.jump-nav{grid-template-columns:repeat(2,minmax(0,1fr))}.jump-nav a{line-height:1.2}.priority-grid{grid-template-columns:1fr}.masthead .wrap{min-height:55px}.wordmark{height:35px}.masthead nav{gap:13px;font-size:12px}.product-visual{height:125px}.signal{padding:13px}.tech{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:9px}.mech-step svg{width:22px;height:23px}.mech-step{font-size:9px}.masthead .wrap{gap:12px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;scroll-behavior:auto!important}}
@media print{*{print-color-adjust:exact;-webkit-print-color-adjust:exact}.masthead{position:static}.hero-art svg{max-height:210px}.jump-nav,.masthead nav,.primary,.footer{display:none}.signal-grid{display:block}.signal{break-inside:avoid;margin-bottom:9px}.wrap{width:100%}.hero{padding:18px 0}.priority-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}

.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.signal-grid{align-items:stretch;gap:18px}
.signal{display:flex;flex-direction:column;background:#121b1b}
.signal-heading{gap:8px;margin-bottom:15px}
.signal h3{font-size:clamp(20px,2vw,26px);letter-spacing:-.045em;line-height:1.08;max-width:24ch}
.status-row .tag{background:#132822}
.claim-block .label{margin-bottom:5px}
.claim-block .claim{font-size:clamp(15px,1.3vw,17px);line-height:1.42}
.tech{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:16px;flex:1}
.product figcaption .label{font-weight:750;color:var(--mint)}
.product h4{font-size:15px}
.links{margin-top:15px}
.evidence{margin-top:11px}
@media(min-width:946px){.signal-heading{min-height:110px}.tech{min-height:250px}}
@media(max-width:620px){.signal-grid{gap:12px}.tech{grid-template-columns:minmax(0,1.18fr) minmax(0,1fr);gap:10px}.product h4{font-size:13px}}
@media(max-width:355px){.tech{grid-template-columns:1fr}.product-visual{height:155px}}

.signal-heading{grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto 1fr;column-gap:12px;row-gap:8px;align-items:start}
.signal-heading .status-row{grid-row:1;grid-column:1;align-self:center}
.signal-heading h3{grid-row:2;grid-column:1/-1}
.company-mark{grid-row:1;grid-column:2;display:grid;place-items:center;width:91px;height:42px;padding:4px 7px;background:#fff;border-radius:7px;border:1px solid #d8e0dd;overflow:hidden}
.company-mark img{display:block;width:100%;height:100%;object-fit:contain;max-height:32px}
.company-mark.reverse{background:#182924;border-color:#385148}
.company-mark.pg-company img{max-width:36px}
.company-mark img:is([alt="Henkel logo"],[alt="L’Oréal Groupe logo"]){transform:scale(1.35)}
@media(max-width:620px){.company-mark{width:72px;height:36px;padding:3px 5px}.company-mark img{max-height:28px}.signal-heading{column-gap:8px}}

.signal .tech{min-height:0}
.signal .tech-copy{gap:14px}
.signal .evidence-extra{font-size:13px;line-height:1.42;color:var(--muted);margin:9px 0}

.signal-heading{grid-template-rows:auto;align-items:start;min-height:0}
.signal-heading h3{grid-row:1;grid-column:1;max-width:none}
.signal-date{display:inline-block;color:#f3f7f3;font-size:clamp(12px,1.15vw,15px);font-weight:650;letter-spacing:0;white-space:nowrap}
@media(min-width:946px){.signal-heading{min-height:80px}}

.jump-nav{padding-top:53px;row-gap:61px}
.jump-nav a{position:relative;text-align:center;min-height:84px;align-content:center}
.jump-nav .tile-number{position:absolute;bottom:calc(100% + 7px);left:50%;transform:translateX(-50%);display:grid;place-items:center;width:39px;height:46px;border:2px solid var(--lime);border-radius:50%;background:#000;color:#fff;font-size:23px;font-weight:800;line-height:1}
.jump-nav .tile-title{font-size:clamp(16px,1.5vw,20px);line-height:1.2}
.signal .claim-block .claim{font-size:clamp(16px,1.4vw,18px)}
.signal .proof{font-size:clamp(15px,1.28vw,17px)}
.footer{display:grid;grid-template-columns:minmax(125px,1fr) minmax(0,1.5fr) minmax(145px,auto);align-items:center;gap:22px 35px;padding:30px 0 18px}
.footer-brand img{display:block;width:min(100%,220px);height:auto}
.footer-contact{display:grid;gap:6px;justify-items:start;font-size:14px}
.footer-contact h2{font-size:25px;line-height:1.05;color:var(--ink);letter-spacing:-.035em}
.footer-contact address{font-style:normal;line-height:1.45;margin:3px 0}
.footer-contact a{color:var(--mint);overflow-wrap:anywhere}
.footer-qr{display:grid;justify-items:center;gap:8px;text-align:center;font-size:13px;color:var(--ink)}
.footer-qr img{display:block;border:1px solid #fff;border-radius:5px;max-width:100%;height:auto}
.footer-top{grid-column:1/-1;justify-self:end}
@media(max-width:620px){.footer{grid-template-columns:1fr;justify-items:center;text-align:center;gap:21px}.footer-contact{justify-items:center}.footer-brand img{width:171px}.footer-top{justify-self:center}.jump-nav a{padding-inline:9px}}

.signal-heading .signal-date{display:block;margin-top:7px;color:#fff;font-size:clamp(12px,1.1vw,14px);line-height:1.2}
.wordmark,.footer-brand img{filter:brightness(0) invert(1)}
.priority ol{display:grid;gap:7px;margin:0;padding-inline-start:1.35em;font-size:16px;color:var(--ink)}
.priority li::marker{color:inherit;font-weight:700}
.claim strong.claim-emphasis{color:inherit;white-space:normal;text-decoration:underline;text-underline-offset:.16em;text-decoration-thickness:1px}
.takeaway-underline{text-decoration:underline;text-underline-offset:.16em}
.signal-heading h3,.priority h3{color:#ffc354}
.signal .product{background:transparent;border:0;border-radius:0;overflow:visible}
.signal .product-visual{height:270px;background:transparent}
.signal .product img.pack{object-fit:contain;mix-blend-mode:normal}
.signal .product-visual .logo{display:none}
.signal .product figcaption{padding:14px 0 4px;text-align:center}
.signal .tech{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:20px}
@media(max-width:620px){.signal .tech{grid-template-columns:1fr;gap:20px}.signal .product{width:100%;max-width:300px;justify-self:center}.signal .product-visual{height:260px}}
.masthead::after{content:"";position:absolute;bottom:0;left:0;width:100%;height:3px;background:linear-gradient(90deg,var(--mint),var(--lime));transform:scaleX(var(--reading-progress,0));transform-origin:left;pointer-events:none;box-shadow:0 0 14px #71eac466}
.signal{position:relative;background:radial-gradient(380px circle at var(--pointer-x,-500px) var(--pointer-y,-500px),#71eac40b,transparent 75%),linear-gradient(115deg,#14201e,#111718 70%);transition:border-color .3s,box-shadow .3s}
.signal:hover,.signal:focus-within{border-color:#609b88;box-shadow:0 12px 38px #0003}
.jump-nav a,.primary,.priority,.product{transition:transform .3s cubic-bezier(.2,.8,.2,1),border-color .3s,box-shadow .3s,background-color .3s}
.jump-nav a:hover,.jump-nav a:focus-visible,.jump-nav a.is-current{border-color:var(--mint);background:#203b30;box-shadow:0 0 22px #71eac414;text-decoration:none}
.jump-nav a:hover,.primary:hover{transform:translateY(-4px)}
.jump-nav a:active,.primary:active{transform:translateY(0) scale(.97)}
.primary:hover{box-shadow:0 8px 30px #d9ff4430}
.product{overflow:hidden}.product img{transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.product:hover img{transform:scale(1.06)}
.priority:hover{transform:translateY(-5px);border-color:var(--mint)}
.evidence summary{transition:color .2s,padding-left .2s}.evidence summary:hover{color:var(--lime);padding-left:4px}
.hero-art{animation:scalp-float 5s ease-in-out 3}.hero h1 em{background:linear-gradient(110deg,#71eac4 20%,#e0ff79 45%,#71eac4 70%);background-size:220% auto;background-clip:text;-webkit-background-clip:text;color:transparent;animation:scalp-shimmer 5s ease-in-out 3}
@keyframes scalp-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
@keyframes scalp-shimmer{0%,100%{background-position:0% center}50%{background-position:100% center}}
@media(hover:none){.signal:hover,.priority:hover,.primary:hover,.jump-nav a:hover{transform:none;box-shadow:none}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}.product:hover img,.priority:hover,.primary:hover,.jump-nav a:hover{transform:none}}
`;
export default reportStyles;
