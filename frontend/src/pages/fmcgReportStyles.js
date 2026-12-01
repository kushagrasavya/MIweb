// Original HTML styles; the shadow root prevents landing-page CSS overrides.
const reportStyles = String.raw`:host { all: initial; display:block; color:#f4f4f2; font:16px/normal system-ui,sans-serif; -webkit-font-smoothing:auto; }

.fmcg-case-study { color-scheme:light; --ink:#1a302a; --forest:#103e32; --muted:#51675f; --paper:#f6f6ed; --white:#fff; --lime:#dcf48b; --mint:#edf4e4; --line:#dce4d8; --bar:#4b8570; --edge:clamp(1rem,5vw,4rem); }
*,*::before,*::after { box-sizing:border-box; }
.fmcg-case-study { margin:0; background:var(--paper); color:var(--ink); font:1rem/1.55 system-ui,-apple-system,sans-serif; }
a { color:inherit; text-underline-offset:.23em; }
a:hover { text-decoration-thickness:2px; }
button,select,summary { font:inherit; }
button,select,summary { cursor:pointer; }
:focus-visible { outline:3px solid #378b71; outline-offset:4px; }
[hidden] { display:none !important; }
img { display:block; width:100%; height:auto; }
.wrap { max-width:1320px; padding-inline:var(--edge); margin-inline:auto; }
.mast { border-bottom:1px solid var(--line); }
.mast-content { min-height:4.4rem; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:.5rem 1rem; }
.logo { font:800 1.75rem/.95 system-ui,sans-serif; letter-spacing:-.085em; }
nav { display:flex; flex-wrap:wrap; gap:.4rem 1.35rem; font-size:.88rem; font-weight:650; }
nav a { text-decoration:none; }
nav a:hover { text-decoration:underline; }
.hero { display:grid; grid-template-columns:1fr 1fr; align-items:stretch; margin-block:1.55rem 2rem; border-radius:1.35rem; overflow:hidden; background:var(--forest); color:white; }
.hero-copy { padding:clamp(1.35rem,4.6vw,4.2rem); align-self:center; }
.hero strong { color:var(--lime); }
h1,h2,h3,p { margin:0 0 .9rem; }
h1,h2,h3 { line-height:1.02; letter-spacing:-.05em; }
h1,h2 { font-family:Georgia,serif; font-weight:500; }
h1 { font-size:clamp(2.75rem,5.25vw,5.75rem); line-height:.99; }
h2 { font-size:clamp(2.3rem,4.4vw,4rem); }
h3 { font-size:clamp(1.2rem,2.7vw,1.65rem); }
.hero-insights { display:grid; gap:.75rem; max-width:46ch; }
.hero-insight { display:grid; grid-template-columns:2rem minmax(0,1fr); gap:.65rem; align-items:start; }
.hero-insight p { margin:0; color:#ecf4e8; font-size:clamp(.95rem,1.4vw,1.08rem); }
.hero-icon { display:block; width:2rem; height:2rem; padding:.35rem; color:var(--lime); background:#ffffff15; border-radius:.45rem; }
.hero-art { margin:0; position:relative; background:#1e5141; overflow:hidden; }
.hero-art img { height:100%; position:absolute; inset:0; object-fit:cover; object-position:center; }
.kpis { display:grid; grid-template-columns:1fr 1fr 1fr; gap:.75rem; margin-bottom:3.5rem; }
.kpi { background:#fff; min-width:0; border:1px solid var(--line); border-radius:.8rem; padding:clamp(.85rem,2vw,1.4rem); }
.kpi.feature { background:var(--lime); border-color:var(--lime); }
.kpi strong { display:block; font:500 clamp(2.1rem,4.3vw,4.1rem)/1 Georgia,serif; letter-spacing:-.055em; font-variant-numeric:lining-nums tabular-nums; }
.kpi span { display:block; margin-top:.35rem; color:var(--muted); font-size:.9rem; }
.kpi.feature span { color:#37502b; }
section { margin-block:3.8rem; }
.lede { max-width:66ch; color:var(--muted); }
.plot { margin:1.5rem 0 0; background:white; border:1px solid var(--line); border-radius:1.1rem; padding:clamp(.95rem,3vw,2.2rem); }
.plot-top { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:.65rem 1rem; margin-bottom:1.05rem; }
.plot-top figcaption { font-weight:750; }
.chart { width:100%; border-collapse:collapse; font-variant-numeric:tabular-nums; }
.chart th,.chart td { text-align:left; padding:.74rem 0; }
.chart thead { color:var(--muted); font-size:.77rem; }
.chart tbody tr { border-top:1px solid #e9eee7; }
.chart .label { width:29%; padding-right:.85rem; line-height:1.24; font-size:.9rem; font-weight:700; }
.category-label { display:flex; align-items:center; gap:clamp(.32rem,1vw,.65rem); }
.category-icon { display:block; flex:none; width:clamp(1.55rem,3.2vw,2.15rem); height:clamp(1.55rem,3.2vw,2.15rem); padding:.12rem; color:#24322e; background:#fff; border-radius:.38rem; }
.chart .value { width:5.2rem; padding-left:.6rem; white-space:nowrap; text-align:right; font-weight:750; }
.chart thead .value { white-space:normal; line-height:1.2; }
.chart .top th,.chart .top .value { color:#164b35; }
.track { width:100%; height:.85rem; background:repeating-linear-gradient(to right,#f0f3ec 0, #f0f3ec calc(25% - 1px), #d9e3d9 calc(25% - 1px), #d9e3d9 25%); border-radius:.25rem; }
.bar { display:block; width:var(--width); height:100%; background:var(--bar); border-radius:.25rem; transition:width 320ms ease; }
.top .bar { background:var(--forest); }
.chart .axis-line td { padding:.35rem 0 .6rem; }
.axis { position:relative; height:1.05rem; font-size:.7rem; color:var(--muted); }
.axis span { position:absolute; left:var(--tick); transform:translateX(-50%); }
.axis span:first-child { transform:none; }
.axis span:last-child { transform:translateX(-100%); }
.chart-note { color:var(--muted); font-size:.79rem; margin:.48rem 0 0; }
.compare { display:grid; grid-template-columns:1fr 1fr; background:var(--mint); padding:clamp(1.15rem,3vw,2.2rem); border-radius:1rem; gap:1rem 2rem; align-items:center; }
.compare h2 { font:750 clamp(1.2rem,2.7vw,1.65rem)/1.07 system-ui,sans-serif; margin-bottom:.5rem; }
.compare p { margin:0; }
.compare label { display:block; margin:.8rem 0 .3rem; font-size:.86rem; font-weight:750; }
.compare select { width:100%; max-width:25rem; padding:.55rem 1.6rem .55rem .55rem; border:1px solid #9aafa1; border-radius:.45rem; color:var(--ink); background:white; }
.result { background:#fff; padding:1rem; border-radius:.7rem; min-height:6rem; }
.result strong { font-size:1.4rem; display:block; letter-spacing:-.035em; }
.result p { margin-top:.25rem; color:var(--muted); font-size:.92rem; }
.split { margin:1.25rem 0 1.6rem; }
.split figcaption { font-size:.9rem; font-weight:750; margin-bottom:.6rem; }
.split-bar { display:grid; grid-template-columns:51.5fr 48.5fr; gap:2px; border-radius:.65rem; overflow:hidden; }
.split-bar span { min-width:0; padding:clamp(.68rem,1.8vw,1.05rem); background:var(--forest); color:white; display:flex; flex-direction:column; align-items:flex-start; font-size:.82rem; }
.split-bar span:last-child { color:var(--ink); background:#e0ead9; }
.split-bar strong { font-size:clamp(1.1rem,3vw,1.65rem); letter-spacing:-.035em; }
.readings { margin-top:1.35rem; display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:.75rem; }
.reading { border-top:2px solid var(--forest); padding:1rem .95rem .2rem 0; }
.reading p { color:var(--muted); }
.leadership { background:var(--forest); color:white; border-radius:1rem; padding:clamp(1.25rem,4vw,3rem); }
.leadership h2 { color:var(--lime); margin-bottom:0; }
.leadership p { color:#eef6e9; max-width:70ch; }
.leadership p:last-child { margin-bottom:0; }
footer { border-top:1px solid var(--line); padding-block:1.5rem 2rem; color:var(--muted); font-size:.82rem; }
footer p { max-width:90ch; margin-bottom:.5rem; }
@media (max-width:800px) {
.hero { grid-template-columns:1fr; }
.hero-copy { padding:clamp(1.2rem,5vw,2.75rem); }
.hero-art { aspect-ratio:1.5; }
.hero-art img { object-position:center 53%; }
}
@media (max-width:560px) {
.kpis { grid-template-columns:1fr 1fr; margin-bottom:2.5rem; }
.kpi:last-child { grid-column:span 2; }
section { margin-block:2.65rem; }
.readings,.compare { grid-template-columns:1fr; }
.chart .label { width:43%; font-size:.79rem; padding-right:.45rem; }
.chart .value { width:4.1rem; padding-left:.45rem; font-size:.86rem; }
.chart th,.chart td { padding-block:.6rem; }
.axis span:nth-child(even) { display:none; }
}
@media (prefers-reduced-motion:reduce) { .bar { transition:none; } }
@media print { .hero,.leadership,.bar { print-color-adjust:exact; } nav { display:none; } .plot,.reading,.compare { break-inside:avoid; } }


.fmcg-case-study{--paper:#f4f6f0;--forest:#143e32;--lime:#d8f58b;--muted:#54665d}
:host{scroll-behavior:smooth;scroll-padding-top:8rem}
.fmcg-case-study{background:radial-gradient(ellipse at 0 15%,#e2eddb 0,transparent 40%),var(--paper)}
.mast{position:sticky;top:0;z-index:20;background:#f4f6f0ed;backdrop-filter:blur(18px);border-bottom:1px solid #143e3218}
.mast-content{min-height:5rem}.logo{color:var(--forest)}
nav a{position:relative;padding:.55rem 0;color:var(--muted);transition:color .25s}
nav a::after{content:"";position:absolute;bottom:0;left:0;width:100%;height:2px;background:var(--forest);transform:scaleX(0);transform-origin:left;transition:transform .3s}
nav a:hover,nav a[aria-current]{color:var(--forest);text-decoration:none}
nav a:hover::after,nav a[aria-current]::after{transform:scaleX(1)}
.read-progress{position:absolute;bottom:-1px;left:0;width:100%;height:3px;background:#83ac48;transform:scaleX(0);transform-origin:left;pointer-events:none}
.hero{position:relative;isolation:isolate;margin-top:2rem;border-radius:1.8rem;box-shadow:0 22px 55px #173b3215;grid-template-columns:1.15fr 1fr}
.hero-copy{padding:clamp(1.5rem,3.8vw,3.4rem);position:relative;z-index:2}
.eyebrow{font-size:.74rem;letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:var(--lime);margin-bottom:1.5rem;display:flex;align-items:center;gap:.7rem}
.eyebrow::before{content:"";width:1.6rem;height:1px;background:currentColor}
h1{font-size:clamp(2.6rem,4.5vw,4.5rem);line-height:1.05;letter-spacing:-.055em;margin-bottom:1.7rem}
.hero-insights{gap:1.1rem}.hero-insight p{font-size:.94rem;line-height:1.6}
.hero-art::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#143e3230,transparent 35%);pointer-events:none}
.hero-art img{transition:transform 1.3s cubic-bezier(.2,.7,.2,1)}.hero-art:hover img{transform:scale(1.045)}
.hero-action{display:inline-flex;margin-top:1.7rem;padding:.8rem 1.3rem;border-radius:99px;background:var(--lime);color:var(--forest);font-weight:750;font-size:.88rem;text-decoration:none;transition:transform .25s,box-shadow .25s,background .25s}
.hero-action:hover{transform:translateY(-3px);box-shadow:0 8px 25px #0003;background:#e4ffa3}
.kpis{gap:1rem;margin-bottom:5rem}
.kpi{border-radius:1.2rem;padding:1.7rem 1.6rem;box-shadow:0 5px 20px #143e3204;transition:transform .35s,box-shadow .35s,border-color .35s}
.kpi:hover{transform:translateY(-6px);box-shadow:0 15px 35px #143e3210;border-color:#94b29a}
.kpi strong{font-size:clamp(2.8rem,5vw,4.4rem)}.kpi span{max-width:29ch;font-size:.88rem;line-height:1.5}
section{margin-block:5rem}h2{font-size:clamp(2.2rem,4vw,3.5rem);max-width:23ch;line-height:1.1}
.lede{margin-top:1.1rem;line-height:1.8}
.plot{border-radius:1.5rem;padding:clamp(1rem,3vw,2.5rem);box-shadow:0 15px 45px #143e3207}
.plot-top{margin-bottom:1.6rem}.plot-top figcaption{font-size:.95rem}
.plot-top::after{content:"PATENT LANDSCAPE";font-size:.65rem;letter-spacing:.13em;color:var(--muted);padding:.4rem .7rem;border:1px solid var(--line);border-radius:99px}
.chart th,.chart td{padding-block:1.05rem}.chart tbody tr{transition:background .25s}.chart tbody tr:not(.axis-line):hover{background:#f0f5eb}
.category-icon{background:#edf3e8;padding:.35rem;width:2.35rem;height:2.35rem;border-radius:.65rem;transition:transform .3s}tr:hover .category-icon{transform:rotate(-6deg)}
.track{height:1rem;border-radius:99px}.bar{border-radius:99px;background:linear-gradient(90deg,#48795e,#8faf6b);transform-origin:left}.top .bar{background:linear-gradient(90deg,#143e32,#4a8061)}
.compare{background:#e6eedc;border:1px solid #d7e3cc;border-radius:1.5rem;padding:clamp(1.4rem,3vw,2.5rem);gap:2rem}
.compare h2{max-width:none;font-size:1.65rem}.compare select{padding:.8rem 2.4rem .8rem .9rem;border-radius:.65rem;border-color:#adc09e;transition:box-shadow .25s}.compare select:hover{box-shadow:0 0 0 4px #ffffff80}
.result{padding:1.8rem;border-radius:1rem;box-shadow:0 8px 25px #143e3208}.result strong{font:500 clamp(1.8rem,3vw,2.7rem)/1.1 Georgia,serif;color:var(--forest)}.result p{line-height:1.7}
.split{margin-top:2rem}.split-bar{border-radius:1rem;gap:4px}.split-bar span{padding:1.5rem}.split-bar strong{font:500 2.3rem/1.3 Georgia,serif}
.readings{gap:1rem;margin-top:2rem}.reading{border:1px solid var(--line);border-radius:1rem;padding:1.5rem;background:#ffffff90;transition:transform .3s,box-shadow .3s}.reading:hover{transform:translateY(-5px);box-shadow:0 12px 28px #143e320c}
.reading h3{font-size:1.25rem;line-height:1.25;letter-spacing:-.035em}.reading p{font-size:.94rem;line-height:1.8;margin-bottom:0}
.leadership{position:relative;overflow:hidden;border-radius:1.6rem;padding:clamp(2rem,5vw,4.5rem);background:radial-gradient(ellipse at 100% 100%,#376045,transparent 65%),var(--forest)}
.leadership h2{position:relative;z-index:1;max-width:26ch;font-size:clamp(2rem,3.8vw,3.5rem)}
.leadership::after{content:"";position:absolute;width:22rem;height:22rem;border:1px solid #d8f58b25;border-radius:50%;right:-8rem;top:-4rem;box-shadow:0 0 0 3rem #d8f58b08,0 0 0 6rem #d8f58b05}
footer{padding-block:2rem}.motion-toggle{border:1px solid var(--line);border-radius:99px;padding:.5rem .9rem;background:white;color:var(--forest);font-size:.8rem;margin-top:.7rem}
@keyframes rise-in{from{opacity:0;transform:translateY(25px)}to{opacity:1;transform:translateY(0)}}
@keyframes grow-bar{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes image-in{from{opacity:.3;transform:scale(1.06)}to{opacity:1;transform:scale(1)}}
@media(prefers-reduced-motion:no-preference){
.fmcg-case-study:not(.motion-off) .hero-copy{animation:rise-in .85s both}
.fmcg-case-study:not(.motion-off) .hero-art img{animation:image-in 1.4s backwards}
.fmcg-case-study:not(.motion-off) .reveal-in{animation:rise-in .75s backwards;animation-delay:var(--delay,0ms)}
.fmcg-case-study:not(.motion-off) .plot.reveal-in .bar{animation:grow-bar 1.2s cubic-bezier(.2,.75,.25,1) backwards;animation-delay:var(--bar-delay,0ms)}
}
.fmcg-case-study.motion-off *,.fmcg-case-study.motion-off *::before,.fmcg-case-study.motion-off *::after{animation:none!important;transition:none!important}
:host{scroll-behavior:auto}
@media(max-width:800px){.hero{grid-template-columns:1fr}.hero-art{aspect-ratio:1.65}.hero-copy{padding:2rem}h1{max-width:17ch}.kpis{margin-bottom:3rem}section{margin-block:3.5rem}}
@media(max-width:560px){.mast-content{padding-block:.9rem;gap:.7rem}nav{font-size:.76rem;gap:1rem}.hero{margin-top:1.2rem;border-radius:1.2rem}.hero-copy{padding:1.5rem}.kpis{gap:.7rem}.kpi{padding:1.2rem}.kpi:last-child{grid-column:span 2}.plot-top::after{display:none}.category-icon{width:1.8rem;height:1.8rem;padding:.25rem}.chart .label{width:44%}.chart .value{width:3.5rem}.split-bar span{padding:1rem}.split-bar strong{font-size:1.8rem}.result{padding:1.3rem}.compare{gap:1.2rem}.readings{grid-template-columns:1fr}.reading{padding:1.3rem}}
@media(prefers-reduced-motion:reduce){:host{scroll-behavior:auto}*,*::before,*::after{animation:none!important;transition:none!important}}
@media print{.mast{position:static}.motion-toggle,.hero-action,.read-progress{display:none}*,*::before,*::after{animation:none!important;transition:none!important}.reveal-in{opacity:1!important;transform:none!important}}


.compare{grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(1.5rem,4vw,4rem);padding:clamp(1.4rem,3.5vw,3rem);background:linear-gradient(120deg,#edf3e5,#e2ecd6)}
.compare>div:first-child::before{content:"CATEGORY COMPARISON";display:block;font-size:.7rem;letter-spacing:.14em;font-weight:750;color:#557342;margin-bottom:1rem}
.compare h2{font:500 clamp(1.9rem,3vw,2.7rem)/1.12 Georgia,serif;max-width:18ch}
.compare>div>p{color:var(--muted);font-size:.95rem;line-height:1.7;max-width:40ch}
.compare label{margin:1.6rem 0 .55rem;font-size:.8rem}
.compare select{max-width:100%;font-size:.95rem;padding:.95rem 2.7rem .95rem 1rem}
.compare .result{padding:clamp(1.25rem,2.5vw,2rem);border:1px solid white;border-radius:1.25rem;box-shadow:0 15px 40px #24452d0a}
.comparison-caption{display:flex;justify-content:space-between;gap:.6rem;flex-wrap:wrap;font-size:.76rem;color:var(--muted);border-bottom:1px solid #e9eee4;padding-bottom:1rem;margin-bottom:1.3rem}
.score-pair{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:.7rem;align-items:center}
.score-tag{display:block;font-size:.65rem;font-weight:750;letter-spacing:.055em;text-transform:uppercase;color:#536a47;margin-bottom:.55rem}
.score h3{font:.85rem/1.3 system-ui,sans-serif;font-weight:650;letter-spacing:-.02em;margin:0 0 .55rem;min-height:2.6em}
.compare .score strong{font:500 clamp(2.5rem,4.6vw,4rem)/1 Georgia,serif;letter-spacing:-.055em;color:#648344;font-variant-numeric:lining-nums tabular-nums;white-space:nowrap}
.compare .leader-score strong{color:var(--forest)}.score strong span{font-size:.55em;margin-left:.08em}
.versus{border:1px solid #e4eadf;border-radius:50%;width:2rem;height:2rem;display:grid;place-items:center;color:#75816e;font:italic .8rem Georgia,serif}
.comparison-bars{margin-top:1.4rem}.comparison-track{height:12px;background:#f0f3ec;border-radius:99px;margin-top:8px;overflow:hidden}
.comparison-track>span{display:block;height:100%;border-radius:99px;background:#93af6d;transition:width .65s cubic-bezier(.2,.7,.25,1)}.leader-track>span{background:var(--forest)}
.comparison-axis{display:flex;justify-content:space-between;font-size:.65rem;color:#6b7565;margin-top:.5rem}
.gap-insight{background:#f1f5eb;border-radius:.7rem;margin-top:1.2rem;padding:.9rem}
.compare .gap-insight p{margin:0;font-size:.78rem;line-height:1.5}
.compare .gap-insight strong{display:block;font:750 .86rem/1.5 system-ui,sans-serif;letter-spacing:0;color:var(--forest)}
.visually-hidden{position:absolute!important;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media(max-width:800px){.compare{grid-template-columns:1fr;gap:1.5rem}.compare h2{max-width:100%}.compare>div>p{max-width:100%}.compare .score strong{font-size:3.8rem}.score h3{min-height:0}}
@media(max-width:420px){.compare .score strong{font-size:3rem}.score h3{min-height:2.6em}.score-tag{font-size:.6rem}.score-pair{gap:.45rem}.versus{width:1.6rem;height:1.6rem}}


.compare label[for="benchmark"]{
 margin-top:1.8rem;margin-bottom:.7rem;font-size:.68rem;line-height:1.5;
 font-weight:750;letter-spacing:.12em;text-transform:uppercase;color:#53664b;
}
.compare select#benchmark{
 display:block;width:100%;max-width:100%;min-height:4rem;
 appearance:none;-webkit-appearance:none;
 padding:1.05rem 3.4rem 1.05rem 1.25rem;
 font:500 1rem/1.5 system-ui,-apple-system,sans-serif;
 letter-spacing:-.015em;color:#183c30;
 border:1px solid #c5d1b9;border-radius:1rem;
 background-color:#fcfdf8;
 background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='10' fill='%23eaf0e2'/%3E%3Cpath d='m11 14 5 5 5-5' fill='none' stroke='%233a5741' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
 background-repeat:no-repeat;background-position:right .9rem center;
 box-shadow:0 2px 3px #243d2610,0 8px 20px #243d2607,inset 0 1px 0 #fff;
 transition:border-color .22s,box-shadow .22s,background-color .22s;
 cursor:pointer;
}
.compare select#benchmark:hover{
 border-color:#9bad8e;background-color:#fff;
 box-shadow:0 3px 6px #243d260c,0 10px 24px #243d260c,inset 0 1px 0 #fff;
}
.compare select#benchmark:focus{
 outline:none;border-color:#6b8759;
 box-shadow:0 0 0 3px #6b87591c,0 8px 20px #243d2609;
}
.compare select#benchmark:focus-visible{
 outline:2px solid #527044;outline-offset:3px;
}
.compare select#benchmark option{background:#fcfdf8;color:#183c30}
@media(forced-colors:active){
 .compare select#benchmark{appearance:auto;background-image:none;border:1px solid ButtonText}
 .compare select#benchmark:focus-visible{outline:2px solid Highlight}
}


.compare{grid-template-columns:1fr;gap:2rem}
.compare>div:first-child{max-width:none}
.compare h2{max-width:none}
.compare>div>p{max-width:65ch}
.category-picker{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:.65rem;margin-top:1.4rem}
.category-choice{text-align:left;position:relative;border:1px solid #cbd6bf;border-radius:1rem;background:#f9fbf5;padding:1rem;min-width:0;color:#254534;transition:background .25s,transform .25s,box-shadow .25s,border-color .25s}
.category-choice:hover{transform:translateY(-3px);border-color:#829e69;box-shadow:0 7px 18px #143e3210}
.category-choice[aria-pressed="true"]{background:#143e32;color:#e3f6c5;border-color:#143e32;box-shadow:0 6px 18px #143e321c}
.category-choice .choice-name{display:block;min-height:2.8em;font-size:.8rem;line-height:1.4;font-weight:650}
.category-choice .choice-value{display:block;margin-top:.7rem;font:500 1.9rem/1 Georgia,serif}
.category-choice .choice-state{display:block;margin-top:.65rem;font-size:.64rem;letter-spacing:.06em;text-transform:uppercase;opacity:.8}
.compare .result{padding:clamp(1.5rem,3vw,2.5rem)}
.score-pair{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:2rem}
.score h3{min-height:0;font-size:1rem}
.compare .score strong{font-size:clamp(3rem,6vw,5rem)}
.comparison-bars{margin-top:2rem}
.comparison-track{height:22px;margin-top:.55rem;background:repeating-linear-gradient(to right,#f0f3ec 0,#f0f3ec calc(25% - 1px),#d7e0cf calc(25% - 1px),#d7e0cf 25%)}
.bar-label{display:flex;justify-content:space-between;font-size:.78rem;font-weight:650;color:#526647;margin-top:1rem}
.gap-insight{display:flex;justify-content:space-between;align-items:center;gap:1rem}
.leader-ratio{text-align:right;color:#53664b;font-size:.8rem}
.leader-ratio b{display:block;font:500 1.7rem/1.1 Georgia,serif;color:#143e32}
@media(max-width:800px){.category-picker{grid-template-columns:repeat(3,minmax(0,1fr))}.score-pair{gap:1rem}}
@media(max-width:480px){.category-picker{grid-template-columns:repeat(2,minmax(0,1fr))}.category-choice:last-child{grid-column:span 2}.category-choice .choice-name{min-height:0}.category-choice{padding:.9rem}.choice-state{display:none!important}.score h3{min-height:2.6em}.score-pair{gap:.5rem}.gap-insight{align-items:start}.leader-ratio{max-width:8rem}.compare .score strong{font-size:3rem}}


.mast-content{min-height:6rem}
.brand-logo{display:block;flex:none;width:10.5rem;padding:.55rem 0}
.brand-logo img{width:100%;height:auto;max-height:4.6rem;object-fit:contain}
main.wrap{max-width:none;padding-inline:0}
main>article> :not(.hero){width:calc(100% - 2 * var(--edge));max-width:1192px;margin-inline:auto}
.hero{width:100%;margin:0 0 2.5rem;border-radius:0;box-shadow:none;min-height:calc(100svh - 6rem);grid-template-columns:1.06fr 1fr}
.hero-copy{padding:clamp(2rem,4.5vw,5rem);padding-left:max(var(--edge),calc((100vw - 1440px)/2));}
.hero h1{font-size:clamp(2.7rem,4.7vw,5.3rem);max-width:15ch;line-height:1.02;margin-bottom:1.6rem}
.hero .eyebrow{margin-bottom:1.5rem}
.hero-insights{max-width:54ch}
.hero-insight p{font-size:clamp(.9rem,1.1vw,1.05rem)}
.hero-art{min-height:100%;aspect-ratio:auto}
.hero-art img{object-position:center}
@media(min-width:1000px) and (max-height:850px){
.hero-copy{padding-block:2rem}
.hero h1{font-size:clamp(2.7rem,4vw,4.2rem);max-width:18ch;margin-bottom:1.2rem}
.hero .eyebrow{margin-bottom:1rem}
.hero-insights{gap:.8rem}
.hero-action{margin-top:1.1rem}
}
@media(max-width:800px){
.mast-content{min-height:5rem}.brand-logo{width:8.5rem}.brand-logo img{max-height:3.6rem}
.hero{grid-template-columns:1fr;min-height:calc(100svh - 5rem)}
.hero-copy{padding:2.4rem var(--edge)}
.hero h1{font-size:clamp(2.6rem,7vw,4rem);max-width:20ch}
.hero-art{min-height:0;aspect-ratio:1.6}
}
@media(max-width:560px){
.mast-content{justify-content:center;gap:.2rem;padding-block:.5rem}
.brand-logo{padding:.1rem 0;width:7.5rem}
nav{justify-content:center;width:100%;font-size:.72rem;gap:1.1rem}
.hero{margin-top:0;border-radius:0}
.hero-copy{padding:2rem var(--edge)}
.hero h1{font-size:clamp(2.5rem,10vw,3.3rem)}
.hero .eyebrow{font-size:.62rem}
}
@media print{.hero{min-height:0}.mast-content{min-height:0}}


.hero{display:flex;align-items:center;position:relative;isolation:isolate;min-height:calc(100svh - 6rem);overflow:hidden;background:#102c23}
.hero-art{position:absolute;inset:0;z-index:-3;width:100%;height:100%;min-height:100%;margin:0;aspect-ratio:auto}
.hero-art img{width:100%;height:100%;object-fit:cover;object-position:center 54%;animation:none!important;transform:scale(1.04);will-change:transform}
.hero-art:hover img{transform:scale(1.04)}
.hero-art::after{background:linear-gradient(90deg,rgba(5,27,20,.95) 0%,rgba(7,31,23,.86) 29%,rgba(8,29,22,.54) 51%,rgba(8,26,20,.08) 77%),linear-gradient(0deg,#061d1660,transparent 40%);z-index:1}
.hero-copy{width:62%;max-width:940px;position:relative;z-index:3;padding:clamp(2rem,4vw,4.5rem);padding-left:max(var(--edge),calc((100vw - 1440px)/2));}
.hero h1{max-width:17ch;font-size:clamp(3rem,4.7vw,5.4rem);text-wrap:balance;text-shadow:0 3px 28px #0002}
.hero-insights{max-width:49ch}
.hero-insight p{color:#f2f5eb}
.hero-icon{background:#e1f4b71a;backdrop-filter:blur(8px)}
.hero-action{box-shadow:0 6px 25px #0002}
.hero-vectors{position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden}
.product-float{position:absolute;width:100px;color:#eef5d4;filter:drop-shadow(0 4px 12px #08261d44);opacity:.76;will-change:transform}
.product-float svg{width:100%;height:auto;stroke:currentColor;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;fill:#d4edac08}
.product-float span{position:absolute;top:66%;left:45%;font:600 7px system-ui;letter-spacing:2px}
.float-bottle{right:5%;top:10%;width:100px;--rotate:13deg;--drift:18px}
.float-tube{right:35%;top:7%;width:76px;--rotate:-17deg;--drift:-15px;animation-delay:-3s!important}
.float-jar{right:8%;bottom:8%;width:130px;--rotate:-10deg;--drift:14px;animation-delay:-5s!important}
.float-spray{right:39%;bottom:7%;width:90px;--rotate:12deg;--drift:-18px;animation-delay:-2s!important}
.orbit{position:absolute;width:360px;height:360px;border:1px solid #e6f4cd26;border-radius:50%;right:-155px;top:8%}
.orbit-two{width:440px;height:440px;right:-195px;top:3%;border-style:dashed;border-color:#e6f4cd17}
.hero-spark{position:absolute;width:5px;height:5px;background:#e5f6b9;border-radius:50%;box-shadow:0 0 15px #d8f58b80;opacity:.6}
.spark-one{right:26%;top:19%}.spark-two{right:45%;top:53%}.spark-three{right:13%;bottom:21%}
@keyframes product-drift{0%,100%{transform:translate3d(0,0,0) rotate(var(--rotate))}50%{transform:translate3d(var(--drift),-22px,0) rotate(calc(var(--rotate) + 7deg))}}
@keyframes product-scene{0%,100%{transform:scale(1.04) translate3d(0,0,0)}50%{transform:scale(1.09) translate3d(-.6%,.5%,0)}}
@keyframes orbit-turn{to{transform:rotate(360deg)}}
@keyframes spark-breathe{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:.85;transform:translateY(-18px)}}
@media(prefers-reduced-motion:no-preference){
.fmcg-case-study:not(.motion-off) .hero-art img{animation:product-scene 24s ease-in-out infinite!important}
.fmcg-case-study:not(.motion-off) .product-float{animation:product-drift 9s ease-in-out infinite}
.fmcg-case-study:not(.motion-off) .orbit-two{animation:orbit-turn 90s linear infinite}
.fmcg-case-study:not(.motion-off) .hero-spark{animation:spark-breathe 7s ease-in-out infinite}
.fmcg-case-study:not(.motion-off) .spark-two{animation-delay:-3s}
.fmcg-case-study:not(.motion-off) .spark-three{animation-delay:-5s}
}
.hero.scene-paused *, .hero.scene-paused .hero-art img{animation-play-state:paused!important}
@media(min-width:1000px) and (max-height:850px){.hero-copy{padding-block:2rem}.hero h1{font-size:clamp(2.8rem,4vw,4.3rem);max-width:19ch}}
@media(max-width:1000px){.hero-copy{width:73%}.float-tube{right:24%}.float-spray{right:24%}.hero h1{font-size:clamp(2.7rem,5.4vw,4.4rem)}}
@media(max-width:800px){
.hero{min-height:calc(100svh - 5rem)}
.hero-copy{width:86%;padding:3rem var(--edge)}
.hero-art{aspect-ratio:auto;min-height:100%}
.hero-art img{object-position:63% center}
.hero-art::after{background:linear-gradient(90deg,#071f17ed,#071f17c4 50%,#071f1760),linear-gradient(0deg,#071f1770,transparent)}
.float-tube,.float-spray{display:none}.float-bottle{right:3%;top:8%;width:75px}.float-jar{right:4%;bottom:5%;width:95px}
}
@media(max-width:560px){
.hero-copy{width:100%;padding:2.7rem var(--edge) 3.2rem}
.hero h1{font-size:clamp(2.6rem,10.5vw,3.5rem);max-width:17ch}
.hero-art::after{background:linear-gradient(90deg,#071f17ed,#071f17c4 75%,#071f178c)}
.hero-insight p{font-size:.9rem}.hero-vectors{opacity:.35}.float-bottle{top:2%;right:-15px}.float-jar{bottom:1%;right:0}
.orbit{opacity:.7}
}
@media(prefers-reduced-motion:reduce){.hero-art img{animation:none!important;transform:none;will-change:auto}.product-float{animation:none;will-change:auto}}
@media print{.hero-vectors{display:none}.hero-art img{animation:none!important}.hero{min-height:0}}


main>article{position:relative;isolation:isolate}
main>article>.page-vector-field{position:absolute;inset:0;width:100%;max-width:none;margin:0;pointer-events:none;z-index:-1;overflow:hidden}
.page-vector{position:absolute;width:90px;color:#466b42;opacity:.22;--rotate:-12deg;--drift:12px;pointer-events:none}
.page-vector svg{display:block;width:100%;height:auto;stroke:currentColor;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;fill:#acc58d08}
.page-vector:nth-child(even){--rotate:16deg;--drift:-10px}
.page-vector:nth-child(3n){color:#8a9d55}
@media(prefers-reduced-motion:no-preference){.page-vector{animation:product-drift 11s ease-in-out infinite;animation-play-state:paused}.page-vector.in-view{animation-play-state:running}}
.fmcg-case-study.page-inactive .page-vector{animation-play-state:paused!important}
@media(max-width:800px){.page-vector{width:62px!important;opacity:.13}}
@media(prefers-reduced-motion:reduce){.page-vector{animation:none!important}}
@media print{.page-vector-field{display:none!important}}


.site-footer{position:relative;margin-top:3rem;padding:3.5rem 0 0;background:#e9eedf;border-top:1px solid #ced9c2;color:#415447}
.footer-grid{display:grid;grid-template-columns:1.15fr .8fr 1.2fr;gap:clamp(2rem,5vw,5rem);padding-bottom:3rem}
.footer-brand .brand-logo{width:12rem;padding:0;margin-bottom:1.2rem}
.site-footer .footer-tagline{font:500 1.3rem/1.3 Georgia,serif;color:#173e30;margin-bottom:.8rem}
.site-footer p{font-size:.88rem;line-height:1.75;max-width:39ch}
.site-footer h2{font:750 .72rem/1.5 system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;margin:0 0 1.2rem;color:#173e30}
.footer-navigation nav{display:flex;flex-direction:column;align-items:flex-start;gap:.55rem;font-size:.88rem}
.site-footer .footer-note{font-size:.78rem;color:#586754;margin-top:1rem}
.footer-bottom{display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;padding-top:1.3rem;padding-bottom:1.5rem;border-top:1px solid #ced9c2;font-size:.75rem}
.footer-bottom a{text-decoration:none;font-weight:650;color:#173e30}
.footer-bottom a:hover{text-decoration:underline}
@media(max-width:800px){.footer-grid{grid-template-columns:1fr 1fr}.footer-brand{grid-column:1/-1}.footer-brand .footer-about{max-width:55ch}}
@media(max-width:560px){.site-footer{padding-top:2.5rem}.footer-grid{grid-template-columns:1fr;gap:2rem}.footer-brand{grid-column:auto}.footer-navigation nav{width:auto;justify-content:start;align-items:flex-start}.footer-bottom{font-size:.7rem}.footer-bottom>span:nth-child(2){display:none}}


.brand-logo img{filter:none}
.hero-copy{width:66%}.hero h1{font-size:clamp(3rem,4.6vw,5.2rem);max-width:18ch;line-height:1.07}.hero-action{margin-top:1.4rem}
.findings{margin-top:1.5rem;scroll-margin-top:8rem}.findings ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem;list-style:none;padding:0;margin:0}
.findings li{display:grid;grid-template-columns:2.8rem minmax(0,1fr);gap:1rem;padding:1.6rem;background:#fff;border:1px solid var(--line);border-radius:1.2rem;box-shadow:0 8px 25px #143e3205;transition:transform .3s,box-shadow .3s}.findings li:hover{transform:translateY(-5px);box-shadow:0 14px 30px #143e3210}
.finding-icon{width:2.8rem;height:2.8rem;padding:.6rem;background:linear-gradient(135deg,#eaf5d7,#c4d9af);color:#214f36;border-radius:.9rem;box-shadow:inset 0 1px 0 #fff,0 4px 8px #143e3212}
.findings p{margin:0;color:var(--muted);font-size:.94rem;line-height:1.8}.findings strong{color:var(--forest)}
.plot>.split{padding-top:1.5rem;border-top:1px solid var(--line);margin-top:1.5rem}.plot>.split h3{font-size:1.35rem}.plot>.split p{color:var(--muted);font-size:.9rem}.plot>figcaption{font-weight:750;margin-bottom:1.4rem}
.leadership{min-height:21rem;display:flex;align-items:center;padding-right:32%;overflow:hidden}.leadership h2{max-width:16ch}
.insight-character{position:absolute;right:5%;bottom:1rem;width:clamp(170px,23vw,270px);z-index:2;filter:drop-shadow(0 12px 18px #061d1733);pointer-events:none}.insight-character svg{width:100%;height:auto}
.character-wave{transform-origin:176px 173px}.character-eyes{transform-box:fill-box;transform-origin:center}
.product-float svg{fill:#bbd99726;stroke:#e3f6bf;stroke-width:1.5;filter:drop-shadow(3px 5px 0 #123c2a55) drop-shadow(0 9px 14px #061d1744)}
.page-vector svg{fill:#9cc57c28;stroke-width:1.5;filter:drop-shadow(3px 5px 0 #a7bf972e)}.page-vector{opacity:.35}
@keyframes character-hover{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-12px) rotate(2deg)}}
@keyframes character-wave{0%,60%,100%{transform:rotate(0)}70%,90%{transform:rotate(16deg)}80%{transform:rotate(-5deg)}}
@keyframes character-blink{0%,44%,48%,100%{transform:scaleY(1)}46%{transform:scaleY(.12)}}
@media(prefers-reduced-motion:no-preference){.insight-character{animation:character-hover 6s ease-in-out infinite}.character-wave{animation:character-wave 7s ease-in-out infinite}.character-eyes{animation:character-blink 5s ease-in-out infinite}}
@media(max-width:800px){.hero-copy{width:90%}.hero h1{font-size:clamp(2.8rem,6vw,4.2rem)}.leadership{padding-right:35%}.insight-character{right:1%;width:190px}}
@media(max-width:560px){.hero-copy{width:100%}.hero h1{font-size:clamp(2.5rem,10vw,3.4rem)}.findings ul{grid-template-columns:1fr}.findings li{padding:1.2rem;gap:.75rem}.leadership{min-height:26rem;padding:2rem 1.5rem 15rem;align-items:flex-start}.insight-character{width:180px;right:calc(50% - 90px);bottom:.5rem}}
@media(prefers-reduced-motion:reduce){.insight-character,.character-wave,.character-eyes{animation:none!important}}


.fmcg-case-study{color-scheme:dark;--paper:#091810;--ink:#edf5e7;--forest:#173f2d;--muted:#afc1ad;--white:#14281c;--lime:#d8f58b;--mint:#182f20;--line:#304834;--bar:#87b36d}
.fmcg-case-study{background:radial-gradient(ellipse at 0 25%,#193222 0,transparent 45%),#091810;color:var(--ink)}
.mast{background:#0c1e15ed;border-color:#304834}
.brand-logo img{filter:none}
nav a{color:#b9cbb5}nav a:hover,nav a[aria-current]{color:#e3f8b8}nav a::after{background:#d8f58b}
:focus-visible{outline-color:#d8f58b}
.kpi{background:#15291d;border-color:#304834;box-shadow:0 8px 25px #0002}
.kpi:hover{border-color:#648852;box-shadow:0 15px 35px #0003}
.kpi strong{color:#edf5e7}.kpi span{color:#b4c5ac}
.kpi.feature{background:linear-gradient(135deg,#d8f58b,#b8dc75);border-color:#d8f58b}
.kpi.feature strong{color:#183b24}.kpi.feature span{color:#365027}
h2,h3{color:#ecf5e4}
.lede{color:#afc1ad}
.plot{background:#11251a;border-color:#304834;box-shadow:0 15px 45px #0002}
.plot-top::after{border-color:#36503a;color:#b2c5a8}
.chart tbody tr{border-color:#2a4230}
.chart tbody tr:not(.axis-line):hover{background:#1b3524}
.chart thead,.axis,.chart-note{color:#aebfa6}
.chart .top th,.chart .top .value{color:#d8f58b}
.category-icon{color:#d4e7c5;background:#25422c}
.track{background:repeating-linear-gradient(to right,#243b29 0,#243b29 calc(25% - 1px),#3b5540 calc(25% - 1px),#3b5540 25%)}
.bar{background:linear-gradient(90deg,#679c56,#afd478)}
.top .bar{background:linear-gradient(90deg,#9cce66,#dcf58e)}
.plot>.split{border-color:#304834}.plot>.split p{color:#afc1ad}
.split-bar span{background:#b5d779;color:#173622}
.split-bar span:last-child{background:#294431;color:#dcead3}
.compare{background:linear-gradient(120deg,#183021,#102219);border-color:#365037}
.compare>div:first-child::before{color:#b4d58c}
.compare>div>p{color:#b6c6ad}
.compare .result{background:#0c1d14;border-color:#304834;box-shadow:0 15px 40px #0002}
.category-choice{background:#203a28;border-color:#3a553b;color:#deebd3}
.category-choice:hover{background:#2a4730;border-color:#94b676;box-shadow:0 7px 18px #0002}
.category-choice[aria-pressed="true"]{background:#d8f58b;color:#17351f;border-color:#d8f58b;box-shadow:0 6px 18px #0002}
.comparison-caption{color:#b4c6aa;border-color:#304834}
.comparison-caption>span{color:#a5b99b}
.score-tag,.leader-score .score-tag{color:#a9c88c}
.score h3{color:#e4efdc}
.compare .score strong{color:#9bc87c}.compare .leader-score strong{color:#d8f58b}
.versus{border-color:#3c553c;color:#b7c8aa}
.comparison-track{background:repeating-linear-gradient(to right,#203627 0,#203627 calc(25% - 1px),#3b5140 calc(25% - 1px),#3b5140 25%)}
.comparison-track>span{background:#8ab569}.leader-track>span{background:#d8f58b}
.bar-label,.comparison-axis{color:#b5c9a9}
.gap-insight{background:#1d3525}
.compare .gap-insight strong{color:#d8edbf}
.compare .gap-insight p,.leader-ratio{color:#b7c9ab}.leader-ratio b{color:#d8f58b}
.findings li,.reading{background:#14291c;border-color:#304834;box-shadow:0 8px 25px #0002}
.findings p,.reading p{color:#b3c4ab}.findings strong{color:#e6f3d8}
.finding-icon{background:linear-gradient(135deg,#3b5d35,#25442c);color:#daf2b7;box-shadow:inset 0 1px 0 #6b885640,0 4px 8px #0002}
.leadership{background:radial-gradient(ellipse at 100% 100%,#345133,transparent 65%),#123522;border:1px solid #3b5a39}
.leadership h2{color:#d8f58b}
.page-vector{color:#a2ca80;opacity:.2}.page-vector:nth-child(3n){color:#d8ed9a}
.page-vector svg{fill:#86ac6020;filter:drop-shadow(3px 5px 0 #050f0944)}
.site-footer{background:#0e2016;border-color:#304834;color:#afc1a5}
.site-footer .footer-tagline,.site-footer h2{color:#d9edbd}
.site-footer .footer-note{color:#9cb18f}
.footer-bottom{border-color:#304834}.footer-bottom a{color:#d8f58b}
@media print{.fmcg-case-study{background:white;color:#152b1b}.plot,.kpi,.findings li,.result{background:white!important;color:#152b1b!important}}


.fmcg-case-study{color-scheme:dark;--paper:#18191b;--ink:#f4f4f2;--forest:#252729;--muted:#bfc3c7;--white:#252729;--lime:#f4d348;--mint:#252729;--line:#505357;--bar:#00b5e2}
.fmcg-case-study{background:radial-gradient(ellipse at 0 20%,#25292e 0,transparent 45%),#18191b;color:#f4f4f2}
.mast{background:#1c1e20ed;border-color:#4a4d50}
.brand-logo img{filter:none}
nav a{color:#c8cbd0}nav a:hover,nav a[aria-current]{color:#00b5e2}nav a::after{background:#00b5e2}
.read-progress{background:#f4d348}
:focus-visible{outline-color:#f4d348}
.hero{background:#18191b}.hero-art{background:#18191b}
.hero-art img{filter:saturate(.2)}
.hero-art::after{background:linear-gradient(90deg,#222426f5 0%,#222426db 30%,#22242680 55%,#22242624 80%),linear-gradient(0deg,#22242688,transparent 45%)}
.hero h1{color:#fff}.hero .eyebrow{color:#00b5e2}.hero strong{color:#f4d348}.hero-insight p{color:#eceef0}
.hero-icon{color:#f4d348;background:#ffffff12}
.hero-action{color:#242629;background:#f4d348;box-shadow:0 6px 25px #0003}.hero-action:hover{background:#ffe77a;color:#242629}
.hero-spark{background:#f4d348;box-shadow:0 0 16px #f4d34866}
.product-float{color:#00b5e2}.product-float svg{stroke:#60d5ef;fill:#00b5e210;filter:drop-shadow(3px 5px 0 #15171955)}
.orbit{border-color:#00b5e22e}.orbit-two{border-color:#f4d34826}
.kpi{background:#252729;border-color:#505357;box-shadow:0 8px 25px #0002}
.kpi:hover{border-color:#00b5e2;box-shadow:0 15px 35px #0003}
.kpi strong{color:#00b5e2}.kpi span{color:#c6c9ce}
.kpi.feature{background:linear-gradient(135deg,#f6db5b,#e8c33e);border-color:#f4d348}
.kpi.feature strong{color:#292b2d}.kpi.feature span{color:#424139}
h2,h3{color:#f2f3f4}.lede{color:#c1c5ca}
.plot{background:#222427;border-color:#505357;box-shadow:0 15px 45px #0002}
.plot-top::after{border-color:#505357;color:#c1c5ca}
.chart tbody tr{border-color:#494c50}.chart tbody tr:not(.axis-line):hover{background:#2c3034}
.chart thead,.axis,.chart-note{color:#b9bec5}
.chart .top th,.chart .top .value{color:#f4d348}
.category-icon{color:#55d4ef;background:#244653}
.track{background:repeating-linear-gradient(to right,#42464b 0,#42464b calc(25% - 1px),#5a5f65 calc(25% - 1px),#5a5f65 25%)}
.bar{background:linear-gradient(90deg,#008fb9,#00b5e2)}
.top .bar{background:linear-gradient(90deg,#d8ad23,#f7d94c)}
.plot>.split{border-color:#505357}.plot>.split p{color:#c1c5ca}
.split-bar span{background:#f4d348;color:#292b2d}
.split-bar span:last-child{background:#23566a;color:#edfaff}
.compare{background:linear-gradient(120deg,#292c30,#202326);border-color:#53575d}
.compare>div:first-child::before{color:#00b5e2}
.compare>div>p{color:#c1c5ca}
.compare .result{background:#25282b;border-color:#4b5056;box-shadow:0 15px 40px #0002}
.category-choice{background:#2b2f34;border-color:#555b62;color:#e6e9ec}
.category-choice:hover{background:#404a53;border-color:#00b5e2}
.category-choice[aria-pressed="true"]{background:#f4d348;color:#282b2e;border-color:#f4d348}
.comparison-caption{color:#c1c5ca;border-color:#4b5056}.comparison-caption>span{color:#b3bbc2}
.score-tag,.leader-score .score-tag{color:#77d9f0}.score h3{color:#f1f3f5}
.compare .score strong{color:#00b5e2}.compare .leader-score strong{color:#f4d348}
.versus{border-color:#555b62;color:#bac2ca}
.comparison-track{background:repeating-linear-gradient(to right,#3c4147 0,#3c4147 calc(25% - 1px),#565d65 calc(25% - 1px),#565d65 25%)}
.comparison-track>span{background:#00b5e2}.leader-track>span{background:#f4d348}
.bar-label,.comparison-axis{color:#c0c7ce}
.gap-insight{background:#292f35}.compare .gap-insight strong{color:#f4d348}
.compare .gap-insight p,.leader-ratio{color:#c2cad1}.leader-ratio b{color:#00b5e2}
.findings li,.reading{background:#25282c;border-color:#50565d}
.findings p,.reading p{color:#c3c8ce}.findings strong{color:#edf0f3}
.finding-icon{background:linear-gradient(135deg,#245b70,#283e4a);color:#5dd7f5;box-shadow:inset 0 1px 0 #69c4dd33,0 4px 8px #0002}
.leadership{background:radial-gradient(ellipse at 100% 100%,#265569,transparent 65%),#212529;border-color:#53616a}
.leadership h2{color:#f4d348}.leadership::after{border-color:#00b5e233;box-shadow:0 0 0 3rem #00b5e209,0 0 0 6rem #00b5e206}
.page-vector,.page-vector:nth-child(3n){color:#00b5e2;opacity:.24}
.page-vector:nth-child(even){color:#f4d348}.page-vector svg{fill:#00b5e212;filter:drop-shadow(3px 5px 0 #15171944)}
.site-footer{background:#16191c;border-color:#4a5057;color:#bec5cc}
.site-footer .footer-tagline,.site-footer h2{color:#f4d348}
.site-footer .footer-note{color:#aeb8c2}
.footer-bottom{border-color:#4a5057}.footer-bottom a{color:#00b5e2}
@media(max-width:800px){.hero-art::after{background:linear-gradient(90deg,#222426ed,#222426c4 50%,#22242660),linear-gradient(0deg,#22242670,transparent)}}
@media(max-width:560px){.hero-art::after{background:linear-gradient(90deg,#222426ed,#222426ce 75%,#22242699)}}


.footer-grid{grid-template-columns:1fr 1.15fr .8fr 1.4fr;gap:clamp(1.5rem,3vw,3rem)}
.footer-brand{min-width:0}
.footer-contact{min-width:0}
.footer-contact .contact-link{display:block;width:fit-content;max-width:100%;font-size:.95rem;line-height:1.6;color:#f0f2f4;text-decoration:none;margin-bottom:.7rem;overflow-wrap:anywhere;transition:color .2s}
.footer-contact .contact-link:hover{color:#00b5e2}
.footer-contact address{font-style:normal;font-size:.8rem;line-height:1.85;color:#aeb8c2;margin-top:1.15rem}
.footer-research .footer-about{margin:0 0 1.5rem;color:#e0e4e8;font-size:.9rem;line-height:1.75}
@media(max-width:1100px){.footer-grid{grid-template-columns:1fr 1fr;gap:2.5rem}.footer-brand{grid-column:auto}}
@media(max-width:560px){.footer-grid{grid-template-columns:1fr;gap:2rem}.footer-contact .contact-link{font-size:1rem}}


.footer-grid{grid-template-columns:1fr 1.2fr .85fr 1.35fr;gap:2.5rem}
.footer-brand{grid-column:1}.footer-contact{grid-column:2}.footer-navigation{grid-column:3}.footer-overview{grid-column:4}
.footer-overview .footer-about{margin:0;font-size:.9rem;line-height:1.8;color:#e0e4e8}
.footer-research{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr 1.2fr 2fr;align-items:start;gap:1.5rem;border-top:1px solid #4a5057;padding-top:2rem;margin-top:.3rem}
.footer-research h2{margin:0}
.footer-research p{margin:0;max-width:none}
.footer-research .footer-note{margin:0}
@media(max-width:1100px){
.footer-grid{grid-template-columns:1fr 1fr}
.footer-brand,.footer-contact,.footer-navigation,.footer-overview{grid-column:auto}
.footer-research{grid-template-columns:1fr 1fr}
.footer-research h2{grid-column:1/-1}
.footer-research .footer-note{grid-column:1/-1}
}
@media(max-width:560px){
.footer-grid{grid-template-columns:1fr;gap:2rem}
.footer-research{grid-template-columns:1fr;gap:1rem}
.footer-research h2,.footer-research .footer-note{grid-column:auto}
}


.footer-grid{grid-template-columns:.9fr 1.25fr 1.2fr 1.2fr;gap:2.5rem}
.footer-grid>.footer-brand{grid-column:1/-1;display:flex;align-items:center;gap:2rem;padding-bottom:1.8rem;border-bottom:1px solid #4a5057}
.footer-brand .brand-logo{margin:0}
.site-footer .footer-brand .footer-tagline{margin:0}
.footer-grid>.footer-navigation,.footer-grid>.footer-research,.footer-grid>.footer-overview,.footer-grid>.footer-contact{grid-column:auto}
.footer-grid>.footer-research{display:block;border:0;padding:0;margin:0}
.footer-research h2{margin:0 0 1.2rem}
.footer-research p{margin:0 0 .65rem}
.footer-research .footer-note{margin-top:1rem}
@media(max-width:1100px){.footer-grid{grid-template-columns:1fr 1fr}}
@media(max-width:560px){.footer-grid{grid-template-columns:1fr}.footer-grid>.footer-brand{align-items:flex-start;flex-direction:column;gap:1rem}}


.footer-grid{grid-template-columns:1.3fr .85fr 1.2fr 1.15fr;gap:clamp(1.5rem,3vw,3rem)}
.footer-grid>.footer-brand{grid-column:auto;display:block;padding:0;border:0}
.footer-brand .brand-logo{margin-bottom:1.2rem}
.site-footer .footer-brand .footer-tagline{margin-bottom:.8rem}
.footer-brand .footer-about{margin:0;color:#e0e4e8;font-size:.88rem;line-height:1.75}
.footer-grid>.footer-navigation,.footer-grid>.footer-research,.footer-grid>.footer-contact{grid-column:auto}
@media(max-width:1100px){.footer-grid{grid-template-columns:1fr 1fr}}
@media(max-width:560px){.footer-grid{grid-template-columns:1fr}}


.leadership{display:grid;grid-template-columns:minmax(0,1fr) 280px;gap:3rem;align-items:center;padding:clamp(1.5rem,4vw,3.5rem);overflow:hidden}
.contact-cta-copy{position:relative;z-index:3;max-width:620px}
.contact-eyebrow{font-size:.7rem!important;font-weight:750;letter-spacing:.14em;color:#00b5e2!important}
.leadership h2{max-width:16ch;margin-bottom:1.2rem}
.leadership .contact-intro{font-size:.96rem;line-height:1.75;color:#c4ccd3;max-width:48ch;margin-bottom:1.4rem}
.contact-methods{display:inline-flex;gap:.4rem;background:#20282e;border:1px solid #53616a;padding:.35rem;border-radius:99px}
.contact-method{padding:.65rem 1.2rem;border:0;border-radius:99px;background:transparent;color:#dce4eb;font-weight:700;font-size:.88rem;transition:background .25s,color .25s}
.contact-method[aria-pressed="true"]{background:#f4d348;color:#25282b}
.contact-method:hover:not([aria-pressed="true"]){background:#3a4b57}
.contact-details{margin-top:1.3rem;min-height:4.5rem}
#contact-direct{color:#59d6f5;font-size:clamp(1rem,1.8vw,1.25rem);font-weight:650;text-decoration:none;overflow-wrap:anywhere}
#contact-direct:hover{text-decoration:underline}
.leadership #contact-help{color:#b9c5cf;font-size:.8rem;margin-top:.5rem}
.contact-qr-card{z-index:3;position:relative;margin:0;background:#242b30;border:1px solid #58646c;border-radius:1.3rem;padding:1.25rem;text-align:center;box-shadow:0 20px 45px #0003}
.contact-qr-surface{background:#fff;border-radius:.65rem;padding:.35rem;aspect-ratio:1}
.contact-qr-surface img{display:block;width:100%;height:100%;aspect-ratio:1}
.contact-qr-surface img[hidden]{display:none!important}
.contact-qr-card figcaption{margin-top:1rem;font-size:.94rem;font-weight:700;color:#f3f5f7}
.contact-qr-note{display:block;font-size:.7rem;color:#aebdc9;margin-top:.4rem}
.leadership .insight-character{width:95px;right:315px;bottom:-8px;opacity:.65;z-index:1}
@media(max-width:800px){.leadership{grid-template-columns:minmax(0,1fr) 235px;gap:1.5rem}.contact-qr-card{padding:1rem}.leadership .insight-character{display:none}}
@media(max-width:560px){.leadership{grid-template-columns:1fr;padding:1.6rem;gap:1.5rem}.contact-qr-card{width:min(100%,270px);justify-self:center}.contact-details{min-height:0}.leadership h2{font-size:2.4rem}}

.leadership #leadership-heading{color:#fff}

.comparison-bars .bar-label{font-size:1.05rem;line-height:1.5;font-weight:700}
#contact-help,.contact-qr-note{display:none!important}
@media(max-width:560px){.comparison-bars .bar-label{font-size:.95rem}}


.category-choice{padding:1.25rem;min-height:12rem}
.category-choice .choice-name{font-size:1rem;line-height:1.45;min-height:2.9em}
.category-choice .choice-value{font-size:2.65rem;margin-top:.85rem}
.category-choice .choice-state{font-size:.74rem;margin-top:.85rem}
@media(max-width:560px){
.category-choice{padding:1rem;min-height:10.5rem}
.category-choice .choice-name{font-size:.95rem;min-height:2.9em}
.category-choice .choice-value{font-size:2.3rem}
}

.brand-logo img{filter:brightness(0) invert(1)}.site-footer .footer-brand .footer-tagline{color:#fff}
.hero h1{color:#fff}`;

export default reportStyles;
