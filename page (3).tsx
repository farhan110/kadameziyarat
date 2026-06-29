@tailwind base;
@tailwind components;
@tailwind utilities;

:root{--bg:#060810;--bg2:#0c0f1a;--bg3:#111528;--gold:#d4a843;--gold2:#c9a84c;--goldL:#e8d5a0;--green:#0a7b4f;--greenD:#064a2f;--greenL:#10b981;--teal:#0d5c5c;--tx:#f5f0e8;--mu:#8a9ab5;--dm:#5a6a85;--gl:rgba(255,255,255,.03);--bd:rgba(212,168,67,.12);--bd2:rgba(212,168,67,.25);--gr-gold:linear-gradient(135deg,#c9a84c,#d4a843,#e8d5a0);--gr-green:linear-gradient(135deg,#064a2f,#0a7b4f,#10b981);--gr-dome:linear-gradient(180deg,#d4a843 0%,#c9a84c 40%,#064a2f 100%)}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--tx);overflow-x:hidden}
::selection{background:var(--gold);color:var(--bg)}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:var(--bg)}::-webkit-scrollbar-thumb{background:linear-gradient(180deg,var(--gold),var(--green));border-radius:2px}

/* ═══ BG Effects ═══ */
.bg-mesh{position:fixed;inset:0;pointer-events:none;z-index:0}
.bg-mesh::before,.bg-mesh::after{content:'';position:absolute;border-radius:50%;filter:blur(100px);opacity:.25}
.bg-mesh::before{width:500px;height:500px;background:radial-gradient(circle,var(--gold),transparent 70%);top:-150px;right:-120px;animation:floatA 14s ease-in-out infinite}
.bg-mesh::after{width:400px;height:400px;background:radial-gradient(circle,var(--green),transparent 70%);bottom:80px;left:-100px;animation:floatB 16s ease-in-out infinite}

/* Islamic Geometric Pattern Overlay */
.bg-pattern{position:fixed;inset:0;pointer-events:none;z-index:1;opacity:.04;background-image:url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23d4a843' stroke-width='0.5'%3E%3Cpath d='M40 0L80 40L40 80L0 40Z'/%3E%3Cpath d='M40 10L70 40L40 70L10 40Z'/%3E%3Cpath d='M40 20L60 40L40 60L20 40Z'/%3E%3Ccircle cx='40' cy='40' r='8'/%3E%3C/g%3E%3C/svg%3E");background-size:80px 80px}

/* ═══ Gold Gradient Text ═══ */
.gold-text{background:var(--gr-gold);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.green-text{background:var(--gr-green);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}

/* ═══ Eyebrow ═══ */
.eye{display:inline-flex;align-items:center;gap:8px;font-size:10.5px;font-weight:500;letter-spacing:2.5px;text-transform:uppercase;background:rgba(212,168,67,.06);border:1px solid var(--bd);border-radius:20px;padding:5px 14px;color:var(--gold);margin-bottom:14px}
.eye::before{content:'✦';font-size:8px;color:var(--gold);animation:shimmer 2s ease-in-out infinite}

/* ═══ Buttons ═══ */
.btn-p{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;background:var(--gr-gold);color:var(--bg);padding:12px 26px;border-radius:8px;cursor:pointer;transition:all .3s;border:none;position:relative;overflow:hidden;text-decoration:none}
.btn-p::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,transparent,rgba(255,255,255,.35),transparent);transform:translateX(-100%);transition:transform .6s}
.btn-p:hover{transform:translateY(-2px);box-shadow:0 10px 30px rgba(212,168,67,.35)}
.btn-p:hover::after{transform:translateX(100%)}
.btn-g{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:500;color:var(--tx);background:var(--gl);border:1px solid var(--bd);padding:12px 26px;border-radius:8px;cursor:pointer;backdrop-filter:blur(8px);transition:all .25s;text-decoration:none}
.btn-g:hover{background:rgba(212,168,67,.06);border-color:var(--bd2);transform:translateY(-2px)}
.btn-cta{display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:600;background:var(--gr-gold);color:var(--bg);padding:14px 34px;border-radius:10px;cursor:pointer;transition:all .3s;box-shadow:0 12px 40px rgba(212,168,67,.3);text-decoration:none}
.btn-cta:hover{transform:translateY(-3px);box-shadow:0 16px 50px rgba(212,168,67,.5)}
.btn-wa{display:inline-flex;align-items:center;justify-content:center;gap:8px;font-size:13px;font-weight:600;border:1px solid rgba(37,211,102,.3);color:#22c55e;background:rgba(37,211,102,.06);padding:12px 24px;border-radius:10px;transition:all .25s;text-decoration:none;width:100%}
.btn-wa:hover{background:rgba(37,211,102,.1);border-color:rgba(37,211,102,.5)}

/* ═══ Glass Card ═══ */
.glass{background:var(--gl);border:1px solid var(--bd);border-radius:14px;padding:22px;backdrop-filter:blur(12px);transition:all .3s;position:relative;overflow:hidden}
.glass::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent);transform:scaleX(0);transform-origin:center;transition:transform .5s}
.glass:hover{border-color:var(--bd2);transform:translateY(-4px);background:rgba(212,168,67,.03)}
.glass:hover::before{transform:scaleX(1)}

