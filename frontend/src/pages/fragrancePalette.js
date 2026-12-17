export default `
.reading-progress{border-bottom:1px solid var(--line)}
.fragrance-report .contact-panel .contact-logo{object-fit:contain;border:0}
.fragrance-report .contact-actions a{transition:filter .2s,transform .2s;text-decoration:none}
.fragrance-report .contact-actions a:hover{transform:translateY(-2px)}
.fragrance-report #suppliers .signal .sensora-claim{box-decoration-break:clone;-webkit-box-decoration-break:clone;padding:1px 3px}
.fragrance-report #suppliers .supplier-strip{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x proximity;padding-bottom:12px}
.fragrance-report #suppliers .supplier-strip>article{flex:1 0 245px;min-width:0;scroll-snap-align:start}
.fragrance-report #technologies .grid{grid-template-columns:repeat(3,minmax(0,1fr))}
.fragrance-report #technologies .grid .mech:nth-child(n){grid-column:auto}
@media(max-width:850px){.fragrance-report #technologies .grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:590px){.fragrance-report #technologies .grid{grid-template-columns:1fr}}
.fragrance-report #benchmarks .pack-image{isolation:isolate}
.fragrance-report #benchmarks .pack-image img{mix-blend-mode:multiply}
.fragrance-report #benchmarks .pack-owner{height:48px;min-height:48px;display:flex;align-items:center;overflow:hidden}
.fragrance-report #benchmarks .retail-owner-logo{height:40px;width:64px;max-width:none;object-fit:contain;object-position:left center}
.fragrance-report #benchmarks .retail-owner-logo[alt="Unilever"]{height:70px;width:70px;max-width:none;margin-left:-8px}
.fragrance-report #journey .wear-key-insight{display:block;font-size:clamp(1.4rem,2.2vw,2rem);font-weight:800;line-height:1.2;letter-spacing:-.025em;border-left:4px solid var(--line);padding:10px 0 10px 18px}
.fragrance-report #journey [data-note]:has(.wear-key-insight){grid-template-columns:1fr;gap:16px;padding:24px}
.fragrance-report #journey .journey-note[data-note]{display:grid;grid-template-columns:1fr;gap:12px;padding:clamp(24px,3vw,38px);border:1px solid var(--line);border-left:5px solid var(--line);border-radius:18px}
.fragrance-report #journey .journey-note .journey-insight-label{font-family:'DM Mono',monospace;font-size:.75rem;font-weight:500;letter-spacing:.16em;text-transform:uppercase}
.fragrance-report #journey .journey-note>strong{display:block;font-size:clamp(1.5rem,2.4vw,2.2rem);line-height:1.2;font-weight:800;letter-spacing:-.025em;border:0;padding:0;max-width:38ch}
.fragrance-report #journey .journey-note>p{font-size:clamp(1rem,1.2vw,1.15rem);line-height:1.6;max-width:90ch;margin:0}

.fragrance-report .decision-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;align-items:stretch}
.fragrance-report .decision-cards .decision-card{display:flex;flex-direction:column;gap:24px;min-width:0;margin:0;padding:26px;border-radius:18px;border-top:4px solid var(--line)}
.fragrance-report .decision-card-header{display:flex;flex-direction:column;gap:6px;padding-bottom:20px;border-bottom:1px solid var(--line)}
.fragrance-report .decision-card-header>span{font-size:.9rem}
.fragrance-report .decision-card-header>strong{font-size:1.4rem;line-height:1.25}
.fragrance-report .decision-cards .decision-summary{border:0;padding:0}
.fragrance-report .decision-cards .decision-summary h3{font-size:1.5rem;line-height:1.25}
.fragrance-report .decision-cards .decision-test{border:0;border-top:1px solid var(--line);padding:20px 0 0;margin-top:auto}
.fragrance-report .decision-cards .decision-flow{flex-wrap:wrap;gap:6px}
@media(max-width:900px){.fragrance-report .decision-cards{grid-template-columns:1fr}}

.fragrance-report .decision-card-header>strong{color:var(--ink)}

.fragrance-report .hero .hero-visual,.fragrance-report .hero .hero-visual figure,.fragrance-report .hero .hero-visual svg{background:transparent;border:0;box-shadow:none}
.fragrance-report .hero-visual svg rect[fill="url(#delivery-card)"]{fill:none;stroke:#8ea8cc66}
.fragrance-report .hero-visual svg text{fill:#f5f7fb}
.fragrance-report .hero-visual svg>text:first-of-type{fill:#a8e9db}
`;
