/* 강의장 사용 관리 · 화면 스타일 (index.html이 불러옵니다)
   VOICE work: a calm, document-like operations tool, a well-organized desk in good daylight
   IDEA the center's printed 강의장 배정표: a ruled day-by-day ledger where each course is a coloured magnet strip
   PICTURE the day x room board on white paper cards; small multi-colour stickers (logo, figures) carry the personality
   COLOUR five whole palettes, each with one structural accent: paper+blue (default), mint+teal, lavender+plum, night+blue, indigo+white
   TYPE Inter + Noto Sans KR: 700 tight-tracked headings, 600 labels, 400 body
   LAYOUT white top bar (sticker logo, live figures, tabs) over a warm canvas; lists sit in white cards; phone: same order, board scrolls sideways */

/* ── 테마 ─────────────────────────────────────────────
   테마마다 바탕(--canvas)·카드(--bg)·표 머리줄(--soft)·테두리(--line,--line2,--hair)·글자(--ink…--faint)·
   주요 버튼과 강조(--pri)·반전 카드(--night)·월 띠(--band)·주말/공휴일(--zone,--hol)·안내 상자(--callout)·그림자를
   모두 따로 정합니다. 기본은 페이퍼, 기기가 다크 모드이고 테마를 고르지 않았으면 나이트입니다. */
:root,:root[data-theme=paper]{color-scheme:light;
  --canvas:#f6f5f4;--bg:#fff;--soft:#f7f6f5;--soft2:#edecea;--line:#ebeae8;--line2:#dddbd8;--hair:#e6e6e6;
  --ink:#191918;--ink2:#31302e;--mut:#615d59;--faint:#a39e98;
  --pri:#0075de;--pria:#005bab;--onpri:#fff;--link:#0075de;--focus:#0075de;
  --night:#213183;--onnight:#fff;--band:#e6e4e0;--onband:#31302e;--zone:#f3f2f0;--hol:#fdf0ec;--callout:#e9f2fb;
  --draft:#fdf5ea;--amb:#793400;--ambl:#dd5b00;--red:#d1342c;--ok:#1d7a35;--onl:#1f7f7b;--mt:#7a4cc2;--sat:#0075de;--today:#e03e3e;--guide:#dfab01;--guidebg:#fbf3db;
  --sh1:0 .2px 1px rgba(0,0,0,.01),0 .8px 3px rgba(0,0,0,.02),0 2px 8px rgba(0,0,0,.027),0 4px 18px rgba(0,0,0,.04);
  --sh2:0 1px 3px rgba(0,0,0,.02),0 3px 8px rgba(0,0,0,.03),0 7px 16px rgba(0,0,0,.035),0 14px 30px rgba(0,0,0,.045),0 23px 52px rgba(0,0,0,.06);
  --scrim:rgba(15,15,15,.42)}
:root[data-theme=mint]{color-scheme:light;
  --canvas:#edf5f3;--bg:#fff;--soft:#f2f8f6;--soft2:#dfeeea;--line:#e2ece9;--line2:#cbded9;--hair:#d9e7e3;
  --ink:#0f2a28;--ink2:#22403c;--mut:#4d6a66;--faint:#8ba8a3;
  --pri:#1f7f7b;--pria:#176663;--onpri:#fff;--link:#1a7470;--focus:#2a9d99;
  --night:#123c3a;--onnight:#fff;--band:#d7ebe6;--onband:#123c3a;--zone:#eef6f4;--hol:#fcefec;--callout:#dff1ed}
:root[data-theme=lavender]{color-scheme:light;
  --canvas:#f4f1fa;--bg:#fff;--soft:#f8f6fc;--soft2:#ebe4f6;--line:#ebe7f3;--line2:#d9d0e8;--hair:#e4ddef;
  --ink:#1e1430;--ink2:#35284a;--mut:#615879;--faint:#a39bb6;
  --pri:#4e2a84;--pria:#391c57;--onpri:#fff;--link:#5c34a0;--focus:#9a6be0;
  --night:#391c57;--onnight:#fff;--band:#e8def6;--onband:#391c57;--zone:#f5f1fb;--hol:#fcf0f3;--callout:#efe6fb}
:root[data-theme=night]{color-scheme:dark;
  --canvas:#191919;--bg:#202020;--soft:#262626;--soft2:#303030;--line:#2c2c2c;--line2:#3b3b3b;--hair:#2f2f2f;
  --ink:#ebebea;--ink2:#d3d3d1;--mut:#9b9a97;--faint:#6f6e69;
  --pri:#2383e2;--pria:#0075de;--onpri:#fff;--link:#5ea8f0;--focus:#2383e2;
  --night:#213183;--onnight:#fff;--band:#2c2c2c;--onband:#ebebea;--zone:#252525;--hol:#2f2220;--callout:#1d2a38;
  --draft:#2b2418;--amb:#f0a35e;--ambl:#dd5b00;--red:#ff6b5f;--ok:#4fca6a;--onl:#4fc1bc;--mt:#b48cf0;--sat:#5ea8f0;--today:#ff5a4f;--guide:#e6b422;--guidebg:#3a3110;
  --sh1:0 1px 2px rgba(0,0,0,.35),0 4px 18px rgba(0,0,0,.25);--sh2:0 4px 12px rgba(0,0,0,.35),0 23px 52px rgba(0,0,0,.5);--scrim:rgba(0,0,0,.6)}
:root[data-theme=indigo]{color-scheme:dark;
  --canvas:#161f57;--bg:#1c2766;--soft:#212d72;--soft2:#2a3780;--line:#2a3678;--line2:#3b4892;--hair:#2e3b82;
  --ink:#f4f6ff;--ink2:#d8ddf5;--mut:#a7afd8;--faint:#6f79ad;
  --pri:#fff;--pria:#e4e8f7;--onpri:#213183;--link:#8cc4f5;--focus:#62aef0;
  --night:#fff;--onnight:#213183;--band:#2a3780;--onband:#fff;--zone:#202b6d;--hol:#3a2552;--callout:#26337a;
  --draft:#2b2a52;--amb:#ffb27a;--ambl:#ff9a52;--red:#ff8a80;--ok:#6fe08a;--onl:#6fdad5;--mt:#b48cf0;--sat:#8cc4f5;--today:#ff5a6e;--guide:#ffd166;--guidebg:#3b3a5c;
  --sh1:0 1px 2px rgba(5,8,30,.4),0 4px 18px rgba(5,8,30,.3);--sh2:0 4px 12px rgba(5,8,30,.4),0 23px 52px rgba(5,8,30,.55);--scrim:rgba(6,9,30,.6)}
@media (prefers-color-scheme:dark){:root:not([data-theme]){color-scheme:dark;
  --canvas:#191919;--bg:#202020;--soft:#262626;--soft2:#303030;--line:#2c2c2c;--line2:#3b3b3b;--hair:#2f2f2f;
  --ink:#ebebea;--ink2:#d3d3d1;--mut:#9b9a97;--faint:#6f6e69;--pri:#2383e2;--pria:#0075de;--link:#5ea8f0;--focus:#2383e2;
  --band:#2c2c2c;--onband:#ebebea;--zone:#252525;--hol:#2f2220;--callout:#1d2a38;--draft:#2b2418;--amb:#f0a35e;--red:#ff6b5f;--ok:#4fca6a;--onl:#4fc1bc;--mt:#b48cf0;--sat:#5ea8f0;--today:#ff5a4f;--guide:#e6b422;--guidebg:#3a3110}}
/* 장식용 스티커 색(로고·요약 숫자 점): 테마와 상관없이 같습니다 */
:root{--st-sky:#62aef0;--st-purple:#b78ff0;--st-pink:#ff64c8;--st-orange:#dd5b00;--st-teal:#2a9d99;--st-green:#1aae39;--cob:var(--pri);--cobi:var(--link)}

/* ── 기본 ── */
*{box-sizing:border-box;min-width:0}
[hidden]{display:none!important}
html,body{height:100%}
body{margin:0;background:var(--canvas);color:var(--ink2);font:15px/1.5 "Inter","Noto Sans KR","Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic","Segoe UI",system-ui,sans-serif;font-feature-settings:"lnum","locl";display:flex;flex-direction:column;overflow:hidden;-webkit-font-smoothing:antialiased}
b,strong{font-weight:600}
th{font-weight:600}
button,input,select,textarea{font:inherit;color:inherit}
input,select,textarea{font-size:15px;border:1px solid var(--line2);border-radius:4px;padding:7px 10px;background:var(--bg);color:var(--ink);min-height:40px}
input::placeholder,textarea::placeholder{color:var(--faint)}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--focus);box-shadow:0 0 0 3px color-mix(in srgb,var(--focus) 20%,transparent),var(--sh1)}
textarea{resize:vertical}
:focus-visible{outline:2px solid var(--focus);outline-offset:2px}

/* ── 버튼: 주요 동작은 알약 모양 강조색, 나머지는 8px 유틸리티 버튼 ── */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:40px;padding:0 14px;border:1px solid var(--line2);border-radius:8px;background:var(--bg);color:var(--ink);cursor:pointer;font-size:15px;font-weight:500;white-space:nowrap;transition:transform .08s ease}
.btn:hover{background:var(--soft)}
.btn:active{background:var(--soft2);transform:scale(.97)}
.btn:disabled{opacity:.4;cursor:default;background:var(--bg);transform:none}
.btn.pri{background:var(--pri);border-color:var(--pri);color:var(--onpri);border-radius:999px;padding:0 20px;box-shadow:var(--sh1)}
.btn.pri:hover,.btn.pri:active{background:var(--pria);border-color:var(--pria)}
.btn.dng{color:var(--red)}
.btn.sm{min-height:32px;padding:0 10px;font-size:14px;border-radius:6px}
.btn.sm.pri{border-radius:999px;padding:0 14px}
.btn.ic{width:38px;min-height:38px;height:38px;padding:0;border-radius:50%;border-color:transparent;background:color-mix(in srgb,var(--ink) 5%,transparent);font-size:18px}
.btn.ic:hover{background:color-mix(in srgb,var(--ink) 9%,transparent)}
#pMan,#cMan,#hSeed,#hAdd,#f-padd,.add .btn.sm{min-height:40px;padding:0 14px;border-radius:8px;font-size:14px}
#hAdd{border-radius:999px}
.dlo{display:none!important}
.dl .dlo{display:inline-flex!important}

/* ── 상단 막대: 흰 바탕, 스티커 로고, 실시간 숫자, 탭 ── */
.top{background:var(--bg);color:var(--ink);padding:0 max(16px,2vw);display:grid;flex:none;border-bottom:1px solid var(--hair)}
.tl{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 28px;min-height:58px;padding:10px 0 4px}
h1{margin:0;font-size:19px;line-height:1.1;font-weight:700;letter-spacing:-.25px;color:var(--ink);display:flex;align-items:center;gap:10px;white-space:nowrap}
h1::before{content:"";flex:none;width:26px;height:26px;border-radius:7px;box-shadow:inset 0 0 0 1px var(--hair),var(--sh1);transform:rotate(-4deg);
  background:linear-gradient(var(--st-orange),var(--st-orange)) 5px 5px/7px 7px no-repeat,linear-gradient(var(--st-teal),var(--st-teal)) 14px 5px/7px 7px no-repeat,linear-gradient(var(--st-pink),var(--st-pink)) 5px 14px/7px 7px no-repeat,linear-gradient(var(--st-sky),var(--st-sky)) 14px 14px/7px 7px no-repeat,#fff}
.kp{display:flex;flex-wrap:wrap;gap:6px 0;margin-right:auto}
.kp div{display:flex;align-items:baseline;gap:6px;padding:0 16px}
.kp div::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--dot,var(--st-sky));align-self:center;flex:none}
.kp div:nth-child(2){--dot:var(--st-green)}.kp div:nth-child(3){--dot:var(--st-orange)}.kp div:nth-child(4){--dot:var(--st-purple)}.kp div:nth-child(5){--dot:var(--st-pink)}
.kp b{font-size:18px;font-variant-numeric:tabular-nums;font-weight:700;letter-spacing:-.25px;color:var(--ink)}
.kp span{font-size:13px;color:var(--mut)}
.kp .bad b{color:var(--red)}
.tabs{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none;margin:0 -10px}
.tabs a{flex:none;position:relative;color:var(--mut);text-decoration:none;padding:9px 10px 11px;font-size:15px;white-space:nowrap}
.tabs a:hover{color:var(--ink)}
.tabs a:hover::before{content:"";position:absolute;inset:4px 2px 6px;border-radius:5px;background:var(--soft);z-index:-1}
.tabs a{z-index:0}
.tabs a.on{color:var(--ink);font-weight:600}
.tabs a.on::after{content:"";position:absolute;left:10px;right:10px;bottom:0;height:2px;border-radius:2px 2px 0 0;background:var(--pri)}
.hr{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.thl{display:inline-flex;align-items:center;gap:8px;font-size:13px;color:var(--mut)}
.thm{min-height:32px;padding:2px 8px;font-size:14px;border-radius:8px;border:1px solid var(--line2);background:var(--bg);color:var(--ink);cursor:pointer}
.sync{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line2);background:var(--bg);color:var(--ink2);border-radius:999px;padding:0 12px;font-size:13px;font-weight:500;cursor:pointer;white-space:nowrap;min-height:32px;align-self:center}
.sync::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--faint);flex:none}
.sync.s-saved::before{background:var(--st-green)}
.sync.s-saving::before{background:var(--st-orange)}
.sync.s-preview::before{background:var(--link)}
.sync.s-error,.sync.s-offline{color:var(--red);border-color:color-mix(in srgb,var(--red) 45%,var(--bg))}
.sync.s-error::before,.sync.s-offline::before{background:var(--red)}
.boot{position:fixed;inset:0;z-index:40;display:grid;place-items:center;background:color-mix(in srgb,var(--canvas) 88%,transparent)}
.boot[hidden]{display:none}
.bootc{max-width:420px;margin:16px;padding:32px;border-radius:16px;background:var(--bg);border:1px solid var(--hair);box-shadow:var(--sh2);text-align:center;display:grid;gap:12px;justify-items:center}
.bootc p{margin:0;color:var(--mut);font-size:15px}
.bootc a{color:var(--link)}
.note{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;padding:10px max(16px,2vw);background:var(--callout);color:var(--ink);font-size:14px;flex:none;border-bottom:1px solid var(--hair)}
.note[hidden]{display:none}
main{flex:1;min-height:0;position:relative}
.pane{position:absolute;inset:0;display:none}
.pane.on{display:flex;flex-direction:column}
.pane.sc.on{display:block;overflow:auto}
.in{max-width:calc(1240px + 2 * max(16px,2vw));margin:0 auto;padding:32px max(16px,2vw) 64px}