/* ═══ Gold ornament divider ═══ */
.ornament{text-align:center;padding:8px 0;color:var(--gold);font-size:14px;letter-spacing:12px;opacity:.4}

/* ═══ Dome Shape (decorative) ═══ */
.dome-glow{position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:200px;height:120px;border-radius:100px 100px 0 0;background:radial-gradient(ellipse at 50% 80%,rgba(212,168,67,.15),transparent 70%);pointer-events:none;animation:domeGlow 4s ease-in-out infinite alternate}

/* ═══ Section / Page wrappers ═══ */
.sec{padding:48px 16px;position:relative;z-index:2}
@media(min-width:768px){.sec{padding:56px 32px}}
@media(min-width:1024px){.sec{padding:64px 48px}}
.pg-hero{padding:100px 16px 48px;position:relative;z-index:2;border-bottom:1px solid var(--bd)}
@media(min-width:768px){.pg-hero{padding:120px 32px 56px}}
@media(min-width:1024px){.pg-hero{padding:140px 48px 64px}}
.contain{max-width:1200px;margin:0 auto;width:100%}

/* ═══ Stats Band ═══ */
.stats-band{display:grid;grid-template-columns:repeat(2,1fr);border-bottom:1px solid var(--bd);z-index:2;position:relative}
@media(min-width:768px){.stats-band{grid-template-columns:repeat(4,1fr)}}
.sb-item{padding:20px 12px;text-align:center;border-right:1px solid var(--bd);border-bottom:1px solid var(--bd)}
@media(min-width:768px){.sb-item{padding:28px 20px;border-bottom:none}}
.sb-item:nth-child(2n){border-right:none}
@media(min-width:768px){.sb-item:nth-child(2n){border-right:1px solid var(--bd)}.sb-item:last-child{border-right:none}}
.sb-num{font-size:28px;font-weight:700;line-height:1;background:var(--gr-gold);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:4px}
@media(min-width:768px){.sb-num{font-size:36px}}
.sb-lbl{font-size:10px;color:var(--mu);text-transform:uppercase;letter-spacing:1.5px;font-weight:500}

/* ═══ CTA Section ═══ */
.cta-sec{padding:48px 16px;text-align:center;position:relative;overflow:hidden;border-top:1px solid var(--bd);z-index:2}
@media(min-width:768px){.cta-sec{padding:64px 32px}}
.cta-glow{position:absolute;width:500px;height:250px;left:50%;top:50%;transform:translate(-50%,-50%);background:radial-gradient(ellipse,rgba(212,168,67,.12),transparent 70%);filter:blur(60px);pointer-events:none}

/* ═══ Marquee ═══ */
.marq{position:relative;padding:14px 0;background:linear-gradient(90deg,var(--bg) 0%,transparent 6%,transparent 94%,var(--bg) 100%);border-top:1px solid var(--bd);border-bottom:1px solid var(--bd);overflow:hidden;z-index:2}
.mtrack{display:flex;animation:marqScroll 35s linear infinite;white-space:nowrap}
.mi{font-size:10.5px;font-weight:500;letter-spacing:2.5px;text-transform:uppercase;padding:0 28px;flex-shrink:0;color:var(--dm);display:flex;align-items:center;gap:8px}
.mi::before{content:'✦';color:var(--gold);font-size:7px}
.mi.hi{color:var(--gold)}

/* ═══ Feature List ═══ */
.feat-list{list-style:none;padding:0;margin:0}
.feat-list li{display:flex;gap:10px;padding:10px 0;border-bottom:1px solid var(--bd);font-size:14px;color:var(--mu);line-height:1.7;font-weight:300}
.feat-list li:last-child{border-bottom:none}
.feat-list li::before{content:'✦';color:var(--gold);flex-shrink:0;margin-top:2px;font-size:10px}

/* ═══ Process Steps ═══ */
.proc-step{padding:20px;position:relative}
@media(min-width:1024px){.proc-step:not(:last-child)::after{content:'';position:absolute;right:0;top:50%;width:30%;height:2px;background:linear-gradient(90deg,transparent,var(--gold),transparent);transform:translateY(-50%)}}
.ps-icon{width:48px;height:48px;border-radius:50%;background:var(--gr-gold);display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;color:var(--bg);margin-bottom:14px;position:relative;z-index:1;box-shadow:0 8px 24px rgba(212,168,67,.3)}
.ps-icon::before{content:'';position:absolute;inset:-3px;border-radius:50%;background:var(--gr-gold);opacity:.3;filter:blur(10px);z-index:-1}

/* ═══ Service Icon ═══ */
.srv-icon{width:46px;height:46px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:20px;margin-bottom:14px;background:rgba(212,168,67,.08);border:1px solid var(--bd)}

