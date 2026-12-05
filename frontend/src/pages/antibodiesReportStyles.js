const reportStyles = String.raw`:host{all:initial;display:block;font:16px/normal system-ui,sans-serif;cursor:auto;}
.antibodies-report{--ink:#0B1530;--ink2:#3A4466;--mut:#6B7493;--line:#E3E7F0;--paper:#FFFFFF;--tint:#F4F6FB;--navy:#070E24;--navy2:#0E1A3D;
--teal:#14C2A3;--coral:#FF5A3C;--violet:#6A55F5;--blue:#2F6BFF;--gold:#FFC857;--h:'Space Grotesk',system-ui,sans-serif;--b:'Inter',system-ui,-apple-system,'Segoe UI',sans-serif}
*{box-sizing:border-box}:host{scroll-behavior:smooth;scroll-padding-top:70px}
.antibodies-report{margin:0;font:400 16px/1.6 var(--b);color:var(--ink);background:var(--paper);-webkit-font-smoothing:antialiased}
h1,h2,h3,h4{font-family:var(--h);margin:0;letter-spacing:-.015em}
img{max-width:100%;display:block}a{color:inherit}
.w{max-width:1200px;margin:0 auto;padding:0 40px}

/* nav */
nav.top{position:sticky;top:0;z-index:20;background:rgba(7,14,36,.88);backdrop-filter:blur(14px);border-bottom:1px solid rgba(255,255,255,.08)}
nav.top .w{display:flex;align-items:center;justify-content:space-between;height:58px}
.brand{font-family:var(--h);font-weight:600;color:#fff;font-size:15px}.brand em{font-style:normal;color:var(--teal);margin:0 8px}
.links{display:flex;gap:6px}.links a{color:#C9D2EE;text-decoration:none;font-size:14px;padding:7px 12px;border-radius:999px}.links a:hover{background:rgba(255,255,255,.08);color:#fff}

/* hero */
.hero{position:relative;overflow:hidden;color:#fff;padding:70px 0 56px;
background:radial-gradient(800px 520px at 78% 40%,rgba(20,194,163,.22),transparent 60%),radial-gradient(700px 500px at 95% 90%,rgba(255,90,60,.20),transparent 60%),linear-gradient(160deg,#0A1434,#050A1C 70%)}
.hero::before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.07) 1px,transparent 1px);background-size:26px 26px;mask-image:linear-gradient(90deg,transparent,#000 60%)}
.hgrid{position:relative;display:grid;grid-template-columns:1.15fr .85fr;gap:20px;align-items:center}
.hk{display:flex;align-items:center;gap:10px;font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:#9FB0E0;margin:0 0 22px}
.hk span{width:28px;height:2px;background:var(--teal)}
h1{font-size:clamp(40px,5.4vw,76px);line-height:1.02;font-weight:600;letter-spacing:-.035em}
h1 em{font-style:normal;background:linear-gradient(90deg,#FF8A5C,#FF5A3C 45%,#FFC857);-webkit-background-clip:text;background-clip:text;color:transparent}
.hsub{font-size:20px;line-height:1.55;color:#C9D2EE;max-width:600px;margin:24px 0 30px}
.hcta{display:flex;gap:12px;flex-wrap:wrap}
.btn{display:inline-block;padding:13px 22px;border-radius:999px;background:var(--teal);color:#04131A;font-weight:600;text-decoration:none;font-size:15px}
.btn.ghost{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.3)}.btn:hover{filter:brightness(1.08)}
.hero-art{width:100%;max-width:560px;justify-self:center}
.hstats{position:relative;display:grid;grid-template-columns:repeat(4,1fr);margin-top:46px;border-top:1px solid rgba(255,255,255,.14)}
.hstats div{padding:24px 22px 0 0}.hstats div+div{padding-left:22px;border-left:1px solid rgba(255,255,255,.1)}
.hstats b{display:block;font-family:var(--h);font-size:52px;font-weight:600;line-height:1;letter-spacing:-.03em}
.hstats .cn b{color:#FF7A57}
.hstats span{display:block;margin-top:10px;font-size:14.5px;color:#B5C0E2;line-height:1.45}

/* generic sections */
section{padding:84px 0}
section.light{background:var(--paper)}section.tint{background:var(--tint)}
.kick{font-family:var(--h);font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--teal);margin:0 0 12px}
section h2{font-size:clamp(28px,3.2vw,42px);line-height:1.12;font-weight:600;max-width:900px;margin-bottom:14px}
.lede{font-size:18px;color:var(--ink2);max-width:780px;margin:0 0 36px}
.card{background:#fff;border:1px solid var(--line);border-radius:18px;padding:24px;box-shadow:0 1px 2px rgba(11,21,48,.04)}
section.tint .card{box-shadow:0 6px 24px rgba(11,21,48,.05)}
.ck{font-family:var(--h);font-size:13px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--mut);margin:0 0 16px}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{display:inline-block;padding:6px 12px;border-radius:999px;background:var(--tint);border:1px solid var(--line);font-size:13.5px;color:var(--ink2);font-weight:500}
.chip.dark{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.16);color:#DDE4F7}
.legend{display:flex;flex-wrap:wrap;gap:16px;margin-top:14px;font-size:13px;color:var(--mut)}
.legend span{display:flex;align-items:center;gap:7px}.legend i{width:12px;height:12px;border-radius:3px;display:inline-block}
.legend i.ln{height:3px;background:var(--ink);border-radius:2px;width:18px}
.note{font-size:13px;color:var(--mut)}

/* brief */
.brief{background:linear-gradient(180deg,#fff,var(--tint))}
.bgrid{display:grid;grid-template-columns:1.2fr 1fr;gap:26px;margin-top:30px;align-items:start}
.shifts{display:grid;gap:14px}
.shifts article{display:grid;grid-template-columns:56px 1fr;gap:16px;padding:22px;border-radius:18px;background:#fff;border:1px solid var(--line)}
.sn{width:48px;height:48px;border-radius:14px;display:grid;place-items:center;font-family:var(--h);font-weight:700;font-size:22px;color:#fff;background:linear-gradient(135deg,var(--teal),#0E8F7C)}
.shifts article:nth-child(2) .sn{background:linear-gradient(135deg,#A99BFF,var(--violet))}.shifts article:nth-child(3) .sn{background:linear-gradient(135deg,#FF8A5C,var(--coral))}
.shifts h3{font-size:20px;margin-bottom:4px}.shifts p{margin:0;color:var(--ink2);font-size:15.5px}
.moves{border-radius:20px;padding:28px;color:#fff;background:radial-gradient(400px 260px at 100% 0%,rgba(255,90,60,.3),transparent 70%),linear-gradient(160deg,#0E1A3D,#070E24)}
.mk{font-family:var(--h);font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:var(--gold);margin:0 0 14px;font-weight:600}
.moves ol{margin:0;padding:0;list-style:none;counter-reset:m;display:grid;gap:14px}
.moves li{counter-increment:m;display:grid;grid-template-columns:34px 1fr;font-size:15.5px;color:#C9D2EE;line-height:1.5}
.moves li::before{content:counter(m);font-family:var(--h);font-size:22px;font-weight:600;color:var(--gold);line-height:1.1}
.moves b{color:#fff;font-weight:600}
.moves a{display:inline-block;margin-top:20px;color:var(--teal);font-weight:600;text-decoration:none}

/* dividers */
.divider{position:relative;overflow:hidden;color:#fff;padding:96px 0;background:linear-gradient(150deg,#0E1A3D,#050A1C 75%)}
.divider::after{content:"";position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,var(--teal),var(--blue),var(--violet))}
.divider.d2{background:radial-gradient(700px 400px at 85% 50%,rgba(255,90,60,.28),transparent 65%),linear-gradient(150deg,#1A0F24,#070A1C 75%)}
.divider.d2::after{background:linear-gradient(90deg,var(--coral),var(--gold))}
.divider.d3{background:radial-gradient(700px 400px at 85% 50%,rgba(255,200,87,.16),transparent 65%),linear-gradient(150deg,#0E1A3D,#050A1C 75%)}
.divider.d3::after{background:linear-gradient(90deg,var(--gold),var(--teal))}
.dgrid{display:grid;grid-template-columns:1.2fr .8fr;gap:30px;align-items:center;position:relative}
.dno{display:block;font-family:var(--h);font-size:clamp(90px,11vw,150px);font-weight:700;line-height:.85;letter-spacing:-.05em;color:transparent;-webkit-text-stroke:1.5px rgba(255,255,255,.35);margin-bottom:18px}
.dpart{font-family:var(--h);font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:var(--teal);margin:0 0 12px;font-weight:600}
.d2 .dpart{color:#FF8A5C}.d3 .dpart{color:var(--gold)}
.divider h2{font-size:clamp(36px,4.6vw,62px);line-height:1.04;font-weight:600;letter-spacing:-.03em;margin:0 0 16px;max-width:760px}
.dsub{font-size:19px;color:#B5C0E2;max-width:620px;margin:0 0 26px}
.inside{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.inside>span{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#7F8BB2;margin-right:6px}
.div-art{width:100%;max-width:440px;justify-self:end}

/* charts */
.cgrid{display:grid;grid-template-columns:1.45fr 1fr;gap:20px}
.chart{width:100%;height:auto}.chart .ax{font-size:12px;fill:#6B7493;font-family:var(--b)}.chart .lbl{font-size:14px;font-weight:600;fill:#0B1530;font-family:var(--h)}
.chart .big{font-size:17px;font-weight:700;fill:#0B1530;font-family:var(--h)}.chart .hl{font-size:13px;font-weight:600;fill:#B07D00;font-family:var(--h)}
.stackcol{display:grid;gap:20px}
.hb{display:grid;gap:12px}
.hbr{display:grid;grid-template-columns:150px 1fr 40px auto;gap:12px;align-items:center;font-size:14.5px}
.hbl{color:var(--ink2);line-height:1.25}.hbl small{display:block;font-size:12px;color:var(--mut)}
.hbt{height:14px;border-radius:7px;background:#EEF1F7;overflow:hidden;display:flex}.hbt i{display:block;height:100%}
.hbr b{font-family:var(--h);font-size:17px;text-align:right}.hbr em{font-style:normal;font-size:13px;color:var(--mut)}
.era p{margin:0 0 12px;font-size:15px;color:var(--ink2)}.era p:last-child{margin:0}
.opp{display:grid;grid-template-columns:1fr 1.1fr;gap:28px;margin-top:22px;padding:28px;border-radius:20px;background:linear-gradient(135deg,#FFF6E5,#FFFBF3);border:1px solid #F6DFAE}
.otag{display:inline-block;padding:5px 12px;border-radius:999px;background:var(--gold);color:#3A2A00;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.opp h3{font-size:26px;margin:12px 0 6px}.opp p{margin:0 0 18px;color:var(--ink2)}
.opp .hbr{grid-template-columns:70px 1fr 30px}
.sjs{display:flex;flex-wrap:wrap;gap:8px;align-content:flex-start}
.sj{display:inline-flex;align-items:center;gap:8px;padding:8px 12px;border-radius:12px;background:#fff;border:1px solid #EFDDB8;font-size:14px;font-weight:500}
.sj i{width:9px;height:9px;border-radius:50%}.sj em{font-style:normal;font-size:11.5px;color:var(--mut);font-weight:600}

/* companies */
.cos{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.co{background:#fff;border:1px solid var(--line);border-radius:18px;padding:22px;display:flex;flex-direction:column}
.cohead{display:flex;align-items:baseline;gap:8px}.cohead b{font-family:var(--h);font-size:46px;line-height:1;font-weight:700;color:var(--blue)}.cohead span{font-size:13px;color:var(--mut)}
.co h4{font-size:18px;margin:10px 0 4px}.coa{margin:0 0 12px;font-size:13.5px;color:var(--mut)}
.plat{margin:0 0 10px;padding:6px 10px;border-radius:8px;background:#EEF3FF;color:#1F4FD1;font-size:13px;font-weight:600}
.edge{margin:0 0 12px;font-size:14.5px;color:var(--ink2);flex:1}
.next{margin:0;padding-top:10px;border-top:1px dashed var(--line);font-size:13.5px}.next span{color:var(--teal);font-weight:700}
.cos .co:nth-child(5) .cohead b,.cos .co:nth-child(7) .cohead b{color:var(--coral)}

/* target map */
.tmgrid{display:grid;grid-template-columns:1.4fr 1fr;gap:20px}
.tg{margin-bottom:18px}.tgl{font-family:var(--h);font-weight:600;font-size:14px;letter-spacing:.08em;text-transform:uppercase;color:var(--mut);margin:0 0 8px}
.tr{display:grid;grid-template-columns:200px 1fr 30px;gap:14px;align-items:center;padding:9px 0;border-bottom:1px solid var(--line)}
.tp{font-weight:500}.tr b{font-family:var(--h);font-size:18px;text-align:right}
.dots{display:flex;gap:6px}.dots i,.legend i.da,.legend i.dp{width:18px;height:18px;border-radius:50%;display:inline-block}
i.da{background:var(--blue)}i.dp{background:#fff;border:2.5px solid var(--blue)}
.also{display:grid;gap:20px;align-content:start}

/* formats */
.gallery{margin:0 0 26px;background:#fff;border:1px solid var(--line);border-radius:20px;padding:20px}
.gallery figcaption{font-size:13px;color:var(--mut);margin-top:8px;text-align:center}
.fms{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.fm{position:relative;background:#fff;border:1px solid var(--line);border-radius:16px;padding:20px}
.fm.nx{background:linear-gradient(160deg,#F2EFFF,#fff 60%);border-color:#D9D2FF}
.fn{font-family:var(--h);font-size:14px;font-weight:700;color:var(--teal)}.fm.nx .fn{color:var(--violet)}
.nwave{position:absolute;right:16px;top:18px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:3px 9px;border-radius:999px;background:var(--violet);color:#fff}
.fm h4{font-size:19px;margin:6px 0 2px}.fx{margin:0 0 10px;font-size:13px;color:var(--mut)}
.fm p{margin:0;font-size:14.5px;color:var(--ink2)}.tradeoff{margin-top:8px!important;font-size:13px!important;color:#B4401F!important}

/* phase III */
.p3s{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.p3{background:#fff;border:1px solid var(--line);border-radius:16px;padding:18px;border-top:4px solid var(--teal)}
.p3.new{border-top-color:var(--gold)}.p3.stop{border-top-color:var(--coral);background:#FFF7F5}
.p3top{display:flex;justify-content:space-between;gap:8px;margin-bottom:12px}
.ta,.st{font-size:11.5px;font-weight:700;letter-spacing:.04em;padding:3px 9px;border-radius:999px}
.ta.onc{background:#FFEDE8;color:#C23A1E}.ta.heme{background:#EAF0FF;color:#1F4FD1}.ta.imm{background:#E6FAF6;color:#0B7D69}
.st.go{background:#E6FAF6;color:#0B7D69}.st.new{background:#FFF3D6;color:#8A6100}.st.stop{background:var(--coral);color:#fff}
.p3 h4{font-size:19px}.p3 h4 small{font-family:var(--b);font-size:12px;color:var(--mut);font-weight:500}
.p3 p{margin:4px 0 0;font-size:14px;color:var(--ink2)}.p3 .sp{color:var(--mut);font-size:13px;margin-top:2px}
.tg2{font-family:var(--h);font-weight:600;color:var(--ink)!important}.p3 .fmt{font-size:13px;color:var(--mut)}.p3 .tri{margin-top:10px;padding-top:10px;border-top:1px solid var(--line)}

/* china */
.cnstats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:36px}
.cnstats div{padding:20px;border-radius:16px;background:linear-gradient(160deg,#FFF1EC,#fff);border:1px solid #FFD6CA}
.cnstats b{display:block;font-family:var(--h);font-size:40px;font-weight:700;line-height:1;color:var(--coral)}.cnstats span{display:block;margin-top:8px;font-size:14px;color:var(--ink2)}
.timeline{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(6,1fr);gap:12px;position:relative}
.timeline::before{content:"";position:absolute;left:0;right:0;top:41px;height:2px;background:linear-gradient(90deg,#E3E7F0 30%,var(--coral) 34%)}
.timeline li{position:relative}
.td{display:block;font-family:var(--h);font-weight:600;font-size:14px;color:var(--mut);height:26px}
.y26 .td{color:var(--coral)}
.tdot{display:block;width:16px;height:16px;border-radius:50%;background:#fff;border:3px solid #B9C1D6;margin:0 0 16px}
.y26 .tdot{border-color:var(--coral);box-shadow:0 0 0 6px rgba(255,90,60,.15)}
.tcard{padding:16px;border-radius:14px;border:1px solid var(--line);background:#fff;min-height:190px}
.y26 .tcard{border-color:#FFCDBF}
.tcard h4{font-size:16.5px;line-height:1.25}.tcard p{margin:6px 0 10px;font-size:13.5px;color:var(--ink2)}
.chip.pt{background:#E6FAF6;border-color:#BDEDE3;color:#0B7D69;font-size:12px}.chip.np{background:#FFF3D6;border-color:#F6DFAE;color:#8A6100;font-size:12px}
.cgrid2{display:grid;grid-template-columns:1.3fr 1fr;gap:20px;margin-bottom:24px}
.cgrid2 .hbr{grid-template-columns:190px 1fr 30px auto}
.cnp3{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.cncol{background:#fff;border:1px solid var(--line);border-radius:18px;padding:22px}
.cncol h4{font-size:18px;margin-bottom:10px;display:flex;align-items:center;gap:10px}.cncol h4 span{font-size:13px;padding:2px 10px;border-radius:999px;background:var(--coral);color:#fff}
.cnr{display:grid;grid-template-columns:96px 1fr;gap:2px 14px;padding:11px 0;border-top:1px solid var(--line);font-size:14px}
.cnr b{font-family:var(--h);grid-row:span 3}.cnr .cs{color:var(--mut);font-size:13px}.cnr .ci{color:var(--ink2)}

/* part 3 */
.hots,.rises{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:26px 0 64px}
.hots article{padding:24px;border-radius:18px;background:#fff;border:1px solid var(--line);border-top:4px solid var(--coral)}
.heat{display:flex;gap:4px;margin-bottom:14px}.heat i{width:22px;height:8px;border-radius:3px;background:var(--coral)}.heat i.off{background:#F3D3CB}
.hots h3,.rises h3{font-size:21px;margin-bottom:8px}.hn{font-family:var(--h);font-weight:600;color:var(--coral);font-size:15px;margin:0 0 10px}
.hots p,.rises p{margin:0 0 10px;font-size:15px;color:var(--ink2)}
.rises{margin-bottom:0}.rises article{padding:24px;border-radius:18px;background:linear-gradient(160deg,#E9FBF7,#fff 60%);border:1px solid #C9EFE6}
.up{display:inline-grid;place-items:center;width:40px;height:40px;border-radius:12px;background:var(--teal);color:#fff;font-size:22px;font-weight:700;margin-bottom:12px}
.playbook{color:#fff;background:radial-gradient(900px 500px at 90% 0%,rgba(20,194,163,.2),transparent 60%),radial-gradient(700px 500px at 0% 100%,rgba(255,90,60,.16),transparent 60%),linear-gradient(160deg,#0E1A3D,#050A1C)}
.playbook .kick{color:var(--gold)}.playbook h2{color:#fff}
.plays{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:30px}
.plays article{padding:28px;border-radius:20px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.12)}
.pn{display:inline-grid;place-items:center;width:52px;height:52px;border-radius:16px;font-family:var(--h);font-weight:700;font-size:26px;background:var(--gold);color:#2A1E00;margin-bottom:16px}
.plays h3{font-size:23px;margin-bottom:10px}.plays p{margin:0 0 14px;color:#C9D2EE;font-size:15.5px}
.sources{padding:40px 0;background:var(--tint)}
summary{cursor:pointer;font-family:var(--h);font-weight:600;font-size:16px}
.sources ol{font-size:13.5px;color:var(--ink2);padding-left:20px}.sources li{margin-bottom:8px}
footer{display:flex;justify-content:space-between;gap:20px;margin-top:26px;padding-top:18px;border-top:1px solid var(--line);font-size:13px;color:var(--mut)}
footer span:first-child{font-family:var(--h);font-weight:600;color:var(--ink)}

@media (max-width:1100px){.cos{grid-template-columns:repeat(2,1fr)}.p3s{grid-template-columns:repeat(2,1fr)}.timeline{grid-template-columns:repeat(3,1fr)}.timeline::before{display:none}
 .cgrid,.cgrid2,.tmgrid{grid-template-columns:1fr}}
@media (max-width:860px){.w{padding:0 20px}.links{display:none}.hgrid,.dgrid,.bgrid,.opp,.cnp3,.plays{grid-template-columns:1fr}
 .hero-art{max-width:340px;order:-1}.div-art{max-width:300px;justify-self:start}.hstats,.cnstats{grid-template-columns:1fr 1fr}
 .hstats div:nth-child(3){border-left:0;padding-left:0}.hstats div{padding-bottom:18px}.fms,.hots,.rises{grid-template-columns:1fr}section{padding:60px 0}.divider{padding:64px 0}}
@media (max-width:560px){h1{font-size:38px}.hsub{font-size:17px}.hstats b{font-size:38px}.cos,.p3s,.timeline{grid-template-columns:1fr}.hbr,.cgrid2 .hbr{grid-template-columns:110px 1fr 30px}.hbr em{display:none}
 .tr{grid-template-columns:1fr 30px}.tr .dots{grid-column:1;grid-row:2}.tcard{min-height:0}}

/* ===== Part 1 additions ===== */
nav.top .w{height:64px}
.brand{display:flex;align-items:center;gap:14px;text-decoration:none}
.nlogo{height:46px;width:auto}
.bsep{width:1px;height:28px;background:rgba(255,255,255,.25)}
.btxt{font-family:var(--h);font-weight:600;color:#fff;font-size:15px;line-height:1.15}.btxt small{display:block;font-weight:500;font-size:12px;color:var(--teal);letter-spacing:.04em}
.links a.ncta{background:#FF5A3C;color:#fff;font-weight:600;margin-left:6px}.links a.ncta:hover{background:#FF6E52}
.series{padding:28px 0;background:#070E24;border-top:1px solid rgba(255,255,255,.08)}
.sk{font-family:var(--h);font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#7F8BB2;margin:0 0 12px}
.sgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.sp{display:block;padding:16px 18px;border-radius:14px;border:1px dashed rgba(255,255,255,.18);color:#8F9BC2;text-decoration:none}
.sp.now{border:1.5px solid var(--teal);background:rgba(20,194,163,.1);color:#fff}
.sn2{display:block;font-size:11.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#7F8BB2;margin-bottom:4px}.sp.now .sn2{color:var(--teal)}
.sp b{display:block;font-family:var(--h);font-size:17px;color:inherit}.sp em{display:block;font-style:normal;font-size:13.5px;margin-top:2px;opacity:.85}
.soon{display:inline-block;margin-top:20px;font-size:14px;color:#9FB0E0;border:1px dashed rgba(255,255,255,.25);padding:6px 12px;border-radius:999px}
.nextsec{background:#fff;padding:96px 0 64px;text-align:center}
.nq{font-size:clamp(34px,4.2vw,56px)!important;line-height:1.05;letter-spacing:-.03em;margin:0 auto 14px!important;max-width:900px}
.nsub{font-size:18px;color:var(--ink2);max-width:640px;margin:0 auto 36px}
.ngrid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;text-align:left}
.nc{padding:24px;border-radius:18px;border:1px solid var(--line);background:var(--tint)}
.nc span{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--teal)}
.nc b{display:block;font-family:var(--h);font-size:21px;margin:8px 0 6px}.nc p{margin:0;color:var(--ink2);font-size:15px}
.nc.ask2{background:#FFF4F1;border-color:#FFD2C6}.nc.ask2 span{color:var(--coral)}
.contact{padding:30px 0 30px;background:linear-gradient(180deg,#fff 0,#fff 30%,#070E24 30%)}
.ccard{display:grid;grid-template-columns:1fr auto;gap:40px;align-items:center;padding:44px 48px;border-radius:28px;background:#fff;
box-shadow:0 30px 80px rgba(7,14,36,.35),0 0 0 1px var(--line);position:relative;overflow:hidden}
.ccard::before{content:"";position:absolute;left:0;top:0;bottom:0;width:8px;background:linear-gradient(180deg,#EE2A24,#B91F26)}
.clogo{height:64px;width:auto;margin-bottom:22px}
.ccard h2{font-size:clamp(28px,3.2vw,42px);line-height:1.08;letter-spacing:-.025em;margin:0 0 8px}
.cs2{font-size:20px;color:var(--ink2);margin:0 0 26px}
.cbtns{display:flex;flex-wrap:wrap;gap:12px}
.cb{display:flex;flex-direction:column;padding:14px 20px;border-radius:16px;text-decoration:none;min-width:200px;transition:transform .15s}
.cb:hover{transform:translateY(-2px)}
.ci2{font-size:11.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;opacity:.85}
.cb b{font-family:var(--h);font-size:18px;margin-top:2px}
.cb.wa{background:#25D366;color:#05351A}.cb.ph{background:#0B1530;color:#fff}.cb.em{background:#fff;color:#B91F26;border:2px solid #EE2A24}
.cr{display:flex;flex-direction:column;align-items:center;gap:10px;padding:18px;border-radius:22px;background:#F4F6FB;border:1px solid var(--line);text-decoration:none;color:var(--ink)}
.cr img{width:200px;height:auto;image-rendering:pixelated;border-radius:8px;background:#fff;padding:6px}
.cr span{font-weight:600;font-size:14px}
.sources{background:#070E24;color:#C9D2EE;padding-top:10px}.sources summary{color:#fff}.sources ol{color:#AFBBE0}.sources .note{color:#8F9BC2}
.sources footer{border-top-color:rgba(255,255,255,.12);color:#8F9BC2}.sources footer span:first-child{color:#fff}
@media (max-width:1100px){.links a:not(.ncta){display:none}}
@media (max-width:860px){.links{display:flex}.sgrid,.ngrid{grid-template-columns:1fr}.ccard{grid-template-columns:1fr;padding:30px 24px}.cr{justify-self:start}.contact{background:linear-gradient(180deg,#fff 0,#fff 12%,#070E24 12%)}}
@media (max-width:560px){.nlogo{height:30px}.btxt{font-size:13px}.cb{min-width:0;width:100%}.cb b{font-size:16px;word-break:break-all}.clogo{height:48px}}

.logos{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;min-height:76px;padding-bottom:14px;margin-bottom:14px;border-bottom:1px solid var(--line)}
.logos img{display:block;width:auto;max-width:100%;filter:grayscale(1);opacity:.6;transition:filter .25s,opacity .25s}
.logos .l1{height:30px}.logos .l1.big{height:40px}.logos .l1.wide{height:20px}.logos .l1.wide2{height:22px}.logos .l2{height:20px}.logos .l2.wide{height:18px}
.logos .with{font-size:11px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--mut)}
.logos .brk{flex-basis:100%;height:0}
.lgtext{font-family:var(--h);font-weight:700;font-size:24px;letter-spacing:.14em;color:#9AA2BC;transition:color .25s}
.co:hover .logos img{filter:none;opacity:1}.co:hover .lgtext{color:var(--ink)}
@media (hover:none){.logos img{filter:none;opacity:1}.lgtext{color:var(--ink)}}
`;
export default reportStyles;