/* ── 목록 공통 ── */
.btn.cpy{color:var(--ink)}
.btn.hidetg[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.tb tr.hid:not(.edit)>td:not(.act){opacity:.5}
.tb tr.hidrow>td{padding:10px 8px;text-align:center;background:var(--soft)}
.tb tbody tr.hidrow:hover{background:none}
.tb tr.hidrow .lnk{font-size:14px}.btn.cpy svg{display:block}
.hrow{display:flex;align-items:center;gap:10px}.hrow>h2{flex:1}

/* ── 현황표 ── */
.bar{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;padding:10px max(16px,2vw);border-bottom:1px solid var(--hair);flex:none}
.grp{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.grp.end{margin-left:auto}
.chk label{display:inline-flex;align-items:center;gap:7px;font-size:14px;color:var(--ink2);min-height:38px;padding-right:6px;cursor:pointer}
.chk input{min-height:0;width:16px;height:16px;accent-color:var(--pri)}
.lg{display:flex;flex-wrap:wrap;gap:4px 18px;align-items:center;padding:7px max(16px,2vw);font-size:13px;color:var(--mut);border-bottom:1px solid var(--hair);flex:none}
.lg span{display:inline-flex;align-items:center;gap:7px}
.lg i{display:inline-block;width:22px;height:14px;border-radius:3px;border:1px solid var(--line2)}
.gw{flex:1;min-height:0;overflow:auto;background:var(--bg);position:relative}
.g{border-collapse:separate;border-spacing:0;font-size:13px;min-width:100%}
.g th,.g td{border-right:1px solid var(--line);border-bottom:1px solid var(--line);white-space:nowrap;text-align:left}
.g td{height:30px;padding:0 8px;background:var(--bg);color:var(--ink2)}
.g thead th{position:sticky;top:0;z-index:3;background:var(--soft);padding:10px 8px 8px;border-bottom:1px solid var(--line2);vertical-align:bottom;font-weight:600;color:var(--ink)}
.g thead th b{display:block;font-size:14px}
.g thead th small{display:block;font-weight:400;color:var(--mut);font-size:13px}
.g .s0{position:sticky;left:0;z-index:2;font-variant-numeric:tabular-nums}
.g .s1{position:sticky;left:var(--l1,56px);z-index:2;text-align:center;padding:0 6px}
.g .s2{position:sticky;left:var(--l2,82px);z-index:2;padding:0 6px;border-right:1px solid var(--line2)}
.g .s0,.g .s1,.g .s2{width:1px}
.g thead th.s1{padding:10px 6px 8px;white-space:normal;word-break:break-all;line-height:1.2}
.g thead th.s2{padding:10px 6px 8px}
.g .tx{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.g thead th.s1 .tx{white-space:normal}
.g thead .tx b,.g thead .tx small{overflow:hidden;text-overflow:ellipsis}
.rz{position:absolute;top:0;right:0;width:9px;height:100%;cursor:col-resize;touch-action:none;z-index:2}
.rz:hover,.rz.on{background:linear-gradient(var(--focus),var(--focus)) right/3px 100% no-repeat}
body.rzing,body.rzing *{cursor:col-resize!important;user-select:none}
.lnk{border:0;background:none;color:var(--link);font-size:13px;padding:4px 0;cursor:pointer;text-decoration:none}
/* 예시 CSV 내려받기 버튼과 안내 */
.btn.dlb{display:inline-flex;align-items:center;gap:5px}.btn.dlb svg{flex:none}
.hint.csvh{margin:6px 0 10px}.hint.csvh code{font-size:12px;background:var(--soft);padding:1px 5px;border-radius:4px}
.emp .lnk{font-size:inherit;padding:0;text-decoration:underline}
.lnk:hover{text-decoration:underline;text-underline-offset:3px}
.g thead .s0,.g thead .s1,.g thead .s2{z-index:5}
.g .rc{min-width:136px;max-width:220px;cursor:pointer}
.g th.rh{cursor:pointer}
.g th.tc{background:var(--draft);border-top:3px dashed var(--ambl)}
.g th.tc small{color:var(--amb)}
.g .t0{border-left:3px double var(--ambl)}
.ci{display:flex;align-items:center;gap:6px;max-width:204px}
.nm{flex:1;overflow:hidden;text-overflow:ellipsis}
.hb{font-variant-numeric:tabular-nums;font-weight:600;text-align:right}
.hb.chg{background:var(--c,var(--ink));color:#fff;border-radius:4px;padding:0 5px}
.tg{font-style:normal;font-size:12px;border:1px solid var(--c,var(--ambl));border-radius:4px;padding:0 4px;line-height:1.4}
.sat{color:var(--sat)}
.sun{color:var(--red)}
.g tr.we>td{background-color:var(--zone)}
.g tr.ho>td{background-color:var(--hol)}
.g tr.ho>td.s2{color:var(--red);font-weight:600}
.g tr.mon>td{border-top:1px solid var(--line2)}
.g tr>td.tc{background-color:var(--draft);background-image:repeating-linear-gradient(135deg,color-mix(in srgb,var(--ambl) 20%,transparent) 0 1.5px,transparent 1.5px 9px)}
.g tr>td.e:hover{background-color:var(--soft2)}
.g tr>td.e:hover::after{content:"+ 배정";color:var(--mut)}
.g tr>td.k{background-color:color-mix(in srgb,var(--c) 16%,var(--bg));background-image:none;box-shadow:inset 3px 0 0 var(--c);color:var(--ink)}
.g tr>td.k.st{background-color:color-mix(in srgb,var(--c) 30%,var(--bg));box-shadow:inset 3px 0 0 var(--c),inset 0 2px 0 var(--c);font-weight:600}
.g tr>td.k.en{box-shadow:inset 3px 0 0 var(--c),inset 0 -2px 0 var(--c);font-weight:600}
.g tr>td.k.tc{background-color:color-mix(in srgb,var(--c) 14%,var(--bg));outline:1.5px dashed var(--c);outline-offset:-3px;box-shadow:none}
.g tr>td.k.onl{background-color:color-mix(in srgb,var(--c) 8%,var(--bg));box-shadow:inset 3px 0 0 color-mix(in srgb,var(--c) 45%,var(--bg))}
.g th.oh{border-top:3px solid var(--onl)}
.g th.oh small{color:var(--onl)}
.g .o0{border-left:3px double var(--onl)}
.tgo{border-style:dashed}
.lg .onl{background:color-mix(in srgb,var(--mut) 8%,var(--bg));box-shadow:inset 3px 0 0 color-mix(in srgb,var(--mut) 45%,var(--bg))}
.lg .oh{height:0;border:0;border-top:3px solid var(--onl);border-radius:0}
.g tr>td.off{background-color:var(--bg);background-image:repeating-linear-gradient(135deg,color-mix(in srgb,var(--c) 22%,transparent) 0 5px,transparent 5px 11px);color:var(--mut)}
.g tr>td.x{background-color:color-mix(in srgb,var(--red) 14%,var(--bg));background-image:repeating-linear-gradient(135deg,color-mix(in srgb,var(--red) 22%,transparent) 0 5px,transparent 5px 11px);color:var(--red);font-weight:600}
.g td.rc{position:relative}
.g tr.td>td{border-top:2px solid var(--today);border-bottom:2px solid var(--today)}
.g tr.td>td.s0,.g tr.td>td.s1,.g tr.td>td.s2{background:var(--today);color:#fff;font-weight:600}
.g tr.hov>td::before{content:"";position:absolute;left:0;right:0;top:-1px;bottom:-1px;border-top:2px dashed var(--guide);border-bottom:2px dashed var(--guide);pointer-events:none;z-index:1}
.g tr.hov>td.s0,.g tr.hov>td.s1,.g tr.hov>td.s2{background-color:var(--guidebg);color:var(--ink)}
.g tr.hov.td>td.s0,.g tr.hov.td>td.s1,.g tr.hov.td>td.s2{background:var(--today);color:#fff}
.gpad{display:flex;align-items:flex-start;justify-content:flex-start;padding:14px max(16px,2vw);color:var(--mut);font-size:13px}
.lg .tdl{height:0;border:0;border-top:3px solid var(--today);border-radius:0}
.lg .hvl{height:0;border:0;border-top:2px dashed var(--guide);border-radius:0}
.g tr.mo>td{background:var(--band);color:var(--onband);height:30px;font-weight:700;font-size:13px;letter-spacing:-.1px;border-color:var(--line2)}
.g tr.mo span{position:sticky;left:12px}
.lg .k{background:color-mix(in srgb,var(--mut) 16%,var(--bg));box-shadow:inset 3px 0 0 var(--mut)}
.lg .off{background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--mut) 26%,transparent) 0 4px,transparent 4px 8px)}
.lg .x{background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--red) 30%,transparent) 0 4px,transparent 4px 8px)}
.lg .tc{background:var(--draft);border:1.5px dashed var(--ambl)}
.lg .we{background:var(--zone)}
.lg .ho{background:var(--hol)}
/* ── 강의장 변경: 옮겨 온 첫날 ↪, 옮기기 전 날 →강의장, 마우스를 올리면 점선 화살표 ── */
.g tr>td.k.mvin{font-weight:600}
.tg.tgm{border-color:var(--red);color:var(--red);font-weight:600}
#flow{position:absolute;left:0;top:0;pointer-events:none;z-index:1;overflow:visible}
#flow path{fill:none;stroke:var(--red);stroke-width:2;stroke-dasharray:6 4;stroke-linecap:round}
#flow marker path{fill:var(--red);stroke:none}
#flow circle{fill:var(--red)}
.g.flowing td.k:not(.lk),.g.flowing td.off:not(.lk),.g.flowing .sub:not(.lk){opacity:.3}
.g td.lk,.g .sub.lk{outline:1.5px solid var(--c);outline-offset:-1.5px}
.lg .mvl{position:relative;width:24px;height:0;border:0;border-top:2px dashed var(--red);border-radius:0;margin-right:4px}
.lg .mvl::after{content:"";position:absolute;right:-6px;top:-6px;border:5px solid transparent;border-left:7px solid var(--red)}
.tb small.mvn{color:var(--red)}
/* ── 과정 상태: 운영 중은 그대로, 예정은 조금 흐리게, 종료는 회색 바탕에 점선 막대 ── */
.g tr>td.k.cs-p{background-color:color-mix(in srgb,var(--c) 8%,var(--bg));box-shadow:inset 3px 0 0 color-mix(in srgb,var(--c) 50%,var(--bg));color:var(--ink2)}
.g tr>td.k.cs-p.st{background-color:color-mix(in srgb,var(--c) 14%,var(--bg));box-shadow:inset 3px 0 0 color-mix(in srgb,var(--c) 50%,var(--bg)),inset 0 2px 0 color-mix(in srgb,var(--c) 50%,var(--bg))}
.g tr>td.k.cs-p.en{box-shadow:inset 3px 0 0 color-mix(in srgb,var(--c) 50%,var(--bg)),inset 0 -2px 0 color-mix(in srgb,var(--c) 50%,var(--bg))}
.g tr>td.k.cs-p.onl{background-color:color-mix(in srgb,var(--c) 4%,var(--bg));box-shadow:inset 3px 0 0 color-mix(in srgb,var(--c) 28%,var(--bg))}
.g tr>td.k.cs-p .hb{opacity:.8}
.g tr>td.k.cs-e{background-color:var(--soft);background-image:linear-gradient(var(--c) 55%,transparent 0);background-size:3px 6px;background-repeat:repeat-y;background-position:0 0;box-shadow:none;color:var(--mut);font-weight:400}
.g tr>td.k.cs-e .hb{color:var(--faint);font-weight:400}
.g tr>td.k.cs-e .hb.chg{background:var(--line2);color:var(--ink2)}
.g tr>td.off.cs-p{opacity:.7}
.g tr>td.off.cs-e{filter:grayscale(1);opacity:.55}
.dk.cs-p{background:color-mix(in srgb,var(--c) 7%,var(--bg));box-shadow:inset 4px 0 0 color-mix(in srgb,var(--c) 50%,var(--bg))}
.dk.cs-p .nm{color:var(--ink2)}
.dk.cs-e{background:var(--soft) linear-gradient(var(--c) 55%,transparent 0) 0 0/4px 7px repeat-y;box-shadow:none;color:var(--mut)}
.dk.cs-e .nm,.dk.cs-e .dm{color:var(--mut)}
/* ── 토요일 파랑, 일요일·공휴일 빨강: 날짜·요일·구분과 그날의 과정 칸까지 ── */
.g tr.rsat>td,.g tr.rsat>td.k,.g tr.rsat>td.off{color:var(--sat)}
.g tr.rsun>td,.g tr.rsun>td.k,.g tr.rsun>td.off{color:var(--red)}
.dsum .sat{color:var(--sat)}.dsum .sun{color:var(--red)}
/* ── 되돌리기·다시 실행 ── */
.ur{display:inline-flex;gap:4px;align-items:center}
.ur .btn.ic svg{display:block}
/* ── 현황표 끌어 옮기기 ── */
.g tr>td.k,.g tr>td.off[data-c]{cursor:grab}
body.bdrag,body.bdrag *{cursor:grabbing!important;user-select:none}
.g.bdrag td.dsrc,.g.bdrag .sub.dsrc{opacity:.35}
.g td.dpk{box-shadow:inset 0 0 0 2px var(--dc)!important;background-image:linear-gradient(color-mix(in srgb,var(--dc) 24%,transparent),color-mix(in srgb,var(--dc) 24%,transparent))!important;opacity:1!important}
.g td.dpx{box-shadow:inset 0 0 0 2px var(--red)!important;background-image:repeating-linear-gradient(135deg,color-mix(in srgb,var(--red) 32%,transparent) 0 4px,transparent 4px 8px)!important;opacity:1!important}
/* 현황표 오른쪽 버튼 메뉴 (과정 복사·붙여넣기) */
#ctx{position:fixed;z-index:60;min-width:240px;max-width:340px;background:var(--bg);color:var(--ink);border:1px solid var(--line2);border-radius:10px;box-shadow:var(--sh2);padding:6px;font-size:14px}
#ctx[hidden]{display:none}
#ctx .cxh{padding:6px 10px 8px;border-bottom:1px solid var(--line);margin-bottom:4px}
#ctx .cxh b{display:block;font-weight:600}
#ctx .cxh span{display:block;font-size:12px;color:var(--mut);margin-top:2px}
#ctx button{display:flex;align-items:flex-start;gap:10px;width:100%;text-align:left;background:none;border:0;border-radius:6px;padding:7px 10px;color:inherit;font:inherit;cursor:pointer}
#ctx button>svg,#ctx button>i{flex:none;width:16px;height:16px;margin-top:2px;color:var(--mut)}
#ctx button.pri>svg{color:var(--pri)}
#ctx button.dng,#ctx button.dng>svg{color:var(--red)}
#ctx button.dng small{color:var(--mut)}
#ctx .ct{display:flex;flex-direction:column;min-width:0}
#ctx .cxh .sw{display:inline-block;width:8px;height:8px;border-radius:2px;background:var(--c);margin-right:6px;vertical-align:1px}
#ctx button:hover:not([disabled]),#ctx button:focus-visible{background:var(--soft);outline:none}
#ctx button.pri>span{color:var(--pri);font-weight:600}
#ctx button[disabled]{cursor:default;opacity:.55}
#ctx button small{display:block;font-size:12px;color:var(--mut);margin-top:1px}
#ctx button small em{font-style:normal;color:var(--amb)}
#ctx hr{border:0;border-top:1px solid var(--line);margin:4px 0}
/* 복사한 과정 칸: 점선 테두리 */
.g td.clip,.g .sub.clip{outline:2px dashed var(--ink2);outline-offset:-3px}
#bdtip{position:fixed;z-index:70;pointer-events:none;display:grid;gap:2px;max-width:340px;padding:9px 12px;border-radius:12px;background:var(--bg);color:var(--ink2);border:1px solid var(--hair);box-shadow:var(--sh2);font-size:13px;line-height:1.45}
#bdtip[hidden]{display:none}
#bdtip b{color:var(--ink);font-size:14px}
#bdtip .muted{font-size:12px}
.vend{display:inline-flex;align-items:center;gap:6px;font-size:14px;color:var(--ink2);white-space:nowrap;cursor:pointer;min-height:40px}
.vend input{min-height:0;width:16px;height:16px;accent-color:var(--pri)}

