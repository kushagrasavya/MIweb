export default `
.hadagumi-report .strip>div.aging-summary{display:flex;flex-direction:column;justify-content:center}
.brand-strip{display:flex;gap:16px;overflow-x:auto;padding-bottom:12px;scroll-snap-type:x proximity}
.brand-strip article{flex:1 0 180px;min-width:0;height:90px;padding:20px;background:#fff;border-radius:12px;display:grid;place-items:center;scroll-snap-align:start}
.brand-strip img{width:100%;height:50px;object-fit:contain}
.brand-strip:focus-visible{outline:2px solid var(--mint);outline-offset:5px}
.hadagumi-report{font-family:'Urbanist',sans-serif}
.hadagumi-report :is(h1,h2,h3,p,button,a,strong,address){font-family:'Urbanist',sans-serif}
.hadagumi-report :is(.eyebrow,.date,.video-label,.gallery figcaption,.patent-bar-row>span,.aging-visual>span){font-family:'DM Mono',monospace}
.hadagumi-report .contact-card h2{font-family:'Urbanist',sans-serif}
.gummy-character{display:block;width:150px;height:150px;flex:none;overflow:visible;transform-origin:center bottom}
.survey-visual{height:180px;display:flex;align-items:center;justify-content:center;gap:4px}
.data-ring{color:#d8fc9e;width:170px;max-width:100%;flex:none}.data-ring svg{width:100%;display:block}
.survey-visual .gummy-character{width:110px;height:140px}
.aging-visual{height:180px;display:flex;flex-direction:column;justify-content:center;gap:14px}.aging-cells{display:grid;grid-template-columns:repeat(10,1fr);gap:6px}.aging-cells span{aspect-ratio:1;border-radius:5px;background:#ffbfd0;box-shadow:0 0 12px #ffbfd015}.aging-visual>span{font-size:.8rem;color:#ffbfd0}
.patent-bars{height:180px;display:flex;flex-direction:column;justify-content:center;gap:10px}.patent-bar-row{display:grid;grid-template-columns:93px 1fr 16px;align-items:center;gap:9px}.patent-bar-row>span{font-size:.66rem}.patent-bar-row>div{display:flex;gap:5px}.patent-bar-row i{display:block;width:45%;height:17px;transform-origin:left;background:#a9dfee;border-radius:4px}.hadagumi-report .strip .patent-bar-row strong{font-size:.8rem;letter-spacing:0;color:#a9dfee}
.card-companion{display:flex;justify-content:flex-end;padding:12px 18px 0;background:linear-gradient(135deg,#c6efbd12,transparent)}.card-companion .gummy-character{width:112px;height:112px}
.stack-stage .test{display:flex;gap:26px;align-items:center}.takeaway-copy{min-width:0}.precedent>.data-ring{align-self:center;width:190px;color:#ffdd57;margin-bottom:14px}
.benchmark:hover .gummy-character{filter:drop-shadow(0 0 10px #d8fc9e30)}
@media(max-width:900px){.strip{grid-template-columns:1fr}.strip>div{display:grid;grid-template-columns:minmax(170px,.8fr) 1fr;align-items:center;gap:8px 20px}.strip>div>div,.strip>div>figure{grid-row:span 2}.strip>div>p{margin:0}.survey-visual .gummy-character{display:none}}
@media(max-width:500px){.strip>div{grid-template-columns:130px 1fr;padding:16px;gap:8px 14px}.survey-visual,.aging-visual,.patent-bars{height:150px}.patent-bar-row{grid-template-columns:62px 1fr 12px;gap:4px}.patent-bar-row>span{font-size:.53rem}.aging-cells{gap:3px}.data-ring{width:130px}.stack-stage .test{gap:10px;align-items:flex-start}.stack-stage .gummy-character{width:80px;height:100px}.stack-stage .test p{font-size:1rem}.card-companion .gummy-character{width:100px;height:100px}}
.hadagumi-report{position:relative;isolation:isolate;overflow-x:clip}
.reading-progress{position:fixed;inset:0 0 auto;height:3px;z-index:20;background:#d8fc9e;box-shadow:0 0 14px #d8fc9e;transform-origin:left;pointer-events:none}
.cursor-glow{position:fixed;top:-280px;left:-280px;width:560px;height:560px;pointer-events:none;z-index:1;background:radial-gradient(circle,#d8fc9e0b,transparent 68%)}
.hero{position:relative;isolation:isolate}.hero>*{min-width:0}
.bound{width:calc(100% - clamp(32px,7vw,128px));max-width:none}
#overview{padding-top:0;background:radial-gradient(ellipse at 15% 30%,#21413780,transparent 65%)}
.hero{grid-template-columns:1.15fr 1fr;gap:clamp(24px,4vw,64px);min-height:calc(100svh - var(--nav));padding-block:clamp(28px,4vh,52px)}
.hero .ambient-mesh{inset:0 -5vw}
.hero-media{width:100%}
.hero-visual{background:#f0eeee;border:1px solid #ffffff30;box-shadow:0 24px 64px #0003}
.hero-visual img{height:auto;max-height:calc(100svh - 190px);width:100%;object-fit:contain;object-position:center}
.hero h1{max-width:none;font-size:clamp(3rem,4.8vw,5.5rem);line-height:1.06;text-wrap:balance}
.hero .sub{max-width:48ch}
@media(max-width:650px){.hero{grid-template-columns:1fr;min-height:0;padding-block:32px}.hero h1{font-size:clamp(2.6rem,9vw,3.8rem)}.hero-visual img{max-height:none}.hero-media{transform:none!important}}
.ambient-mesh{position:absolute;inset:-50px;overflow:hidden;z-index:-1;pointer-events:none}.ambient-mesh>div{position:absolute;inset:0;background:radial-gradient(ellipse at 20% 20%,#d8fc9e1a,transparent 55%),radial-gradient(ellipse at 75% 70%,#5ae5be22,transparent 55%);animation:mesh-drift 16s ease-in-out infinite alternate}
@keyframes mesh-drift{to{transform:translate(18px,-12px) scale(1.06)}}
.word-mask{display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:.1em;margin-bottom:-.1em}.word-mask>span{display:inline-block}
.button{position:relative;overflow:hidden}.button:after{content:'';position:absolute;inset:-50%;background:linear-gradient(105deg,transparent 40%,#ffffff66 50%,transparent 60%);transform:translateX(-100%);pointer-events:none}.button:hover:after{transform:translateX(100%);transition:transform .8s}
.benchmark{position:relative;transform-style:preserve-3d}.benchmark:after{content:'';position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px #d8fc9e;opacity:0;pointer-events:none;transition:opacity .3s}.benchmark:hover:after{opacity:.7}
.benchmark-grid{grid-template-columns:1.15fr 1fr 1fr;align-items:start}.benchmark:nth-child(2){margin-top:28px}.benchmark:nth-child(3){margin-top:56px}
.brand-motion{margin-top:38px}.supplier-marquee{position:relative;padding-top:35px}.marquee-control{position:absolute;right:0;top:0;border:1px solid var(--line);border-radius:20px;background:var(--room);color:var(--mint);cursor:pointer;padding:4px 12px}.marquee-window{overflow:hidden;margin-top:10px}.marquee-track{display:flex;width:max-content;will-change:transform}.marquee-group{display:flex;gap:16px;padding-right:16px}.marquee-group article{width:200px;height:85px;padding:20px;background:white;border-radius:12px;display:grid;place-items:center}.marquee-group img{width:100%;height:45px;object-fit:contain}
#pilot .tests{display:block}.stack-stage{margin-bottom:20px}.stack-stage .test{min-height:180px}.stack-stage .test p{max-width:65ch!important;font-size:1.1rem}.stack-stage .test strong{font-size:clamp(1.4rem,3vw,2.4rem)}
.contact-options label{position:relative;isolation:isolate}.contact-label{position:relative;z-index:1}.contact-pill{position:absolute;inset:0;background:#ffdd57;border-radius:999px;z-index:0}
#contact-by-email:checked~.contact-options label[for="contact-by-email"],#contact-by-phone:checked~.contact-options label[for="contact-by-phone"]{background:transparent}
@media(min-width:900px) and (min-height:700px){.stack-stage{position:sticky;top:calc(90px + var(--stack-index)*24px)}#pilot .tests{padding-bottom:70px}}
.present .stack-stage{position:static}.present .stack-stage .test{min-height:0}.present .brand-motion{display:none}
@media(max-width:760px){.benchmark-grid{grid-template-columns:1fr}.benchmark:nth-child(n){margin-top:0}.marquee-group article{width:150px}.cursor-glow{display:none}.benchmark{display:block}.hero-media{transform:none!important}}
@media(prefers-reduced-motion:reduce){.ambient-mesh,.cursor-glow{display:none}.word-mask>span{transform:none!important}.marquee-copy,.marquee-window:nth-of-type(2){display:none}.marquee-track{transform:none!important}.marquee-window{overflow-x:auto}.stack-stage{position:static}.button:after{display:none}}
.hadagumi-report .video-label{font-size:clamp(.95rem,1.1vw,1.15rem);padding:14px 18px;line-height:1.5}
.hadagumi-report .mini-video span{font-size:clamp(1.05rem,1.25vw,1.3rem);padding:16px 18px;line-height:1.35}
.hadagumi-report .steps{gap:14px;margin-top:20px}
.hadagumi-report .steps li{font-size:clamp(1.05rem,1.25vw,1.3rem);line-height:1.35;min-height:84px;padding:18px;grid-template-columns:38px 1fr;gap:14px;border:1px solid #42625880;border-radius:16px}
.hadagumi-report .steps svg{width:36px;height:36px}
.hadagumi-report .strip{background:transparent;border:0;gap:20px;overflow:visible}
.hadagumi-report .strip>div{border:1px solid #426258;border-radius:22px;padding:clamp(22px,2.3vw,36px);background:linear-gradient(145deg,#203d34,#152e29)}
.hadagumi-report .strip>div>strong{font-size:clamp(2rem,3vw,3.3rem);margin-top:22px;letter-spacing:-.045em}
.hadagumi-report .strip>div>p{font-size:clamp(1rem,1.15vw,1.2rem);line-height:1.55;margin-top:12px}
.aging-visual,.patent-bars,.survey-visual{height:190px}
.aging-visual{gap:18px;padding:14px 0}
.aging-cells{grid-template-columns:repeat(10,1fr);gap:10px;max-width:340px;width:100%;margin:auto}
.aging-cells span{width:100%;max-width:19px;justify-self:center;border-radius:50%;background:#efb9ca;box-shadow:none}
.aging-axis{display:flex;justify-content:space-between;border-top:1px solid #efb9ca40;padding-top:10px;color:#d6b7c0;font:500 .8rem 'DM Mono',monospace}
.patent-bars{gap:14px}
.patent-bar-row{grid-template-columns:100px 1fr 24px;gap:14px}
.patent-bar-row>span{font-size:.82rem;color:#e2eee8}
.patent-bar-row>div{background:#ffffff08;border-radius:8px;height:13px;gap:0;overflow:hidden}
.patent-bar-row i{height:13px;border-radius:0;width:50%;background:#96d7d9}
.hadagumi-report .strip .patent-bar-row strong{font:700 1rem 'Urbanist',sans-serif;color:#b7e9e7;text-align:right}
@media(max-width:900px){.hadagumi-report .strip>div{display:block}.aging-cells{max-width:360px}.aging-visual,.patent-bars,.survey-visual{height:180px}.survey-visual .gummy-character{display:block}}
@media(max-width:650px){.hadagumi-report .steps{grid-template-columns:1fr 1fr;gap:10px}.hadagumi-report .steps li{grid-template-columns:1fr;gap:10px;font-size:1.05rem;padding:16px}.hadagumi-report .strip>div{padding:24px}.patent-bar-row{grid-template-columns:95px 1fr 20px;gap:10px}.patent-bar-row>span{font-size:.78rem}.hadagumi-report .strip>div>strong{font-size:2.4rem}.aging-cells{gap:8px}}
.hadagumi-report .strip>div.stat-summary{display:flex;flex-direction:column;justify-content:flex-start;gap:16px;min-height:0}
.hadagumi-report .strip>div.stat-summary>strong{margin:0;line-height:1.1}
.hadagumi-report .strip>div.stat-summary>p{margin:0}
.hadagumi-report #pilot .tests{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;padding-bottom:0;align-items:stretch}
.hadagumi-report #pilot .tests>.test{display:block;margin:0;padding:clamp(24px,2.2vw,36px);border:1px solid #426258;border-top:2px solid #a9c77e;border-radius:20px;background:linear-gradient(135deg,#244239,#1b352e)}
.hadagumi-report #pilot .test strong{display:block;color:#d8fc9e;font-size:clamp(1.4rem,1.8vw,1.9rem);font-weight:800;line-height:1.2;letter-spacing:-.025em}
.hadagumi-report #pilot .test p{margin-top:14px;max-width:34ch;font-size:clamp(1rem,1.15vw,1.2rem);line-height:1.5}
@media(max-width:760px){.hadagumi-report #pilot .tests{grid-template-columns:1fr}}
`;