/* ═══ Package Card ═══ */
.pkg-card{background:var(--gl);border:1px solid var(--bd);border-radius:16px;overflow:hidden;backdrop-filter:blur(12px);transition:all .3s;position:relative}
.pkg-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:var(--gr-gold)}
.pkg-card:hover{border-color:var(--bd2);transform:translateY(-4px);box-shadow:0 12px 40px rgba(212,168,67,.15)}
.pkg-header{padding:22px;border-bottom:1px solid var(--bd)}
.pkg-body{padding:22px}

/* ═══ Destination Card ═══ */
.dest-card{background:var(--gl);border:1px solid var(--bd);border-radius:14px;padding:22px;backdrop-filter:blur(12px);position:relative;overflow:hidden;transition:all .3s}
.dest-card::before{content:'';position:absolute;top:0;left:0;bottom:0;width:3px;background:var(--gr-gold);border-radius:2px}
.dest-card:hover{border-color:var(--bd2);transform:translateY(-3px)}

/* ═══ FAQ ═══ */
.faq-item{background:var(--gl);border:1px solid var(--bd);border-radius:12px;margin-bottom:6px;overflow:hidden;transition:all .25s;backdrop-filter:blur(8px)}
.faq-item:hover{border-color:rgba(212,168,67,.2)}
.faq-item.op{border-color:var(--bd2);background:rgba(212,168,67,.04)}
.fq-btn{padding:16px 18px;display:flex;justify-content:space-between;align-items:center;gap:12px;cursor:pointer;width:100%;background:transparent;border:none;color:var(--tx);text-align:left}
.fq-ic{width:28px;height:28px;background:rgba(212,168,67,.08);border:1px solid var(--bd);border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--gold);font-size:16px;font-weight:600;flex-shrink:0;transition:all .3s}
.faq-item.op .fq-ic{transform:rotate(45deg);background:var(--gr-gold);border-color:transparent;color:var(--bg)}
.faq-item.op .fq-btn{border-bottom:1px solid var(--bd)}
.fa-wrap{max-height:0;overflow:hidden;transition:max-height .4s ease}
.fa-wrap.op{max-height:600px}

/* ═══ Form ═══ */
.fg{margin-bottom:12px}
.fg label{display:block;font-size:10px;font-weight:500;color:var(--mu);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:6px}
.fg input,.fg select,.fg textarea{width:100%;background:rgba(212,168,67,.04);border:1px solid var(--bd);border-radius:8px;color:var(--tx);font-size:14px;padding:12px 14px;outline:none;transition:all .25s}
@media(min-width:768px){.fg input,.fg select,.fg textarea{font-size:13px;padding:11px 14px}}
.fg input:focus,.fg select:focus,.fg textarea:focus{border-color:var(--bd2);background:rgba(212,168,67,.06)}
.fg textarea{min-height:100px;resize:vertical}
.fg select option{background:var(--bg2)}

/* ═══ Responsive Grids ═══ */
.grid-2{display:grid;grid-template-columns:1fr;gap:12px}
.grid-3{display:grid;grid-template-columns:1fr;gap:12px}
@media(min-width:640px){.grid-2{grid-template-columns:repeat(2,1fr)}.grid-3{grid-template-columns:repeat(2,1fr)}}
@media(min-width:1024px){.grid-3{grid-template-columns:repeat(3,1fr)}}
.grid-4{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
@media(min-width:768px){.grid-4{grid-template-columns:repeat(4,1fr)}}
.grid-sidebar{display:grid;grid-template-columns:1fr;gap:16px}
@media(min-width:1024px){.grid-sidebar{grid-template-columns:1fr 340px}}

/* ═══ Headings ═══ */
.h-hero{font-size:32px;font-weight:700;line-height:1.05;letter-spacing:-1.5px}
@media(min-width:768px){.h-hero{font-size:44px}}
@media(min-width:1024px){.h-hero{font-size:52px}}
.h-sec{font-size:24px;font-weight:700;line-height:1.15;letter-spacing:-0.8px}
@media(min-width:768px){.h-sec{font-size:32px}}
@media(min-width:1024px){.h-sec{font-size:38px}}
.h-sub{font-size:18px;font-weight:600;line-height:1.3;letter-spacing:-0.3px}
@media(min-width:768px){.h-sub{font-size:22px}}
.lead{font-size:14px;color:var(--mu);line-height:1.8;font-weight:300;max-width:600px}
@media(min-width:768px){.lead{font-size:15px}}

/* Itinerary Day */
.itin-day{display:flex;gap:14px;padding:14px 0;border-bottom:1px solid var(--bd)}
.itin-day:last-child{border-bottom:none}
.itin-num{width:44px;height:44px;border-radius:50%;background:rgba(212,168,67,.08);border:1px solid var(--bd);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:var(--gold);flex-shrink:0}

/* ═══ Animations ═══ */
@keyframes floatA{0%,100%{transform:translate(0,0)}50%{transform:translate(20px,-20px)}}
@keyframes floatB{0%,100%{transform:translate(0,0)}50%{transform:translate(-15px,20px)}}
@keyframes shimmer{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(.8)}}
@keyframes domeGlow{from{opacity:.5}to{opacity:1}}
@keyframes marqScroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