/* ── 교육 방식 표시 ── */
.pill.md-face{color:var(--mut)}
.pill.md-on{color:var(--onl);border-color:var(--onl)}
.pill.md-mix{color:var(--onl);border-color:var(--onl);border-style:dashed}
.seg{display:inline-flex;padding:3px;gap:2px;border-radius:999px;background:var(--soft2);width:max-content}
.seg label{display:inline-flex;cursor:pointer;position:relative}
.seg input{position:absolute;opacity:0;width:1px;height:1px}
.seg span{padding:6px 18px;font-size:15px;font-weight:500;color:var(--mut);min-height:34px;display:inline-flex;align-items:center;border-radius:999px}
.seg input:checked+span{background:var(--bg);color:var(--ink);box-shadow:var(--sh1),0 0 0 1px var(--line2)}
.seg input:focus-visible+span{outline:2px solid var(--focus);outline-offset:-2px}
.onbox{display:flex;align-items:center;min-height:40px;padding:0 12px;border:1px dashed var(--onl);border-radius:4px;color:var(--ink)}
#v-mode{min-height:34px;font-size:15px;padding:2px 6px}

/* ── 페이지 제목·문단 ── */
h2{font-size:26px;line-height:1.23;margin:0 0 6px;font-weight:700;letter-spacing:-.6px;color:var(--ink)}
h3{font-size:19px;line-height:1.3;margin:0 0 8px;font-weight:700;letter-spacing:-.25px;color:var(--ink)}
.lead{color:var(--mut);margin:0 0 22px;max-width:72ch;line-height:1.6}
.row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:16px}
.muted{color:var(--mut);font-size:14px}
.scroll{overflow-x:auto}
/* 목록 표는 흰 카드 안에 둡니다 */
.in>.scroll:not(.mxw){background:var(--bg);border:1px solid var(--hair);border-radius:12px}
.tb{width:100%;border-collapse:collapse;font-size:14px}
.tb th{text-align:left;font-size:12px;font-weight:600;letter-spacing:.125px;color:var(--mut);padding:10px 8px;background:var(--soft);border-bottom:1px solid var(--line);white-space:nowrap}
.tb td{padding:10px 8px;border-bottom:1px solid var(--line);vertical-align:middle;color:var(--ink2)}
.tb tbody tr:last-child>td{border-bottom:0}
.tb tbody tr:hover{background:var(--soft)}
.tb small{display:block;color:var(--mut);font-size:13px}
.tb td b{color:var(--ink)}
.tb th .sh{all:unset;display:inline-flex;align-items:center;gap:6px;cursor:pointer;border-radius:4px;padding:2px 4px;margin:-2px -4px;white-space:nowrap}
.tb th .sh:hover{color:var(--ink);background:var(--soft2)}
.tb th .sh:focus-visible{outline:2px solid var(--focus);outline-offset:1px}
.tb th[aria-sort]{color:var(--ink)}
.sh .ar{display:inline-grid;gap:2px}
.sh .ar::before,.sh .ar::after{content:"";width:0;height:0;border-left:4px solid transparent;border-right:4px solid transparent}
.sh .ar::before{border-bottom:5px solid var(--line2)}
.sh .ar::after{border-top:5px solid var(--line2)}
.sh.up .ar::before{border-bottom-color:var(--pri)}
.sh.dn .ar::after{border-top-color:var(--pri)}
.tb td.hd{width:36px;padding-inline:2px 0}
.hdl{display:grid;place-items:center;width:30px;height:34px;border:0;border-radius:5px;background:none;color:var(--faint);cursor:grab;touch-action:none}
.hdl:hover{background:var(--soft2);color:var(--ink)}
.hdl i{display:block;width:9px;height:15px;background:radial-gradient(circle,currentColor 1.4px,transparent 1.7px) 0 0/4.5px 5px}
.tb tr.drg{background:var(--bg);box-shadow:var(--sh2);outline:2px solid var(--focus);outline-offset:-2px;position:relative;z-index:1}
.tb tr.drg .hdl{cursor:grabbing}
body.dragging{user-select:none;cursor:grabbing}
.btn[aria-pressed=true]{background:var(--soft2);border-color:var(--line2);color:var(--ink);font-weight:600}
.msort{display:none}
.num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.nw{white-space:nowrap;font-variant-numeric:tabular-nums}
.act{white-space:nowrap;text-align:right}
.act .btn{margin-left:4px}
.emp{color:var(--mut);text-align:center;padding:32px 8px}
.cd{display:inline-block;width:12px;height:12px;border-radius:3px;background:var(--c);margin-right:8px;vertical-align:-1px;flex:none}
.exm{margin-left:6px;font-size:12px;color:var(--amb);border:1px dashed var(--ambl);border-radius:4px;padding:0 4px;font-weight:500}
.pill{display:inline-block;padding:1px 8px;border-radius:5px;font-size:13px;font-weight:500;white-space:nowrap;border:1px solid var(--line2);color:var(--ink2)}
.st-r{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
.st-p{background:color-mix(in srgb,var(--pri) 9%,var(--bg));color:var(--link);border-color:color-mix(in srgb,var(--pri) 30%,var(--bg))}
.st-t{background:var(--draft);color:var(--amb);border:1px dashed var(--ambl)}
.st-e,.st-n{color:var(--mut)}
.st-n{border-style:dashed}
.biz{display:inline-block;font-size:12px;font-weight:600;letter-spacing:.125px;border-radius:999px;padding:0 8px;margin-right:6px;border:1px solid var(--line2);background:var(--bg);color:var(--link);vertical-align:1px}
.code{font-variant-numeric:tabular-nums;color:var(--mut);font-size:13px}

/* ── 임시 편성·비교 ── */
.mxw{margin-bottom:32px}
.mxt{border-collapse:separate;border-spacing:6px;margin:0 -6px;font-size:14px}
.mxt th{text-align:left;font-size:12px;font-weight:600;letter-spacing:.125px;color:var(--mut);padding:0 4px;white-space:nowrap}
.mxt td{vertical-align:top}
.mxt .cn{min-width:190px;padding:6px 4px;color:var(--ink)}
.mxt .cn small{display:block;color:var(--mut);font-size:13px}
.mxt th small{display:block;font-weight:400;font-size:13px;letter-spacing:0}
.mx{display:flex;flex-direction:column;align-items:flex-start;width:100%;min-width:118px;min-height:56px;border-radius:8px;border:1px solid;padding:8px 12px;text-align:left;cursor:pointer;background:none}
.mx small{font-size:13px;color:var(--mut)}
.mx b{color:inherit}
.mx.ok{background:color-mix(in srgb,var(--ok) 9%,var(--bg));border-color:color-mix(in srgb,var(--ok) 38%,var(--bg));color:var(--ok);font-weight:600}
.mx.bad{background:color-mix(in srgb,var(--red) 6%,var(--bg));border-color:color-mix(in srgb,var(--red) 30%,var(--bg));color:var(--red)}
.mx:hover{box-shadow:var(--sh1)}
.tps{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:16px}
.tp{border:1px dashed var(--ambl);border-radius:12px;background:var(--draft);padding:16px;display:flex;flex-direction:column;gap:10px}
.tph{display:flex;gap:8px;align-items:center}
.tph input{flex:1;font-weight:600;background:var(--bg)}
.tlst{list-style:none;margin:0;padding:0;display:grid;gap:6px;flex:1}
.tlst li{display:flex;align-items:center;gap:8px;background:var(--bg);border-radius:8px;padding:10px 12px;border:1px solid var(--hair);box-shadow:var(--sh1)}
.tlst li b{color:var(--ink)}
.tlst li.emp{display:block;border-style:dashed;padding:16px;box-shadow:none}
.tln{flex:1}
.tln small{display:block;color:var(--mut);font-size:13px;font-variant-numeric:tabular-nums}
.tpf{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.tpf select{min-height:34px;font-size:14px;padding:2px 6px}
.sp{flex:1}
.addt{min-height:120px;border:1px dashed var(--line2);border-radius:12px;background:color-mix(in srgb,var(--bg) 50%,transparent);color:var(--mut)}

/* ── 강의장 정보 ── */
.rhd{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:8px 28px}
.rsum{display:flex;gap:28px;padding:14px 24px;border-radius:12px;color:var(--onnight);
  background:radial-gradient(circle at 8% 28%,color-mix(in srgb,var(--onnight) 55%,transparent) 0 1px,transparent 1.6px),radial-gradient(circle at 46% 82%,color-mix(in srgb,var(--onnight) 40%,transparent) 0 1px,transparent 1.6px),radial-gradient(circle at 93% 20%,color-mix(in srgb,var(--onnight) 60%,transparent) 0 1.2px,transparent 1.8px),radial-gradient(circle at 70% 12%,color-mix(in srgb,var(--onnight) 35%,transparent) 0 .8px,transparent 1.4px),var(--night);box-shadow:var(--sh1)}
.rsum div{display:grid}
.rsum b{font-size:28px;line-height:1.15;font-weight:700;letter-spacing:-.6px;color:inherit;font-variant-numeric:tabular-nums}
.rsum span{font-size:13px;color:inherit;opacity:.78}
.radd{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.6fr) minmax(0,.8fr) minmax(0,.8fr) minmax(0,1fr) auto;gap:12px;align-items:end;padding:20px 24px;border-radius:12px;background:var(--bg);border:1px solid var(--hair);margin-bottom:20px}
.radd .f{margin:0}
.radd .err{grid-column:1/-1}
.radd .err:empty{display:none}
.rtab td{height:54px}
.rtab tr.edit{background:var(--soft)}
.rtab tr.edit input{width:100%;min-height:36px}
.rtab .num input{text-align:right;max-width:7em}
.rtab .mv{width:34px;padding:0}
.rtab tr.edit select{min-height:36px}
/* 시설 구분 표시 */
.kch{display:inline-block;padding:2px 8px;border-radius:999px;font-size:12px;font-weight:600;white-space:nowrap;background:var(--soft);color:var(--ink2)}
.kch.k-meet{background:color-mix(in srgb,var(--mt) 14%,var(--bg));color:var(--mt)}

/* ── 공휴일·백업 ── */
.setg{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:24px;align-items:start}
.card{border:1px solid var(--hair);border-radius:12px;padding:24px;margin-bottom:24px;background:var(--bg)}
.card b{color:var(--ink)}
.card .tb input{width:100%;min-height:36px}
.card .tb th{background:none}
.dbtn{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
.file{position:relative;overflow:hidden}
.file input{position:absolute;inset:0;opacity:0;cursor:pointer}
details summary{cursor:pointer;color:var(--mut);font-size:14px;margin-top:6px}
details textarea{width:100%;height:110px;margin:8px 0;font-size:13px}

/* ── 대화상자 ── */
dialog{border:1px solid var(--hair);border-radius:16px;padding:0;background:var(--bg);color:var(--ink2);box-shadow:var(--sh2)}
dialog::backdrop{background:var(--scrim)}
#dlg{width:min(1080px,calc(100vw - 20px));max-height:calc(100svh - 20px)}
#pdlg{width:min(560px,calc(100vw - 20px))}
#ask:has(.feet){width:min(780px,calc(100vw - 24px))}
.feet{font-size:14px;margin-top:4px}.feet td,.feet th{padding:8px}
.feet tr.ft td{border-top:1px solid var(--line2);border-bottom:0;background:var(--soft)}
.fhd{display:flex;align-items:center;gap:8px;margin:0 0 6px}.fhd .fsum{flex:1;margin:0}
.fsum{margin:0 0 6px;font-size:14px;color:var(--mut)}.fsum b{color:var(--ink);font-size:17px;font-weight:700}
#e-fee .hint{margin:8px 0 0}
.tb td .lnk{font-size:14px;font-weight:600;padding:0;white-space:nowrap}
.feet th.num{text-align:right}
#ctb td:nth-child(2){min-width:170px}
#ctb .act .btn.sm,#ptb .act .btn.sm,#rtb .act .btn.sm{padding:0 9px;margin-left:3px}
#p-courses .tb th,#p-courses .tb td{padding-left:6px;padding-right:6px}
#ctb td.exc{white-space:nowrap;font-size:13px;color:var(--mut);line-height:1.35}
#ctb td:nth-child(3),#ctb td:nth-child(7),#ctb td:nth-child(13) small{white-space:nowrap}
#pdlg form{display:flex;flex-direction:column}
#pdlg .pb{padding:20px 24px}
.prow{display:flex;gap:8px;align-items:center}.prow select{flex:1}
.pinfo{margin:0 0 10px;font-size:13px;color:var(--mut);display:flex;flex-wrap:wrap;gap:4px 12px}
.pinfo b{color:var(--ink);font-weight:600}
#dlg form{display:flex;flex-direction:column;max-height:calc(100svh - 20px)}
.eh{display:flex;align-items:center;justify-content:space-between;padding:16px 24px;border-bottom:1px solid var(--line)}
.eh h2{margin:0;font-size:22px;letter-spacing:-.25px}
.eb{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:24px;padding:20px 24px;overflow:auto;flex:1}
fieldset{border:1px solid var(--hair);border-radius:12px;padding:12px 16px 16px;margin:0 0 16px}
legend{font-weight:700;color:var(--ink);padding:0 6px}
legend small,.f small{font-weight:400;color:var(--mut);font-size:13px}
.f{display:grid;gap:5px;font-size:14px;font-weight:500;color:var(--ink2);margin-bottom:12px}
.f input,.f select,.f textarea{color:var(--ink);width:100%;font-weight:400}
.r2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
.u{display:flex;align-items:center;gap:6px}
.u i{font-style:normal;color:var(--mut);font-size:14px;font-weight:400;white-space:nowrap}
.sws{display:flex;flex-wrap:wrap;gap:7px;align-items:center}
.swb{width:32px;height:32px;border-radius:50%;background:var(--c);border:3px solid var(--bg);box-shadow:0 0 0 1px var(--line2);cursor:pointer;padding:0;min-height:0}
.swb.on{box-shadow:0 0 0 2px var(--ink)}
.swc{display:inline-flex;align-items:center;gap:6px;color:var(--mut);font-size:14px;font-weight:400}
.swc input{width:44px;height:34px;padding:0;border:0;background:none;min-height:0;box-shadow:none}
.res{background:var(--callout);border-radius:12px;padding:16px 20px;margin-bottom:16px;color:var(--ink)}
.per{display:flex;flex-wrap:wrap;gap:2px 10px;align-items:baseline;font-size:20px;font-weight:700;letter-spacing:-.25px;font-variant-numeric:tabular-nums;line-height:1.3;color:var(--ink)}
.per .ar{color:var(--mut);font-weight:400}
.per .stay{align-self:center;font-size:13px;font-weight:600;letter-spacing:0;color:var(--ink2);background:var(--bg);border:1px solid var(--line2);border-radius:999px;padding:1px 10px;white-space:nowrap}
.rs{display:flex;flex-wrap:wrap;gap:4px 16px;margin-top:8px;font-size:14px;color:var(--ink2)}
.rs b{color:var(--ink);font-size:16px;font-variant-numeric:tabular-nums}
.res p{margin:8px 0 0;font-size:14px}
.warn{color:var(--red)}
#note .warn{font-weight:600}
.okt{color:var(--ok)}
.hint{color:var(--mut);font-size:13px;font-weight:400;margin:6px 0 0}
.cmp{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;align-items:center;font-size:13px;color:var(--mut)}
.chip{display:inline-flex;padding:1px 8px;border-radius:999px;font-size:12px;font-weight:600;border:1px solid;white-space:nowrap}
.chip.good{color:var(--ok);border-color:color-mix(in srgb,var(--ok) 45%,var(--bg))}
.chip.bad{color:var(--red);border-color:color-mix(in srgb,var(--red) 40%,var(--bg))}
.xl{list-style:none;margin:0 0 10px;padding:0}
.xl li{display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid var(--line);font-size:14px}
.xl .dt{white-space:nowrap;font-variant-numeric:tabular-nums}
.xl .hh{white-space:nowrap;font-weight:600;color:var(--ink)}
.xl .mm{flex:1;color:var(--mut)}
.xl em{font-style:normal;color:var(--amb);font-size:13px;margin-left:4px}
.xl li.out{opacity:.62}
.xl li.emp{color:var(--mut);border:0;padding:2px 0}
/* 목록 한 줄: 좁으면 줄바꿈해서 글자가 겹치지 않게 */
.xl li{flex-wrap:wrap;row-gap:4px}
.xl .dt,.xl .hh,.xl .tg{flex:none;white-space:nowrap}
.xl .mm{flex:1 1 7em}
.xl .xb{display:flex;gap:4px;flex:none;margin-left:auto}
/* 수정 중인 항목과 입력 줄 */
.xl li.ing{background:var(--callout);box-shadow:inset 3px 0 0 var(--pri);padding-left:10px;padding-right:6px;border-radius:6px;opacity:1}
.add.ing{background:var(--callout);border-radius:8px;padding:6px;box-shadow:inset 0 0 0 1px var(--pri)}
.add.ing #o-add,.add.ing #v-add{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
/* 달력 기준 날짜로 미리 넣은 값: 직접 고르기 전까지 흐리게 */
#dlg input[type=date].auto{color:var(--mut)}
.add{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.add .grow{flex:1;min-width:7em}
.ef{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:14px 24px;border-top:1px solid var(--line);background:var(--soft);border-radius:0 0 16px 16px}
.err{color:var(--red);font-size:14px;font-weight:400}
#ask{width:min(540px,calc(100vw - 24px))}
.ak{padding:24px}
.ak h3{font-size:20px;margin:0 0 10px}
.ak b{color:var(--ink)}
.ak p{margin:0 0 8px}
.ak ul{margin:6px 0;padding-left:18px;font-size:14px}
.af{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin-top:20px}
.cp{width:100%;height:220px;font-size:13px}

/* ── 알림 ── */
.toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);background:var(--bg);color:var(--ink);border:1px solid var(--hair);padding:10px 12px 10px 16px;border-radius:16px;display:flex;gap:12px;align-items:center;z-index:60;max-width:calc(100vw - 32px);font-size:15px;box-shadow:var(--sh2);animation:up .22s ease-out}
.toast[hidden]{display:none}
.toast .btn{min-height:32px;border-radius:999px;padding:0 12px;font-size:14px}
@keyframes up{from{transform:translate(-50%,12px);opacity:0}to{transform:translate(-50%,0);opacity:1}}
@media (prefers-reduced-motion:reduce){.toast{animation:none}.btn{transition:none}.btn:active{transform:none}}

/* ── 좁은 화면 ── */
@media (max-width:1100px){.kp div{padding:0 12px}.kp div:first-child{padding-left:0}}
@media (max-width:860px){.setg{grid-template-columns:minmax(0,1fr)}.eb{grid-template-columns:minmax(0,1fr)}.grp.end{margin-left:0}}
@media (max-width:700px){
input,select,textarea{font-size:16px}
.radd{grid-template-columns:minmax(0,1fr) minmax(0,1fr);padding:16px}
.radd .f:nth-child(2),.radd button{grid-column:1/-1}
.rtab td{height:auto}
.kp b{font-size:16px}
.kp div{padding:0 10px}
.rsum{gap:18px;padding:12px 16px}
h2{font-size:22px;letter-spacing:-.4px}
.g td.s1,.g td.s2{position:relative;left:auto}
.g thead th.s1,.g thead th.s2{left:auto}
.g .rc{min-width:116px}
.r2{grid-template-columns:minmax(0,1fr)}
table.tb{font-size:14px}
.in>.scroll:not(.mxw){padding:0 12px}
.stack thead{display:none}
.stack tr{display:grid;padding-block:10px;border-bottom:1px solid var(--line)}
.stack tbody tr:last-child{border-bottom:0}
.stack td{display:flex;justify-content:space-between;gap:12px;border:0;padding:3px 0;text-align:right}
.stack td::before{content:attr(data-l);color:var(--mut);font-size:13px;text-align:left}
.stack td.act{justify-content:flex-end}
.stack td.act::before{content:none}
.msort{display:block}
.thl span{display:none}
}

/* ── PC에서는 숨기는 휴대폰 전용 요소 ── */
.mbar,.dayv,.mobonly,#mobBack{display:none}
html.desk .mobonly{display:block}
html.desk #mobBack{display:inline-flex;position:fixed;left:12px;bottom:12px;z-index:65;border-radius:999px;box-shadow:var(--sh2);font-size:22px;min-height:56px;padding:0 24px}
.seg.sm{padding:2px}
/* 날짜별 보기 */
.dnav{display:flex;gap:6px;align-items:center;position:sticky;top:0;z-index:2;background:var(--canvas);padding:10px 0 6px}
.dnav input{flex:1}
.dnav .btn{min-height:40px}
.dsum{margin:2px 0 12px;font-size:14px;color:var(--ink2)}
.dsum .muted{font-size:12px}
.dcs{display:grid;gap:10px}
.dc{background:var(--bg);border:1px solid var(--hair);border-radius:12px;padding:12px 14px;display:grid;gap:6px}
.dc header{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.dc header b{font-size:15px;color:var(--ink)}
.dc header small{color:var(--mut);font-size:12px;flex:1}
.dc.tmp{border-style:dashed;border-color:var(--ambl);background:var(--draft)}
.dc.onl header b{color:var(--onl)}
.dc.bad{border-color:var(--red)}
.dk{display:grid;gap:2px;width:100%;text-align:left;border:0;border-radius:8px;padding:10px 12px;background:color-mix(in srgb,var(--c) 14%,var(--bg));box-shadow:inset 4px 0 0 var(--c);cursor:pointer;color:var(--ink);font:inherit}
.dk.don{background:color-mix(in srgb,var(--c) 7%,var(--bg));box-shadow:inset 4px 0 0 color-mix(in srgb,var(--c) 45%,var(--bg))}
.dk .nm{font-weight:600;font-size:15px}
.dk .dm,.dk .dr{font-size:13px;color:var(--ink2)}
.dk .dr{color:var(--mut)}
.de{width:100%;min-height:44px;border:1px dashed var(--line2);border-radius:8px;background:none;color:var(--mut);font:inherit;font-size:14px;cursor:pointer}
.doff{margin:0;font-size:13px;color:var(--mut)}

/* ── 휴대폰 화면 (폭 700px 이하) ── */
@media (max-width:700px){
html,body{height:100dvh}
.top{padding:0 12px}
.tl{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:4px 10px;min-height:0;padding:10px 0 2px}
h1{font-size:17px;gap:8px}
.hr{grid-column:2;grid-row:1}
.thl{display:none}
.sync{display:block;max-width:46vw;overflow:hidden;text-overflow:ellipsis;font-size:12px;line-height:28px;min-height:28px;padding:0 10px}
.sync::before{display:inline-block;margin-right:6px;vertical-align:1px}
.kp{grid-column:1/-1;grid-row:2;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -12px;padding:2px 12px 0}
.kp::-webkit-scrollbar{display:none}
.kp div{flex:none;padding:0 12px}
.kp div:first-child{padding-left:0}
.kp b{font-size:16px}
.kp span{font-size:12px;white-space:nowrap}
.tabs{margin:0 -12px;padding:0 4px}
.tabs a{font-size:14px;padding:8px 9px 10px}
.tabs a.on::after{left:9px;right:9px}
.lo{display:none}
.mobonly{display:block}
.note{font-size:13px;padding:8px 12px;gap:4px 10px}
.in{padding:20px 12px 64px}
.lead{font-size:14px;margin-bottom:16px}
/* 현황표 */
.mbar{display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--hair);flex:none}
.mbar .btn{min-height:36px;font-size:14px;padding:0 12px}
.mbar .btn.pri{padding:0 16px}
.seg.sm span{padding:4px 14px;min-height:30px;font-size:14px}
#p-board .bar,#p-board .lg{display:none}
#p-board.opt .bar{display:flex;padding:8px 12px;gap:8px}
#p-board.opt:not(.mday) .lg{display:flex;padding:6px 12px}
#p-board.mday .bar .grp:first-child{display:none}
#bNew,#bCopy,#p-board .bar .ur{display:none}
.mbar .ur .btn.ic{width:36px;height:36px;min-height:36px;padding:0}
#p-board.mday .gw{display:none}
#p-board.mday .dayv{display:block;flex:1;min-height:0;overflow:auto;padding:0 12px 72px;touch-action:pan-y}
.g{font-size:12px}
.g td{height:28px;padding:0 5px}
.g .rc{min-width:92px;max-width:150px}
.g .ci{max-width:140px;gap:4px}
.g thead th{padding:8px 5px 6px}
.g thead th b{font-size:13px}
.g thead th small{font-size:11px}
.g th.s2,.g td.s2{display:none}
.g .s1{padding:0 3px}
/* 과정 관리 목록: 카드 */
#ctb tr[data-c]{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 12px;padding:14px 4px}
#ctb tr[data-c]>td{display:block;text-align:left;padding:0;min-width:0}
#ctb tr[data-c]>td::before{display:block;font-size:12px;color:var(--mut);margin-bottom:1px;float:none;width:auto;margin-inline-start:0}
#ctb tr[data-c]>td:nth-child(1){display:none}
#ctb tr[data-c]>td:nth-child(2){grid-area:1/1/2/3}
#ctb tr[data-c]>td:nth-child(2)::before,#ctb tr[data-c]>td:nth-child(12)::before,#ctb tr[data-c]>td:nth-child(14)::before{content:none}
#ctb tr[data-c]>td:nth-child(12){grid-area:1/3;text-align:right}
#ctb tr[data-c]>td:nth-child(3){grid-area:2/1}
#ctb tr[data-c]>td:nth-child(4){grid-area:2/2}
#ctb tr[data-c]>td:nth-child(7){grid-area:2/3}
#ctb tr[data-c]>td:nth-child(8){grid-area:3/1}
#ctb tr[data-c]>td:nth-child(9){grid-area:3/2}
#ctb tr[data-c]>td:nth-child(10){grid-area:3/3}
#ctb tr[data-c]>td:nth-child(5){grid-area:4/1}
#ctb tr[data-c]>td:nth-child(6){grid-area:4/2}
#ctb tr[data-c]>td:nth-child(13){grid-area:4/3}
#ctb tr[data-c]>td:nth-child(11){grid-area:5/1/6/4}
#ctb tr[data-c]>td:nth-child(14){grid-area:6/1/7/4;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px}
#ctb tr[data-c]>td.exc br{display:none}
#ctb tr[data-c]>td.exc{white-space:normal}
#ctb td:nth-child(2){min-width:0}
#ctb .act .btn.sm,#ptb .act .btn.sm,#rtb .act .btn.sm{min-height:36px;padding:0 12px;margin:0}
/* 과정 정보·강의장 목록: 카드 */
#ptb tr[data-p],#rtb tr[data-r]{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 12px;padding:14px 4px}
#ptb tr[data-p]>td,#rtb tr[data-r]>td{display:block;text-align:left;padding:0;min-width:0}
#ptb tr[data-p]>td::before,#rtb tr[data-r]>td::before{display:block;font-size:12px;color:var(--mut);margin-bottom:1px}
#ptb tr[data-p]>td:nth-child(1){display:none}
#ptb tr[data-p]>td:nth-child(3){grid-area:1/1/2/3}
#ptb tr[data-p]>td:nth-child(2){grid-area:1/3;text-align:right}
#ptb tr[data-p]>td:nth-child(2)::before,#ptb tr[data-p]>td:nth-child(3)::before,#ptb tr[data-p]>td:nth-child(7)::before{content:none}
#ptb tr[data-p]>td:nth-child(7),#rtb tr[data-r]>td:nth-child(7){grid-column:1/-1;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px}
#rtb tr[data-r]>td:nth-child(1){grid-area:1/3;text-align:right}
#rtb tr[data-r]>td:nth-child(2){grid-area:1/1/2/3}
#rtb tr[data-r]>td:nth-child(2)::before,#rtb tr[data-r]>td:nth-child(7)::before{content:none}
#rtb tr[data-r]>td:nth-child(6){grid-column:1/-1}
.rtab td{height:auto}
/* 강사정보 목록: 카드 */
.stack td.emp{display:block;text-align:center}.stack td.emp::before{content:none}
#ttb tr[data-i]{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px 12px;padding:14px 4px}
#ttb tr[data-i]>td{display:block;text-align:left;padding:0;min-width:0}
#ttb tr[data-i]>td:nth-child(1){grid-area:1/1/2/4;font-size:16px}
#ttb tr[data-i]>td:nth-child(5){grid-column:1/-1}
#ttb tr[data-i]>td:nth-child(6){grid-column:1/-1;display:flex;justify-content:flex-end;gap:6px}
#ttb tr[data-i]>td:nth-child(2)::before{content:'교육직무';display:block;font-size:12px;color:var(--mut)}
#ttb tr[data-i]>td:nth-child(3)::before{content:'소속';display:block;font-size:12px;color:var(--mut)}
#ttb tr[data-i]>td:nth-child(4)::before{content:'직책';display:block;font-size:12px;color:var(--mut)}
.tlbar{flex-wrap:wrap}
/* 창: 휴대폰 전체 화면 */
#dlg,#pdlg,#idlg,#bdlg{width:100vw;max-width:none;height:100dvh;max-height:none;margin:0;border:0;border-radius:0}
#dlg form,#pdlg form{height:100%;max-height:none}
.eh{padding:10px 14px}
.eh h2{font-size:19px}
.eb{padding:14px;gap:4px}
fieldset{padding:10px 12px 12px}
.ef{padding:10px 14px calc(10px + env(safe-area-inset-bottom));border-radius:0;gap:6px}
#ask,#ask:has(.feet){width:calc(100vw - 20px);max-height:calc(100dvh - 20px)}
.ak{padding:18px}
.toast{left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));transform:none;animation:none;max-width:none}
}

