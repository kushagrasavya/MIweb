const reportStyles = String.raw`:host{all:initial;display:block;font:16px/normal system-ui,sans-serif;cursor:auto;}

    .mn-sweat { --ink:#142623; --quiet:#425653; --dark:#102d2a; --paper:#f6f5ef; --rule:#d9dfd6;
      margin:0; color:var(--ink); background:var(--paper); font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif; }
    .mn-sweat *, .mn-sweat *::before, .mn-sweat *::after { box-sizing:border-box; }
    .mn-sweat h1, .mn-sweat h2, .mn-sweat h3, .mn-sweat p, .mn-sweat figure { margin:0; }
    .mn-sweat a { color:#175449; text-underline-offset:.21em; text-decoration-thickness:1px; }
    .mn-sweat a:hover { text-decoration-thickness:2px; }
    .mn-sweat a:focus-visible { outline:2px solid #175449; outline-offset:4px; border-radius:2px; }
    .mn-sweat .mn-shell { width:min(1160px,calc(100% - 64px)); margin-inline:auto; }
    .mn-sweat .mn-article { padding-block:26px 35px; }
    .mn-sweat .mn-mast { display:flex; align-items:center; justify-content:space-between; gap:14px; padding:0 0 16px; }
    .mn-sweat .mn-kicker { font-size:.71rem; font-weight:750; letter-spacing:.13em; text-transform:uppercase; }
    .mn-sweat .mn-mast .mn-kicker { color:var(--quiet); }
    .mn-sweat .mn-hero { background:#102d2a; color:#f8f7ed; border-radius:23px; padding:clamp(28px,5.3vw,68px); display:grid;
      grid-template-columns:minmax(0,1.6fr) minmax(0,1fr); align-items:center; gap:clamp(12px,3vw,42px); overflow:hidden; }
    .mn-sweat .mn-hero h1 { font:500 clamp(1.9rem,3.75vw,3.45rem)/1.06 Georgia,serif; letter-spacing:-.05em; }
    .mn-sweat .mn-hero h1 span { display:block; color:#dbef9e; font-size:1.28em; line-height:.98; margin-bottom:.16em; }
    .mn-sweat .mn-hero p { color:#e1e9db; font-size:clamp(1.14rem,1.85vw,1.38rem); margin-top:24px; max-width:37ch; }
    .mn-sweat .mn-moments { margin:8px 0 0; padding-inline-start:1.55em; color:#e1e9db; }
    .mn-sweat .mn-moments li { padding-inline-start:.25em; margin-block:4px; }
    .mn-sweat .mn-moments li::marker { color:#dbef9e; font-weight:700; }
    .mn-sweat .mn-hero svg { display:block; width:100%; max-width:410px; margin-inline:auto; }
    .mn-sweat .mn-benchmarks { margin-top:40px; }
    .mn-sweat .mn-benchmarks > h2 { margin-bottom:15px; font:700 clamp(1.85rem,3.3vw,2.65rem)/1.12 Georgia,serif; letter-spacing:-.04em; }
    .mn-sweat .mn-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; }
    .mn-sweat .mn-card { display:flex; flex-direction:column; min-width:0; overflow:hidden; border:1px solid var(--rule); border-radius:17px; background:#fffefa; }
    .mn-sweat .mn-figure { background:var(--tint); color:var(--accent); }
    .mn-sweat .mn-figure svg { display:block; width:100%; height:auto; }
    .mn-sweat .mn-body { display:flex; flex-direction:column; flex:1; padding:20px clamp(15px,2.1vw,26px) 22px; }
    .mn-sweat .mn-body > .mn-kicker { color:var(--accent); margin-bottom:6px; }
    .mn-sweat .mn-kicker-prominent { font-size:.84rem; font-weight:850; }
    .mn-sweat .mn-body h3 { min-block-size:2.2em; font:600 clamp(1.38rem,2.25vw,1.83rem)/1.1 Georgia,serif; letter-spacing:-.04em; }
    .mn-sweat .mn-pack { display:grid; place-items:center; margin-top:9px; min-height:187px; padding:10px; border:1px solid var(--rule); border-radius:11px; background:#fff; }
    .mn-sweat .mn-product-logo {
      display:grid; place-items:center; width:116px; height:52px; margin-top:10px;
      padding:7px 10px; background:#fff; border-radius:8px; border:1px solid #646a70;
    }
    .mn-sweat .mn-product-logo img { display:block; max-width:100%; max-height:100%; width:auto; height:auto; }
    .mn-sweat .mn-pack a { display:block; width:100%; max-width:240px; }
    .mn-sweat .mn-pack img { display:block; width:100%; max-width:240px; height:165px; object-fit:contain; }
    .mn-sweat .mn-claim { margin-top:9px; color:var(--quiet); font-size:1.02rem; line-height:1.45; }
    .mn-sweat .mn-claim-details { margin:10px 0 0; padding:0; display:grid; gap:7px; font-size:.95rem; line-height:1.45; }
    .mn-sweat .mn-claim-details li { list-style:none; color:var(--quiet); }
    .mn-sweat .mn-claim-details strong { color:var(--mn-gold); font-size:1.12em; }
    .mn-sweat .mn-claim-sources { display:flex; flex-wrap:wrap; column-gap:12px; row-gap:3px; margin:9px 0 16px; }
    .mn-sweat .mn-claim-sources a { font-size:.77rem; font-weight:650; }
    .mn-sweat .mn-move { margin-top:auto; border-top:1px solid var(--rule); padding-top:13px; }
    .mn-sweat .mn-move strong { display:block; font-size:1rem; line-height:1.25; margin:4px 0; }
    .mn-sweat .mn-move p { color:var(--quiet); font-size:.88rem; line-height:1.42; }
    .mn-sweat .mn-data { display:grid; grid-template-columns:auto minmax(0,1fr); align-items:center; gap:clamp(16px,3vw,38px);
      margin-top:20px; background:#eaf1df; padding:20px clamp(18px,3.5vw,37px); border-radius:15px; }
    .mn-sweat .mn-stat { color:#183f34; font:500 clamp(2.8rem,5.6vw,5.15rem)/.9 Georgia,serif; letter-spacing:-.065em; white-space:nowrap; }
    .mn-sweat .mn-data h2 { font-size:1rem; line-height:1.25; }
    .mn-sweat .mn-data p { font-size:.91rem; color:var(--quiet); margin-top:4px; }
    .mn-sweat .mn-data a { font-size:.8rem; font-weight:680; display:inline-block; margin-top:6px; }
    .mn-sweat .mn-close { margin-top:24px; padding:clamp(20px,4vw,43px); border-radius:17px; background:var(--dark); color:#f8f7ed; display:grid; gap:11px; }
    .mn-sweat .mn-close h2 { color:#dbef9e; font:500 clamp(1.8rem,3.35vw,2.65rem)/1.17 Georgia,serif; letter-spacing:-.025em; }
    .mn-sweat .mn-close p { color:#e1e9db; font-size:clamp(1.08rem,1.65vw,1.16rem); max-width:65ch; }
    @media (max-width:820px) {
      .mn-sweat .mn-shell { width:calc(100% - 36px); }
      .mn-sweat .mn-grid { gap:10px; }
    }
    @media (max-width:650px) {
      .mn-sweat .mn-article { padding-top:17px; }
      .mn-sweat .mn-hero { grid-template-columns:1fr; gap:12px; }
      .mn-sweat .mn-hero svg { max-width:260px; }
      .mn-sweat .mn-grid { grid-template-columns:1fr; gap:16px; }
      .mn-sweat .mn-benchmarks { margin-top:30px; }
      .mn-sweat .mn-body { padding-inline:20px; }
      .mn-sweat .mn-body h3 { min-block-size:0; }
    }
    @media (max-width:390px) {
      .mn-sweat .mn-hero { padding-inline:21px; }
      .mn-sweat .mn-data { grid-template-columns:1fr; gap:10px; }
    }

    /* Presentation enhancements */
    .mn-sweat {
      background:
        radial-gradient(ellipse at 12% 0%, #e7edda 0%, transparent 37rem),
        radial-gradient(ellipse at 98% 39%, #eee6ea 0%, transparent 36rem),
        var(--paper);
    }
    .mn-sweat .mn-mast { padding-bottom:19px; }
    .mn-sweat .mn-hero {
      isolation:isolate; position:relative; border:1px solid #2c5144; border-radius:29px;
      background:radial-gradient(ellipse at 78% 45%, #2a5545 0%, #163b35 35%, #102d2a 73%);
      box-shadow:0 21px 46px -26px #173a2fba;
    }
    .mn-sweat .mn-hero::before {
      content:""; position:absolute; inset:0; z-index:-1; pointer-events:none;
      background:repeating-linear-gradient(115deg, transparent 0 26px, #dce8b80b 27px 28px);
      mask-image:linear-gradient(90deg, transparent 25%, #000 85%);
    }
    .mn-sweat .mn-hero > div { position:relative; z-index:1; }
    .mn-sweat .mn-hero > svg { filter:drop-shadow(0 14px 16px #081d1966); }
    @media (prefers-reduced-motion:no-preference) and (hover:hover) and (pointer:fine) {
      .mn-sweat .mn-hero > svg:hover .mn-hero-spray { animation:mn-hero-spray 750ms ease-out; }
    }
    @keyframes mn-hero-spray {
      0%, 100% { opacity:1; translate:0 0; }
      64% { opacity:.35; translate:8px -3px; }
    }
    .mn-sweat .mn-moments { display:grid; gap:6px; max-width:36ch; padding-inline-start:0; margin-top:10px; font-size:clamp(1.16rem,1.72vw,1.29rem); line-height:1.4; }
    .mn-sweat .mn-moments li {
      margin:0; list-style-position:inside; padding:7px 11px; border:1px solid #dbeeb52b;
      border-radius:8px; background:#dbeeb50b;
    }
    .mn-sweat .mn-moments li::marker { font-variant-numeric:tabular-nums; }
    .mn-sweat .mn-benchmarks { margin-top:clamp(36px,6vw,62px); }
    .mn-sweat .mn-benchmarks > h2 { display:flex; align-items:center; gap:16px; margin-bottom:21px; }
    .mn-sweat .mn-benchmarks > h2::after { content:""; height:1px; flex:1; background:linear-gradient(90deg,#a6b6a7,transparent); }
    .mn-sweat .mn-card {
      border-radius:20px; border-color:#d6dfd4;
      box-shadow:0 10px 22px -16px #263d335e;
    }
    .mn-sweat .mn-figure {
      overflow:hidden; border-bottom:1px solid #24382e1c;
      background:radial-gradient(ellipse at 50% 42%, #ffffff63 0%, transparent 76%), var(--tint);
    }
    .mn-sweat .mn-pack {
      background:#fff; box-shadow:inset 0 0 0 3px #f8f8f4;
      overflow:hidden;
    }
    .mn-sweat .mn-pack img { transform-origin:center; }
    .mn-sweat .mn-claim-sources a {
      padding:2px 7px; border:1px solid #dce3d8; border-radius:5px; background:#f5f8f1;
    }
    .mn-sweat .mn-move {
      background:linear-gradient(120deg, var(--tint), #fffdf8);
      border:0; border-inline-start:3px solid var(--accent); border-radius:2px 10px 10px 2px;
      padding:12px 12px 13px;
    }
    .mn-sweat .mn-move .mn-kicker { color:var(--accent); }
    .mn-sweat .mn-data {
      margin-top:26px; border:1px solid #d3dec8;
      background:linear-gradient(112deg,#dcebc9,#eff3e7 66%);
      box-shadow:0 12px 22px -19px #35492e7d;
    }
    .mn-sweat .mn-stat { padding-inline-end:clamp(14px,3vw,35px); border-inline-end:1px solid #aaba9e; }
    .mn-sweat .mn-close {
      background:radial-gradient(ellipse at 92% 0%,#37604b 0%,transparent 50%), var(--dark);
      border:1px solid #2c5144; border-radius:20px;
      box-shadow:0 18px 34px -24px #173a2fac;
    }
    .mn-sweat .mn-card:focus-within { border-color:var(--accent); }
    .mn-sweat .mn-pack a:focus-visible { outline-offset:1px; }
    @media (hover:hover) and (pointer:fine) {
      .mn-sweat .mn-card:hover {
        border-color:var(--accent);
        box-shadow:0 21px 37px -23px #263d338f;
      }
    }
    @media (prefers-reduced-motion:no-preference) {
      .mn-sweat .mn-hero > div { animation:mn-sweat-arrive 650ms cubic-bezier(.2,.7,.2,1) both; }
      .mn-sweat .mn-hero > svg { animation:mn-sweat-arrive 800ms 110ms cubic-bezier(.2,.7,.2,1) both; }
      .mn-sweat .mn-card { transition:transform 240ms ease, box-shadow 240ms ease, border-color 240ms ease; }
      .mn-sweat .mn-figure svg, .mn-sweat .mn-pack img { transition:transform 380ms cubic-bezier(.2,.7,.2,1); }
      .mn-sweat .mn-pack a:focus-visible img { transform:scale(1.045); }
      @media (hover:hover) and (pointer:fine) {
        .mn-sweat .mn-card:hover { transform:translateY(-5px); }
        .mn-sweat .mn-card:hover .mn-figure svg { transform:scale(1.07); }
        .mn-sweat .mn-pack a:hover img { transform:scale(1.065); }
      }
      @supports (animation-timeline:view()) and (animation-range:entry 0% entry 100%) {
        .mn-sweat .mn-figure svg, .mn-sweat .mn-stat {
          animation:mn-sweat-scroll-in linear both;
          animation-timeline:view();
          animation-range:entry 0% entry 100%;
        }
      }
    }
    @keyframes mn-sweat-arrive {
      from { opacity:0; transform:translateY(15px); }
      to { opacity:1; transform:translateY(0); }
    }
    @keyframes mn-sweat-scroll-in {
      from { opacity:.65; translate:0 12px; }
      to { opacity:1; translate:0 0; }
    }
    @media (max-width:650px) {
      .mn-sweat .mn-hero { border-radius:22px; }
      .mn-sweat .mn-benchmarks { margin-top:34px; }
    }
    @media (max-width:390px) {
      .mn-sweat .mn-stat { padding:0; border:0; }
    }
    @media print {
      .mn-sweat .mn-hero > div, .mn-sweat .mn-hero > svg, .mn-sweat .mn-figure svg, .mn-sweat .mn-stat {
        animation:none !important; filter:none;
      }
      .mn-sweat .mn-hero, .mn-sweat .mn-card, .mn-sweat .mn-data, .mn-sweat .mn-close { box-shadow:none; }
      .mn-sweat .mn-card { break-inside:avoid; }
    }

    /* Charcoal, cyan and gold treatment from the Minnerva reference. */
    .mn-sweat {
      color-scheme:dark;
      --ink:#f4f4f2; --quiet:#c3c8ce; --dark:#111315; --paper:#101113;
      --rule:#50565d; --mn-gold:#f4d348; --mn-cyan:#65dbf4;
      --mn-edge:clamp(1.1rem,5vw,4rem);
      background:radial-gradient(ellipse at 0 15%,#20262c 0,transparent 47rem),var(--paper);
    }
    .mn-sweat .mn-article.mn-shell { width:100%; padding-block:0 clamp(24px,5vw,66px); }
    .mn-sweat .mn-mast {
      min-height:clamp(64px,8vw,84px); padding:12px max(var(--mn-edge),calc((100% - 1220px)/2));
      background:#191b1e; border-bottom:1px solid #3e4247;
    }
    .mn-sweat .mn-mast .mn-kicker { color:#fff; font-size:clamp(.92rem,1.55vw,1.2rem); font-weight:850; text-align:right; }
    .mn-sweat .mn-hero {
      border:0; border-bottom:1px solid #3e454d; border-radius:0; box-shadow:none;
      min-height:clamp(460px,calc(86svh - 70px),700px);
      grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);
      padding:clamp(2.3rem,5.4vw,5.4rem) max(var(--mn-edge),calc((100% - 1220px)/2));
      background:radial-gradient(ellipse at 78% 48%,#293d46 0%,#1c232a 36%,transparent 68%),#141618;
    }
    .mn-sweat .mn-hero::before {
      background:repeating-linear-gradient(115deg,transparent 0 34px,#65dbf413 35px 36px);
    }
    .mn-sweat .mn-hero h1 { color:#fff; max-width:20ch; }
    .mn-sweat .mn-hero h1 span { color:var(--mn-gold); font-weight:700; }
    .mn-sweat .mn-hero p, .mn-sweat .mn-moments { color:#eceef0; }
    .mn-sweat .mn-moments li { border-color:#454c53; background:#272c31; font-weight:700; }
    .mn-sweat .mn-moments li::marker { color:var(--mn-gold); }
    .mn-sweat .mn-moment-highlight { color:var(--mn-gold); }
    .mn-sweat .mn-hero > svg { max-width:540px; filter:drop-shadow(0 20px 24px #0007); }

    .mn-sweat .mn-benchmarks, .mn-sweat .mn-data, .mn-sweat .mn-close {
      width:min(1220px,calc(100% - 2 * var(--mn-edge))); margin-inline:auto;
    }
    .mn-sweat .mn-benchmarks { margin-top:clamp(2.5rem,6.5vw,5.2rem); }
    .mn-sweat .mn-benchmarks > h2::after { background:linear-gradient(90deg,#65737d,transparent); }
    .mn-sweat .mn-grid { gap:clamp(12px,1.6vw,22px); }
    .mn-sweat .mn-card { background:#26292d; border-color:#454b52; box-shadow:0 13px 30px -21px #000c; }
    .mn-sweat .mn-figure {
      color:var(--mn-cyan); border-bottom-color:#434b53;
      background:radial-gradient(ellipse at 48% 42%,#33525f 0%,#222c34 58%,#1d2125 100%);
    }
    .mn-sweat .mn-body > .mn-kicker, .mn-sweat .mn-move .mn-kicker { color:var(--mn-gold); }
    .mn-sweat .mn-pack { border-color:#646a70; }
    .mn-sweat .mn-pack a:focus-visible { outline-color:#164f64; }
    .mn-sweat a { color:var(--mn-cyan); overflow-wrap:anywhere; }
    .mn-sweat a:focus-visible { outline-color:var(--mn-gold); }
    .mn-sweat .mn-claim-sources a { background:#22343d; border-color:#3b565f; }
    .mn-sweat .mn-move {
      border-inline-start-color:var(--mn-gold); background:linear-gradient(120deg,#36362c,#2a2c2f);
    }
    .mn-sweat .mn-card:focus-within { border-color:var(--mn-cyan); }
    @media (hover:hover) and (pointer:fine) {
      .mn-sweat .mn-card:hover { border-color:var(--mn-cyan); box-shadow:0 20px 38px -25px #000d; }
    }
    .mn-sweat .mn-data {
      background:linear-gradient(112deg,#30363c,#22282e 66%); border-color:#4b5661; box-shadow:none;
    }
    .mn-sweat .mn-stat { color:var(--mn-gold); border-inline-end-color:#596670; }
    .mn-sweat .mn-close {
      position:relative; isolation:isolate; overflow:hidden;
      background:radial-gradient(ellipse at 93% 0%,#284b5b 0%,transparent 60%),#25292d;
      border-color:#53616a; box-shadow:none;
    }
    .mn-sweat .mn-close::after {
      content:""; position:absolute; z-index:-1; pointer-events:none; top:-7rem; right:-6rem;
      width:17rem; aspect-ratio:1; border-radius:50%; border:1px solid #65dbf43a;
      box-shadow:0 0 0 2rem #65dbf40b,0 0 0 4rem #65dbf406;
    }
    .mn-sweat .mn-close h2 { color:var(--mn-gold); }
    .mn-sweat .mn-close p { color:#e2e7eb; }
    @media (max-width:800px) {
      .mn-sweat .mn-hero { grid-template-columns:1fr; min-height:0; gap:12px; }
      .mn-sweat .mn-hero > svg { max-width:390px; }
      .mn-sweat .mn-grid { grid-template-columns:1fr; }
    }
    @media (max-width:560px) {
      .mn-sweat .mn-hero { padding-block:2.1rem 1.15rem; }
      .mn-sweat .mn-hero > svg { max-width:290px; }
      .mn-sweat .mn-mast .mn-kicker { font-size:.86rem; letter-spacing:.08em; }
    }
    @media print {
      .mn-sweat { print-color-adjust:exact; }
      .mn-sweat .mn-hero { min-height:0; }
    }
    .mn-sweat .mn-brand-logo { display:block; width:clamp(110px,14vw,168px); height:auto; flex:none; filter:brightness(0) invert(1); }
    .mn-sweat .mn-site-footer { background:#191b1e; border-top:1px solid #3e4247; }
    .mn-sweat .mn-site-footer-inner {
      width:min(1220px,calc(100% - 2 * var(--mn-edge))); margin-inline:auto;
      display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:start;
      gap:28px; padding-block:clamp(24px,4vw,48px);
    }
    .mn-sweat .mn-site-footer .mn-brand-logo { width:clamp(135px,16vw,195px); }
    .mn-sweat .mn-contact { justify-self:end; text-align:right; min-width:0; }
    .mn-sweat .mn-contact h2 { font-size:1.3rem; color:var(--mn-gold); margin-bottom:.55rem; }
    .mn-sweat .mn-contact address { font-style:normal; color:var(--quiet); font-size:.96rem; line-height:1.55; }
    .mn-sweat .mn-contact address p { margin-top:.65rem; }
    @media (max-width:600px) {
      .mn-sweat .mn-site-footer-inner { grid-template-columns:1fr; gap:23px; }
      .mn-sweat .mn-contact { justify-self:start; text-align:left; }
    }
    .mn-sweat .mn-close {
      padding:clamp(1.5rem,4.25vw,3.5rem);
      background:radial-gradient(ellipse at 100% 100%,#245467 0%,transparent 63%),#202528;
    }
    .mn-sweat .mn-feedback-picker { border:0; margin:0; padding:0; min-inline-size:0; }
    .mn-sweat .mn-feedback-grid {
      display:grid; grid-template-columns:minmax(0,1fr) minmax(190px,255px);
      grid-template-rows:auto auto auto; align-items:center; gap:19px clamp(1.5rem,6vw,5rem);
    }
    .mn-sweat .mn-feedback-copy { grid-column:1; grid-row:1; }
    .mn-sweat .mn-feedback-copy .mn-feedback-eyebrow {
      color:var(--mn-cyan); margin-bottom:.85rem; font-size:.73rem;
    }
    .mn-sweat .mn-feedback-copy h2 { color:#f4f4f2; font-weight:700; margin-bottom:.85rem; max-width:20ch; }
    .mn-sweat .mn-feedback-copy p { max-width:52ch; }
    .mn-sweat .mn-feedback-hidden {
      position:absolute; width:1px; height:1px; padding:0; margin:-1px;
      overflow:hidden; clip-path:inset(50%); white-space:nowrap;
    }
    .mn-sweat .mn-feedback-tabs {
      grid-column:1; grid-row:2; justify-self:start; display:flex; gap:4px;
      padding:5px; border:1px solid #53616a; border-radius:100px; background:#202629;
    }
    .mn-sweat .mn-feedback-tabs label {
      border-radius:100px; padding:.5rem 1rem; color:#edf0f2; cursor:pointer; font-size:.91rem; font-weight:750;
    }
    .mn-sweat .mn-feedback-tabs label:hover { background:#3a4951; }
    .mn-sweat #mn-feedback-email:checked ~ .mn-feedback-tabs [for="mn-feedback-email"],
    .mn-sweat #mn-feedback-phone:checked ~ .mn-feedback-tabs [for="mn-feedback-phone"] {
      background:var(--mn-gold); color:#202528;
    }
    .mn-sweat #mn-feedback-email:focus-visible ~ .mn-feedback-tabs [for="mn-feedback-email"],
    .mn-sweat #mn-feedback-phone:focus-visible ~ .mn-feedback-tabs [for="mn-feedback-phone"] {
      outline:2px solid var(--mn-cyan); outline-offset:3px;
    }
    .mn-sweat .mn-feedback-direct { grid-column:1; grid-row:3; font-size:clamp(1.02rem,2vw,1.2rem); font-weight:700; }
    .mn-sweat .mn-feedback-qr {
      grid-column:2; grid-row:1/-1; width:100%; max-width:255px; padding:15px;
      border:1px solid #53616a; border-radius:18px; background:#252c30; text-align:center;
    }
    .mn-sweat .mn-feedback-qr a { display:block; border-radius:9px; }
    .mn-sweat .mn-feedback-qr img { display:block; width:100%; height:auto; border-radius:9px; background:#fff; }
    .mn-sweat .mn-feedback-qr figcaption { margin-top:12px; font-size:.91rem; font-weight:700; }
    .mn-sweat #mn-feedback-email:checked ~ .mn-feedback-direct .mn-feedback-phone,
    .mn-sweat #mn-feedback-phone:checked ~ .mn-feedback-direct .mn-feedback-email { display:none; }
    @media (max-width:650px) {
      .mn-sweat .mn-feedback-grid { grid-template-columns:minmax(0,1fr); grid-template-rows:auto auto auto auto; }
      .mn-sweat .mn-feedback-qr { grid-column:1; grid-row:4; max-width:225px; }
    }
  

/* React report enhancements: motion and direct exploration of each sweat moment. */
.mn-sweat .mn-report-nav {position:sticky;top:0;z-index:30;display:flex;justify-content:space-between;gap:16px;align-items:center;padding:14px max(1.1rem,calc((100% - 1220px)/2));background:#101113ed;backdrop-filter:blur(16px);border-bottom:1px solid #414951;font-size:14px;}
.mn-sweat .mn-report-nav a {text-decoration:none;color:#f4d348;}
.mn-sweat .mn-report-nav span {color:#aebbc3;font-size:12px;letter-spacing:.12em;text-transform:uppercase;}
.mn-sweat .mn-reading-progress {position:fixed;top:0;left:0;right:0;height:3px;z-index:40;pointer-events:none;}
.mn-sweat .mn-reading-progress span {display:block;height:100%;background:linear-gradient(90deg,#65dbf4,#f4d348);transform:scaleX(0);transform-origin:left;}
.mn-sweat .mn-moments li {list-style:none;padding:0;border:0;background:transparent;}
.mn-sweat .mn-moments button {width:100%;text-align:left;cursor:pointer;font:inherit;color:inherit;border:1px solid #454c53;border-radius:10px;background:#272c31;padding:12px 16px;}
.mn-sweat .mn-moments button:hover, .mn-sweat .mn-moments button[aria-pressed="true"] {background:#35454c;border-color:#65dbf4;box-shadow:0 5px 22px #0003;}
.mn-sweat .mn-moments button:focus-visible {outline:2px solid #f4d348;outline-offset:4px;}
.mn-sweat .mn-card {scroll-margin-top:80px;}
.mn-sweat .mn-card[data-selected="true"] {border-color:#f4d348;box-shadow:0 0 0 2px #f4d34855,0 20px 45px #0005;}
.mn-sweat .mn-card:focus-visible {outline:2px solid #65dbf4;outline-offset:5px;}
.mn-sweat .mn-stat {font-variant-numeric:tabular-nums;min-width:3.5ch;}
.mn-sweat .mn-feedback-tabs label, .mn-sweat .mn-claim-sources a, .mn-sweat .mn-feedback-qr {transition:background .25s,transform .3s,box-shadow .3s;}
@media(prefers-reduced-motion:no-preference) {
 .mn-sweat .mn-moments button {transition:background .25s,border-color .25s,transform .3s,box-shadow .3s;}
 .mn-sweat .mn-moments button:hover {transform:translateX(5px);}
 .mn-sweat .mn-hero > div, .mn-sweat .mn-hero > svg, .mn-sweat .mn-stat, .mn-sweat .mn-figure svg {animation:none;}
 .mn-sweat .mn-claim-sources a:hover {transform:translateY(-2px);}
 .mn-sweat .mn-feedback-qr:hover {transform:translateY(-5px);box-shadow:0 16px 35px #0004;}
}
@media(prefers-reduced-motion:reduce) {
 .mn-sweat *, .mn-sweat *::before, .mn-sweat *::after {animation:none!important;transition:none!important;scroll-behavior:auto!important;}
}
@media(max-width:560px) {.mn-sweat .mn-report-nav span {display:none;}}
@media print {.mn-sweat .mn-report-nav,.mn-sweat .mn-reading-progress {display:none;}}
`;
export default reportStyles;