/* ── 강의장 감추기: 강의장 이름 옆 켜기/끄기 스위치 ── */
.g thead th .rhd{display:flex;align-items:center;gap:7px;min-width:0}
.g thead th .rhd b{min-width:0;overflow:hidden;text-overflow:ellipsis}
.hx{position:relative;flex:none;width:28px;height:16px;padding:0;border:0;border-radius:999px;background:var(--pri);cursor:pointer;transition:background .15s}
.hx i{position:absolute;top:2px;left:14px;width:12px;height:12px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:left .15s}
.hx[aria-checked=false]{background:var(--line2)}
.hx[aria-checked=false] i{left:2px}
.hx:hover{filter:brightness(.95)}
.hx:focus-visible{outline:2px solid var(--focus);outline-offset:2px}
/* 꺼진 강의장: 좁은 열로 접고 내용은 감춤, 과정이 있는 날만 옅게 */
.g thead th.hcol{padding:10px 6px 8px;background:var(--soft2)}
.g thead th.hcol small{font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.g td.hcol{background:repeating-linear-gradient(135deg,transparent 0 5px,color-mix(in srgb,var(--line2) 55%,transparent) 5px 6px);cursor:default}
.g td.hcol.occ{background:color-mix(in srgb,var(--c) 26%,var(--bg))}
.g td.hcol.occ.x{background:color-mix(in srgb,var(--red) 30%,var(--bg))}
.g td.hcol.hoff{background:color-mix(in srgb,var(--c) 10%,var(--bg))}
/* 휴대폰 날짜별 보기: 꺼진 강의장은 한 줄 카드 */
.dc header .hx{margin-left:auto;align-self:center}
.dc.dhc{padding-top:10px;padding-bottom:10px;opacity:.75}
.dc.dhc header{margin:0}

/* ── 같은 날 같은 강의장을 함께 쓰는 과정(대면+비대면, 비대면+비대면): 칸을 나눠 나란히 ──
   먼저 시작한 과정이 왼쪽. 조각마다 현황표용 과정명과 그날 훈련시간 */
.g tr>td.k2{padding:0;position:relative;overflow:hidden}
.g td.k2 .ci2{display:flex;align-items:stretch;height:30px}
/* 폭을 직접 정하지 않은 열은 나뉜 칸의 글자가 다 보이도록 저절로 넓어집니다 */
.g td.k2 .sub{flex:1 1 0;min-width:max-content;display:flex;align-items:center;gap:3px;padding:0 5px 0 7px;background-color:color-mix(in srgb,var(--c) 16%,var(--bg));box-shadow:inset 3px 0 0 var(--c);color:var(--ink);cursor:grab}
.g td.k2 .sub+.sub{border-left:1px solid var(--bg)}
.g td.k2 .sub .nm{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;font-size:12.5px}
.g td.k2 .sub .hb{flex:none;font-size:12px}
.g td.k2 .sub.st{background-color:color-mix(in srgb,var(--c) 30%,var(--bg));box-shadow:inset 3px 0 0 var(--c),inset 0 2px 0 var(--c);font-weight:600}
.g td.k2 .sub.en{box-shadow:inset 3px 0 0 var(--c),inset 0 -2px 0 var(--c);font-weight:600}
.g td.k2 .sub.onl{background-color:color-mix(in srgb,var(--c) 8%,var(--bg));box-shadow:inset 3px 0 0 color-mix(in srgb,var(--c) 45%,var(--bg))}
.g td.k2 .sub.onl.st{box-shadow:inset 3px 0 0 color-mix(in srgb,var(--c) 45%,var(--bg)),inset 0 2px 0 color-mix(in srgb,var(--c) 45%,var(--bg))}
.g td.k2 .sub.onl.en{box-shadow:inset 3px 0 0 color-mix(in srgb,var(--c) 45%,var(--bg)),inset 0 -2px 0 color-mix(in srgb,var(--c) 45%,var(--bg))}
.g td.k2 .sub.cs-p{background-color:color-mix(in srgb,var(--c) 8%,var(--bg));box-shadow:inset 3px 0 0 color-mix(in srgb,var(--c) 50%,var(--bg));color:var(--ink2)}
.g td.k2 .sub.cs-e{background-color:var(--soft);background-image:linear-gradient(var(--c) 55%,transparent 0);background-size:3px 6px;background-repeat:repeat-y;box-shadow:none;color:var(--mut);font-weight:400}
.g td.k2 .ob{flex:none;font-style:normal;font-size:10.5px;line-height:1;padding:2px 3px;border-radius:3px;border:1px dashed var(--c);color:var(--ink2)}
.g td.k2 .more{flex:none;display:grid;place-items:center;padding:0 4px;font-size:11px;color:var(--mut);background:var(--soft)}
.g tr.rsat>td.k2 .sub{color:var(--sat)}
.g tr.rsun>td.k2 .sub{color:var(--red)}
@media (max-width:700px){.g td.k2 .ci2{height:28px}}

/* 덮어쓰기로 기간을 줄인 회차 표시 */
.cutm{display:inline-block;margin-left:4px;padding:0 6px;border-radius:999px;font-size:11px;background:color-mix(in srgb,var(--amb) 16%,var(--bg));color:var(--ink2)}
.cutn{display:flex;flex-wrap:wrap;align-items:center;gap:6px}

/* ── 강사·멘토 배정 (과정 배정 창) ── */
.stf .sadd select{min-width:0}
.stf .sadd #s-role{flex:0 0 auto}
.stf .sadd #s-p{flex:1 1 140px}
.stf .srow{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:6px}
.stf .xl .sp{display:flex;align-items:center;gap:6px;flex:0 0 8.5em;min-width:0}
.stf .xl .sp b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.stf .xl .mm{font-size:12.5px;line-height:1.45}
.stf .xl .mm .dt{color:var(--ink);font-size:13px}
.stf .xl em{font-style:normal;color:var(--red);font-weight:600}
.ssum{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:8px;font-size:13px}
.ssum .chip{font-weight:400;border-color:var(--line2);color:var(--ink2);gap:4px;align-items:center}
.ssum .chip b{font-weight:700;color:var(--ink)}
.ssum .chip small{color:var(--mut);font-size:11px}
.rl{font-style:normal;font-size:11px;font-weight:600;padding:0 5px;border-radius:4px;background:var(--soft);color:var(--ink2)}
.rl.m{background:color-mix(in srgb,var(--onl) 16%,var(--bg));color:var(--onl)}
.rl.t{background:color-mix(in srgb,var(--pri) 14%,var(--bg));color:var(--pri)}
.stl{display:block;margin-top:2px;color:var(--ink2);font-size:12px}
/* ── 강사정보 ── */
#idlg,#bdlg{width:min(520px,94vw);padding:0;border:0;border-radius:14px;box-shadow:var(--sh2)}
#idlg .ib,#bdlg .ib{padding:6px 20px 12px;display:grid;gap:10px}
#idlg .eh,#idlg .ef,#bdlg .eh,#bdlg .ef{padding:14px 20px}
#bdlg .r2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#bdlg .warn:not([hidden]){margin:0}
.uses{display:flex;flex-wrap:wrap;gap:6px}
.use1{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;max-width:100%;padding:4px 10px;border:1px solid var(--line2);border-radius:10px;background:var(--bg);color:var(--ink);font:inherit;font-size:13px;text-align:left;cursor:pointer}
button.use1:hover{border-color:var(--c)}
.use1 .cd{width:8px;height:8px;border-radius:2px;background:var(--c);flex:none}
.use1 small{color:var(--mut);font-size:12px}
.use1.hid{opacity:.6}
#ttb td.use{min-width:260px}
#ttb td.use>small{display:block;margin-top:4px}
/* ── 타임라인 ── */
#p-timeline.on{display:flex;flex-direction:column;min-height:0}
.tlw{flex:1 1 auto;min-height:300px;overflow:auto;border-top:1px solid var(--line);background:var(--bg);position:relative;outline:none}
#tl{position:relative;user-select:none;-webkit-user-select:none}
.tlh{position:sticky;top:0;z-index:4;display:flex;background:var(--bg);border-bottom:1px solid var(--line2)}
.tlc0{position:sticky;left:0;z-index:5;flex:0 0 150px;width:150px;display:flex;align-items:flex-end;padding:0 12px 8px;font-size:12px;color:var(--mut);background:var(--bg);border-right:1px solid var(--line2)}
.tlax{position:relative;height:52px;flex:none}
.tlr1,.tlr2{position:absolute;left:0;right:0}
.tlr1{top:0;height:26px;border-bottom:1px solid var(--line)}
.tlr2{top:26px;height:26px}
.tla,.tlt{position:absolute;top:0;height:100%;display:flex;align-items:center;padding:0 6px;font-size:12px;white-space:nowrap;overflow:hidden;border-left:1px solid var(--line);box-sizing:border-box}
.tla{font-weight:600;color:var(--ink);overflow:clip}
/* 연·월 이름은 왼쪽 끝에 걸려 있어도 보이게 */
.tla em{position:sticky;left:158px;font-style:normal}
.tlt{color:var(--ink2)}
.tlt.d{justify-content:center;flex-direction:column;gap:0;padding:0;font-size:12px;line-height:1.1}
.tlt.d small{font-size:10px;color:var(--mut)}
.tlt.sat,.tlt.sat small{color:var(--sat)}
.tlt.sun,.tlt.sun small{color:var(--red)}
.tlbd{position:relative}
.tlbg{position:absolute;top:0;bottom:0;pointer-events:none;z-index:0}
.tlbg i{position:absolute;top:0;bottom:0}
.tlo{background:color-mix(in srgb,var(--red) 5%,transparent)}
.tlo.sat{background:color-mix(in srgb,var(--sat) 5%,transparent)}
.tlm{width:0;border-left:1px solid var(--line)}
.tlm.qt{border-left-color:var(--line2)}
.tlm.yr{border-left-color:color-mix(in srgb,var(--ink) 28%,transparent)}
.tlnow{width:0;border-left:2px solid var(--today);z-index:2}
.tlr{position:relative;display:flex;border-bottom:1px solid var(--line)}
.tlr.onr{background:color-mix(in srgb,var(--onl) 4%,transparent)}
.tlr.tmp{background:color-mix(in srgb,var(--ambl) 4%,transparent)}
.tlrl{position:sticky;left:0;z-index:3;flex:0 0 150px;width:150px;box-sizing:border-box;padding:6px 10px 6px 12px;background:var(--bg);border-right:1px solid var(--line2);display:flex;align-items:center;gap:8px;min-width:0}
.tlrn{display:flex;flex-direction:column;justify-content:center;min-width:0;flex:1}
.tlrl b{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tlrl small{font-size:11px;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tlr.onr .tlrl b{color:var(--onl)}
/* 타임라인에서 감춘 줄: 낮게 접고, 과정 있는 기간만 옅은 띠로 */
.tlr.off{background:color-mix(in srgb,var(--soft) 60%,transparent)}
.tlr.off .tlrl{padding-top:0;padding-bottom:0}
.tlr.off .tlrl b{color:var(--mut);font-weight:500}.tlr.off .tlrl small{display:none}
.tgh{position:absolute;top:14px;height:6px;border-radius:3px;background:color-mix(in srgb,var(--c) 30%,transparent);pointer-events:none}
/* 빈 곳 끌어 이동 */
.tlrt,.tlax{cursor:grab}
.tlr.off .tlrt{cursor:grab}
.tlw.tpan,.tlw.tpan *{cursor:grabbing!important}
.tlw.tpan .tbar{pointer-events:none}
.tlrt{position:relative;flex:none;z-index:1}
.tbar.nar{padding:0}.tbar.nar>span{display:none}
.tbar{position:absolute;height:24px;box-sizing:border-box;display:flex;align-items:center;padding:0 6px 0 8px;border-radius:6px;overflow:hidden;background:color-mix(in srgb,var(--c) 22%,var(--bg));box-shadow:inset 3px 0 0 var(--c),inset 0 0 0 1px color-mix(in srgb,var(--c) 40%,transparent);color:var(--ink);font-size:12px;white-space:nowrap;cursor:grab;user-select:none;touch-action:pan-x pan-y}
.tbar>span{position:relative;z-index:1;overflow:hidden;text-overflow:ellipsis;font-weight:600}
.tbar>span small{font-weight:400;color:var(--ink2)}
.tbar .tpg{position:absolute;left:0;top:0;bottom:0;background:color-mix(in srgb,var(--c) 22%,transparent);pointer-events:none}
.tbar .ton{position:absolute;top:0;bottom:0;background:repeating-linear-gradient(135deg,transparent 0 4px,color-mix(in srgb,var(--bg) 70%,transparent) 4px 7px);pointer-events:none}
.tbar.onl{background:color-mix(in srgb,var(--c) 9%,var(--bg));box-shadow:inset 3px 0 0 color-mix(in srgb,var(--c) 50%,var(--bg)),inset 0 0 0 1px color-mix(in srgb,var(--c) 30%,transparent)}
.tbar.cs-p{background:color-mix(in srgb,var(--c) 10%,var(--bg));color:var(--ink2)}
.tbar.cs-e{background:var(--soft);box-shadow:inset 3px 0 0 color-mix(in srgb,var(--c) 45%,var(--bg)),inset 0 0 0 1px var(--line2);color:var(--mut)}
.tbar.cs-e>span{font-weight:400}
.tbar.x{box-shadow:inset 3px 0 0 var(--c),inset 0 0 0 2px var(--red)}
.tbar.clip{outline:2px dashed var(--ink2);outline-offset:1px}
.tbar:hover{filter:brightness(.97);z-index:2}
.tbar.drag{z-index:6;opacity:.92;box-shadow:0 6px 18px rgba(0,0,0,.18),inset 3px 0 0 var(--c);cursor:grabbing}
.tbar.drag.bad{box-shadow:0 6px 18px rgba(0,0,0,.18),inset 0 0 0 2px var(--red)}
#tl.tdrag .tbar:not(.drag){opacity:.55}
#tltip{position:fixed;z-index:70;pointer-events:none;max-width:340px;padding:7px 11px;border-radius:10px;background:var(--bg);color:var(--ink2);border:1px solid var(--hair);box-shadow:var(--sh2);font-size:13px}
#tltip[hidden]{display:none}
.tlbar{gap:8px}
.tlz label{cursor:pointer}
.tlhint{font-size:12px}

@media (max-width:700px){.tlhint{display:none}}

/* ── 회의실: 회의실 현황표·회의실 관리·타임라인 회의실 줄 ── */
.memp{padding:48px 24px;text-align:center}.memp p{margin:4px 0}
#mgrid th.mh{border-top:3px solid var(--mt)}
#mgrid tr>td.e:hover::after{content:"+ 예약"}
#mgrid tr>td.mk{cursor:grab}
.g .mp{font-weight:400;color:var(--ink2)}
.g tr>td.bclip{outline:2px dashed var(--ink2);outline-offset:-3px}
.g tr>td.msrc{opacity:.4}
.g tr>td.mdrop{background-color:color-mix(in srgb,var(--mt) 22%,var(--bg))!important;box-shadow:inset 0 0 0 2px var(--mt)}
.g tr>td.mbad{background-color:color-mix(in srgb,var(--red) 18%,var(--bg))!important;box-shadow:inset 0 0 0 2px var(--red)}
#mgrid.mdrag,#mgrid.mdrag *{cursor:grabbing!important;user-select:none}
.mtab tr[data-b]{cursor:pointer}
.mtab tr.past td{color:var(--mut)}
.row label.chk{display:inline-flex;align-items:center;gap:6px;font-size:14px;color:var(--ink2);white-space:nowrap}
.tlsep{display:flex;height:30px;border-top:2px solid var(--mt);border-bottom:1px solid var(--line2);background:color-mix(in srgb,var(--mt) 6%,var(--bg))}
.tlsep .tlrl{flex-direction:row;align-items:center;gap:6px;background:color-mix(in srgb,var(--mt) 6%,var(--bg));padding-top:0;padding-bottom:0}
.tlsep .tlrl b{color:var(--mt)}.tlsep .tlrl small{color:var(--mut)}
.tlr.mtr{background:color-mix(in srgb,var(--mt) 3%,transparent)}
.tbar.bk{border-radius:12px}
@media (max-width:700px){#bdlg .r2{grid-template-columns:1fr}}
@media (max-width:700px){#idlg,#bdlg{width:100vw;max-width:none;height:100dvh;max-height:none;margin:0;border-radius:0}}

/* ── 전체보기 ── */
body.fsv .top,body.fsv #note{display:none!important}
.btn.fsb{display:inline-flex;align-items:center;gap:6px}
.btn.fsb .co,.btn.fsb.on .ex{display:none}.btn.fsb.on .co{display:inline}
.btn.fsb.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
@media (max-width:700px){.btn.fsb .fsl{display:none}.btn.fsb{padding:0 10px;min-width:36px;justify-content:center}}
