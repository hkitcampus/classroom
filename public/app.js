// 강의장 사용 관리 · 화면 동작 (index.html 맨 끝에서 불러옵니다)
// 표를 휴대폰 폭에서 카드처럼 보일 때 각 칸에 열 이름을 붙입니다
const stackLabels=()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;const h=c.closest('table').rows[0].cells[i];c.dataset.l=h?.dataset.l??h?.textContent??''}};
stackLabels();new MutationObserver(stackLabels).observe(document,{childList:true,subtree:true});
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const KEY='hk-classroom-board-v1',DAY=864e5,WK='일월화수목금토';
// 기기별(브라우저별) 화면 설정: 색상 테마, 과정 목록 정렬과 직접 정한 순서
const THEMES={paper:'페이퍼',mint:'민트',lavender:'라벤더',night:'나이트',indigo:'인디고'};
const OLD_THEMES={dark:'night',forest:'mint'}; // 예전 테마를 고른 기기는 가장 가까운 새 테마로 이어갑니다
const SORTS={name:'과정명',cohort:'회차',trainees:'수강생',daily:'1일',room:'강의장',start:'시작일',end:'종료일',status:'상태',fee:'훈련비'};
// 과정 정보: 사업명과 단가 선택지
const BIZ=['KND','KDT','KDC','일경험','기타'],PRICES=[9477,12100,14500,14580,18150,24500];
const PSORTS={biz:'사업명',name:'과정명',total:'훈련시간',price:'단가',runs:'배정'};
const won=n=>n==null?'미정':Number(n).toLocaleString('ko-KR')+'원';
const pad=n=>String(n).padStart(2,'0');
const toN=s=>Math.round(Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10))/DAY);
const toS=n=>new Date(n*DAY).toISOString().slice(0,10);
const dow=n=>((n+4)%7+7)%7;
const now=new Date(),todayS=now.getFullYear()+'-'+pad(now.getMonth()+1)+'-'+pad(now.getDate()),TODAY=toN(todayS);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fh=h=>{h=+h;return Number.isInteger(h)?String(h):String(Math.round(h*100)/100)};
const dot=s=>s.replaceAll('-','.');
const ymdw=s=>dot(s)+' ('+WK[dow(toN(s))]+')';
// 전체 수업 기간(시작일~종료일, 달력 날짜 기준)을 ‘N박 M일’로: 하루면 ‘당일’
const stay=r=>{const d=r.end-r.start+1;return d>1?`${d-1}박 ${d}일`:'당일'};
const md=n=>{const s=toS(n);return Number(s.slice(5,7))+'/'+Number(s.slice(8,10))};
const isDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(s||'');
const isT=id=>typeof id==='string'&&id[0]==='T';
let seq=0;const rid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,5);const uid=()=>'c'+Date.now().toString(36)+(seq++).toString(36)+Math.random().toString(36).slice(2,6);
const COLORS=['#1240e0','#e0475b','#0f9d7a','#f08c00','#7a4cd9','#0a8fc7','#c2410c','#5b8c00','#d6336c','#56606e'];
const okColor=c=>/^#[0-9a-fA-F]{6}$/.test(c||'')?c:COLORS[0];
const lab=c=>(c.short||c.name)+(c.cohort?' '+c.cohort:'');
const fin=w=>{const k=String(w).trim().slice(-1).charCodeAt(0);return k>=0xAC00&&k<=0xD7A3?(k-0xAC00)%28:-1};
const ro=w=>{const j=fin(w);return w+(j<0?'(으)로':j===0||j===8?'로':'으로')};
const eul=w=>{const j=fin(w);return w+(j<0?'을(를)':j===0?'를':'을')};

const HSEED=`2025-01-01 신정,2025-01-27 징검다리,2025-01-28 설,2025-01-29 설,2025-01-30 설,2025-01-31 징검다리,2025-03-01 삼일절,2025-03-03 대체공휴일,2025-05-01 노동절,2025-05-02 징검다리,2025-05-05 어린이날,2025-05-06 대체공휴일,2025-06-06 현충일,2025-08-15 광복절,2025-10-03 개천절,2025-10-06 추석,2025-10-07 추석,2025-10-08 대체휴가,2025-10-09 한글날,2025-12-25 성탄절,
2026-01-01 신정,2026-02-16 설,2026-02-17 설,2026-02-18 설,2026-03-01 삼일절,2026-03-02 대체공휴일,2026-05-05 어린이날,2026-05-25 석탄절 대체,2026-06-03 지방선거,2026-06-06 현충일,2026-07-17 제헌절,2026-08-15 광복절,2026-08-17 대체휴일,2026-09-24 추석,2026-09-25 추석,2026-09-26 추석,2026-10-03 개천절,2026-10-05 대체휴일,2026-10-09 한글날,2026-12-25 성탄절,
2027-01-01 신정,2027-02-06 설,2027-02-07 설,2027-02-08 설,2027-02-09 대체휴일,2027-03-01 삼일절,2027-05-01 노동절,2027-05-03 대체휴일,2027-05-05 어린이날,2027-05-13 석탄절,2027-06-06 현충일,2027-07-17 제헌절,2027-07-19 대체휴일,2027-08-15 광복절,2027-08-16 대체휴일,2027-09-14 추석,2027-09-15 추석,2027-09-16 추석,2027-10-03 개천절,2027-10-04 대체휴일,2027-10-09 한글날,2027-10-11 대체휴일,2027-12-25 성탄절,2027-12-27 대체휴일,
2028-01-01 신정,2028-01-26 설,2028-01-27 설,2028-01-28 설,2028-03-01 삼일절,2028-04-12 총선,2028-05-01 노동절,2028-05-02 석탄절,2028-05-05 어린이날,2028-06-06 현충일,2028-07-17 제헌절,2028-08-15 광복절,2028-10-02 추석,2028-10-03 추석,2028-10-04 추석,2028-10-05 대체휴일,2028-10-09 한글날,2028-12-25 성탄절,
2029-01-01 신정,2029-02-12 설,2029-02-13 설,2029-02-14 설,2029-03-01 삼일절,2029-05-01 노동절,2029-05-05 어린이날,2029-05-07 대체휴일,2029-05-20 석탄절,2029-05-21 대체휴일,2029-06-06 현충일,2029-07-17 제헌절,2029-08-15 광복절,2029-09-21 추석,2029-09-22 추석,2029-09-23 추석,2029-09-24 대체휴일,2029-10-03 개천절,2029-10-09 한글날,2029-12-25 성탄절,
2030-01-01 신정,2030-02-02 설,2030-02-03 설,2030-02-04 설,2030-02-05 대체휴일,2030-03-01 삼일절,2030-05-01 노동절,2030-05-05 어린이날,2030-05-06 대체휴일,2030-05-09 석탄절,2030-06-06 현충일,2030-07-17 제헌절,2030-08-15 광복절,2030-09-11 추석,2030-09-12 추석,2030-09-13 추석,2030-10-03 개천절,2030-10-09 한글날,2030-12-25 성탄절`.split(',').map(x=>x.trim()).filter(Boolean).map(x=>({d:x.slice(0,10),n:x.slice(11)}));

const RSEED=[['1강의실',30,62,'401호'],['2강의실',40,80,'401호'],['3강의실',20,64,'402호'],['4강의실',20,69,'511호'],['5강의실',40,85,'611호'],['6강의실',40,92,'1101호'],['실험실',30,90,'510호']].map((a,i)=>({id:'R'+(i+1),name:a[0],cap:a[1],area:a[2],ho:a[3]}));
const COH=Array.from({length:20},(_,i)=>(i+1)+'회차');
const num=v=>v===''||v==null||isNaN(+v)?'':+v;
const SAMPLE=[
 ['생성형AI 사업개발자 과정','사업개발','8회차',640,8,0,'R1','2026-11-16',[],[],'face',[{d:'2027-01-04',to:'',room:'R4',m:'1강의실 장비 교체'},{d:'2027-02-01',to:'',room:'R1',m:'1강의실 복귀'}]],
 ['UIUX PM(Product Manager) 과정','UIUX','7회차',640,8,1,'R2','2026-12-17',[],[]],
 ['UIUX PM(Product Manager) 과정','UIUX','6회차',640,8,2,'R3','2026-10-12',[{d:'2026-12-31',m:'종무식'}],[{d:'2026-12-24',h:4,m:'성탄 전날 단축',mode:'face'},{d:'2026-12-28',h:null,m:'원격 수업',mode:'online'},{d:'2026-12-29',h:null,m:'원격 수업',mode:'online'},{d:'2026-12-30',h:null,m:'원격 수업',mode:'online'}]],
 ['제약바이오 품질 및 데이터분석 전문가 과정','제약바이오','11회차',244,8,3,'R4','2026-11-16',[],[{d:'2026-12-19',h:8,m:'토요 수업'}]],
 ['K-POP 데이터 드리븐 마케팅','K팝','7회차',480,8,4,'R5','2027-01-11',[],[]],
 ['AX기반 디지털 마케팅','AX마케팅','1회차',480,8,5,'R6','2026-12-07',[],[]],
 ['바이오 화장품 과정','바이오화장품','1회차',344,8,6,'T1','2027-01-04',[],[]],
 ['AdTech 기반 미디어 마케팅','AdTech','1회차',480,8,7,'T2','2027-02-01',[],[]],
 ['AI 리터러시 온라인 과정','AI리터러시','2회차',120,4,8,'','2026-12-14',[],[],'online'],
 ['데이터 시각화 원격 과정','데이터시각화','1회차',160,8,9,'','2027-01-05',[],[],'online']
];
const SAMPLE_BIZ={'사업개발':['KDT',18150],'UIUX':['KDT',14500],'제약바이오':['KDT',14580],'K팝':['KND',9477],'AX마케팅':['KND',9477],'바이오화장품':['KDT',24500],'AdTech':['KDC',14500],'AI리터러시':['일경험',null],'데이터시각화':['기타',null]};
function fresh(withSample){
  const programs=[],courses=[],byName=new Map();
  if(withSample)for(const a of SAMPLE){
    let pg=byName.get(a[0]);
    if(!pg){const[biz,price]=SAMPLE_BIZ[a[1]]||['기타',null];pg={id:rid('P'),code:'P-'+String(byName.size+1).padStart(3,'0'),biz,name:a[0],short:a[1],total:a[3],price,ex:true};byName.set(a[0],pg);programs.push(pg)}
    courses.push({id:uid(),pid:pg.id,trainees:18+(courses.length*5)%13,name:a[0],short:a[1],cohort:a[2],total:a[3],daily:a[4],color:COLORS[a[5]],room:a[6],start:a[7],offs:a[8],ovs:a[9].map(o=>({mode:'face',...o})),mvs:a[11]||[],memo:'',staff:[],ex:true,mode:a[10]||'face'});
  }
  return {v:5,
    rooms:RSEED.map(r=>({...r})),
    temps:[{id:'T1',name:'임시 A'},{id:'T2',name:'임시 B'}],
    programs,courses,inst:[],
    // 예시 화면에만: 회의실 하나와 예약 몇 건
    meets:withSample?[{id:'RM1',name:'대회의실',cap:16,area:48,ho:'1102호',hidden:false},{id:'RM2',name:'소회의실',cap:6,area:20,ho:'1103호',hidden:false}]:[],
    books:withSample?[[0,0,'RM1','교육센터','주간 운영 회의'],[2,3,'RM1','KDT 운영팀','기업 협약 미팅'],[1,1,'RM2','상담','수강생 진로 상담'],[7,7,'RM2','강사','강사 오리엔테이션'],[9,11,'RM1','K-뉴딜','프로젝트 발표 준비']].map((a,i)=>({id:'BK'+(i+1),room:a[2],d:toS(TODAY+a[0]),e:toS(TODAY+a[1]),who:a[3],why:a[4]})):[],
    holidays:HSEED.map(h=>({...h})),
    view:{from:todayS.slice(0,7),months:0,temp:true,hideWe:false,cum:false,unused:false,colW:{},theme:'',csort:{k:'start',d:1},corder:[],psort:{k:'manual',d:1},porder:[]}};
}
function roomsOf(o){
  const list=Array.isArray(o.rooms)?o.rooms.filter(r=>r&&/^R[0-9A-Za-z_-]{1,39}$/.test(r.id)):null;
  if(list&&(+o.v||1)>=2)return list.map(r=>({id:r.id,name:String(r.name||r.id),cap:num(r.cap),area:num(r.area),ho:String(r.ho||''),hidden:!!r.hidden}));
  if(!list)return RSEED.map(r=>({...r}));
  return RSEED.map(sd=>{const r=list.find(x=>x.id===sd.id);if(!r||(/^\d강의장$/.test(r.name||'')&&!r.loc&&!r.cap))return{...sd};return{id:sd.id,name:String(r.name),cap:num(r.cap)===''?sd.cap:num(r.cap),area:sd.area,ho:String(r.loc||sd.ho)}});
}
const rsub=r=>[r.ho,r.cap!==''?r.cap+'명':'',r.area!==''?r.area+'㎡':''].filter(Boolean).join(' · ');
function norm(o){
  const s={v:4,
    rooms:roomsOf(o),
    temps:(o.temps||[]).filter(t=>t&&isT(t.id)).map(t=>({id:String(t.id),name:String(t.name||'임시')})),
    programs:(o.programs||[]).filter(x=>x&&x.id).map(x=>({id:String(x.id),hidden:!!x.hidden,code:String(x.code||''),biz:String(x.biz||'').trim()||'기타',name:String(x.name||''),short:String(x.short||''),total:+x.total||0,price:x.price===null||x.price===''||x.price===undefined||!isFinite(+x.price)?null:Math.round(+x.price),ex:!!x.ex,kg:String(x.kg||''),kf:String(x.kf||''),kj:String(x.kj||'')})),
    courses:(o.courses||[]).filter(c=>c&&c.id).map(c=>({id:String(c.id),hidden:!!c.hidden,tent:!!c.tent,cut:Math.max(0,+c.cut||0),pid:typeof c.pid==='string'?c.pid:'',trainees:c.trainees==null||c.trainees===''||!isFinite(+c.trainees)?null:Math.max(0,Math.round(+c.trainees)),name:String(c.name||''),short:String(c.short||''),cohort:String(c.cohort||''),total:+c.total||0,daily:+c.daily||0,color:okColor(c.color),room:typeof c.room==='string'?c.room:'',start:isDate(c.start)?c.start:'',
      offs:(c.offs||[]).filter(x=>x&&isDate(x.d)).map(x=>({d:x.d,m:String(x.m||'')})),
      ovs:(c.ovs||[]).filter(x=>x&&isDate(x.d)).map(x=>({d:x.d,h:x.h===null||x.h===''||x.h===undefined?null:Math.max(0,+x.h||0),m:String(x.m||''),mode:x.mode==='online'?'online':'face'})),
      mvs:(c.mvs||[]).filter(x=>x&&isDate(x.d)&&typeof x.room==='string'&&x.room).map(x=>({d:x.d,to:isDate(x.to)&&x.to>=x.d?x.to:'',room:x.room,m:String(x.m||'')})),
      staff:(c.staff||[]).filter(x=>x&&isDate(x.d)&&typeof x.p==='string'&&x.p).map(x=>({d:x.d,p:x.p,r:x.r==='m'?'m':'t',h:x.h===null||x.h===''||x.h===undefined||!isFinite(+x.h)?null:Math.max(0.5,Math.min(24,+x.h))})),
      memo:String(c.memo||''),ex:!!c.ex,mode:c.mode==='online'?'online':'face'})),
    // 시설 정보에서 구분이 '회의실'인 곳과 그 예약 (사용일 d~e, 사용자 who, 사용목적 why)
    meets:(o.meets||[]).filter(r=>r&&/^R[0-9A-Za-z_-]{1,39}$/.test(r.id)).map(r=>({id:r.id,name:String(r.name||r.id),cap:num(r.cap),area:num(r.area),ho:String(r.ho||''),hidden:!!r.hidden})),
    books:(o.books||[]).filter(b=>b&&typeof b.id==='string'&&/^[A-Za-z0-9_-]{1,40}$/.test(b.id)&&isDate(b.d)).map(b=>({id:b.id,room:String(b.room||''),d:b.d,e:isDate(b.e)&&b.e>=b.d?b.e:b.d,who:String(b.who||''),why:String(b.why||'')})),
    inst:(o.inst||[]).filter(x=>x&&x.id&&String(x.name||'').trim()).map(x=>({id:String(x.id),name:String(x.name).trim(),job:String(x.job||''),org:String(x.org||''),title:String(x.title||'')})),
    holidays:(o.holidays||[]).filter(h=>h&&isDate(h.d)).map(h=>({d:h.d,n:String(h.n||'휴일')})),
    view:Object.assign({from:todayS.slice(0,7),months:0,temp:true,hideWe:false,cum:false,unused:false,colW:{},theme:'',csort:{k:'start',d:1},corder:[],psort:{k:'manual',d:1},porder:[]},o.view||{})};
  // 같은 ID가 강의실과 회의실에 다 있으면 강의실로 둡니다. 없는 회의실의 예약은 버립니다
  {const rs=new Set(s.rooms.map(r=>r.id));s.meets=s.meets.filter(m=>!rs.has(m.id));const ms=new Set(s.meets.map(m=>m.id));s.books=[...new Map(s.books.filter(b=>ms.has(b.room)).map(b=>[b.id,b])).values()]}
  const ids=new Set([...s.rooms.map(r=>r.id),...s.temps.map(t=>t.id)]);
  s.courses.forEach(c=>{if(c.mode==='online'||(c.room&&!ids.has(c.room)))c.room=''});
  // 강의장 변경은 운영 강의장으로만, 같은 시작일은 하나만 둡니다
  {const real=new Set(s.rooms.map(r=>r.id));s.courses.forEach(c=>{c.mvs=c.mode==='online'?[]:[...new Map(c.mvs.filter(m=>real.has(m.room)).map(m=>[m.d,m])).values()].sort((a,b)=>a.d<b.d?-1:1)})}
  {const pids=new Set(s.programs.map(x=>x.id));s.courses.forEach(c=>{if(c.pid&&!pids.has(c.pid))c.pid=''})}
  {const ip=new Set(s.inst.map(x=>x.id));s.courses.forEach(c=>{c.staff=c.staff.filter(x=>ip.has(x.p))})}
  hydrate(s);
  if(!/^\d{4}-\d{2}$/.test(s.view.from))s.view.from=todayS.slice(0,7);
  s.view.colW=Object.fromEntries(Object.entries(s.view.colW&&typeof s.view.colW==='object'?s.view.colW:{}).filter(([k,v])=>/^(s[012]|[RT][0-9A-Za-z_-]{1,39}|ON\d{1,3})$/.test(k)&&+v>=16&&+v<=800).map(([k,v])=>[k,Math.round(+v)]));
  s.view.unused=!!s.view.unused;s.view.staff=s.view.staff!==false;s.view.mhid=Array.isArray(s.view.mhid)?[...new Set(s.view.mhid.filter(x=>typeof x==='string'&&/^R[0-9A-Za-z_-]{1,39}$/.test(x)))].slice(0,300):[];s.view.mmonths=Math.min(24,Math.max(0,Math.round(+s.view.mmonths)||0));if(!/^\d{4}-\d{2}$/.test(s.view.mfrom||''))s.view.mfrom=todayS.slice(0,7);s.view.mwe=!!s.view.mwe;s.view.mpast=!!s.view.mpast;s.view.tlHid=Array.isArray(s.view.tlHid)?[...new Set(s.view.tlHid.filter(x=>typeof x==='string'&&/^(?:[RT][0-9A-Za-z_-]{1,39}|ON\d{1,3})$/.test(x)))].slice(0,300):[];if(!['d','w','m','q','h','y'].includes(s.view.tlz))delete s.view.tlz;s.view.hidR=Array.isArray(s.view.hidR)?[...new Set(s.view.hidR.filter(x=>typeof x==='string'&&/^[RT][0-9A-Za-z_-]{1,39}$/.test(x)))].slice(0,300):[];s.view.mb=s.view.mb==='grid'?'grid':'day';s.view.online=s.view.online!==false;s.view.desk=!!s.view.desk;
  s.view.theme=OLD_THEMES[s.view.theme]||s.view.theme;s.view.theme=THEMES[s.view.theme]?s.view.theme:'';
  {const cs=s.view.csort;s.view.csort=cs&&(SORTS[cs.k]||cs.k==='manual')?{k:cs.k,d:cs.d===-1?-1:1}:{k:'start',d:1}}
  {const ps=s.view.psort;s.view.psort=ps&&(PSORTS[ps.k]||ps.k==='manual')?{k:ps.k,d:ps.d===-1?-1:1}:{k:'manual',d:1}}
  s.view.porder=Array.isArray(s.view.porder)?[...new Set(s.view.porder.filter(x=>typeof x==='string'&&x.length<80))].slice(0,3000):[];
  s.view.corder=Array.isArray(s.view.corder)?[...new Set(s.view.corder.filter(x=>typeof x==='string'&&x.length<80))].slice(0,3000):[];
  if((+o.v||1)<4){const have=new Set(s.holidays.map(h=>h.d));HSEED.filter(h=>h.d>='2029'&&!have.has(h.d)).forEach(h=>s.holidays.push({...h}))}
  s.view.months=(+o.v||1)<3?0:Math.min(24,Math.max(0,Math.round(+s.view.months)||0));
  return s;
}
// 브라우저에는 화면 설정(VKEY)만 저장합니다. 운영 데이터는 NeonDB에만 있습니다.
// 접속 키는 탭을 닫으면 지워지는 sessionStorage에 둡니다. KEY·CKEY·PKEY는 예전 버전이 남긴 값을 정리할 때만 읽습니다.
const VKEY='hk-classroom-view-v1',KKEY='hk-classroom-key',CKEY='hk-classroom-db-cache-v1',PKEY='hk-classroom-pending-v1';
const MODE={db:false,preview:false,offline:false,key:'',rev:0,pending:null,busy:false,fail:0,status:'boot',err:'',at:'',localLeft:0,api:0};
// 화면(public 파일) 버전: 고칠 때마다 날짜를 올립니다. 서버(src 파일) 버전은 /api/state가 알려 주는 API 번호로 따로 확인합니다
const APP_VERSION='2026.12.31.2',CHANGES=[
  ['2026.12.31.2','KDT 과정 정보에 훈련직종(구분·산업분야·국기직종) 선택 · 배정 수정 창에 표시'],
  ['2026.12.31','배정 확정·미확정 (미확정은 현황표·타임라인에서 점 무늬로 구분)'],
  ['2026.12.30','현황표 보기 설정 메뉴(도구 막대 한 줄) · KDT·KND 단위기간 정보 · 버전 표시'],
  ['2026.12.19','타임라인 강의장 변경 화살표'],
  ['2026.12.18','과정 일정 CSV 가져오기 · 현황표 강사·멘토 이름 · 비대면 수업일 빗금 표시'],
  ['2026.12.17','회의실 현황표·회의실 관리 · 시설 구분 · 전체보기 · 강사정보·시설 정보 정렬과 순서 바꾸기'],
  ['2026.12.16','강사·멘토 배정 · 강사정보 · 타임라인'],
];
const VOPT=[['vU','미사용 강의장'],['vT','임시 강의장'],['vW','주말 숨기기'],['vC','누적시간'],['vS','강사·멘토'],['vO','비대면']];
function readJSON(k){try{const t=localStorage.getItem(k);return t?JSON.parse(t):null}catch(e){return null}}
const drop=k=>{try{localStorage.removeItem(k)}catch(e){}};
function viewPrefs(){const vw=readJSON(VKEY);return norm({v:4,view:vw&&typeof vw==='object'?vw:{}}).view}
let S={...fresh(false),view:viewPrefs()};
const dataOf=s=>({rooms:s.rooms,temps:s.temps,meets:s.meets||[],books:s.books||[],programs:s.programs,courses:s.courses,holidays:s.holidays,inst:s.inst||[]});
// 배정된 과정의 과정명·현황표용·총시간은 '과정 정보'를 따릅니다
// 덮어쓰기로 기간을 줄인 회차는 과정 정보 훈련시간에서 줄인 시간(cut)을 뺀 만큼만 수업합니다
function hydrate(s){const P=new Map(s.programs.map(x=>[x.id,x]));for(const c of s.courses){const x=P.get(c.pid);if(x){c.name=x.name;c.short=x.short;c.total=Math.max(0.5,Math.round((x.total-(+c.cut||0))*100)/100)}}return s}
const progOf=c=>c&&c.pid?S.programs.find(x=>x.id===c.pid):null;
function nextCode(list){let m=0;for(const x of list){const k=/^P-(\d+)$/.exec(x.code||'');if(k)m=Math.max(m,+k[1])}return'P-'+String(m+1).padStart(3,'0')}
// 과정 정보가 없는 예전 데이터(백업·예전 브라우저 데이터): 같은 과정명·총시간이면 같은 과정 정보로 묶습니다
function linkPrograms(s,pool=[]){
  const all=[...pool,...s.programs],key=x=>x.name.trim()+'|'+(+x.total);
  for(const c of s.courses){if(c.pid&&s.programs.some(x=>x.id===c.pid))continue;
    let x=all.find(y=>key(y)===key(c));
    if(!x){x={id:rid('P'),code:nextCode(all),biz:'기타',name:c.name.trim()||'이름 없는 과정',short:c.short,total:+c.total||1,price:null,ex:!!c.ex};all.push(x);s.programs.push(x)}
    else if(!s.programs.includes(x))s.programs.push(x);
    c.pid=x.id}
  return hydrate(s);
}
// 가져온 과정을 지금 데이터에 붙일 때 쓸 과정 정보: 같은 ID나 같은 과정명·총시간이 있으면 그것을, 없으면 새로 만듭니다
function adopt(list,src){
  const add=[],key=x=>x.name.trim()+'|'+(+x.total),pool=[...S.programs];
  const out=list.map(c=>{const from=src.find(x=>x.id===c.pid)||{name:c.name,short:c.short,total:c.total,biz:'기타',price:null};
    let x=S.programs.find(y=>y.id===c.pid)||pool.find(y=>key(y)===key(from));
    if(!x){x={...from,id:S.programs.some(y=>y.id===from.id)||!from.id?rid('P'):from.id,code:nextCode(pool),ex:false};pool.push(x);add.push(x)}
    return{...c,pid:x.id,name:x.name,short:x.short,total:x.total}});
  return{courses:out,programs:add};
}
function save(){try{localStorage.setItem(VKEY,JSON.stringify(S.view))}catch(e){}}

/* ---------- schedule engine ---------- */
let HOL=new Map(),SCH=new Map(),OCC=new Map(),OFF=new Map(),LANES=[],MOVED=new Set();
const isOn=id=>typeof id==='string'&&/^ON\d+$/.test(id);
const isWork=n=>{const w=dow(n);return w!==0&&w!==6&&!HOL.has(n)};
// 강의장 변경: 시작일이 늦은 변경이 우선입니다. 운영 강의장에 배정된 대면 과정에만 적용됩니다
const mvList=c=>c.mode!=='online'&&c.room&&!isT(c.room)&&c.mvs&&c.mvs.length?c.mvs.map(m=>({a:toN(m.d),b:m.to?toN(m.to):Infinity,room:m.room,m:m.m})).sort((x,y)=>x.a-y.a):[];
const mvAt=(L,n)=>{let f=null;for(const m of L){if(m.a>n)break;if(n<=m.b)f=m}return f};
const roomAt=(c,n,L=mvList(c))=>mvAt(L,n)?.room||c.room;
// 연속한 같은 강의장 날짜를 한 구간으로 묶습니다 (현황표 화살표·목록 표기에 씀)
function segsOf(r){const out=[];if(!r)return out;r.days.forEach((d,i)=>{const g=out.at(-1);if(g&&g.room===d.rm){g.b=d.n;g.j=i}else out.push({room:d.rm,a:d.n,b:d.n,i,j:i})});return out}
function calc(c,st){
  const s=st!=null?st:(isDate(c.start)?toN(c.start):null),total=+c.total,daily=+c.daily;
  if(s==null||!(total>0)||!(daily>0))return null;
  const off=new Set(c.offs.map(o=>toN(o.d))),ov=new Map(c.ovs.map(o=>[toN(o.d),o])),allOn=c.mode==='online',L=mvList(c);
  const days=[],offs=[];let rem=total,cum=0,n=s,g=0;
  while(rem>1e-9&&g++<4000){
    let h=0,ex=false,on=allOn;
    if(off.has(n)){if(isWork(n))offs.push(n)}
    else if(ov.has(n)){const o=ov.get(n);h=o.h==null?daily:+o.h;ex=!isWork(n);if(o.mode==='online')on=true}
    else if(isWork(n))h=daily;
    if(h>0){h=Math.min(h,rem);rem-=h;cum+=h;const m=mvAt(L,n);days.push({n,h,cum,ex,ov:ov.has(n),on,rm:m?m.room:c.room,mv:!!m})}
    n++;
  }
  if(!days.length||rem>1e-9)return null;
  const a=days[0].n,b=days[days.length-1].n;
  return{days,offs:offs.filter(x=>x>a&&x<b),start:a,end:b,total:cum};
}
function build(){
  HOL=new Map(S.holidays.map(h=>[toN(h.d),h.n]));
  SCH=new Map();OCC=new Map();OFF=new Map();MOVED=new Set();
  const put=(rid,c,r)=>{
    let m=OCC.get(rid);if(!m)OCC.set(rid,m=new Map());
    r.days.forEach((d,i)=>{let l=m.get(d.n);if(!l)m.set(d.n,l=[]);l.push({c,d,i,r})});
    let o=OFF.get(rid);if(!o)OFF.set(rid,o=new Map());
    r.offs.forEach(n=>{let l=o.get(n);if(!l)o.set(n,l=[]);l.push(c)});
  };
  // 대면 과정은 날마다 그날의 강의장(강의장 변경 반영)에 담습니다
  const putRooms=(c,r)=>{
    r.days.forEach((d,i)=>{let m=OCC.get(d.rm);if(!m)OCC.set(d.rm,m=new Map());let l=m.get(d.n);if(!l)m.set(d.n,l=[]);l.push({c,d,i,r})});
    const L=mvList(c);
    r.offs.forEach(n=>{const rid=roomAt(c,n,L);let o=OFF.get(rid);if(!o)OFF.set(rid,o=new Map());let l=o.get(n);if(!l)o.set(n,l=[]);l.push(c)});
  };
  const onl=[];
  for(const c of S.courses){
    const r=calc(c);SCH.set(c.id,r);
    // 감춘 과정은 일정만 계산해 두고 현황표(강의장·비대면 열)에는 넣지 않습니다
    if(!r||c.hidden)continue;
    if(c.mode==='online'){onl.push({c,r});continue}
    if(c.room){putRooms(c,r);if(segsOf(r).length>1)MOVED.add(c.id)}
  }
  // 비대면 과정은 겹치지 않게 줄(열)을 나눠 담습니다
  onl.sort((a,b)=>a.r.start-b.r.start||a.r.end-b.r.end);
  const ends=[];
  for(const x of onl){let i=ends.findIndex(e=>e<x.r.start);if(i<0){i=ends.length;ends.push(0)}ends[i]=x.r.end;put('ON'+(i+1),x.c,x.r)}
  LANES=ends.map((_,i)=>({id:'ON'+(i+1),name:ends.length>1?'비대면 '+(i+1):'비대면'}));
  buildLoad();buildMeet();
}
// room 강의장에 넣었을 때 겹치는 대면 날. 강의장 변경이 적용된 날은 옮겨 간 강의장에서 따집니다
function clash(room,r,ex,first){
  const out=[];if(!r)return out;
  for(const d of r.days){if(d.on)continue;const rid=d.mv?d.rm:room,l=OCC.get(rid)?.get(d.n);if(!l)continue;const o=l.filter(e=>e.c.id!==ex&&!e.d.on);if(o.length){out.push({n:d.n,cs:o.map(e=>e.c),room:rid});if(first)break}}
  return out;
}
function clashText(cl,base){
  const g=new Map();
  for(const x of cl)for(const c of x.cs){const k=c.id+'|'+x.room,v=g.get(k)||{c,room:x.room,a:x.n,b:x.n,k:0};v.b=x.n;v.k++;g.set(k,v)}
  return[...g.values()].map(v=>`${base&&v.room!==base?esc(rname(v.room))+' · ':''}${esc(lab(v.c))} ${md(v.a)}~${md(v.b)} (${v.k}일)`).join(', ');
}
function fit(c,room){
  if(!isDate(c.start))return null;let s=toN(c.start);
  for(let k=0;k<730;k++,s++){if(!isWork(s))continue;const r=calc(c,s);if(r&&!clash(room,r,c.id,true).length)return s}
  return null;
}
const rname=id=>id?((S.rooms.find(r=>r.id===id)||S.temps.find(t=>t.id===id))?.name||'미배정'):'미배정';
const placeOf=c=>{if(c.mode==='online')return'비대면';const g=segsOf(SCH.get(c.id));return g.length>1?g.map(x=>rname(x.room)).join(' → '):rname(c.room)};
// 강의장 변경 경로: 1강의실 → 4강의실(01.04~) → 1강의실(02.01~)
const placeLong=c=>c.mode==='online'?'비대면':segsOf(SCH.get(c.id)).length>1?moveText(c):rname(c.room);
const moveText=(c,r=SCH.get(c.id))=>segsOf(r).map((x,i)=>i?`${rname(x.room)}(${md(x.a)}~)`:rname(x.room)).join(' → ');
const kindOf=c=>c.mode==='online'?['비대면','md-on']:c.ovs.some(o=>o.mode==='online')?['병행','md-mix']:['대면','md-face'];
function status(c){
  const r=SCH.get(c.id);
  if(c.mode!=='online'){if(!c.room)return['미배정','st-n'];if(isT(c.room))return['임시 편성','st-t']}
  if(!r)return['입력 확인','st-n'];
  if(r.end<TODAY)return['종료','st-e'];if(r.start>TODAY)return['예정','st-p'];return['운영 중','st-r'];
}
const cands=()=>S.courses.filter(c=>c.mode!=='online'&&(isT(c.room)||(!c.room&&SCH.get(c.id))));
const byStart=(a,b)=>(SCH.get(a.id)?.start??1e9)-(SCH.get(b.id)?.start??1e9);

/* ---------- undo / feedback ---------- */
// 되돌리기(U)·다시 실행(RD): 바꾸기 전 상태를 시간 순서로 쌓습니다. 어느 메뉴에서 바꿨는지(tab)와 내용(msg)을 함께 둡니다
let tab='board';
const U=[],RD=[];const clearHist=()=>{U.length=0;RD.length=0};
function canEdit(){if(MODE.db&&MODE.offline){toast('DB에 연결되지 않아 지금은 바꿀 수 없습니다. 연결되면 다시 시도하세요.');return false}if(MODE.db&&MODE.oldApi){toast('서버 파일(src/core.js)이 화면보다 예전 버전이라 지금은 저장할 수 없습니다. 최신 src/core.js와 src/worker.js로 다시 배포하세요.');return false}return true}
function commit(fn,msg){if(!canEdit()){render();return false}const before=MODE.db?JSON.parse(JSON.stringify(dataOf(S))):null;U.push({s:JSON.stringify(S),msg:msg||'변경',tab});if(U.length>50)U.shift();RD.length=0;fn();save();render();if(before)queue(before);if(msg)toast(msg,true);return true}
function histGo(from,to,done){
  if(!canEdit())return;if(!from.length)return toast(done==='u'?'되돌릴 작업이 없습니다':'다시 실행할 작업이 없습니다');
  const e=from.pop(),before=MODE.db?JSON.parse(JSON.stringify(dataOf(S))):null,view=S.view;
  to.push({s:JSON.stringify(S),msg:e.msg,tab:e.tab});if(to.length>50)to.shift();
  S=norm(JSON.parse(e.s));S.view=view;save();render();if(before)queue(before);
  toast((done==='u'?'되돌렸습니다: ':'다시 실행했습니다: ')+e.msg,done==='u'?'r':'u');
}
const undo=()=>histGo(U,RD,'u'),redo=()=>histGo(RD,U,'r');
const TABN={timeline:'타임라인',board:'강의장 현황표',mboard:'회의실 현황표',courses:'과정 관리',meetings:'회의실 관리',draft:'임시 편성',programs:'과정 정보',teachers:'강사정보',rooms:'시설 정보',setup:'공휴일·백업'};
function paintUndo(){
  const u=U.at(-1),r=RD.at(-1);
  $$('[data-undo]').forEach(b=>{b.disabled=!u;b.title=u?`되돌리기 (Ctrl+Z): ${TABN[u.tab]||''} · ${u.msg}`:'되돌릴 작업이 없습니다'});
  $$('[data-redo]').forEach(b=>{b.disabled=!r;b.title=r?`다시 실행 (Ctrl+Y): ${TABN[r.tab]||''} · ${r.msg}`:'다시 실행할 작업이 없습니다'});
}
let tT;
function toast(msg,u){const t=$('#toast');t.innerHTML=`<span>${esc(msg)}</span>${u==='r'?'<button class="btn sm" id="tR">다시 실행</button>':u?'<button class="btn sm" id="tU">되돌리기</button>':''}`;t.hidden=false;clearTimeout(tT);tT=setTimeout(()=>t.hidden=true,5200)}
function ask(title,body,btns){
  return new Promise(res=>{
    const d=$('#ask');
    d.innerHTML=`<div class="ak"><h3>${esc(title)}</h3><div>${body}</div><div class="af">${btns.map((b,i)=>`<button type="button" class="btn${b.p?' pri':''}${b.d?' dng':''}" data-i="${i}">${esc(b.t)}</button>`).join('')}</div></div>`;
    d.onclick=e=>{const b=e.target.closest('button[data-i]');if(b){d.close();res(btns[+b.dataset.i].v)}};
    d.oncancel=()=>res(null);
    d.showModal();
  });
}

/* ---------- header, note ---------- */
function renderKpi(){
  const use=S.rooms.filter(r=>(OCC.get(r.id)?.get(TODAY)||[]).some(e=>!e.d.on)).length;let run=0,soon=0,dup=0;
  for(const c of S.courses){if(c.mode!=='online'&&(!c.room||isT(c.room)))continue;const r=SCH.get(c.id);if(!r)continue;if(r.start<=TODAY&&r.end>=TODAY)run++;else if(r.start>TODAY&&r.start<=TODAY+30)soon++}
  for(const r of S.rooms){const m=OCC.get(r.id);if(m)for(const[n,l]of m)if(n>=TODAY&&l.filter(e=>!e.d.on).length>1)dup++}
  $('#kp').innerHTML=`<div><b>${use}/${S.rooms.length}</b><span>오늘 사용 강의장</span></div><div><b>${run}</b><span>운영 중 과정</span></div><div><b>${soon}</b><span>30일 내 개강</span></div><div><b>${cands().length}</b><span>임시 편성</span></div><div class="${dup?'bad':''}"><b>${dup}</b><span>앞으로 겹치는 날</span></div>`;
}
function renderNote(){
  const ex=S.courses.filter(c=>c.ex).length;let h='';
  if(MODE.preview)h+='<span>예시 화면입니다. 바꾼 내용은 어디에도 저장되지 않고 새로고침하면 사라집니다. 실제 사용은 Cloudflare에 배포한 주소에서 하세요.</span>';
  else if(ex)h+=`<span>지금 보이는 과정 ${ex}개는 기능을 보여 주기 위한 예시 일정입니다.</span><button class="btn sm" id="nEx">예시 과정 지우고 시작</button>`;
  if(MODE.db&&MODE.oldApi)h+='<span class="warn">서버 파일(src/core.js)이 화면 파일보다 예전 버전입니다. 이대로 저장하면 확정·미확정, 회의실 구분·예약, 강사 순서 같은 최신 정보가 사라지므로 저장을 막아 두었습니다. 최신 <b>src/core.js</b>와 <b>src/worker.js</b>로 다시 배포하세요.</span>';
  if(MODE.db&&MODE.offline)h+=`<span class="warn">DB에 연결되지 않아 읽기 전용입니다.${MODE.pending?` 아직 저장하지 못한 변경 ${opsCount(MODE.pending.ops)}건은 연결되면 자동으로 저장됩니다. 그 전에 창을 닫으면 사라집니다.`:' 연결되면 다시 바꿀 수 있습니다.'}</span><button class="btn sm" id="nRetry">다시 연결</button>`;
  if(MODE.localLeft)h+=MODE.db?`<span>이 브라우저에 예전 버전이 저장해 둔 과정 ${MODE.localLeft}개가 있습니다. DB에는 없는 과정입니다.</span><button class="btn sm" id="nLocAdd">DB에 추가</button><button class="btn sm" id="nLocCopy">내용 복사</button><button class="btn sm dng" id="nLocDel">브라우저에서 지우기</button>`
    :`<span>이 브라우저에 예전 버전이 저장해 둔 과정 ${MODE.localLeft}개가 있습니다. DB로 옮기려면 백업 파일로 받은 뒤 Cloudflare 화면에서 ‘백업 불러오기 → 없는 과정만 추가’를 쓰세요.</span><button class="btn sm dlo" id="nLocSave">백업 파일 저장</button><button class="btn sm" id="nLocCopy">내용 복사</button><button class="btn sm dng" id="nLocDel">브라우저에서 지우기</button>`;
  const n=$('#note');n.innerHTML=h;n.hidden=!h;
}

/* ---------- board ---------- */
function range(){
  if(S.view.months>0){const[y,m]=S.view.from.split('-').map(Number);return[Math.round(Date.UTC(y,m-1,1)/DAY),Math.round(Date.UTC(y,m-1+S.view.months,1)/DAY)-1]}
  let lo=Infinity,hi=-Infinity;
  for(const c of S.courses){if(c.mode!=='online'&&(!c.room||(isT(c.room)&&!S.view.temp)))continue;const r=SCH.get(c.id);if(!r)continue;if(r.start<lo)lo=r.start;if(r.end>hi)hi=r.end}
  if(lo===Infinity){lo=TODAY;hi=TODAY+90}
  return[lo-7,hi+7];
}
const allMode=()=>S.view.months===0;
function syncView(){
  const v=S.view,[a,b]=range(),cy=now.getFullYear(),y0=Math.min(cy-2,+toS(a).slice(0,4)),y1=Math.max(cy+3,+toS(b).slice(0,4)),ys=[];
  for(let i=y0;i<=y1;i++)ys.push(i);
  $('#vY').innerHTML=ys.map(i=>`<option value="${i}">${i}년</option>`).join('');
  $('#vM').innerHTML=Array.from({length:12},(_,i)=>`<option value="${i+1}">${i+1}월</option>`).join('');
  const ym=allMode()?toS(Math.min(Math.max(topN,a),b)).slice(0,7):v.from;
  $('#vY').value=+ym.slice(0,4);$('#vM').value=+ym.slice(5,7);$('#vN').value=v.months;
  $('#vY').title=$('#vM').title=allMode()?'선택한 달로 이동합니다':'';
  $('#vU').checked=v.unused;$('#vT').checked=v.temp;$('#vW').checked=v.hideWe;$('#vC').checked=v.cum;$('#vO').checked=v.online;$('#vS').checked=v.staff!==false;
  {const on=VOPT.filter(([id])=>$('#'+id).checked).map(([,t])=>t),bg=$('#vBadge');bg.textContent=on.length||'';bg.hidden=!on.length;
    $('#bView').title=`보기 설정 · ${on.length?'켜짐: '+on.join(', '):'모두 꺼짐'}`;$('#bView').setAttribute('aria-label',`보기 설정, ${on.length}개 켜짐`)}
  $$('input[name=mb]').forEach(x=>x.checked=x.value===v.mb);$('#p-board').classList.toggle('mday',v.mb!=='grid');
}
// ── 휴대폰 '날짜별' 보기: 고른 날의 강의장마다 어떤 과정이 있는지 카드로 보여 줍니다 ──
let DAYN=null;
const curDay=()=>DAYN??TODAY;
function renderDay(){
  const box=$('#dayv');if(!box)return;
  const n=curDay(),hol=HOL.get(n),wk=dow(n),we=wk===0||wk===6;
  const hr=new Set(S.view.hidR),lanes=S.view.online?LANES.filter(l=>OCC.get(l.id)?.get(n)?.length):[],cols=[...S.rooms,...lanes,...(S.view.temp?S.temps:[])];
  let used=S.rooms.filter(c=>hr.has(c.id)&&(OCC.get(c.id)?.get(n)||[]).some(e=>!e.d.on)).length;
  const card=col=>{
    if(hr.has(col.id)&&!isOn(col.id))return`<article class="dc dhc${isT(col.id)?' tmp':''}"><header><b>${esc(col.name)}</b><small>감춤</small>${swHtml(col.id,col.name,true)}</header></article>`;
    const t=isT(col.id),on=isOn(col.id),l=(OCC.get(col.id)?.get(n)||[]).slice().sort((a,b)=>a.r.start-b.r.start||(a.c.id<b.c.id?-1:1)),face=l.filter(e=>!e.d.on),offs=OFF.get(col.id)?.get(n)||[];
    if(!t&&!on&&face.length)used++;
    const meta=on?'강의장 없이 진행':t?'임시 편성':[col.room,col.cap?col.cap+'명':'',col.area?col.area+'㎡':''].filter(Boolean).join(' · ');
    const items=l.map(e=>{const{c,d,i,r}=e,pv=r.days[i-1],nx=r.days[i+1],mvd=MOVED.has(c.id),bits=[`${i+1}/${r.days.length}일째`,`${fh(d.h)}시간`];
      if(d.on&&!on)bits.push('비대면 수업일');if(d.ex)bits.push('휴일훈련');if(i===0)bits.push('개강');if(i===r.days.length-1)bits.push('종료');
      if(mvd&&pv&&pv.rm!==d.rm)bits.push(`${rname(pv.rm)}에서 옮겨 옴`);if(mvd&&nx&&nx.rm!==d.rm)bits.push(`${md(nx.n)}부터 ${rname(nx.rm)}`);
      return`<button type="button" class="dk${stCls(c)}${d.on&&!on?' don':''}" data-c="${c.id}" style="--c:${c.color}"><span class="nm">${esc(c.name)}${c.cohort?' '+esc(c.cohort):''}${c.tent?TNT:''}</span><span class="dm">${esc(bits.join(' · '))}</span>${(()=>{const ds=toS(n),st=(c.staff||[]).filter(x=>x.d===ds);return st.length&&S.view.staff!==false?`<span class="dst">${['t','m'].map(k=>{const l=st.filter(x=>x.r===k);return l.length?`${ROLE[k]} ${l.map(x=>`${esc(iname(x.p))} ${fh(effH(x,d.h))}시간`).join(', ')}`:''}).filter(Boolean).join(' · ')}</span>`:''})()}<span class="dr">${dot(toS(r.start))} ~ ${dot(toS(r.end))}${c.trainees!=null?` · ${c.trainees}명`:''}</span></button>`}).join('');
    const off=offs.length?`<p class="doff">휴강: ${offs.map(c=>esc(lab(c))).join(', ')}</p>`:'';
    const empty=!face.length&&!on?`<button type="button" class="de" data-r="${col.id}">${l.length?'비대면 수업일이라 비어 있음 · 눌러서 대면 배정':(we||hol?'쉬는 날':'비어 있음')+' · 눌러서 배정'}</button>`:'';
    return`<article class="dc${t?' tmp':''}${on?' onl':''}${face.length>1&&!t?' bad':''}"><header><b>${esc(col.name)}</b><small>${esc(meta)}</small>${face.length>1&&!t?'<span class="chip bad">중복</span>':''}${on?'':swHtml(col.id,col.name,false)}</header>${items}${off}${empty}</article>`;
  };
  const cards=cols.map(card).join(''),real=S.rooms.length;
  box.innerHTML=`<div class="dnav"><button type="button" class="btn ic" data-dd="-1" aria-label="전날">&#8249;</button><input type="date" id="dD" value="${toS(n)}" aria-label="날짜"><button type="button" class="btn ic" data-dd="1" aria-label="다음날">&#8250;</button><button type="button" class="btn" data-dd="0"${n===TODAY?' disabled':''}>오늘</button></div>
    <p class="dsum"><b class="${hol||wk===0?'sun':wk===6?'sat':''}">${esc(ymdw(toS(n)))}</b>${n===TODAY?' · 오늘':''}${hol?` · <span class="sun">${esc(hol)}</span>`:we?' · 주말':''} · 사용 ${used}/${real} 강의장</p>
    <div class="dcs">${cards||'<p class="emp">강의장이 없습니다.</p>'}</div>`;
}
const goDay=k=>{DAYN=k===0?TODAY:curDay()+k;renderDay()};
$('#dayv').addEventListener('click',e=>{
  const b=e.target.closest('[data-dd]');if(b)return goDay(+b.dataset.dd);
  const hx=e.target.closest('[data-hx]');if(hx)return toggleRoom(hx.dataset.hx);
  const k=e.target.closest('.dk');if(k)return openEditor(k.dataset.c);
  const r=e.target.closest('.de');if(r)return openEditor(null,isOn(r.dataset.r)?{mode:'online',start:toS(curDay())}:{room:r.dataset.r,start:toS(curDay())});
});
$('#dayv').addEventListener('change',e=>{if(e.target.id==='dD'&&isDate(e.target.value)){DAYN=toN(e.target.value);renderDay()}});
{let sw=null;
  $('#dayv').addEventListener('pointerdown',e=>{sw=e.pointerType==='touch'&&!e.target.closest('input,select')?{x:e.clientX,y:e.clientY}:null});
  $('#dayv').addEventListener('pointerup',e=>{if(!sw)return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y;sw=null;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.6)goDay(dx<0?1:-1)});
  $('#dayv').addEventListener('pointercancel',()=>sw=null);}
// 과정 상태에 따른 현황표 표시: 운영 중은 그대로, 예정은 조금 흐리게(cs-p), 종료는 다른 모양(cs-e)
// 미확정(c.tent): 현황표·타임라인에서 모양만 달라집니다 (점 무늬·점선). 배정·충돌·훈련비 등 기능은 확정과 같습니다
const stCls=c=>(({'st-p':' cs-p','st-e':' cs-e'})[status(c)[1]]||'')+(c.tent?' tnt':'');
const TNT='<i class="tg tgt">미확정</i>';
// 한 과정의 그날 표시 정보 (이름 표시, 시간, 말풍선)
function dayInfo(e,on,narrow){
  const c=e.c,d=e.d,last=e.r.days.length-1,st=e.i===0,en=e.i===last,chg=d.h!==+c.daily,dOn=d.on&&!on;
  const mvd=MOVED.has(c.id),pv=e.r.days[e.i-1],nx=e.r.days[e.i+1],mIn=mvd&&!st&&pv&&pv.rm!==d.rm,mOut=mvd&&!en&&nx&&nx.rm!==d.rm;
  // 나뉜 칸(narrow)은 폭이 좁아 현황표용 과정명만 씁니다. 개강·종료는 칸 위아래 굵은 선으로 보입니다
  const coh=!c.cohort?'':' '+esc(c.cohort);
  let nm=esc(c.short||c.name);if(!narrow){if(st)nm='▶ '+nm+coh;else if(mIn)nm='↪ '+nm+coh;else if(en)nm+=' 종료'}
  const bd=S.view.cum?`${fh(d.cum)}/${fh(c.total)}`:fh(d.h);
  let tip=`${c.name}${c.cohort?' '+c.cohort:''}${d.on?' · 비대면':' · 대면'}\n${e.i+1}일차 / ${last+1}일 · ${fh(d.h)}시간 (누적 ${fh(d.cum)}/${fh(c.total)})\n${dot(toS(e.r.start))} ~ ${dot(toS(e.r.end))} (${stay(e.r)})\n상태: ${status(c)[0]}${c.tent?' · 미확정 일정':''}${d.ex?'\n휴일훈련 (주말·공휴일 수업)':''}`;
  let sn='';
  {const ds=toS(d.n),st=(c.staff||[]).filter(x=>x.d===ds);if(st.length){tip+='\n'+['t','m'].map(k=>{const l=st.filter(x=>x.r===k);return l.length?`${ROLE[k]}: ${l.map(x=>`${iname(x.p)} ${fh(effH(x,d.h))}시간`).join(', ')}`:''}).filter(Boolean).join('\n');sn=staffTag(st)}}
  if(mvd)tip+=`\n강의장 변경: ${moveText(c,e.r)}${mIn?`\n${rname(pv.rm)}에서 옮겨 온 첫날`:''}${mOut?`\n다음 훈련일(${md(nx.n)})부터 ${rname(nx.rm)}`:''}\n마우스를 올리면 이어지는 강의장을 화살표로 보여 줍니다`;
  return{c,d,st,en,chg,dOn,mIn,mOut,nx,nm,bd,tip,sn:S.view.staff===false?'':sn};
}
// 현황표 칸에 쓰는 그날 강사·멘토 이름 (강 김강사·이강사 멘 박멘토)
function staffTag(st){const t=st.filter(x=>x.r==='t').map(x=>esc(iname(x.p))),m=st.filter(x=>x.r==='m').map(x=>esc(iname(x.p)));return`<span class="stn">${t.length?`<i class="rk">강</i>${t.join('·')}`:''}${m.length?`${t.length?' ':''}<i class="rk m">멘</i>${m.join('·')}`:''}</span>`}
// 현황표에서 한 과정이 차지한 칸들 (나뉜 칸이면 그 안의 과정 조각)
const cellsOf=id=>$('#grid').querySelectorAll(`td[data-c="${id}"]:not(.k2),.sub[data-c="${id}"]`);
const cidAt=(t,td)=>t?.closest?.('.sub[data-c]')?.dataset.c||td?.dataset.c||'';
function cell(r,n,t0,o0){
  const t=isT(r.id),on=isOn(r.id),base='rc'+(t?' tc':'')+(t0?' t0':'')+(o0?' o0':''),l=OCC.get(r.id)?.get(n);
  if(l&&l.length){
    const face=l.filter(e=>!e.d.on);
    // 강의장 열에서 그날 비대면 수업인 과정만 있으면: 빗금 칸에 현황표용 이름을 보여 과정이 끊기지 않게 하되,
    // 강의장은 비어 있으므로 빈칸처럼 눌러서(또는 끌어다 놓아) 대면 과정을 배정할 수 있습니다
    if(!face.length&&!on)return ogCell(r,n,base,l);
    if(face.length>1){const nm=face.map(e=>lab(e.c)).join(' / ');return`<td class="${base} x" data-c="${face[0].c.id}" title="${esc('대면 과정 중복: '+nm)}"><div class="ci"><span class="nm">중복 · ${esc(face.map(e=>e.c.short||e.c.name).join(' / '))}</span></div></td>`}
    // 같은 날 같은 강의장에 겹쳐도 되는 과정(대면+비대면, 비대면+비대면)은 칸을 나눠 나란히 보여 줍니다
    // 먼저 시작한 과정이 왼쪽, 나중에 시작한 과정이 오른쪽 (현황표용 과정명 · 그날 훈련시간)
    if(l.length>1){
      const es=[...l].sort((a,b)=>a.r.start-b.r.start||(a.c.id<b.c.id?-1:1)),shown=es.slice(0,3),more=es.length-shown.length;
      const subs=shown.map(e=>{const x=dayInfo(e,on,true);
        return`<div class="sub${stCls(x.c)}${x.dOn?' onl':''}${x.st?' st':''}${x.en?' en':''}" style="--c:${x.c.color}" data-c="${x.c.id}" title="${esc(x.tip+(es.length>1?`\n\n같은 날 이 강의장: ${es.filter(y=>y!==e).map(y=>`${lab(y.c)} (${y.d.on?'비대면':'대면'} ${fh(y.d.h)}시간)`).join(', ')}`:''))}"><span class="nm">${x.nm}</span>${x.dOn?'<i class="ob">비</i>':''}${x.d.ex?'<i class="ob">휴</i>':''}${x.sn}<span class="hb${x.chg?' chg':''}">${x.bd}</span></div>`}).join('');
      return`<td class="${base} k2" data-c="${es[0].c.id}"><div class="ci2">${subs}${more?`<span class="more" title="${esc(es.slice(3).map(y=>lab(y.c)).join(', '))}">+${more}</span>`:''}</div></td>`;
    }
    const e=l[0],x=dayInfo(e,on,false),c=x.c,d=x.d;
    const tags=(x.st&&c.tent?TNT:'')+(x.mOut?`<i class="tg tgm">→${esc(rname(x.nx.rm))}</i>`:'')+(x.dOn?'<i class="tg tgo">비대면</i>':'')+(d.ex?'<i class="tg">휴일훈련</i>':'');
    return`<td class="${base} k${stCls(c)}${x.dOn?' onl':''}${x.st?' st':''}${x.en?' en':''}${x.mIn?' mvin':''}${x.mOut?' mvout':''}" style="--c:${c.color}" data-c="${c.id}" title="${esc(x.tip)}"><div class="ci"><span class="nm">${x.nm}</span>${tags}${x.sn}<span class="hb${x.chg?' chg':''}">${x.bd}</span></div></td>`;
  }
  const o=OFF.get(r.id)?.get(n);
  if(o&&o.length){const c=o[0],m=c.offs.find(x=>x.d===toS(n))?.m||'';return`<td class="${base} off${stCls(c)}" style="--c:${c.color}" data-c="${c.id}" title="${esc(lab(c)+' 휴강'+(m?' · '+m:''))}"><div class="ci"><span class="nm">휴강 · ${esc(m||c.short||c.name)}</span></div></td>`}
  return`<td class="${base} e" data-r="${r.id}" data-n="${n}"></td>`;
}
function ogCell(r,n,base,l){
  const es=[...l].sort((a,b)=>a.r.start-b.r.start||(a.c.id<b.c.id?-1:1)),xs=es.map(e=>dayInfo(e,false,es.length>1)),x=xs[0];
  const nm=xs.length>1?xs.map(y=>y.nm).join(' / '):x.nm,tip=xs.map(y=>y.tip).join('\n\n')+'\n\n이날은 비대면 수업이라 강의장이 비어 있습니다.\n누르면 이 칸에 대면 과정을 배정합니다 · 과정을 끌어다 놓을 수도 있습니다';
  return`<td class="${base} e og${stCls(x.c)}${x.st?' st':''}${x.en?' en':''}" style="--c:${x.c.color}" data-r="${r.id}" data-n="${n}" data-og="${es.map(e=>e.c.id).join(' ')}" title="${esc(tip)}"><div class="ci"><span class="nm">${nm}</span><i class="tg tgo">비대면</i>${xs.length>1?'':`${x.sn}<span class="hb">${x.bd}</span>`}</div></td>`;
}
let topN=TODAY,NS=[],TOPS=[],theadH=0,hovTr=null,userMoved=false,curCols=[],RZ=null,justRZ=false;
function boardCols(){
  const[a,b]=range(),used=r=>{for(const M of[OCC.get(r.id),OFF.get(r.id)])if(M)for(const n of M.keys())if(n>=a&&n<=b)return true;return false};
  const allR=S.rooms,allT=S.view.temp?S.temps:[],lanes=S.view.online?LANES.filter(used):[],onCols=!S.view.online?[]:lanes.length?lanes:S.view.unused?[{id:'ON1',name:'비대면'}]:[];
  if(S.view.unused)return{cols:[...allR,...onCols,...allT],hid:0};
  let real=allR.filter(used);const tmp=allT.filter(used);
  if(!real.length)real=allR;
  return{cols:[...real,...onCols,...tmp],hid:allR.length-real.length+allT.length-tmp.length};
}
// ── 강의장 감추기: 현황표 머리글의 강의장 이름 옆 스위치로 켜고 끕니다 ──
// 끈 강의장은 좁은 열로 접혀 이름과 스위치만 남고(과정이 있는 날은 색만 옅게), 다시 켜면 원래대로 보입니다.
// 화면 설정이라 이 브라우저에만 저장됩니다.
let HIDC=new Set();
const swHtml=(id,name,off)=>`<button type="button" class="hx" data-hx="${id}" role="switch" aria-checked="${off?'false':'true'}" aria-label="${esc(name)} 보이기" title="${off?'다시 보기':'감추기'}"><i></i></button>`;
function toggleRoom(id){
  const hr=new Set(S.view.hidR),off=!hr.has(id);if(off)hr.add(id);else hr.delete(id);
  S.view.hidR=[...hr];save();render();
  toast(off?`${rname(id)} 감춤 · 이름 옆 스위치를 다시 켜면 보입니다`:`${rname(id)} 다시 보기`);
}
// 접힌 열의 칸: 내용 없이 과정이 있는 날만 색을 옅게 칠합니다
function hcell(r,n,t0,o0){
  const base='rc hcol'+(isT(r.id)?' tc':'')+(t0?' t0':'')+(o0?' o0':''),l=(OCC.get(r.id)?.get(n)||[]).filter(e=>!e.d.on),o=OFF.get(r.id)?.get(n)||[];
  if(l.length)return`<td class="${base} occ${l.length>1?' x':''}" style="--c:${l[0].c.color}" title="${esc(rname(r.id)+' (감춤) · '+l.map(e=>lab(e.c)).join(' / '))}"></td>`;
  if(o.length)return`<td class="${base} hoff" style="--c:${o[0].color}" title="${esc(rname(r.id)+' (감춤) · '+lab(o[0])+' 휴강')}"></td>`;
  const ol=(OCC.get(r.id)?.get(n)||[]).filter(e=>e.d.on);
  if(ol.length&&!isOn(r.id))return`<td class="${base} og" style="--c:${ol[0].c.color}" title="${esc(rname(r.id)+' (감춤) · 비대면 수업일 · '+ol.map(e=>lab(e.c)).join(' / '))}"></td>`;
  return`<td class="${base}"></td>`;
}
const PAD={s1:13,s2:14};
function colRules(){
  const W=S.view.colW||{},keys=['s0','s1','s2',...curCols.map(c=>c.id)];let css='';
  keys.forEach((k,i)=>{const w=HIDC.has(k)?58:W[k];if(!w)return;const sel=`.g tr:not(.mo)>:nth-child(${i+1})`;css+=`${sel}{width:${w}px;min-width:${w}px;max-width:${w}px}${sel}>div{max-width:${Math.max(4,w-(PAD[k]||17))}px}${sel}.k2>div{max-width:none}${sel} .sub{min-width:0}`});
  $('#cw').textContent=css;
}
function updSticky(){const g=$('#grid'),th=g.querySelectorAll('thead th');if(th.length<2)return;g.style.setProperty('--l1',th[0].offsetWidth+'px');g.style.setProperty('--l2',(th[0].offsetWidth+th[1].offsetWidth)+'px')}
function renderGrid(){
  const v=S.view,[a,b]=range(),{cols,hid}=boardCols(),gw=$('#gw'),sl=gw.scrollLeft;curCols=cols;HIDC=new Set(v.hidR.filter(id=>!isOn(id)));
  $('#vUn').textContent=hid?`(${hid}곳 숨김)`:'';
  const rz=k=>`<span class="rz" data-k="${k}" title="끌어서 너비 조절 · 두 번 누르면 원래대로"></span>`;
  let h=`<thead><tr><th class="s0"><div class="tx">날짜</div>${rz('s0')}</th><th class="s1"><div class="tx">요일</div>${rz('s1')}</th><th class="s2"><div class="tx">구분</div>${rz('s2')}</th>`;
  cols.forEach((r,i)=>{const t=isT(r.id),t0=t&&!isT(cols[i-1]?.id),on=isOn(r.id),o0=on&&!isOn(cols[i-1]?.id);const sub=t?'임시 편성':on?'강의장 없이 진행':rsub(r);const off=HIDC.has(r.id);
    h+=off?`<th class="rh hcol${t?' tc':''}${t0?' t0':''}" data-h="${r.id}" title="${esc(r.name)} (감춤)"><div class="tx"><span class="rhd">${swHtml(r.id,r.name,true)}</span><small>${esc(r.name)}</small></div></th>`
      :`<th class="rh${t?' tc':''}${t0?' t0':''}${on?' oh':''}${o0?' o0':''}" data-h="${r.id}"><div class="tx"><span class="rhd"><b>${esc(r.name)}</b>${on?'':swHtml(r.id,r.name,false)}</span><small>${esc(sub)||'&nbsp;'}</small></div>${rz(r.id)}</th>`});
  h+='</tr></thead><tbody>';
  let lm='';
  for(let n=a;n<=b;n++){
    const s=toS(n),w=dow(n),we=w===0||w===6,hol=HOL.get(n),td=n===TODAY;
    if(v.hideWe&&we&&!td&&!cols.some(r=>OCC.get(r.id)?.has(n)))continue;
    if(s.slice(0,7)!==lm){lm=s.slice(0,7);h+=`<tr class="mo" data-ym="${lm}"><td colspan="${3+cols.length}"><span>${s.slice(0,4)}년 ${+s.slice(5,7)}월</span></td></tr>`}
    const cls=[we?'we':'',hol?'ho':'',w===6&&!hol?'rsat':'',w===0||hol?'rsun':'',td?'td':'',n<TODAY?'past':'',w===1?'mon':''].filter(Boolean).join(' ');
    const gb=td?(hol?'오늘 · '+esc(hol):'오늘'):(hol?esc(hol):'');
    h+=`<tr class="${cls}" data-n="${n}"><td class="s0"><div class="tx">${s.slice(5).replace('-','.')}</div></td><td class="s1${w===0?' sun':w===6?' sat':''}"><div class="tx">${WK[w]}</div></td><td class="s2"><div class="tx">${gb}</div></td>`;
    cols.forEach((r,i)=>{const t0=isT(r.id)&&!isT(cols[i-1]?.id),o0=isOn(r.id)&&!isOn(cols[i-1]?.id);h+=HIDC.has(r.id)?hcell(r,n,t0,o0):cell(r,n,t0,o0)});
    h+='</tr>';
  }
  colRules();
  flowOff();const g=$('#grid');g.innerHTML=h+'</tbody>';hovTr=null;
  updSticky();
  cacheRows();scrollToN(topN);gw.scrollLeft=sl;markClip();
}
// 강의장 변경 과정에 마우스를 올리면 그 과정만 또렷하게 두고, 강의장이 바뀌는 곳을 점선 화살표로 잇습니다
let FLOW=null;
function flowOff(){if(FLOW==null)return;FLOW=null;const g=$('#grid');g.classList.remove('flowing');g.querySelectorAll('.lk').forEach(t=>t.classList.remove('lk'));const f=$('#flow');if(f)f.innerHTML=''}
function flowOn(id){
  if(FLOW===id)return;flowOff();const r=SCH.get(id);if(!r)return;FLOW=id;
  const g=$('#grid'),gw=$('#gw');g.classList.add('flowing');cellsOf(id).forEach(t=>t.classList.add('lk'));
  let f=$('#flow');if(!f){f=document.createElementNS('http://www.w3.org/2000/svg','svg');f.id='flow';f.setAttribute('aria-hidden','true');gw.appendChild(f)}
  f.setAttribute('width',g.offsetWidth);f.setAttribute('height',g.offsetHeight);
  const col=new Map(curCols.map((x,i)=>[x.id,i+3])),at=(n,rid)=>{const tr=g.querySelector(`tbody tr[data-n="${n}"]`),k=col.get(rid);return tr&&k!=null?tr.children[k]:null};
  const B=gw.getBoundingClientRect(),ox=gw.scrollLeft-B.left-gw.clientLeft,oy=gw.scrollTop-B.top-gw.clientTop,sg=segsOf(r);
  let p='';
  for(let k=1;k<sg.length;k++){
    const A=at(sg[k-1].b,sg[k-1].room),Z=at(sg[k].a,sg[k].room);if(!A||!Z)continue;
    const a=A.getBoundingClientRect(),z=Z.getBoundingClientRect(),x1=a.left+a.width/2+ox,y1=a.bottom+oy-6,x2=z.left+z.width/2+ox,y2=z.top+oy+6,dy=Math.max(26,(y2-y1)/2);
    p+=`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}C${x1.toFixed(1)} ${(y1+dy).toFixed(1)} ${x2.toFixed(1)} ${(y2-dy).toFixed(1)} ${x2.toFixed(1)} ${(y2-1).toFixed(1)}" marker-end="url(#fla)"/><circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="3.5"/>`;
  }
  f.innerHTML=`<defs><marker id="fla" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker></defs>${p}`;
}
function cacheRows(){
  const g=$('#grid'),gw=$('#gw');if(!g.tHead)return;theadH=g.tHead.offsetHeight;
  const rows=g.tBodies[0]?[...g.tBodies[0].querySelectorAll('tr[data-n]')]:[];
  NS=rows.map(r=>+r.dataset.n);TOPS=rows.map(r=>r.offsetTop);
  $('#gpad').style.height=Math.max(0,gw.clientHeight-theadH-40)+'px';
}
function idxOf(n){let lo=0,hi=NS.length-1;while(lo<hi){const m=(lo+hi)>>1;if(NS[m]<n)lo=m+1;else hi=m}return lo}
function scrollToN(n){if(!NS.length)return;const i=idxOf(n);$('#gw').scrollTop=Math.max(0,TOPS[i]-theadH)}
function jumpYM(ym){
  const tr=$(`#grid tr.mo[data-ym="${ym}"]`),gw=$('#gw');
  if(tr){gw.scrollTop=tr.offsetTop-theadH;return}
  const mos=$$('#grid tr.mo');if(!mos.length)return;
  gw.scrollTop=ym<mos[0].dataset.ym?0:mos[mos.length-1].offsetTop-theadH;
}
function onGridScroll(){
  if(!NS.length)return;const line=$('#gw').scrollTop+theadH;
  let lo=0,hi=TOPS.length-1;while(lo<hi){const m=(lo+hi)>>1;if(TOPS[m]+14<line)lo=m+1;else hi=m}
  topN=NS[lo];
  if(allMode()){const ym=toS(topN);if(+$('#vY').value!==+ym.slice(0,4))$('#vY').value=+ym.slice(0,4);if(+$('#vM').value!==+ym.slice(5,7))$('#vM').value=+ym.slice(5,7)}
}
function toToday(){
  topN=TODAY;
  const[a,b]=range();
  if(TODAY<a||TODAY>b){if(allMode()){scrollToN(TODAY);return toast('오늘은 등록된 과정 일정 범위 밖입니다')}S.view.from=todayS.slice(0,7);save();render();return}
  scrollToN(TODAY);
}

/* ---------- courses list ---------- */
// 과정 목록 정렬: 항목별 오름·내림차순, 또는 손잡이로 직접 정한 순서 (이 기기에만 저장)
const ST_RANK={'운영 중':0,'예정':1,'임시 편성':2,'미배정':3,'입력 확인':4,'종료':5};
const roomRank=c=>{if(c.mode==='online')return 9000;if(!c.room)return 9500;const i=S.rooms.findIndex(r=>r.id===c.room);if(i>=0)return i;const t=S.temps.findIndex(r=>r.id===c.room);return t>=0?5000+t:9500};
const byName=(a,b)=>a.name.localeCompare(b.name,'ko',{numeric:true})||(parseInt(a.cohort)||0)-(parseInt(b.cohort)||0);
function sortKey(c,k){const r=SCH.get(c.id);switch(k){case'trainees':return c.trainees??null;case'fee':{const f=feeOf(c,r);return f.ok?f.total:null}case'name':return c.name;case'cohort':{const n=parseInt(c.cohort);return isNaN(n)?null:n}case'daily':return c.daily;case'room':return roomRank(c);case'start':return r?r.start:null;case'end':return r?r.end:null;case'status':return ST_RANK[status(c)[0]]??9}}
function orderCourses(list){
  const {k,d}=S.view.csort,tie=(a,b)=>byStart(a,b)||byName(a,b);
  if(k==='manual'){const pos=new Map(S.view.corder.map((id,i)=>[id,i])),at=new Map(S.courses.map((c,i)=>[c.id,i]));return list.slice().sort((a,b)=>(pos.get(a.id)??1e6+at.get(a.id))-(pos.get(b.id)??1e6+at.get(b.id)))}
  return list.slice().sort((a,b)=>{const x=sortKey(a,k),y=sortKey(b,k);if((x==null)!==(y==null))return x==null?1:-1;
    const v=x==null?0:k==='name'?byName(a,b):x-y;return d*v||tie(a,b)});
}
const sortLabel=()=>{const{k,d}=S.view.csort;return k==='manual'?'직접 정한 순서':`${SORTS[k]} ${d>0?'오름차순':'내림차순'}`};
function setSort(k,d){S.view.csort=k==='manual'?{k,d:1}:{k,d};if(k==='manual'&&!S.view.corder.length)S.view.corder=orderCourses(S.courses).map(c=>c.id);save();renderCourses()}
// 보이는 행의 새 순서를 전체 순서에 끼워 넣습니다(검색·필터로 숨은 과정의 자리는 그대로)
function applyManual(shown){
  const base=orderCourses(S.courses).map(c=>c.id),set=new Set(shown),slots=[];base.forEach((id,i)=>{if(set.has(id))slots.push(i)});
  const out=base.slice();slots.forEach((p,n)=>out[p]=shown[n]);
  const was=S.view.csort.k!=='manual';S.view.corder=out;S.view.csort={k:'manual',d:1};save();renderCourses();
  if(was)toast('직접 정한 순서로 바꿨습니다. 항목 이름 옆 화살표를 누르면 다시 정렬됩니다.');
}
// 목록 감추기: 감춘 항목은 목록 끝 '펼치기'로 다시 볼 수 있습니다
// 감춘 배정 과정은 강의장 현황표에서도 빠집니다 (과정 정보·강의장은 목록에서만 감춤)
const SHOWH={c:false,p:false,r:false};
const hideBtn=(x,what,board)=>`<button type="button" class="btn sm hidetg" data-hide aria-pressed="${!!x.hidden}" title="${x.hidden?(board?'끄면 목록과 강의장 현황표·타임라인에 다시 보입니다':'끄면 목록에 다시 보입니다'):(board?'목록과 강의장 현황표·타임라인에서 숨깁니다':'목록에서 숨깁니다')}" aria-label="${esc(what)} 숨김">숨김</button>`;
const hidRow=(n,key,what,cols)=>n?`<tr class="hidrow"><td colspan="${cols}"><button type="button" class="lnk" data-showhid="${key}" aria-expanded="${SHOWH[key]}">${SHOWH[key]?`숨긴 ${what} 접기 ▴`:`숨긴 ${what} ${n}개 펼치기 ▾`}</button></td></tr>`:'';
function toggleHide(arr,id,name){const x=arr.find(y=>y.id===id);if(!x)return;const on=!x.hidden;
  if(arr===S.courses)return on?commit(()=>{x.hidden=true},`${name(x)} · 숨겼습니다. 강의장 현황표·타임라인에서도 빠집니다 · 목록 끝 ‘펼치기’에서 다시 볼 수 있습니다`):unhideCourse(x);
  commit(()=>{x.hidden=on},on?`${name(x)} · 숨겼습니다. 목록 끝 ‘펼치기’에서 다시 볼 수 있습니다`:`${name(x)} · 목록에 다시 보입니다`)}
// 덮어쓰기로 기존 과정에서 겹친 날을 잘라 내는 계획
// 앞쪽이 겹치면 시작일을 겹침 다음 수업일로, 뒤쪽이 겹치면 그만큼 일찍 끝나게, 가운데가 겹치면 그날들을 휴강으로 돌립니다.
// 어느 경우든 잘라 낸 날의 훈련시간만큼 총 훈련시간을 줄이고, 전부 겹치면 그 과정은 정보 그대로 감춥니다.
function trimPlan(x,ns){
  const r=SCH.get(x.id),D=r?r.days:[],cut=D.filter(d=>ns.has(d.n));
  if(!cut.length)return{x,keep:true};
  if(cut.length===D.length)return{x,hide:true,cut};
  let i=0;while(i<D.length&&ns.has(D[i].n))i++;let j=D.length-1;while(j>=0&&ns.has(D[j].n))j--;
  const hrs=a=>a.reduce((t,d)=>t+d.h,0),cs=new Set(cut.map(d=>toS(d.n))),want=D.filter(d=>!ns.has(d.n)).map(d=>d.n).join();
  const make=moveStart=>{
    const y=JSON.parse(JSON.stringify(x));
    y.ovs=y.ovs.filter(o=>!cs.has(o.d));y.offs=y.offs.filter(o=>!cs.has(o.d));
    if(moveStart&&i>0)y.start=toS(D[i].n);
    for(const d of (moveStart?D.slice(i,j+1):D.slice(0,j+1)))if(ns.has(d.n)&&isWork(d.n))y.offs.push({d:toS(d.n),m:'덮어쓰기로 제외'});
    y.offs.sort((p,q)=>p.d<q.d?-1:1);y.total=Math.round((+x.total-hrs(cut))*100)/100;
    let r2=calc(y);if(!r2||r2.days.map(d=>d.n).join()!==want)return null;
    // 새 기간 밖으로 밀려난 휴강·특정일은 정리합니다
    const inR=o=>{const k=toN(o.d);return k>=r2.start&&k<=r2.end};y.offs=y.offs.filter(inR);y.ovs=y.ovs.filter(inR);
    r2=calc(y);return r2&&r2.days.map(d=>d.n).join()===want?{y,r2}:null;
  };
  const m=make(true)||make(false);
  return m?{x,y:m.y,r0:r,r2:m.r2,cut,h:hrs(cut)}:{x,hide:true,cut,why:'일정을 나눌 수 없어 감춥니다'};
}
// 감춘 과정 다시 보이기: 감춘 사이 그 강의장·날짜에 다른 대면 과정이 들어왔으면 어떻게 할지 묻습니다
async function unhideCourse(c){
  const r=SCH.get(c.id),cl=r&&c.mode!=='online'&&c.room&&!isT(c.room)?clash(c.room,r,c.id):[];
  const show=(extra,tail='')=>commit(()=>{const t=S.courses.find(x=>x.id===c.id);if(t)t.hidden=false;extra?.()},`${lab(c)} · 다시 보입니다 (과정 관리·현황표)${tail}`);
  if(!cl.length)return show();
  const ids=[...new Set(cl.flatMap(x=>x.cs.map(y=>y.id)))],cs=ids.map(id=>S.courses.find(x=>x.id===id)).filter(Boolean);
  const per=x=>{const rr=SCH.get(x.id);return rr?` (${md(rr.start)}~${md(rr.end)})`:''},ns=[...new Set(cl.map(x=>x.n))].sort((a,b)=>a-b);
  const plans=cs.map(x=>trimPlan(x,new Set(cl.filter(k=>k.cs.some(y=>y.id===x.id)).map(k=>k.n))));
  const pl=p=>p.hide?`${esc(lab(p.x))}: 전체 기간이 겹쳐 <b>숨김</b>으로 돌립니다${p.why?` (${esc(p.why)})`:''}`
    :`${esc(lab(p.x))}: ${md(p.r0.start)}~${md(p.r0.end)} → <b>${md(p.r2.start)}~${md(p.r2.end)}</b> (겹친 ${p.cut.length}일 · ${fh(p.h)}시간 줄임)`;
  const v=await ask('다시 보이게 할 자리에 다른 과정이 있습니다',
    `<p class="warn">숨겨 둔 사이 <b>‘${esc(lab(c))}’</b>의 원래 자리(${esc(placeOf(c))} ${esc(ymdw(toS(r.start)))}~${md(r.end)})에 다른 과정이 배정되어 ${ns.length}일(${esc(nsText(ns))}) 겹칩니다.</p>
    <ul>${cs.map(x=>`<li>${esc(lab(x))}${per(x)}</li>`).join('')}</ul>
    <p><b>겹치는 과정 숨기기</b>: 위 과정 ${cs.length}개를 숨기고 ‘${esc(lab(c))}’를 다시 보이게 합니다. 숨긴 과정은 과정 관리 목록 끝 ‘펼치기’에서 다시 꺼낼 수 있습니다.</p>
    <p><b>덮어쓰기</b>: ‘${esc(lab(c))}’를 다시 보이게 하고, 기존 과정은 겹친 기간만큼 교육기간을 줄여 저장합니다.</p><ul>${plans.map(p=>`<li>${pl(p)}</li>`).join('')}</ul>
    <p class="muted">취소하면 ‘${esc(lab(c))}’는 숨긴 채로 둡니다. 어느 쪽이든 되돌리기로 원래대로 돌릴 수 있습니다.</p>`,
    [{t:'취소',v:null},{t:'덮어쓰기',v:'over',d:1},{t:'겹치는 과정 숨기기',v:'hide',p:1}]);
  if(v==='hide')return show(()=>{for(const x of S.courses)if(ids.includes(x.id))x.hidden=true},` · 겹친 ${cs.length}개 과정 숨김`);
  if(v==='over'){
    const nh=plans.filter(p=>p.hide).length,nt=plans.filter(p=>p.y).length;
    return show(()=>{for(const p of plans){const t=S.courses.find(x=>x.id===p.x.id);if(!t)continue;
      if(p.hide)t.hidden=true;else if(p.y){t.start=p.y.start;t.total=p.y.total;t.cut=Math.round(((+t.cut||0)+p.h)*100)/100;t.offs=p.y.offs;t.ovs=p.y.ovs;fitStaff(t)}}},
      `${nt?` · ${nt}개 과정 기간 줄임`:''}${nh?` · ${nh}개 과정 숨김`:''}`);
  }
}
// 손잡이로 순서 바꾸기 (과정 관리·과정 정보 공통)
const DRAG={};
function setupDrag(key,tbSel,paneSel,attr,apply,rerender){
  const tb=$(tbSel),vis=()=>[...tb.rows].filter(r=>r.dataset[attr]&&!r.classList.contains('hid')),ids=()=>vis().map(r=>r.dataset[attr]);
  const place=(d,y)=>{const rows=vis().filter(r=>r!==d.tr);for(const r of rows){const b=r.getBoundingClientRect();if(y<b.top+b.height/2){if(r.previousElementSibling!==d.tr)tb.insertBefore(d.tr,r);return}}const last=rows[rows.length-1];if(last&&last.nextElementSibling!==d.tr)last.after(d.tr)};
  tb.addEventListener('keydown',e=>{const h=e.target.closest('.hdl');if(!h||!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();
    const list=ids(),id=h.closest('tr').dataset[attr],i=list.indexOf(id),j=i+(e.key==='ArrowUp'?-1:1);if(i<0||j<0||j>=list.length)return;
    list.splice(i,1);list.splice(j,0,id);apply(list);tb.querySelector(`tr[data-${attr}="${id}"] .hdl`)?.focus()});
  tb.addEventListener('pointerdown',e=>{const h=e.target.closest('.hdl');if(!h||e.button>0)return;e.preventDefault();
    const tr=h.closest('tr');try{h.setPointerCapture(e.pointerId)}catch(x){}
    const d=DRAG[key]={tr,before:ids().join(),y:e.clientY,vy:0,dirty:false};tr.classList.add('drg');document.body.classList.add('dragging');
    const pane=$(paneSel),tick=()=>{if(DRAG[key]!==d)return;if(d.vy){pane.scrollTop+=d.vy;place(d,d.y)}requestAnimationFrame(tick)};requestAnimationFrame(tick)});
  tb.addEventListener('pointermove',e=>{const d=DRAG[key];if(!d)return;d.y=e.clientY;place(d,e.clientY);const pr=$(paneSel).getBoundingClientRect();d.vy=e.clientY<pr.top+48?-10:e.clientY>pr.bottom-48?10:0});
  const end=()=>{const d=DRAG[key];if(!d)return;DRAG[key]=null;d.tr.classList.remove('drg');document.body.classList.remove('dragging');const now=ids();if(now.join()!==d.before)apply(now);else if(d.dirty)rerender()};
  tb.addEventListener('pointerup',end);tb.addEventListener('pointercancel',end);
}
function courseRows(){const q=$('#cq').value.trim().toLowerCase(),f=$('#cf').value,bz=$('#cbz').value;
  return orderCourses(S.courses).map(c=>({c,r:SCH.get(c.id),s:status(c),p:progOf(c)})).filter(({c,s,p})=>(!q||(c.name+' '+c.short+' '+c.cohort+' '+c.memo+' '+(p?p.code+' '+p.biz:'')).toLowerCase().includes(q))&&(!bz||(p?p.biz:'')===bz)&&(f==='all'||(f==='run'&&s[0]==='운영 중')||(f==='real'&&c.mode!=='online'&&c.room&&!isT(c.room))||(f==='temp'&&c.mode!=='online'&&isT(c.room))||(f==='none'&&c.mode!=='online'&&!c.room)||(f==='online'&&c.mode==='online')||(f==='mix'&&kindOf(c)[0]==='병행')))}
function renderCourses(){
  if(DRAG.c){DRAG.c.dirty=true;return}
  const q=$('#cq').value.trim().toLowerCase(),f=$('#cf').value,cs=S.view.csort;
  bizOpts('#cbz');const bz=$('#cbz').value;
  const all=courseRows(),rows=all.filter(o=>!o.c.hidden),hrows=all.filter(o=>o.c.hidden);
  const th=(k,t,cl='')=>{const on=cs.k===k,dir=on?(cs.d>0?'up':'dn'):'';return `<th${cl?` class="${cl}"`:''}${on?` aria-sort="${cs.d>0?'ascending':'descending'}"`:''}><button type="button" class="sh ${dir}" data-sk="${k}" title="${t} ${on&&cs.d>0?'내림차순':'오름차순'}으로 정렬">${t}<span class="ar" aria-hidden="true"></span></button></th>`};
  $('#cth').innerHTML=`<tr><th aria-label="순서"></th>${th('name','과정명')}${th('cohort','회차')}<th>방식</th>${th('trainees','수강생','num')}${th('daily','1일','num')}${th('room','강의장')}${th('start','시작일')}${th('end','종료일')}<th class="num">훈련일</th><th>예외</th>${th('status','상태')}${th('fee','훈련비','num')}<th></th></tr>`;
  const ctr=({c,r,s,p})=>`<tr data-c="${c.id}"${c.hidden?' class="hid"':''}><td class="hd">${c.hidden?'':`<button type="button" class="hdl" aria-label="순서 옮기기: ${esc(c.name)} (위·아래 화살표 키)" title="끌어서 순서 바꾸기"><i></i></button>`}</td><td><div><b><span class="cd" style="--c:${c.color}"></span>${esc(c.name)}</b>${c.ex?'<span class="exm">예시</span>':''}${p?'':'<span class="exm">과정 정보 없음</span>'}<small>${p?`<span class="biz">${esc(p.biz)}</span>`:''}${esc(c.short)}${p?` · ${fh(p.total)}시간`:''}${+c.cut>0?` <span class="cutm" title="덮어쓰기로 줄인 회차: 이 회차는 ${fh(c.total)}시간">${fh(c.cut)}시간 줄임</span>`:''}</small>${(l=>l.length?`<small class="stl" title="강사·멘토 투입 합계">${sumText(l)}</small>`:'')(r?staffSum(c,r):[])}</div></td><td>${esc(c.cohort)}</td><td><span class="pill ${kindOf(c)[1]}">${kindOf(c)[0]}</span></td><td class="num">${c.trainees!=null?c.trainees+'명':'—'}</td><td class="num">${fh(c.daily)}</td><td>${(g=>g.length>1?`${esc(rname(g[0].room))}<small class="mvn" title="${esc(moveText(c,r))}">변경 ${g.length-1}회</small>`:esc(placeOf(c)))(c.mode==='online'?[]:segsOf(r))}</td><td class="nw">${r?dot(toS(r.start)):'—'}</td><td class="nw">${r?dot(toS(r.end)):'—'}</td><td class="num">${r?r.days.length+'일':'—'}</td><td class="exc">${c.offs.length||c.ovs.length||c.mvs.length?`휴강 ${c.offs.length}<br>특정일 ${c.ovs.length}${c.mvs.length?`<br>변경 ${c.mvs.length}`:''}`:'—'}</td><td><span class="pill ${s[1]}">${s[0]}</span></td><td class="num">${(f=>f.ok?`<button type="button" class="lnk" data-fee>${wonT(f.total)}</button><small>${f.biz} · ${f.simple?'총액':f.rows.length+'회 지급'}</small>`:`<span class="muted">${f.na?'—':esc(f.note)}</span>`)(feeOf(c,r))}</td><td class="act"><button class="btn sm" data-ed>편집</button><button class="btn sm" data-dup>복제</button>${hideBtn(c,lab(c),true)}<button class="btn sm dng" data-del>삭제</button></td></tr>`;
  $('#ctb').innerHTML=(rows.length?rows.map(ctr).join(''):`<tr><td colspan="14" class="emp">${S.courses.length?'조건에 맞는 과정이 없습니다.':S.programs.length?'배정된 과정이 없습니다. ‘과정 배정’으로 시작하세요.':'먼저 ‘과정 정보’에서 과정을 등록한 뒤 ‘과정 배정’을 누르세요.'}</td></tr>`)+hidRow(hrows.length,'c','과정',14)+(SHOWH.c?hrows.map(ctr).join(''):'');
  $('#ccount').textContent=`${rows.length}개 / 전체 ${S.courses.length}개${hrows.length?` · 숨김 ${hrows.length}개`:''} · ${sortLabel()}`;
  $('#cMan').setAttribute('aria-pressed',String(cs.k==='manual'));
  $('#csel').innerHTML='<option value="manual">직접 정한 순서</option>'+Object.entries(SORTS).map(([k,t])=>`<option value="${k}:1">${t} ▲</option><option value="${k}:-1">${t} ▼</option>`).join('');
  $('#csel').value=cs.k==='manual'?'manual':cs.k+':'+cs.d;
}

/* ---------- 표 복사 (엑셀에 붙여넣기) ---------- */
const ICOPY='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
const isoD=/^\d{4}-\d{2}-\d{2}$/;
// 표를 엑셀용으로 복사: HTML 표(칸 구조 유지)와 탭으로 나눈 글자를 함께 넣습니다
async function copyAOA(rows,what){
  const v=x=>x==null?'':x,tsv=rows.map(r=>r.map(x=>String(v(x)).replace(/[\t\r\n]+/g,' ')).join('\t')).join('\n');
  const cell=x=>typeof x==='number'?`<td>${x}</td>`:`<td${v(x)!==''&&!isoD.test(String(x))?' class="t"':''}>${esc(String(v(x)))}</td>`;
  const html=`<html><head><meta charset="utf-8"><style>.t{mso-number-format:"\\@"}</style></head><body><table border="1">${rows.map(r=>`<tr>${r.map(cell).join('')}</tr>`).join('')}</table></body></html>`;
  try{if(window.ClipboardItem&&navigator.clipboard?.write){await navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([html],{type:'text/html'}),'text/plain':new Blob([tsv],{type:'text/plain'})})]);return toast(`${what} 복사했습니다 · 엑셀에 붙여넣으세요`)}}catch(e){}
  copyText(tsv,what);
}
function coursesAOA(){return[['사업명','과정명','현황표용','회차','방식','수강생','1일 훈련시간','훈련시간','강의장','시작일','종료일','훈련일','휴강일','특정일','상태','단가(원)','훈련비(원)','지급'],
  ...courseRows().filter(o=>SHOWH.c||!o.c.hidden).map(({c,r,s,p})=>{const f=feeOf(c,r);return[p?.biz||'',c.name,c.short,c.cohort,kindOf(c)[0],c.trainees??'',c.daily,c.total,placeLong(c),r?toS(r.start):(c.start||''),r?toS(r.end):'',r?r.days.length:'',c.offs.length,c.ovs.length,s[0],p?.price??'',f.ok?f.total:'',f.ok?(f.simple?'총액':f.rows.length+'회'):f.note]})]}
function programsAOA(){return[['사업명','과정명','현황표용','훈련시간','단가(원)','배정 수'],...programRows().filter(x=>SHOWH.p||!x.hidden).map(x=>[x.biz,x.name,x.short||x.name,x.total,x.price??'',runsOf(x.id).length])]}
function roomsAOA(){return[['구분','순서','시설 이름','정원','면적(㎡)','호실','사용 현황'],...['room','meet'].flatMap(k=>facArr(k).filter(r=>SHOWH.r||!r.hidden).map((r,i)=>[KIND[k],i+1,r.name,r.cap===''?'':+r.cap,r.area===''?'':+r.area,r.ho,facUseText(r.id,k)]))]}
function holidaysAOA(){return[['날짜','요일','이름'],...S.holidays.filter(h=>h.d.startsWith(hy)).sort((a,b)=>a.d<b.d?-1:1).map(h=>[h.d,WK[dow(toN(h.d))],h.n])]}
function draftAOA(){const cs=cands().sort(byStart);return[['편성 과정','임시 강의장','시작일','종료일','훈련일',...S.rooms.map(r=>r.name)],...cs.map(c=>{const r=SCH.get(c.id);
  return[lab(c),rname(c.room),r?toS(r.start):'',r?toS(r.end):'',r?r.days.length:'',...S.rooms.map(rm=>{if(!r)return'';const cl=clash(rm.id,r,c.id);if(!cl.length)return'가능';const f=fit(c,rm.id);return`${cl.length}일 겹침${f!=null?` (${md(f)} 시작이면 가능)`:''}`})]})]}

/* ---------- 훈련비 ---------- */
// 사업별 지급 규칙으로 배정마다 훈련비를 계산합니다. 금액은 원 미만 버림
const FEE_BIZ=['KDT','KND','KDC','일경험','기타'];
const ymdOf=n=>{const d=new Date(n*DAY);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
const dayN=(y,m,d)=>Math.round(Date.UTC(y,m-1,d)/DAY);
const mdays=(y,m)=>new Date(Date.UTC(y,m,0)).getUTCDate();
const addMo=(y,m,k)=>{const t=y*12+(m-1)+k;return[Math.floor(t/12),t%12+1]};
const ymTxt=([y,m])=>`${y}.${String(m).padStart(2,'0')}`;
const wonT=n=>Number(n).toLocaleString('ko-KR')+'원';
// 만 1개월: 시작일의 k개월 뒤 같은 날의 전날까지 (그 달에 같은 날이 없으면 그 달 말일까지)
function unitEnd(s,k){const[y,m,d]=ymdOf(s),[ty,tm]=addMo(y,m,k);return d<=mdays(ty,tm)?dayN(ty,tm,d)-1:dayN(ty,tm,mdays(ty,tm))}
// 단위기간: 시작일부터 만 1개월씩. 기간마다 수업일·수업시간(특정일 시간 반영)과 지급 예정월(시작일이 14일 이전이면 단위기간 종료월, 15일 이후면 그 익월)
function unitRows(r){const sd=ymdOf(r.start)[2],rows=[];
  for(let k=1,a=r.start;a<=r.end&&k<400;k++){const ne=unitEnd(r.start,k),e=Math.min(ne,r.end),ds=r.days.filter(d=>d.n>=a&&d.n<=e),h=ds.reduce((x,d)=>x+d.h,0),[py,pm]=ymdOf(e);
    rows.push({label:`${k}단위기간`,from:a,to:e,days:ds.length,h,pay:addMo(py,pm,sd<=14?0:1)});a=ne+1}
  return rows}
function feeOf(c,r){
  const p=c&&c.pid?S.programs.find(x=>x.id===c.pid):null;if(r===undefined)r=SCH.get(c.id);
  if(!p)return{ok:false,note:'과정 정보 없음'};
  if(!FEE_BIZ.includes(p.biz))return{ok:false,na:true,biz:p.biz,price:p.price,note:`${p.biz} 사업은 계산식이 없습니다`};
  const base={biz:p.biz,price:p.price,n:c.trainees};
  if(p.price==null)return{...base,ok:false,note:'단가 미정'};
  if(!(c.trainees>0))return{...base,ok:false,note:'수강생 미입력'};
  // 일경험: 단가 × 수강생, 기타: 단가 × 수강생 × 훈련시간. 총 훈련비만 계산합니다
  if(p.biz==='일경험'||p.biz==='기타'){const h=p.biz==='기타'?p.total:null,total=Math.floor(p.price*c.trainees*(h??1)+1e-6);return{...base,ok:true,simple:true,h,hours:h,total,rows:[{label:'총액',amount:total}]}}
  if(!r)return{...base,ok:false,note:'일정 미정'};
  // 원 단위까지 계산하고 소수점 아래만 버립니다
  const amt=h=>Math.floor(h*p.price*c.trainees+1e-6),[sy,sm,sd]=ymdOf(r.start),[ey,em]=ymdOf(r.end),rows=[];
  if(p.biz==='KDT'){
    // 단위기간마다 그 기간의 수업시간(특정일 시간 반영) × 단가 × 수강생. 시작일이 14일 이전이면 단위기간 종료월, 15일 이후면 그 익월 지급
    for(const u of unitRows(r))rows.push({...u,amount:amt(u.h)});
  }else if(p.biz==='KND'){
    // 총 훈련비의 50%(선지급): 개강일이 15일 이전이면 개강월 익익월(16일 이후는 한 달 뒤로 가정), 나머지 50%: 종료월 익월
    const all=amt(r.total),a1=Math.floor(all*0.5);
    rows.push({label:'1차 50%',from:r.start,to:r.end,days:r.days.length,h:r.total,amount:a1,pay:addMo(sy,sm,sd<=15?2:3)});
    rows.push({label:'2차 50%',from:r.start,to:r.end,days:r.days.length,h:r.total,amount:all-a1,pay:addMo(ey,em,1)});
  }else rows.push({label:'전액',from:r.start,to:r.end,days:r.days.length,h:r.total,amount:amt(r.total),pay:addMo(ey,em,1)});
  return{...base,ok:true,rows,total:rows.reduce((x,y)=>x+y.amount,0),hours:r.total,sd};
}
function feeRule(f){
  if(f.biz==='KDT')return`단위기간(시작일부터 만 1개월)마다 그 기간의 수업시간 × 단가 × 수강생으로 계산합니다. 시작일이 ${f.sd}일이라 ${f.sd<=14?'단위기간이 끝나는 달':'단위기간이 끝나는 달의 다음 달'}에 지급됩니다`;
  if(f.biz==='KND')return`총 훈련비(훈련시간 × 단가 × 수강생)의 50%는 ${f.sd<=15?'개강월의 익익월':'개강월의 3개월 뒤(16일 이후 개강, 가정)'}에 선지급되고, 나머지 50%는 종료월의 익월에 지급됩니다`;
  if(f.biz==='일경험')return'단가 × 수강생으로 총 훈련비만 계산합니다';
  if(f.biz==='기타')return'단가 × 수강생 × 훈련시간으로 총 훈련비만 계산합니다';
  return'훈련시간 × 단가 × 수강생을 종료월의 익월에 지급합니다';
}
function feeHTML(f,compact,cid){
  const cp=cid?`<button type="button" class="btn ic cpy" data-fcopy="${cid}" title="훈련비 내역 복사 · 엑셀에 붙여넣기" aria-label="훈련비 내역 복사 (엑셀에 붙여넣기)">${ICOPY}</button>`:'';
  const per=x=>compact?`${toS(x.from).slice(2).replace(/-/g,'.')} ~ ${toS(x.to).slice(2).replace(/-/g,'.')}`:`${dot(toS(x.from))} ~ ${dot(toS(x.to))}`;
  if(!f.ok)return`<p class="muted" style="margin:0">${esc(f.note)}${f.na&&f.price!=null?` · 단가 ${won(f.price)}는 저장만 해 둡니다`:''}</p>`;
  if(f.simple)return`<div class="fhd"><p class="fsum"><b>${wonT(f.total)}</b> · ${f.biz} 총 훈련비</p>${cp}</div><p style="margin:0">단가 ${won(f.price)} × 수강생 ${f.n}명${f.h!=null?` × 훈련시간 ${fh(f.h)}시간`:''} = <b>${wonT(f.total)}</b></p><p class="hint">${feeRule(f)}. 원 미만은 버립니다.</p>`;
  return`<div class="fhd"><p class="fsum"><b>${wonT(f.total)}</b> · ${f.biz} · 단가 ${won(f.price)} × 수강생 ${f.n}명 × ${fh(f.hours)}시간</p>${cp}</div>
  <div class="scroll"><table class="tb feet${compact?' stk':''}"><thead><tr><th>구분</th><th>기간</th>${compact?'':'<th class="num">훈련일</th>'}<th class="num">시간</th><th class="num">금액</th><th>지급 예정</th></tr></thead><tbody>${f.rows.map(x=>`<tr><td class="nw">${x.label}</td><td class="nw upd">${per(x)}</td>${compact?'':`<td class="num">${x.days}일</td>`}<td class="num" data-l="시간">${fh(x.h)}</td><td class="num" data-l="금액">${wonT(x.amount)}</td><td class="nw" data-l="지급">${ymTxt(x.pay)}</td></tr>`).join('')}<tr class="ft"><td colspan="${compact?2:3}"><b>합계</b></td>${f.biz==='KDT'?`<td class="num" data-l="시간"><b>${fh(f.hours)}</b></td>`:'<td class="num"></td>'}<td class="num" data-l="금액"><b>${wonT(f.total)}</b></td><td></td></tr></tbody></table></div>
  <p class="hint">${feeRule(f)}. 원 미만은 버립니다.</p>`;
}
function unitHTML(biz,r,f){
  if(!r)return'<p class="muted" style="margin:0">일정 미정</p>';
  const kdt=biz==='KDT',money=kdt&&f.ok,rows=money?f.rows:unitRows(r),sd=ymdOf(r.start)[2],
    per=x=>`<span>${toS(x.from).slice(2).replace(/-/g,'.')} ~</span> <span>${toS(x.to).slice(2).replace(/-/g,'.')}</span>`,
    tD=rows.reduce((a,x)=>a+x.days,0),tH=rows.reduce((a,x)=>a+x.h,0);
  const top=kdt?(money?`<div class="fhd"><p class="fsum"><b>${wonT(f.total)}</b> · KDT · 단가 ${won(f.price)} × 수강생 ${f.n}명 × ${fh(f.hours)}시간</p></div>`:`<p class="muted" style="margin:0 0 6px">${esc(f.note||'')} · 단가와 수강생을 넣으면 금액이 계산됩니다</p>`)
    :`<p class="fsum">단위기간 <b>${rows.length}</b>개 · ${fh(tH)}시간 · ${tD}일</p>`;
  const rule=kdt?(money?feeRule(f)+'. 원 미만은 버립니다.':`단위기간(시작일부터 만 1개월)마다 그 기간의 수업시간으로 계산합니다. 시작일이 ${sd}일이라 ${sd<=14?'단위기간이 끝나는 달':'단위기간이 끝나는 달의 다음 달'}에 지급됩니다.`)
    :`단위기간은 시작일부터 만 1개월입니다. 지급 예정은 시작일이 ${sd}일이라 ${sd<=14?'단위기간이 끝나는 달':'단위기간이 끝나는 달의 다음 달'}입니다(KDT와 같은 기준). 금액은 아래 훈련비에서 확인하세요.`;
  return`${top}<div class="scroll"><table class="tb feet unit stk"><thead><tr><th>구분</th><th>기간</th><th class="num">시간</th><th class="num">일</th>${kdt?'<th class="num">금액</th>':''}<th>지급 예정</th></tr></thead><tbody>${rows.map(x=>`<tr><td class="nw">${x.label}</td><td class="upd">${per(x)}</td><td class="num" data-l="시간">${fh(x.h)}</td><td class="num" data-l="일">${x.days}일</td>${kdt?`<td class="num" data-l="금액">${money?wonT(x.amount):'—'}</td>`:''}<td class="nw" data-l="지급">${ymTxt(x.pay)}</td></tr>`).join('')}<tr class="ft"><td colspan="2"><b>합계</b></td><td class="num" data-l="시간"><b>${fh(tH)}</b></td><td class="num" data-l="일"><b>${tD}일</b></td>${kdt?(money?`<td class="num" data-l="금액"><b>${wonT(f.total)}</b></td>`:'<td></td>'):''}<td></td></tr></tbody></table></div>
  <p class="hint">${rule}</p>`;
}
function showFee(c){const f=feeOf(c);ask(`훈련비 · ${lab(c)}`,feeHTML(f,false,f.ok?c.id:''),[{t:'닫기',v:null,p:1}])}
function feeAOA(c){const f=feeOf(c),head=[lab(c),f.biz||''];
  if(!f.ok)return[head,[f.note]];
  if(f.simple)return[head,['구분','단가(원)','수강생','훈련시간','금액(원)'],['총액',f.price,f.n,f.h??'',f.total]];
  return[head,['구분','기간 시작','기간 끝','훈련일','시간','금액(원)','지급 예정월'],...f.rows.map(x=>[x.label,toS(x.from),toS(x.to),x.days,x.h,x.amount,ymTxt(x.pay)]),['합계','','','',f.biz==='KDT'?f.hours:'',f.total,'']]}

/* ---------- 과정 정보 ---------- */
function bizOpts(sel){const el=$(sel),v=el.value,all=[...new Set([...BIZ,...S.programs.map(x=>x.biz)])];el.innerHTML='<option value="">전체 사업</option>'+all.map(b=>`<option value="${esc(b)}">${esc(b)}</option>`).join('');el.value=all.includes(v)?v:''}
const runsOf=pid=>S.courses.filter(c=>c.pid===pid);
function programRows(){const q=$('#pq').value.trim().toLowerCase(),bz=$('#pbf').value;
  return orderPrograms(S.programs.filter(x=>(!bz||x.biz===bz)&&(!q||(x.name+' '+x.short+' '+x.biz).toLowerCase().includes(q))))}
function orderPrograms(list){const ps=S.view.psort;
  if(ps.k==='manual'){const pos=new Map(S.view.porder.map((id,i)=>[id,i]));return list.slice().sort((a,b)=>(pos.get(a.id)??1e6)-(pos.get(b.id)??1e6)||a.code.localeCompare(b.code,'ko',{numeric:true}))}
  const key=(x,k)=>k==='runs'?runsOf(x.id).length:k==='biz'?BIZ.indexOf(x.biz)<0?99:BIZ.indexOf(x.biz):x[k];
  return list.slice().sort((a,b)=>{const x=key(a,ps.k),y=key(b,ps.k);if((x==null)!==(y==null))return x==null?1:-1;
    const v=x==null?0:typeof x==='string'?x.localeCompare(y,'ko',{numeric:true}):x-y;return ps.d*v||a.code.localeCompare(b.code,'ko',{numeric:true})})}
const psortLabel=()=>{const{k,d}=S.view.psort;return k==='manual'?'직접 정한 순서':`${PSORTS[k]} ${d>0?'오름차순':'내림차순'}`};
function setPSort(k,d){S.view.psort=k==='manual'?{k,d:1}:{k,d};if(k==='manual'&&!S.view.porder.length)S.view.porder=orderPrograms(S.programs).map(x=>x.id);save();renderPrograms()}
function applyPManual(shown){
  const base=orderPrograms(S.programs).map(x=>x.id),set=new Set(shown),slots=[];base.forEach((id,i)=>{if(set.has(id))slots.push(i)});
  const out=base.slice();slots.forEach((q,n)=>out[q]=shown[n]);
  const was=S.view.psort.k!=='manual';S.view.porder=out;S.view.psort={k:'manual',d:1};save();renderPrograms();
  if(was)toast('직접 정한 순서로 바꿨습니다. 항목 이름 옆 화살표를 누르면 다시 정렬됩니다.');
}
function renderPrograms(){
  if(DRAG.p){DRAG.p.dirty=true;return}
  bizOpts('#pbf');const q=$('#pq').value.trim().toLowerCase(),bz=$('#pbf').value,ps=S.view.psort;
  const key=(x,k)=>k==='runs'?runsOf(x.id).length:k==='biz'?BIZ.indexOf(x.biz)<0?99:BIZ.indexOf(x.biz):x[k];
  const all=programRows(),rows=all.filter(x=>!x.hidden),hrows=all.filter(x=>x.hidden);
  const th=(k,t,cl='')=>{const on=ps.k===k;return `<th${cl?` class="${cl}"`:''}${on?` aria-sort="${ps.d>0?'ascending':'descending'}"`:''}><button type="button" class="sh ${on?(ps.d>0?'up':'dn'):''}" data-pk="${k}">${t}<span class="ar" aria-hidden="true"></span></button></th>`};
  $('#pth').innerHTML=`<tr><th aria-label="순서"></th>${th('biz','사업명')}${th('name','과정명')}${th('total','훈련시간','num')}${th('price','단가','num')}${th('runs','배정','num')}<th></th></tr>`;
  const ptr=x=>{const n=runsOf(x.id).length;return `<tr data-p="${x.id}"${x.hidden?' class="hid"':''}><td class="hd">${x.hidden?'':`<button type="button" class="hdl" aria-label="순서 옮기기: ${esc(x.name)} (위·아래 화살표 키)" title="끌어서 순서 바꾸기"><i></i></button>`}</td><td><span class="biz">${esc(x.biz)}</span></td><td><div><b>${esc(x.name)}</b>${x.ex?'<span class="exm">예시</span>':''}<small>현황표용 ${esc(x.short||x.name)}</small>${kjText(x)?`<small class="kjl" title="KDT 훈련직종: 구분 · 산업분야 · 국기직종">${esc(kjText(x))}</small>`:''}</div></td><td class="num">${fh(x.total)}</td><td class="num">${won(x.price)}${x.price!=null&&!PRICES.includes(x.price)?'<small>직접 입력</small>':''}</td><td class="num">${n?n+'개':'—'}</td><td class="act"><button class="btn sm" data-padd>배정 추가</button><button class="btn sm" data-ped>수정</button>${hideBtn(x,x.name)}<button class="btn sm dng" data-pdel>삭제</button></td></tr>`};
  $('#ptb').innerHTML=(rows.length?rows.map(ptr).join(''):`<tr><td colspan="7" class="emp">${S.programs.length?'조건에 맞는 과정 정보가 없습니다.':'등록된 과정 정보가 없습니다. ‘과정 정보 추가’로 시작하세요.'}</td></tr>`)+hidRow(hrows.length,'p','과정 정보',7)+(SHOWH.p?hrows.map(ptr).join(''):'');
  $('#pMan').setAttribute('aria-pressed',String(ps.k==='manual'));
  $('#pcount').textContent=`${rows.length}개 / 전체 ${S.programs.length}개${hrows.length?` · 숨김 ${hrows.length}개`:''} · ${psortLabel()}`;
}
let PE=null,PDONE=null;
// KDT 훈련직종: 2026년도 K-디지털 트레이닝 심사평가 계획 공고 붙임4
// 'K-디지털 트레이닝 훈련직종(전략산업 분야) 연계표' — 구분 3 · 전략산업 분야(신기술 분야) 21 · 舊 국가기간전략산업직종 33
const KJOB=[
  ['디지털',[['인공지능',['AI활용 소프트웨어 개발 및 응용']],['클라우드',['클라우드 운영관리','정보시스템구축(개발,운영)']],['사물인터넷',['사물인터넷(홈·산업IOT)','스마트의류','스마트팜 구축']],
    ['메타버스',['VR/AR콘텐츠 개발','증강현실']],['5G·6G',['사물인터넷(홈·산업IOT)','네트워크 운영관리']],['일반 S/W',['스마트웹&콘텐츠 개발','디지털컨버전스']],
    ['블록체인',['핀테크','정보시스템구축(개발,운영)']],['빅데이터',['빅데이터 분석 및 UI전문가','빅데이터 전문가']],['사이버보안',['정보시스템구축(개발,운영)','클라우드 운영관리']]]],
  ['첨단제조',[['이차전지',['이차전지 생산 및 품질관리']],['디스플레이',['LED응용','디스플레이 생산 및 품질관리']],['3D프린팅',['3D프린터 운용']],['첨단소재',['신소재 개발 및 제조','친환경·고기능 도료 코팅']],
    ['반도체',['반도체 장비 설비']],['나노',['신소재 개발 및 제조']],['로봇',['로봇시스템 인터그레이터','산업응용로봇제어','스마트팩토리 설계·운영']],['드론',['드론제어']]]],
  ['미래유망',[['바이오헬스',['바이오 의약품 생산 및 품질관리','전자응용기기(개발,생산)']],['에코업',['녹색순환자원관리','제품SW구축(에너지관리)','기후변화대응관리','환경보건관리','스마트물관리','토양·지하수관리']],
    ['신재생 에너지',['녹색순환자원관리','제품SW구축(에너지관리)']],['수소',['녹색순환자원관리','제품SW구축(에너지관리)']]]],
];
// 산업분야 번호(1~21)는 공고 표의 순서 그대로
const KFIELDS=(()=>{let i=0;return KJOB.flatMap(([g,fs])=>fs.map(([f,js])=>({g,f,js,no:++i})))})();
const kField=f=>KFIELDS.find(x=>x.f===f);
const kjOk=(g,f,j)=>{const x=kField(f);return!!x&&x.g===g&&x.js.includes(j)};
// 과정 정보 창의 세 칸(구분 → 산업분야 → 국기직종)을 서로 맞춰 채웁니다
function fillKjob(g,f,j){
  const G=$('#p-kg'),F=$('#p-kf'),J=$('#p-kj');if(!G)return;
  const xf=kField(f);if(xf)g=xf.g;
  G.innerHTML='<option value="">선택</option>'+KJOB.map(([k])=>`<option value="${esc(k)}">${esc(k)}</option>`).join('')+(g&&!KJOB.some(([k])=>k===g)?`<option value="${esc(g)}">${esc(g)} (연계표에 없음)</option>`:'');G.value=g||'';
  const fs=KFIELDS.filter(x=>!g||x.g===g),grp=!g;
  F.innerHTML='<option value="">선택</option>'+(grp?KJOB.map(([k])=>`<optgroup label="${esc(k)}">${fs.filter(x=>x.g===k).map(x=>`<option value="${esc(x.f)}">${x.no}. ${esc(x.f)}</option>`).join('')}</optgroup>`).join(''):fs.map(x=>`<option value="${esc(x.f)}">${x.no}. ${esc(x.f)}</option>`).join(''))+(f&&!xf?`<option value="${esc(f)}">${esc(f)} (연계표에 없음)</option>`:'');
  F.value=xf&&(!g||xf.g===g)||(!xf&&f)?f:'';
  const js=kField(F.value)?.js||[];if(js.length===1&&!j)j=js[0];
  J.innerHTML='<option value="">'+(F.value?'선택':'산업분야를 먼저 고르세요')+'</option>'+js.map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join('')+(j&&F.value&&!js.includes(j)?`<option value="${esc(j)}">${esc(j)} (연계표에 없음)</option>`:'');
  J.value=F.value&&j?j:'';J.disabled=!F.value;
}
const paintKjobBox=()=>{const w=$('#p-kjw');if(w)w.hidden=$('#p-biz').value!=='KDT'};
// 배정 창·목록에 보이는 직종 글
const kjText=x=>x&&x.biz==='KDT'&&x.kj?`${x.kg} · ${x.kf} · ${x.kj}`:'';
function openProgram(id,done){
  const x=id?S.programs.find(y=>y.id===id):null;if(id&&!x)return;
  PE=x?{...x}:{id:rid('P'),code:nextCode(S.programs),biz:'KDT',name:'',short:'',total:0,price:null,ex:false,kg:'',kf:'',kj:''};PDONE=done||null;
  const n=x?runsOf(x.id).length:0,d=$('#pdlg');
  d.innerHTML=`<form id="pf" novalidate>
  <div class="eh"><h2>${x?'과정 정보 수정':'과정 정보 추가'}</h2><button type="button" class="btn ic" data-pclose aria-label="닫기">&#10005;</button></div>
  <div class="pb">
    ${x?`<p class="pinfo">이 과정으로 배정된 일정 <b>${n}</b>개</p>`:''}
    <div class="r2"><label class="f">사업명<select id="p-biz">${[...new Set([...BIZ,PE.biz])].map(b=>`<option value="${esc(b)}">${esc(b)}</option>`).join('')}</select></label>
    <div class="f"><label for="p-price">단가</label><select id="p-price"><option value="">미정</option>${PRICES.map(v=>`<option value="${v}">${won(v)}</option>`).join('')}<option value="custom">기타 (직접 입력)</option></select><span class="u" id="p-pc-w" hidden><input id="p-pc" type="number" min="0" step="1" inputmode="numeric" placeholder="단가" aria-label="직접 입력한 단가"><i>원</i></span></div></div>
    <fieldset class="kjf" id="p-kjw" hidden><legend>KDT 훈련직종 <small>공고 붙임4 연계표</small></legend>
      <div class="r2"><label class="f">구분<select id="p-kg"></select></label><label class="f">산업분야<select id="p-kf"></select></label></div>
      <label class="f">국기직종<select id="p-kj"></select></label>
      <p class="hint">2026년도 K-디지털 트레이닝 심사평가 계획 공고의 ‘훈련직종(전략산업 분야) 연계표’ 기준입니다. 산업분야를 고르면 구분이 맞춰지고, 국기직종이 하나뿐이면 저절로 골라집니다.</p>
    </fieldset>
    <label class="f">과정명<input id="p-name" autocomplete="off"></label>
    <div class="r2"><label class="f"><span>현황표용 <small>현황표에 보이는 짧은 이름</small></span><input id="p-short" placeholder="비우면 과정명" autocomplete="off"></label>
    <label class="f">훈련시간<span class="u"><input id="p-total" type="number" min="0" step="0.5" inputmode="decimal"><i>시간</i></span></label></div>
    ${n?`<p class="hint">이 과정으로 배정된 일정 ${n}개가 있습니다. 과정명·현황표용·훈련시간을 바꾸면 그 일정에도 함께 적용되고, 훈련시간이 바뀌면 종료일이 다시 계산됩니다.</p>`:''}
  </div>
  <div class="ef">${x?'<button type="button" class="btn dng" id="p-del">삭제</button>':''}<span class="sp"></span><span class="err" id="p-err"></span><button type="button" class="btn" data-pclose>취소</button><button type="submit" class="btn pri">저장</button></div>
  </form>`;
  $('#p-biz').value=PE.biz;{const cu=PE.price!=null&&!PRICES.includes(PE.price);$('#p-price').value=PE.price==null?'':cu?'custom':String(PE.price);$('#p-pc-w').hidden=!cu;$('#p-pc').value=cu?PE.price:''}$('#p-name').value=PE.name;$('#p-short').value=PE.short;$('#p-total').value=PE.total||'';
  fillKjob(PE.kg,PE.kf,PE.kj);paintKjobBox();
  if(!d.open)d.showModal();$('#p-name').focus();
}
function saveProgram(){
  const pErr=m=>{$('#p-err').textContent=m};
  const pv=$('#p-price').value,pc=$('#p-pc').value.trim();
  if(pv==='custom'&&!(pc!==''&&Number.isInteger(+pc)&&+pc>=0&&+pc<=10000000)){$('#p-pc').focus();return pErr('단가를 원 단위 정수로 입력하세요')}
  const v={biz:$('#p-biz').value||'기타',price:pv==='custom'?+pc:pv===''?null:+pv,name:$('#p-name').value.trim(),short:$('#p-short').value.trim(),total:parseFloat($('#p-total').value)||0};
  if(!v.name){$('#p-name').focus();return pErr('과정명을 입력하세요')}
  if(!(v.total>0)){$('#p-total').focus();return pErr('훈련시간을 입력하세요')}
  // KDT 훈련직종: 셋 다 고르거나 모두 비웁니다 (KDT가 아니면 지웁니다)
  if(v.biz==='KDT'){v.kg=$('#p-kg').value;v.kf=$('#p-kf').value;v.kj=$('#p-kj').value;
    if((v.kg||v.kf)&&!v.kj){$(v.kf?'#p-kj':'#p-kf').focus();return pErr(v.kf?'국기직종을 고르세요':'산업분야와 국기직종을 고르세요')}
    if(v.kj&&!kjOk(v.kg,v.kf,v.kj)&&!(v.kg===PE.kg&&v.kf===PE.kf&&v.kj===PE.kj)){$('#p-kj').focus();return pErr('구분·산업분야·국기직종이 연계표와 맞지 않습니다')}}
  else{v.kg='';v.kf='';v.kj=''}
  const same=S.programs.find(y=>y.id!==PE.id&&y.biz===v.biz&&y.name.trim()===v.name);
  if(same){$('#p-name').focus();return pErr('같은 사업의 같은 과정명이 이미 있습니다')}
  if(!canEdit())return;
  const isNewP=!S.programs.some(y=>y.id===PE.id),x={...PE,...v,ex:false};
  if(isNewP&&S.programs.some(y=>y.code===x.code))x.code=nextCode(S.programs);
  if(!commit(()=>{const i=S.programs.findIndex(y=>y.id===x.id);if(i<0)S.programs.push(x);else S.programs[i]=x;hydrate(S)},(isNewP?'과정 정보를 등록했습니다 · ':'과정 정보를 저장했습니다 · ')+x.name))return;
  $('#pdlg').close();const done=PDONE;PDONE=null;if(done)done(x.id);
}
async function delProgram(id){
  const x=S.programs.find(y=>y.id===id);if(!x)return false;const n=runsOf(id).length;
  if(n){await ask('삭제할 수 없습니다',`<p><b>${esc(x.name)}</b> 과정으로 배정된 일정 ${n}개가 있습니다. ‘과정 관리’에서 그 일정을 먼저 지운 뒤 삭제하세요.</p>`,[{t:'확인',v:1,p:1}]);return false}
  const v=await ask('과정 정보 삭제',`<p><b>${esc(eul(x.name))}</b> 삭제합니다. 되돌리기로 복구할 수 있습니다.</p>`,[{t:'취소',v:null},{t:'삭제',v:1,d:1}]);
  return !!v&&commit(()=>{S.programs=S.programs.filter(y=>y.id!==id)},'과정 정보를 삭제했습니다 · '+x.name);
}

/* ---------- draft / compare ---------- */
function renderDraft(){
  const cs=cands().sort(byStart);
  if(!cs.length)$('#mx').innerHTML='<p class="emp" style="text-align:left;padding:8px 0">임시 강의장에 올린 과정이 없습니다. 아래 임시 강의장에서 ‘+ 과정 올리기’를 누르세요.</p>';
  else $('#mx').innerHTML=`<table class="mxt"><thead><tr><th>편성 과정</th>${S.rooms.map(r=>`<th>${esc(r.name)}<small>${r.cap!==''?r.cap+'명':'&nbsp;'}</small></th>`).join('')}</tr></thead><tbody>${cs.map(c=>{const r=SCH.get(c.id);
    return`<tr><td class="cn"><b><span class="cd" style="--c:${c.color}"></span>${esc(lab(c))}</b><small>${esc(rname(c.room))} · ${r?`${dot(toS(r.start))} → ${dot(toS(r.end))} · ${r.days.length}일`:'시작일·시간 입력 필요'}</small></td>${S.rooms.map(rm=>{
      if(!r)return'<td></td>';const cl=clash(rm.id,r,c.id);
      if(!cl.length)return`<td><button class="mx ok" data-mc="${c.id}" data-mr="${rm.id}">가능<small>누르면 확정</small></button></td>`;
      const f=fit(c,rm.id);return`<td><button class="mx bad" data-mc="${c.id}" data-mr="${rm.id}" title="${clashText(cl)}"><b>${cl.length}일 겹침</b><small>${f!=null?md(f)+' 시작이면 가능':'2년 안에 빈 기간 없음'}</small></button></td>`}).join('')}</tr>`}).join('')}</tbody></table>`;
  $('#tps').innerHTML=S.temps.map(t=>{const list=S.courses.filter(c=>c.room===t.id).sort(byStart);
    return`<div class="tp"><div class="tph"><input value="${esc(t.name)}" data-tn="${t.id}" aria-label="임시 강의장 이름"><span class="muted">${list.length}개</span><button class="btn sm dng" data-tdel="${t.id}">삭제</button></div>
    <ul class="tlst">${list.length?list.map(c=>{const r=SCH.get(c.id);return`<li><span class="cd" style="--c:${c.color}"></span><span class="tln"><b>${esc(lab(c))}</b><small>${r?`${dot(toS(r.start))} → ${dot(toS(r.end))} · ${r.days.length}일 · ${fh(c.total)}시간`:'시작일·시간 입력 필요'}</small></span><button class="btn sm" data-ed="${c.id}">편집</button></li>`}).join(''):'<li class="emp muted">비어 있습니다.</li>'}</ul>
    <div class="tpf"><button class="btn sm" data-tadd="${t.id}">+ 과정 올리기</button><span class="sp"></span><select data-tsel="${t.id}" aria-label="확정할 강의장">${S.rooms.map(r=>`<option value="${r.id}">${esc(r.name)}</option>`).join('')}</select><button class="btn sm pri" data-tgo="${t.id}"${list.length?'':' disabled'}>전체 확정</button></div></div>`}).join('')+'<button class="btn addt" id="tAdd">+ 임시 강의장 추가</button>';
}
async function confirmTo(cid,rid){
  const c=S.courses.find(x=>x.id===cid),r=SCH.get(cid);if(!c||!r)return;
  const rm=rname(rid),cl=clash(rid,r,cid),per=`${ymdw(toS(r.start))} → ${ymdw(toS(r.end))} · ${r.days.length}일`;
  if(!cl.length){
    const v=await ask(`${rm}에 확정 배정`,`<p><b>${esc(lab(c))}</b></p><p>${per}</p><p class="muted">${esc(rname(c.room))}에서 ${esc(ro(rm))} 옮깁니다.</p>`,[{t:'취소',v:null},{t:'확정 배정',v:1,p:1}]);
    if(v)commit(()=>{c.room=rid;c.ex=false},`${lab(c)} → ${rm} 확정`);return;
  }
  const f=fit(c,rid),btns=[{t:'닫기',v:null}];
  let body=`<p><b>${esc(lab(c))}</b> · ${per}</p><p class="warn">${esc(rm)}에서 다른 대면 과정과 ${cl.length}일 겹쳐 이대로는 확정할 수 없습니다: ${clashText(cl)}</p>`;
  if(f!=null){const r2=calc(c,f);body+=`<p class="okt">${ymdw(toS(f))}에 시작하면 겹치지 않고 ${ymdw(toS(r2.end))}에 끝납니다.</p>`;btns.push({t:`${md(f)} 시작으로 확정`,v:'fit',p:1})}
  else body+='<p class="muted">2년 안에 겹치지 않는 시작일이 없습니다. 다른 강의장을 고르거나 겹치는 날을 비대면으로 지정하세요.</p>';
  const v=await ask(`${rm}에 확정 배정`,body,btns);
  if(v==='fit')commit(()=>{const r0=SCH.get(c.id);c.room=rid;c.start=toS(f);c.ex=false;moveStaff(c,r0)},`${lab(c)} → ${rm}, ${md(f)} 시작으로 확정`);
}
async function bulk(tid,rid){
  const list=S.courses.filter(c=>c.room===tid);if(!list.length)return;
  const rm=rname(rid),rows=list.map(c=>({c,cl:clash(rid,SCH.get(c.id),c.id)})),bad=rows.filter(x=>x.cl.length);
  const good=rows.filter(x=>!x.cl.length).map(x=>x.c),btns=[{t:'취소',v:null}];
  if(good.length)btns.push({t:bad.length?`겹치지 않는 ${good.length}개만 확정`:'모두 확정',v:1,p:1});
  const v=await ask(`${rname(tid)} → ${rm} 전체 확정`,`<ul>${rows.map(x=>`<li>${esc(lab(x.c))} — ${x.cl.length?`<span class="warn">대면 ${x.cl.length}일 겹침</span>`:'<span class="okt">겹침 없음</span>'}</li>`).join('')}</ul>${bad.length?'<p class="warn">대면 과정끼리 겹치는 과정은 확정할 수 없습니다. 개별로 확정하면 겹치지 않는 시작일을 제안받을 수 있습니다.</p>':''}`,btns);
  if(v)commit(()=>good.forEach(c=>{c.room=rid;c.ex=false}),`${good.length}개 과정을 ${ro(rm)} 확정했습니다`);
}

/* ---------- rooms ---------- */
let editRoom=null;
// ── 목록 정렬(머리글 버튼)과 끌어서 순서 바꾸기: 강사정보·시설 정보 공용 ──
// 정렬 상태는 이 기기에만 저장(S.view[key] = {k 항목, d 1 오름·-1 내림}), k가 비면 '사용자 순서'(끌어서 정한 순서, DB에 저장)
const SORTK={isrt:['name','job','org','title','use'],rsrt:['kind','name','cap','area','ho','use']};
const sortOf=key=>{const v=S.view[key];return v&&SORTK[key]?.includes(v.k)?{k:v.k,d:v.d===-1?-1:1}:{k:'',d:1}};
function sortClick(key,k){const v=sortOf(key);S.view[key]=v.k!==k?{k,d:1}:v.d===1?{k,d:-1}:{k:'',d:1};save();render()}
// 빈 값은 방향과 상관없이 맨 뒤, 같으면 원래 순서
function sortBy(list,get,d){return list.map((x,i)=>[x,get(x),i]).sort((p,q)=>{const ea=p[1]===''||p[1]==null,eb=q[1]===''||q[1]==null;if(ea||eb)return ea===eb?p[2]-q[2]:ea?1:-1;
  const c=typeof p[1]==='number'&&typeof q[1]==='number'?p[1]-q[1]:String(p[1]).localeCompare(String(q[1]),'ko',{numeric:true});return c*d||p[2]-q[2]}).map(p=>p[0])}
const thSort=(key,k,label,cls='')=>{const v=sortOf(key),on=v.k===k;return`<th${cls?` class="${cls}"`:''} data-l="${label}" aria-sort="${on?(v.d>0?'ascending':'descending'):'none'}"><button type="button" class="sb${on?' on':''}" data-sk="${k}" title="${label}${on?(v.d>0?' · 다시 누르면 내림차순':' · 다시 누르면 사용자 순서'):' 순으로 정렬'}">${label}<i class="si" aria-hidden="true">${on?(v.d>0?'▲':'▼'):'↕'}</i></button></th>`};
// 휴대폰(머리글이 안 보일 때)용 정렬 선택
const sortSelect=(key,cols)=>{const v=sortOf(key);return`<option value="">사용자 순서</option>`+cols.flatMap(([k,l])=>[`<option value="${k}:1"${v.k===k&&v.d>0?' selected':''}>${l} ↑</option>`,`<option value="${k}:-1"${v.k===k&&v.d<0?' selected':''}>${l} ↓</option>`]).join('')};
function sortBar(el,key,cols,what){
  const v=sortOf(key),l=cols.find(c=>c[0]===v.k)?.[1];
  el.innerHTML=v.k?`<span><b>${l}</b> ${v.d>0?'오름차순':'내림차순'}으로 보는 중입니다. 순서를 직접 바꾸려면 사용자 순서로 돌아가세요.</span><span class="sp"></span><button type="button" class="btn sm" data-sapply>이 순서를 ${what} 순서로 저장</button><button type="button" class="btn sm" data-sreset>사용자 순서로</button>`
    :`<span class="muted"><b class="dhi">⠿</b> 손잡이를 끌어<span class="onpc">(또는 누른 뒤 ↑↓ 키)</span> 순서를 바꿉니다. <span class="onpc">머리글을 누르면 그 항목으로 정렬합니다.</span><span class="onmo">정렬은 오른쪽에서 고르세요.</span></span>`;
  el.classList.toggle('on',!!v.k);
}
const dhBtn=name=>`<button type="button" class="dh" data-dh aria-label="${esc(name)} 순서 옮기기 (위·아래 화살표)" title="끌어서 순서 바꾸기"></button>`;
// tbody에서 손잡이(data-dh)로 줄을 끌어 옮깁니다. attr: 줄 ID 속성, group: 같은 묶음끼리만, move(id, 대상 id, 뒤에 놓기)
let LDR=null,LFOC=null;
// 키보드로 옮긴 뒤 다시 그려도(저장 응답 포함) 손잡이에 포커스를 돌려 둡니다. 다른 곳을 누르면 그만둡니다
function refocus(){if(!LFOC)return;const el=document.querySelector(LFOC),a=document.activeElement;if(el&&(!a||a===document.body||!a.isConnected))el.focus()}
addEventListener('pointerdown',()=>{LFOC=null},true);
function dragRows(tb,{attr,group,move}){
  const rows=()=>[...tb.querySelectorAll(`tr[${attr}]`)].filter(t=>t.querySelector('[data-dh]'));
  tb.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-dh]');if(!h||e.button>0)return;const tr=h.closest(`tr[${attr}]`);if(!tr)return;e.preventDefault();
    LDR={tb,attr,group,move,rows,tr,g:group?group(tr):'',y:e.clientY,on:false,tgt:null,after:false}});
  tb.addEventListener('keydown',e=>{const h=e.target.closest('[data-dh]');if(!h||(e.key!=='ArrowUp'&&e.key!=='ArrowDown'))return;e.preventDefault();
    const tr=h.closest(`tr[${attr}]`),g=group?group(tr):'',sib=rows().filter(t=>!group||group(t)===g),i=sib.indexOf(tr),j=i+(e.key==='ArrowUp'?-1:1);
    if(j<0||j>=sib.length)return;const id=tr.getAttribute(attr);LFOC=`#${tb.id} tr[${attr}="${CSS.escape(id)}"] [data-dh]`;move(id,sib[j].getAttribute(attr),e.key==='ArrowDown');refocus()});
}
addEventListener('pointermove',e=>{
  const d=LDR;if(!d)return;
  if(!d.on){if(Math.abs(e.clientY-d.y)<4)return;d.on=true;d.tr.classList.add('ldrag');document.body.classList.add('ldragging')}
  e.preventDefault();
  const sc=d.tb.closest('.sc');if(sc){const r=sc.getBoundingClientRect();if(e.clientY<r.top+56)sc.scrollTop-=16;else if(e.clientY>r.bottom-56)sc.scrollTop+=16}
  let tgt=null,after=false;
  for(const t of d.rows()){if(t===d.tr||(d.group&&d.group(t)!==d.g))continue;const b=t.getBoundingClientRect();tgt=t;if(e.clientY<b.top+b.height/2){after=false;break}after=true}
  if(tgt!==d.tgt||after!==d.after){d.tb.querySelectorAll('.dropb,.dropa').forEach(t=>t.classList.remove('dropb','dropa'));if(tgt)tgt.classList.add(after?'dropa':'dropb');d.tgt=tgt;d.after=after}
},{passive:false});
function ldrEnd(apply){const d=LDR;LDR=null;if(!d||!d.on)return;d.tb.querySelectorAll('.dropb,.dropa,.ldrag').forEach(t=>t.classList.remove('dropb','dropa','ldrag'));document.body.classList.remove('ldragging');
  if(apply&&d.tgt)d.move(d.tr.getAttribute(d.attr),d.tgt.getAttribute(d.attr),d.after)}
addEventListener('pointerup',()=>ldrEnd(true));addEventListener('pointercancel',()=>ldrEnd(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&LDR?.on){e.stopImmediatePropagation();ldrEnd(false)}},true);
// 배열 a에서 id를 대상 앞(뒤)으로 옮김
function moveIn(a,id,tid,after){const i=a.findIndex(x=>x.id===id);if(i<0||id===tid)return false;const[x]=a.splice(i,1);let j=a.findIndex(y=>y.id===tid);if(j<0){a.splice(i,0,x);return false}a.splice(j+(after?1:0),0,x);return true}

function roomUse(id){let run=0,plan=0,end=0;for(const c of S.courses){const r=SCH.get(c.id);if(c.hidden)continue;if(c.room!==id&&!(r&&c.mode!=='online'&&r.days.some(d=>d.rm===id)))continue;if(!r)continue;if(r.end<TODAY)end++;else if(r.start>TODAY)plan++;else run++}return{run,plan,end}}
// ── 시설 정보: 구분(강의실·회의실)별 목록. 강의실은 S.rooms, 회의실은 S.meets에 둡니다 ──
const KIND={room:'강의실',meet:'회의실'};
const facArr=k=>k==='meet'?S.meets:S.rooms;
const facOf=id=>{let r=S.rooms.find(x=>x.id===id);if(r)return{r,k:'room'};r=S.meets.find(x=>x.id===id);return r?{r,k:'meet'}:null};
function meetUse(id){let run=0,plan=0,end=0;for(const b of S.books){if(b.room!==id)continue;if(toN(b.e)<TODAY)end++;else if(toN(b.d)>TODAY)plan++;else run++}return{run,plan,end}}
function facUseText(id,k){
  if(k==='meet'){const u=meetUse(id);return[u.run?`오늘 사용 ${u.run}`:'',u.plan?`예정 ${u.plan}`:'',u.end?`지난 ${u.end}`:''].filter(Boolean).join(' · ')||'예약 없음'}
  const u=roomUse(id);return[u.run?`운영 중 ${u.run}`:'',u.plan?`예정 ${u.plan}`:'',u.end?`종료 ${u.end}`:''].filter(Boolean).join(' · ')||'없음';
}
// 강의실 → 회의실로 바꾸면 안 되는 경우(배정 과정), 회의실 → 강의실로 바꾸면 안 되는 경우(예약)
const roomCourses=id=>S.courses.filter(c=>c.room===id||c.mvs.some(m=>m.room===id));
const RCOLS=[['kind','구분'],['name','시설 이름'],['cap','정원'],['area','면적(㎡)'],['ho','호실'],['use','사용 현황']];
const RVAL={kind:(r,k)=>KIND[k],name:r=>r.name,cap:r=>r.cap===''?'':+r.cap,area:r=>r.area===''?'':+r.area,ho:r=>r.ho,use:(r,k)=>{const u=k==='meet'?meetUse(r.id):roomUse(r.id);return u.run+u.plan}};
// 정렬한 순서를 목록 순서(DB의 sort_order)로 저장
function facApplySort(){const sv=sortOf('rsrt');if(!sv.k)return;S.view.rsrt={k:'',d:1};
  commit(()=>{for(const k of['room','meet']){const a=facArr(k),vis=sortBy(a.filter(r=>!r.hidden),r=>RVAL[sv.k](r,k),sv.d);a.splice(0,a.length,...vis,...a.filter(r=>r.hidden))}},'정렬한 순서를 시설 목록 순서로 저장했습니다')}
function renderRooms(){
  const all=[...S.rooms,...S.meets],cap=all.reduce((a,r)=>a+(+r.cap||0),0),area=all.reduce((a,r)=>a+(+r.area||0),0);
  $('#rsum').innerHTML=`<div><b>${S.rooms.length}</b><span>강의실</span></div><div><b>${S.meets.length}</b><span>회의실</span></div><div><b>${cap}</b><span>총 정원(명)</span></div><div><b>${fh(area)}</b><span>총 면적(㎡)</span></div>`;
  const sv=sortOf('rsrt'),man=!sv.k;
  $('#rth').innerHTML=`<tr><th class="num" data-l="순서">순서</th>${RCOLS.map(([k,l])=>thSort('rsrt',k,l,k==='cap'||k==='area'?'num':'')).join('')}<th data-l=""></th></tr>`;
  $('#rsort').innerHTML=sortSelect('rsrt',RCOLS);sortBar($('#rsb'),'rsrt',RCOLS,'시설');
  const rtr=(r,k,i,last)=>{const use=facUseText(r.id,k),kc=`<span class="kch k-${k}">${KIND[k]}</span>`;
    if(r.id===editRoom)return`<tr class="edit${r.hidden?' hid':''}" data-r="${r.id}" data-k="${k}"><td class="num">${r.hidden?'—':i+1}</td><td><select id="re-kind" aria-label="구분"><option value="room"${k==='room'?' selected':''}>강의실</option><option value="meet"${k==='meet'?' selected':''}>회의실</option></select></td><td><input id="re-name" value="${esc(r.name)}" aria-label="시설 이름" autocomplete="off"></td><td class="num"><input id="re-cap" type="number" min="0" step="1" inputmode="numeric" value="${esc(r.cap)}" aria-label="정원"></td><td class="num"><input id="re-area" type="number" min="0" step="0.1" inputmode="decimal" value="${esc(r.area)}" aria-label="면적"></td><td><input id="re-ho" value="${esc(r.ho)}" aria-label="호실" autocomplete="off"></td><td class="muted">${use}</td><td class="act"><button class="btn sm" data-rc>취소</button><button class="btn sm pri" data-rs>저장</button></td></tr>`;
    return`<tr data-r="${r.id}" data-k="${k}"${r.hidden?' class="hid"':''}><td class="num">${man&&!r.hidden?dhBtn(r.name):''}${r.hidden?'—':i+1}</td><td>${kc}</td><td><b>${esc(r.name)}</b></td><td class="num">${r.cap!==''?r.cap+'명':'—'}</td><td class="num">${r.area!==''?fh(r.area):'—'}</td><td>${esc(r.ho)||'—'}</td><td class="muted">${use}</td><td class="act">${man?`<button class="btn sm mv" data-up aria-label="${esc(r.name)} 위로"${!r.hidden&&i?'':' disabled'}>&#9650;</button><button class="btn sm mv" data-dn aria-label="${esc(r.name)} 아래로"${!r.hidden&&i<last?'':' disabled'}>&#9660;</button>`:''}<button class="btn sm" data-re>수정</button>${hideBtn(r,r.name)}<button class="btn sm dng" data-rd>삭제</button></td></tr>`;
  };
  let h='',hid=[];
  const groups=sv.k==='kind'&&sv.d<0?['meet','room']:['room','meet'];
  for(const k of groups){const arr=facArr(k),vis0=arr.filter(r=>!r.hidden),vis=sv.k&&sv.k!=='kind'?sortBy(vis0,r=>RVAL[sv.k](r,k),sv.d):vis0;hid.push(...arr.filter(r=>r.hidden).map(r=>[r,k]));
    if(k==='meet'&&!arr.length){h+=`<tr class="kgap"><td colspan="8" class="emp">회의실이 없습니다. 위에서 구분을 ‘회의실’로 골라 추가하거나, 강의실의 ‘수정’에서 구분을 바꾸면 ‘회의실 현황표’와 ‘회의실 관리’에서 예약할 수 있습니다.</td></tr>`;continue}
    h+=vis.map((r,i)=>rtr(r,k,i,vis.length-1)).join('')}
  $('#rtb').innerHTML=(all.length?h:`<tr><td colspan="8" class="emp">등록된 시설이 없습니다. 위에서 시설을 추가하세요.</td></tr>`)+hidRow(hid.length,'r','시설',8)+(SHOWH.r?hid.map(([r,k])=>rtr(r,k,0,0)).join(''):'');
  if(editRoom)$('#re-name')?.focus();
}
function readRoom(p){
  const name=$(`#${p}-name`).value.trim(),cs=$(`#${p}-cap`).value,as=$(`#${p}-area`).value,ho=$(`#${p}-ho`).value.trim(),k=$(`#${p}-kind`)?.value==='meet'?'meet':'room';
  if(!name)return{err:'시설 이름을 입력하세요'};
  if(cs!==''&&!(+cs>=0))return{err:'정원은 0 이상의 숫자로 넣어 주세요'};
  if(as!==''&&!(+as>=0))return{err:'면적은 0 이상의 숫자로 넣어 주세요'};
  return{k,v:{name,cap:num(cs),area:num(as),ho}};
}
function saveRoom(){
  const f=facOf(editRoom);if(!f)return;const{r,k}=f,x=readRoom('re');
  if(x.err)return toast(x.err);const v=x.v,k2=x.k;
  if([...S.rooms,...S.meets].some(y=>y.id!==r.id&&y.name===v.name))return toast('같은 이름의 시설이 이미 있습니다');
  if(k2!==k){
    if(k==='room'){const n=roomCourses(r.id).length;if(n)return toast(`${r.name}에 배정된 과정 ${n}개가 있어 회의실로 바꿀 수 없습니다. 과정을 다른 강의장으로 옮긴 뒤 바꾸세요`)}
    else{const n=S.books.filter(b=>b.room===r.id).length;if(n)return toast(`${r.name}에 회의실 예약 ${n}건이 있어 강의실로 바꿀 수 없습니다. 예약을 옮기거나 지운 뒤 바꾸세요`)}
  }
  if(!canEdit())return;editRoom=null;
  commit(()=>{Object.assign(r,v);if(k2!==k){const a=facArr(k);a.splice(a.indexOf(r),1);facArr(k2).push(r)}},k2!==k?`${v.name} · 구분을 ${KIND[k2]}로 바꿨습니다`:`${v.name} 정보를 저장했습니다`);
}

/* ---------- setup ---------- */
let hy=String(now.getFullYear());
function renderSetup(){
  $('#dataNote').textContent=MODE.db?'과정·강의장·임시 편성·공휴일 정보는 NeonDB에만 저장되어, 같은 주소로 접속한 모든 사람이 함께 봅니다. 이 브라우저에는 열 너비 같은 화면 설정만 남습니다. 백업 파일은 보관용이나 다른 곳으로 옮길 때 쓰세요.':'예시 화면이라 아무것도 저장되지 않습니다. 백업 파일로 내보내거나 불러와 볼 수는 있습니다.';
  const ys=[...new Set([...S.holidays.map(h=>h.d.slice(0,4)),String(now.getFullYear())])].sort();
  if(!ys.includes(hy))hy=String(now.getFullYear());
  $('#hy').innerHTML=ys.map(y=>`<option value="${y}">${y}년</option>`).join('');$('#hy').value=hy;
  const list=S.holidays.map((h,i)=>({...h,i})).filter(h=>h.d.startsWith(hy)).sort((a,b)=>a.d<b.d?-1:1);
  $('#hcount').textContent=`${list.length}일 (평일 ${list.filter(h=>{const w=dow(toN(h.d));return w&&w<6}).length}일)`;
  $('#htb').innerHTML=list.length?list.map(h=>{const w=dow(toN(h.d));return`<tr><td class="nw">${dot(h.d)}</td><td class="${w===0?'sun':w===6?'sat':''}">${WK[w]}</td><td>${esc(h.n)}</td><td class="act"><button class="btn sm dng" data-hdel="${h.i}">삭제</button></td></tr>`}).join(''):'<tr><td colspan="4" class="emp">이 연도에 등록된 공휴일이 없습니다.</td></tr>';
}

/* ---------- editor ---------- */
let E=null,isNew=false;
function nextColor(){const u=new Map(COLORS.map(c=>[c,0]));S.courses.forEach(c=>u.has(c.color)&&u.set(c.color,u.get(c.color)+1));return[...u].sort((a,b)=>a[1]-b[1])[0][0]}
function openEditor(id,preset,copy){
  ED=null;SED=null;
  if(copy){E=copy;isNew=true}
  else if(id){const c=S.courses.find(x=>x.id===id);if(!c)return;E=JSON.parse(JSON.stringify(c));isNew=false}
  else{E={id:uid(),pid:'',trainees:null,name:'',short:'',cohort:'',total:0,daily:8,color:nextColor(),room:preset?.room||'',start:preset?.start||'',offs:[],ovs:[],mvs:[],staff:[],memo:'',ex:false,tent:false,mode:preset?.mode==='online'?'online':'face'};isNew=true}
  const roomOpts=`<option value="">미배정</option><optgroup label="운영 강의장">${S.rooms.map(r=>`<option value="${r.id}">${esc(r.name)}${r.cap!==''?` (정원 ${r.cap}명)`:''}</option>`).join('')}</optgroup>${S.temps.length?`<optgroup label="임시 강의장">${S.temps.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</optgroup>`:''}`;
  const d=$('#dlg');
  d.innerHTML=`<form id="ef" novalidate>
  <div class="eh"><h2>${isNew?'과정 배정':'배정 수정'}</h2><div class="seg tst" role="radiogroup" aria-label="일정 확정 여부" title="미확정 일정은 현황표·타임라인에서 점 무늬로 보입니다. 배정·충돌 확인·훈련비 계산은 확정과 같습니다"><label><input type="radio" name="f-tent" value="0"><span>확정</span></label><label class="tn"><input type="radio" name="f-tent" value="1"><span>미확정</span></label></div><button type="button" class="btn ic" data-close aria-label="닫기">&#10005;</button></div>
  <div class="eb"><div>
    <fieldset><legend>과정</legend>
      <div class="f"><label for="f-pid">과정명 <small>‘과정 정보’에 등록한 과정</small></label><div class="prow"><select id="f-pid"></select><button type="button" class="btn sm" id="f-padd">+ 과정 정보 추가</button></div></div>
      <p class="pinfo pjob" id="f-pjob" hidden></p>
      <p class="pinfo" id="f-pinfo"></p>
      <div class="r2"><label class="f">회차<select id="f-cohort"><option value="">선택 안 함</option>${(E.cohort&&!COH.includes(E.cohort)?[E.cohort]:[]).concat(COH).map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join('')}</select></label><label class="f">수강생<span class="u"><input id="f-tr" type="number" min="0" max="10000" step="1" inputmode="numeric" placeholder="훈련비 계산용"><i>명</i></span></label></div>
      <div class="r2"><label class="f">1일 훈련시간<span class="u"><input id="f-daily" type="number" min="0" max="24" step="0.5" inputmode="decimal"><i>시간</i></span></label></div>
      <p class="warn" id="f-dup" hidden></p>
      <div class="f">현황표 색상<div class="sws">${COLORS.map(c=>`<button type="button" class="swb" data-col="${c}" style="--c:${c}" aria-label="색상 ${c}"></button>`).join('')}<label class="swc">직접 <input type="color" id="f-col"></label></div></div>
    </fieldset>
    <fieldset><legend>교육 방식·강의장</legend>
      <div class="f">교육 방식<div class="seg" role="radiogroup" aria-label="교육 방식"><label><input type="radio" name="f-mode" value="face"><span>대면</span></label><label><input type="radio" name="f-mode" value="online"><span>비대면</span></label></div></div>
      <div class="r2"><label class="f" id="f-room-w">강의장<select id="f-room">${roomOpts}</select></label><div class="f" id="f-room-on" hidden>강의장<span class="onbox">비대면 · 강의장 없음</span></div><label class="f">시작일<input id="f-start" type="date"></label></div>
      <p class="hint prevr" id="f-prev" hidden></p>
      <p class="hint" id="f-mode-h"></p>
      <p class="hint">평일 기준으로 공휴일과 휴강일을 빼고 과정 정보의 훈련시간이 채워지는 날을 종료일로 계산합니다.</p>
    </fieldset>
    <label class="f">메모<textarea id="f-memo" rows="2"></textarea></label>
  </div><div>
    <div class="res" id="e-res" aria-live="polite"></div>
    <fieldset id="e-unitf" hidden><legend>단위기간 정보</legend><div id="e-unit"></div></fieldset>
    <fieldset id="e-feef"><legend>훈련비</legend><div id="e-fee"></div></fieldset>
    <fieldset class="schf"><legend>일정 CSV <small>휴강·특정일이 많을 때</small></legend>
      <div class="srow"><button type="button" class="btn sm dlb" id="c-sample" title="과정일정_예시.csv · 이 과정 날짜로 채운 예시"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/></svg>예시 CSV 내려받기</button><button type="button" class="btn sm" id="c-csv">일정 CSV 가져오기</button><input type="file" id="c-file" accept=".csv,text/csv" hidden></div>
      <p class="hint csvh">휴강일·특정일 교육시간·비대면·휴일훈련·강의장 변경을 한꺼번에 넣습니다. <b>예시 CSV 내려받기</b>로 받은 <code>과정일정_예시.csv</code>(이 과정 날짜로 채워짐)를 고쳐 <b>일정 CSV 가져오기</b>를 누르세요.<br>열: <b>구분</b>(휴강·시간변경·비대면·휴일훈련·강의장변경), <b>시작일</b>, 종료일(비우면 하루, 강의장변경은 ‘끝까지’도 가능), 교육시간(비우면 1일 훈련시간), 강의장(강의장변경일 때 옮겨 갈 강의장 이름), 사유. 가져온 내용은 아래 목록에 들어가고 <b>저장</b>을 눌러야 반영됩니다.</p>
    </fieldset>
    <fieldset><legend>휴강일 <small>훈련일에서 제외</small></legend>
      <ul class="xl" id="o-list"></ul>
      <div class="add"><input type="date" id="o-from" aria-label="휴강 시작일"><span>~</span><input type="date" id="o-to" aria-label="휴강 종료일(선택)"><input id="o-memo" class="grow" placeholder="사유" aria-label="휴강 사유"><button type="button" class="btn sm" id="o-add">추가</button><button type="button" class="btn sm" id="o-cancel" hidden>취소</button></div>
      <p class="hint">기간으로 넣으면 그 안의 평일만 등록합니다. 등록한 항목은 ‘수정’을 눌러 날짜·사유를 고칠 수 있습니다.</p>
    </fieldset>
    <fieldset><legend>특정일 교육시간·방식</legend>
      <ul class="xl" id="v-list"></ul>
      <div class="add"><input type="date" id="v-from" aria-label="시작일"><span>~</span><input type="date" id="v-to" aria-label="종료일(선택)"><span class="u" id="v-h-w"><input type="number" id="v-h" min="0" max="24" step="0.5" inputmode="decimal" placeholder="기본" aria-label="교육시간(비우면 1일 훈련시간)" style="width:5.5em"><i>시간</i></span><select id="v-mode" aria-label="교육 방식"><option value="face">대면</option><option value="online">비대면</option><option value="hol">휴일훈련</option><option value="move">강의장 변경</option></select><select id="v-room" aria-label="옮겨 갈 강의장" hidden>${S.rooms.map(r=>`<option value="${r.id}">${esc(r.name)}</option>`).join('')}</select><label class="vend" id="v-end-w" hidden><input type="checkbox" id="v-end">과정 끝까지</label><input id="v-memo" class="grow" placeholder="사유" aria-label="사유"><button type="button" class="btn sm" id="v-add">추가</button><button type="button" class="btn sm" id="v-cancel" hidden>취소</button></div>
      <p class="hint" id="v-ov-h">기간으로 넣으면 그 안의 평일만 등록합니다. 시간을 비우면 1일 훈련시간을 그대로 쓰고, 0시간은 휴강과 같습니다. 주말·공휴일에 수업하려면 ‘휴일훈련’을 고르세요. 등록한 항목은 ‘수정’을 눌러 고칠 수 있습니다.</p>
      <p class="hint" id="v-hol-h" hidden><b>휴일훈련</b>: 주말·공휴일이어도 훈련일로 넣습니다. 기간으로 넣으면 그 안의 주말·공휴일만 등록하고(평일은 원래 훈련일), 시간을 비우면 1일 훈련시간을 씁니다.</p>
      <p class="hint" id="v-mode-h">일부 날을 비대면으로 지정하면 대면·비대면 병행 과정이 됩니다. 비대면인 날은 같은 강의장에 다른 과정이 있어도 배정할 수 있습니다. ‘강의장 변경’은 과정 중간에 강의장을 옮길 때 씁니다.</p>
      <p class="hint" id="v-move-h" hidden><b>강의장 변경</b>: 고른 날부터 다른 강의장에서 진행합니다. 하루만 옮기면 시작일만, 기간이면 끝나는 날까지 넣고, 그 뒤로 계속 옮기면 ‘과정 끝까지’를 고르세요. 여러 번 바꿀 수 있고, 날짜가 겹치면 나중에 시작하는 변경이 적용됩니다.</p>
    </fieldset>
    <fieldset class="stf"><legend>강사·멘토 <small>날짜별 투입</small></legend>
      <ul class="xl" id="s-list"></ul>
      <div class="add sadd"><select id="s-role" aria-label="구분"><option value="t">강사</option><option value="m">멘토</option></select><select id="s-p" class="grow" aria-label="이름"></select><input type="date" id="s-from" aria-label="투입 시작일"><span>~</span><input type="date" id="s-to" aria-label="투입 종료일(선택)"><span class="u"><input type="number" id="s-h" min="0.5" max="24" step="0.5" inputmode="decimal" placeholder="전체" aria-label="하루 투입시간(비우면 그날 훈련시간 전체)"><i>시간</i></span><button type="button" class="btn sm" id="s-add">추가</button><button type="button" class="btn sm" id="s-cancel" hidden>취소</button></div>
      <div class="srow"><button type="button" class="btn sm" id="s-newp">+ 강사 등록</button><button type="button" class="btn sm dlb" id="s-sample" title="강사멘토배정_예시.csv · 이 과정 날짜로 채운 예시"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/></svg>예시 CSV 내려받기</button><button type="button" class="btn sm" id="s-csv">CSV 가져오기</button><input type="file" id="s-file" accept=".csv,text/csv" hidden></div>
      <p class="hint csvh">여러 명을 한 번에 배정하려면 <b>예시 CSV 내려받기</b>로 받은 <code>강사멘토배정_예시.csv</code>(이 과정 날짜로 채워짐)에 같은 형식으로 채워 <b>CSV 가져오기</b>를 누르세요. 열: 구분(강사/멘토), 이름, 시작일, 종료일, 투입시간 — 종료일을 비우면 하루, 시간을 비우면 그날 훈련시간 전체입니다.</p>
      <div id="s-sum"></div>
      <p class="hint">하루 또는 기간으로 넣으면 그 안의 과정 훈련일에만 들어갑니다. 시간을 비우면 그날 훈련시간 전체로 계산합니다. 강사 시간 합은 그날 훈련시간을, 멘토는 1인당 그날 훈련시간을 넘을 수 없고, 한 사람은 여러 과정을 합쳐 하루 ${PMAX}시간까지 투입할 수 있습니다.</p>
    </fieldset>
  </div></div>
  <div class="ef">${isNew?'':'<button type="button" class="btn dng" id="e-del">삭제</button><button type="button" class="btn" id="e-dup">복제</button>'}<span class="sp"></span><span class="err" id="e-err"></span><button type="button" class="btn" data-close>취소</button><button type="submit" class="btn pri">저장</button></div>
  </form>`;
  fillPid();$('#f-cohort').value=E.cohort;$('#f-tr').value=E.trainees??'';$('#f-daily').value=E.daily||'';
  $('#f-room').value=E.room;$('#f-start').value=E.start;$('#f-memo').value=E.memo;
  $$('#dlg input[name=f-mode]').forEach(x=>{x.checked=x.value===E.mode});
  $$('#dlg input[name=f-tent]').forEach(x=>{x.checked=x.value===(E.tent?'1':'0')});
  paintSw();paintMode();
  if(preset?.pid&&S.programs.some(x=>x.id===preset.pid)){$('#f-pid').value=preset.pid;applyProgram(preset.pid)}
  paintProgram();updateRes();
  if(!d.open)d.showModal();
  $('#f-pid').focus();
}
// 과정명 선택 목록: 사업명별로 묶습니다
function fillPid(){
  const groups=[...new Set([...BIZ,...S.programs.map(x=>x.biz)])].map(b=>[b,S.programs.filter(x=>x.biz===b).sort((a,c)=>a.name.localeCompare(c.name,'ko',{numeric:true}))]).filter(g=>g[1].length);
  $('#f-pid').innerHTML=`<option value="">${E.pid?'과정을 고르세요':E.name?esc('과정 정보 연결 필요 · '+E.name):S.programs.length?'과정을 고르세요':'등록된 과정 정보가 없습니다'}</option>`+groups.map(([b,l])=>`<optgroup label="${esc(b)}">${l.map(x=>`<option value="${x.id}">${esc(x.name)}${x.short&&x.short!==x.name?` (${esc(x.short)})`:''}</option>`).join('')}</optgroup>`).join('');
  $('#f-pid').value=E.pid;
}
function paintProgram(){
  const x=S.programs.find(y=>y.id===E.pid);
  const pj=$('#f-pjob');if(pj){pj.hidden=!(x&&x.biz==='KDT');pj.innerHTML=!x||x.biz!=='KDT'?'':x.kj?`<span>구분 <b>${esc(x.kg)}</b></span><span>산업분야 <b>${(n=>n?n+'. ':'')(kField(x.kf)?.no)}${esc(x.kf)}</b></span><span>국기직종 <b>${esc(x.kj)}</b></span>`:`<span class="muted">KDT 훈련직종(구분·산업분야·국기직종)을 아직 고르지 않았습니다</span><button type="button" class="lnk" id="f-pjed">과정 정보에서 고르기</button>`}
  $('#f-pinfo').innerHTML=x?`<span>사업 <b>${esc(x.biz)}</b></span><span>현황표 <b>${esc(x.short||x.name)}</b></span><span>훈련시간 <b>${fh(x.total)}</b>시간</span><span>단가 <b>${won(x.price)}</b></span>`
    :`<span>${S.programs.length?'과정을 고르면 훈련시간과 현황표용 이름을 불러옵니다.':'‘과정 정보 추가’로 과정을 먼저 등록하세요.'}</span>`;
  checkDup();
}
const nextCohort=(pid,skip)=>{const ns=S.courses.filter(c=>c.pid===pid&&c.id!==skip).map(c=>parseInt(c.cohort)).filter(n=>!isNaN(n));const n=ns.length?Math.max(...ns)+1:1;return n<=20?n+'회차':''};
// 과정을 고르면 과정 정보(과정명·현황표용·총시간)를 불러오고, 새 배정이면 다음 회차와 이전 회차의 1일 시간·색상을 채웁니다
function applyProgram(pid){
  const x=S.programs.find(y=>y.id===pid);if(E.pid!==(x?x.id:''))E.cut=0;E.pid=x?x.id:'';if(!x)return paintProgram();
  E.name=x.name;E.short=x.short;E.total=Math.max(0.5,Math.round((x.total-(+E.cut||0))*100)/100);
  if(isNew){
    const prev=S.courses.filter(c=>c.pid===x.id&&c.id!==E.id).sort((a,b)=>(a.start||'')<(b.start||'')?1:-1)[0];
    const nc=nextCohort(x.id,E.id);if(nc){E.cohort=nc;$('#f-cohort').value=nc}
    if(prev){E.daily=prev.daily;$('#f-daily').value=prev.daily;E.color=prev.color;paintSw()}
  }
  paintProgram();
}
function dupRun(){return E.pid&&E.cohort?S.courses.find(c=>c.id!==E.id&&c.pid===E.pid&&c.cohort===E.cohort):null}
function checkDup(){const d=dupRun(),el=$('#f-dup');if(!el)return d;el.hidden=!d;if(d){const r=SCH.get(d.id);el.textContent=`이미 등록된 회차입니다: ${lab(d)} (${r?dot(toS(r.start))+' ~ '+dot(toS(r.end)):'일정 미정'}${d.room||d.mode==='online'?' · '+placeOf(d):''}). 다른 회차를 고르세요.`}return d}
function paintMode(){
  const on=E.mode==='online';$('#f-room-w').hidden=on;$('#f-room-on').hidden=!on;$('#v-mode-h').hidden=on;{const m=$('#v-mode');for(const o of m.options){if(o.value==='online'||o.value==='move'){o.hidden=o.disabled=on}}m.options[0].textContent=on?'수업일':'대면';if(on&&(m.value==='online'||m.value==='move'))m.value='face'}paintVMode();
  $('#f-mode-h').textContent=on?'비대면 과정은 강의장 없이 진행하며 현황표의 ‘비대면’ 열에 표시됩니다. 과정 전체가 비대면입니다.':'대면 과정끼리는 같은 날 같은 강의장에 배정할 수 없습니다. 일부 날만 비대면으로 하려면 ‘특정일 교육시간·방식’에서 지정하세요.';
}
function paintVMode(){
  const m=$('#v-mode');if(!m)return;if(E.mode==='online'&&(m.value==='move'||m.value==='online'))m.value='face';
  const mv=m.value==='move',end=$('#v-end').checked;$('#v-hol-h').hidden=m.value!=='hol';
  if(mv&&$('#v-room').value===E.room){const o=S.rooms.find(x=>x.id!==E.room);if(o)$('#v-room').value=o.id}
  $('#v-h-w').hidden=mv;$('#v-ov-h').hidden=mv||m.value==='hol';$('#v-room').hidden=!mv;$('#v-end-w').hidden=!mv;$('#v-move-h').hidden=!mv;$('#v-to').disabled=mv&&end;
  $('#v-to').setAttribute('aria-label',mv?'옮기는 마지막 날(선택)':'종료일(선택)');$('#v-memo').placeholder=mv?'사유 (예: 장비 교체)':'사유';
}
function paintSw(){$$('#dlg .swb').forEach(b=>b.classList.toggle('on',b.dataset.col===E.color));$('#f-col').value=E.color}
function readE(){const px=S.programs.find(y=>y.id===$('#f-pid').value);if(px&&E.pid&&px.id!==E.pid)E.cut=0;E.pid=px?px.id:'';if(px){E.name=px.name;E.short=px.short;E.total=Math.max(0.5,Math.round((px.total-(+E.cut||0))*100)/100)}{const tv=$('#f-tr').value.trim();E.trainees=tv===''?null:+tv}E.cohort=$('#f-cohort').value;E.daily=parseFloat($('#f-daily').value)||0;E.mode=$('#dlg input[name=f-mode]:checked')?.value==='online'?'online':'face';E.room=E.mode==='online'?'':$('#f-room').value;E.start=$('#f-start').value;E.memo=$('#f-memo').value;E.tent=$('#dlg input[name=f-tent]:checked')?.value==='1'}
const eErr=m=>{$('#e-err').textContent=m};
const nextWork=n=>{for(let k=n+1;k<n+20;k++)if(isWork(k))return k;return n+1};
function grp(list,same){const out=[];for(const o of list){const g=out.at(-1);if(g&&same(g.it[0],o)&&nextWork(toN(g.it.at(-1).d))===toN(o.d))g.it.push(o);else out.push({it:[o]})}return out}
let OG=[],VG=[],ED=null; // ED: 수정 중인 항목 {k:'o' 휴강 | 'v' 특정일 | 'm' 강의장 변경, ds 날짜들, mv 변경 항목}
function updateRes(){
  const r=isDate(E.start)?calc(E):null,online=E.mode==='online';let h='';
  if(!E.pid&&!(E.total>0))h='<p class="hint" style="margin:0">과정을 고르고 1일 훈련시간과 시작일을 넣으면 종료일이 바로 계산됩니다.</p>';
  else if(!(E.total>0)||!(E.daily>0)||!isDate(E.start))h='<p class="hint" style="margin:0">1일 훈련시간과 시작일을 넣으면 종료일이 바로 계산됩니다.</p>';
  else if(!r)h='<p class="warn" style="margin:0">일정을 계산할 수 없습니다. 입력값을 확인하세요.</p>';
  else{
    const ex=r.days.filter(d=>d.ex).length,chg=r.days.filter(d=>!d.ex&&d.ov&&d.h!==E.daily).length,onDays=r.days.filter(d=>d.on).length,last=r.days[r.days.length-1];
    const kind=online?'비대면':onDays?'대면·비대면 병행':'대면';
    h=`<div class="per"><span>${ymdw(toS(r.start))}</span><span class="ar">→</span><span>${ymdw(toS(r.end))}</span><span class="stay" title="시작일부터 종료일까지 전체 기간(주말·공휴일 포함)">${stay(r)}</span></div><div class="rs"><span>방식 <b>${kind}</b></span><span><b>${r.days.length}</b>일 훈련</span><span><b>${fh(r.total)}</b>시간</span>${!online&&onDays?`<span>비대면 <b>${onDays}</b>일</span>`:''}<span>휴강 <b>${r.offs.length}</b>일</span><span>시간 변경 <b>${chg}</b>일</span><span>휴일훈련 <b>${ex}</b>일</span>${segsOf(r).length>1?`<span>강의장 변경 <b>${segsOf(r).length-1}</b>회</span>`:''}</div>`;
    if(segsOf(r).length>1)h+=`<p class="hint">강의장: ${esc(moveText(E,r))}</p>`;
    if(toN(E.start)!==r.start)h+=`<p class="hint">입력한 시작일(${ymdw(E.start)})이 훈련일이 아니어서 다음 훈련일인 ${ymdw(toS(r.start))}부터 계산했습니다.</p>`;
    if(!last.ov&&last.h!==E.daily)h+=`<p class="hint">마지막 날은 남은 ${fh(last.h)}시간만 진행합니다.</p>`;
    if(+E.cut>0)h+=`<p class="hint cutn">덮어쓰기로 <b>${fh(E.cut)}시간</b> 줄인 회차입니다 (과정 정보 ${fh(+E.total+ +E.cut)}시간 → 이 회차 ${fh(E.total)}시간). <button type="button" class="btn sm" id="e-uncut">원래 시간으로 되돌리기</button></p>`;
    if(online)h+='<p class="okt">비대면 과정이라 강의장 겹침을 따지지 않습니다.</p>';
    else{
      if(E.room){const cl=clash(E.room,r,E.id),where=esc(rname(E.room))+(r.days.some(d=>d.mv&&d.rm!==E.room)?'·변경 강의장':'');h+=cl.length?`<p class="warn">${where}에서 다른 대면 과정과 ${cl.length}일 겹칩니다${isT(E.room)?'':E.hidden?' (감춘 과정이라 저장은 되고, 다시 보이게 할 때 정리합니다)':' (이대로는 저장할 수 없음)'}: ${clashText(cl,E.room)}</p>`:`<p class="okt">${where}에 겹치는 대면 일정이 없습니다${onDays?' (비대면인 날은 겹쳐도 됩니다)':''}.</p>`}
      if(!E.room||isT(E.room))h+=`<div class="cmp">운영 강의장 비교 ${S.rooms.map(rm=>{const k=clash(rm.id,r,E.id).length;return`<span class="chip ${k?'bad':'good'}">${esc(rm.name)} ${k?k+'일 겹침':'가능'}</span>`}).join('')}</div>`;
    }
  }
  $('#e-res').innerHTML=h;
  // KDT: 훈련비 대신 '단위기간 정보'(금액 포함) · KND: '단위기간 정보'(금액 없이) + 기존 '훈련비' · 그 밖의 사업: '훈련비'
  {const fe=$('#e-fee'),uf=$('#e-unitf'),ff=$('#e-feef');if(fe&&uf&&ff){const biz=(E.pid&&S.programs.find(x=>x.id===E.pid)?.biz)||'',f=feeOf(E,r),u=biz==='KDT'||biz==='KND';
    uf.hidden=!u;ff.hidden=biz==='KDT';$('#e-unit').innerHTML=u?unitHTML(biz,r,f):'';fe.innerHTML=biz==='KDT'?'':feeHTML(f,true)}}
  const inSpan=d=>r&&toN(d)>=r.start&&toN(d)<=r.end,range=g=>{const a=g.it[0].d,b=g.it.at(-1).d;return g.it.length>1?`${ymdw(a)} ~ ${ymdw(b)} · ${g.it.length}일`:ymdw(a)};
  OG=grp(E.offs,(a,b)=>a.m===b.m);
  $('#o-list').innerHTML=OG.length?OG.map((g,i)=>{const note=g.it.every(o=>!isWork(toN(o.d)))?'원래 쉬는 날':r&&g.it.every(o=>!inSpan(o.d))?'기간 밖':'';return`<li class="${note?'out':''}${isEd('o',g)?' ing':''}"><span class="dt">${range(g)}</span><span class="mm">${esc(g.it[0].m)}${note?`<em>${note}</em>`:''}</span><span class="xb"><button type="button" class="btn sm" data-oe="${i}">수정</button><button type="button" class="btn sm" data-og="${i}">삭제</button></span></li>`}).join(''):'<li class="emp">없음</li>';
  VG=grp(E.ovs,(a,b)=>a.m===b.m&&a.mode===b.mode&&String(a.h)===String(b.h));
  const vItems=VG.map((g,i)=>{const o=g.it[0],note=r&&g.it.every(x=>!inSpan(x.d))?'기간 밖':'',holi=o.h!==0&&g.it.every(x=>!isWork(toN(x.d)));return{d:o.d,h:`<li class="${note==='기간 밖'?'out':''}${isEd('v',g)?' ing':''}"><span class="dt">${range(g)}</span><span class="hh">${o.h==null?'기본 '+fh(E.daily):fh(o.h)}시간</span>${holi?'<i class="tg">휴일훈련</i>':''}${!online&&o.mode==='online'?'<i class="tg tgo">비대면</i>':''}<span class="mm">${esc(o.m)}${note?`<em>${note}</em>`:''}</span><span class="xb"><button type="button" class="btn sm" data-ve="${i}">수정</button><button type="button" class="btn sm" data-vg="${i}">삭제</button></span></li>`}});
  {const L=mvList(E);E.mvs.forEach((m,i)=>{const k=r&&L.length?r.days.filter(d=>d.mv&&mvAt(L,d.n)?.a===toN(m.d)).length:0,note=online?'비대면 과정은 적용 안 됨':!E.room||isT(E.room)?'운영 강의장 배정 후 적용':r&&!k?(toN(m.d)>r.end||(m.to&&toN(m.to)<r.start)?'기간 밖':'다른 변경에 가려짐'):'';
    vItems.push({d:m.d,h:`<li class="${note?'out':''}${ED?.k==='m'&&ED.mv===m?' ing':''}"><span class="dt">${ymdw(m.d)}${m.to?(m.to!==m.d?' ~ '+ymdw(m.to):''):' ~ 과정 끝까지'}</span><span class="hh">→ ${esc(rname(m.room))}${k?` · ${k}일`:''}</span><i class="tg tgm">강의장 변경</i><span class="mm">${esc(m.m)}${note?`<em>${note}</em>`:''}</span><span class="xb"><button type="button" class="btn sm" data-mve="${i}">수정</button><button type="button" class="btn sm" data-mvd="${i}">삭제</button></span></li>`})})}
  vItems.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
  $('#v-list').innerHTML=vItems.length?vItems.map(x=>x.h).join(''):'<li class="emp">없음</li>';
  paintEdit();dateBounds();paintPrev();paintStaff();
}
// 휴강·특정일·강의장 변경 넣기: 화면 입력과 일정 CSV가 같은 규칙을 씁니다. 성공하면 '' , 아니면 안내 문장
function putOff(a,b,m){
  if(!isDate(a))return'휴강 날짜를 고르세요';
  let x=toN(a),y=isDate(b)?toN(b):x;if(y<x)[x,y]=[y,x];if(y-x>366)return'기간은 1년 이내로 넣어 주세요';
  const ds=[];for(let n=x;n<=y;n++)if(x===y||isWork(n))ds.push(toS(n));
  if(!ds.length)return'그 기간에는 평일이 없습니다';
  for(const d of ds){E.offs=E.offs.filter(o=>o.d!==d);E.ovs=E.ovs.filter(o=>o.d!==d);E.offs.push({d,m})}
  E.offs.sort((p,q)=>p.d<q.d?-1:1);return'';
}
function addOff(){
  const a=$('#o-from').value,er=putOff(a,$('#o-to').value||a,$('#o-memo').value.trim());if(er)return eErr(er);
  $('#o-from').value=$('#o-to').value=$('#o-memo').value='';$('#o-to').min='';eErr('');updateRes();return true;
}
// 강의장 변경 추가: {d 시작일, to 끝나는 날('' = 과정 끝까지), room 옮겨 갈 강의장, m 사유}
function putMove(a,b,room,m){
  if(E.mode==='online')return'비대면 과정은 강의장 변경을 쓸 수 없습니다';
  if(!E.room||isT(E.room))return'강의장 변경은 운영 강의장에 배정한 뒤에 넣을 수 있습니다';
  if(!isDate(a))return'옮기는 날을 고르세요';
  if(b&&b<a)return'옮기는 마지막 날이 시작일보다 빠릅니다';
  if(b&&toN(b)-toN(a)>730)return'기간은 2년 이내로 넣어 주세요';
  if(!S.rooms.some(r=>r.id===room))return'옮겨 갈 강의장을 고르세요';
  const rest=E.mvs.filter(x=>x.d!==a);
  if(roomAt({...E,mvs:rest},toN(a))===room)return`${ymdw(a)}에는 이미 ${rname(room)}에서 진행합니다`;
  E.mvs=[...rest,{d:a,to:b,room,m}].sort((p,q)=>p.d<q.d?-1:1);return'';
}
function addMove(){
  const a=$('#v-from').value,toEnd=$('#v-end').checked,er=putMove(a,toEnd?'':($('#v-to').value||a),$('#v-room').value,$('#v-memo').value.trim());if(er)return eErr(er);
  $('#v-from').value=$('#v-to').value=$('#v-memo').value='';$('#v-to').min='';eErr('');updateRes();return true;
}
// kind: face 시간 변경 · online 비대면 · hol 휴일훈련
function putOv(a,b,hs,m,kind){
  const hol=kind==='hol',mode=E.mode==='online'?'online':kind==='online'?'online':'face';
  if(!isDate(a))return'날짜를 고르세요';
  let h=null;if(hs!==''&&hs!=null){h=parseFloat(hs);if(!(h>=0)||h>24)return'교육시간은 0~24 사이로 넣어 주세요'}
  let x=toN(a),y=isDate(b)?toN(b):x;if(y<x)[x,y]=[y,x];if(y-x>366)return'기간은 1년 이내로 넣어 주세요';
  // 휴일훈련: 고른 날(기간이면 그 안의) 주말·공휴일만 훈련일로 넣습니다
  if(hol&&h===0)return'휴일훈련 시간은 0보다 크게 넣어 주세요';
  if(!hol&&h===null&&mode==='face'&&!(x===y&&!isWork(x)))return'바꿀 교육시간을 넣거나 비대면·휴일훈련을 고르세요';
  const ds=[];for(let n=x;n<=y;n++)if(hol?!isWork(n):x===y||isWork(n))ds.push(toS(n));
  if(!ds.length)return hol?(x===y?'그날은 평일이라 원래 훈련일입니다. 휴일훈련은 주말·공휴일에 넣으세요':'그 기간에는 주말·공휴일이 없습니다'):'그 기간에는 평일이 없습니다';
  for(const d of ds){E.ovs=E.ovs.filter(o=>o.d!==d);E.offs=E.offs.filter(o=>o.d!==d);E.ovs.push({d,h,m,mode})}
  E.ovs.sort((p,q)=>p.d<q.d?-1:1);return'';
}
function addOv(){
  if(E.mode!=='online'&&$('#v-mode').value==='move')return addMove();
  const a=$('#v-from').value,er=putOv(a,$('#v-to').value||a,$('#v-h').value.trim(),$('#v-memo').value.trim(),$('#v-mode').value);if(er)return eErr(er);
  $('#v-from').value=$('#v-to').value=$('#v-h').value=$('#v-memo').value='';$('#v-to').min='';eErr('');updateRes();return true;
}
// ── 일정 CSV: 휴강·시간 변경·비대면·휴일훈련·강의장 변경을 한꺼번에 ──
const SCH_KIND=v=>{const t=String(v||'').replace(/\s/g,'');return/^휴강/.test(t)?'off':/비대면|원격|온라인/.test(t)?'online':/휴일/.test(t)?'hol':/강의장|이동/.test(t)?'move':/시간|특정|대면/.test(t)?'face':''};
const csvRow=a=>a.map(v=>/[",\r\n]/.test(String(v))?'"'+String(v).replace(/"/g,'""')+'"':String(v)).join(',');
// 예시: 지금 과정의 훈련일에 맞춰 날짜를 채웁니다 (시작일이 없으면 2027-03-02 시작으로)
function SAMPLE_SCHED(){
  const r=E&&isDate(E.start)?calc({...E,offs:[],ovs:[],mvs:[]}):null,days=r?r.days.map(d=>d.n):[];
  if(days.length<40){days.length=0;for(let n=r?r.start:toN('2027-03-02');days.length<60;n++)if(isWork(n))days.push(n)}
  const D=k=>toS(days[Math.min(k,days.length-1)]);let sat=days[0];while(dow(sat)!==6||HOL.has(sat))sat++;
  const others=S.rooms.filter(x=>x.id!==E?.room),L=[['구분','시작일','종료일','교육시간','강의장','사유'],
    ['휴강',D(3),'','','','개인 사정'],['휴강',D(8),D(9),'','','기관 행사 (기간이면 평일만)'],['시간변경',D(5),'','4','','오전만 수업'],
    ['비대면',D(10),D(14),'','','원격 수업 주간 (시간을 비우면 1일 훈련시간)'],['비대면',D(16),'','6','','원격 · 6시간'],['휴일훈련',toS(sat),'','8','','토요 특강']];
  if(others[0])L.push(['강의장변경',D(20),D(22),'',others[0].name,'장비 점검 (그 기간만)']);
  if(others[1])L.push(['강의장변경',D(30),'끝까지','',others[1].name,'강의장 이전 (과정 끝까지)']);
  return L.map(csvRow).join('\n');
}
async function schedCSV(inp){
  const rows=await readCSVFile(inp);if(!rows)return;
  const{idx,body,err}=csvTable(rows,{k:['구분','종류','유형'],a:['시작일','날짜','일자'],b:['종료일','종료','끝'],h:['교육시간','시간','훈련시간'],room:['강의장','옮길강의장','변경강의장'],m:['사유','메모','비고','내용']});
  if(err)return eErr(err);if(idx.k<0||idx.a<0)return eErr('첫 줄에 ‘구분’과 ‘시작일’ 열이 있어야 합니다. 예시 CSV를 참고하세요.');
  const lines=body.filter(r=>r.some(x=>String(x).trim()));if(!lines.length)return eErr('CSV에 넣을 줄이 없습니다');
  const has=E.offs.length+E.ovs.length+E.mvs.length;let how='add';
  if(has){how=await ask('일정 CSV 가져오기',`<p>이 과정에 이미 휴강·특정일·강의장 변경이 <b>${has}건</b> 있습니다. CSV ${lines.length}줄을 어떻게 넣을까요?</p><ul><li><b>더하기</b>: 지금 항목은 두고 CSV 내용을 더합니다. 같은 날짜는 CSV 내용으로 바뀝니다.</li><li><b>모두 바꾸기</b>: 지금 항목을 모두 지우고 CSV 내용만 넣습니다.</li></ul><p class="muted">저장을 누르기 전까지는 반영되지 않습니다.</p>`,[{t:'취소',v:null},{t:'모두 바꾸기',v:'replace'},{t:'더하기',v:'add',p:1}]);if(!how)return}
  const keep={offs:E.offs,ovs:E.ovs,mvs:E.mvs};if(how==='replace'){E.offs=[];E.ovs=[];E.mvs=[]}
  ED=null;let okN=0;const bad=[],cnt={off:0,face:0,online:0,hol:0,move:0};
  body.forEach((row,i)=>{
    if(!row.some(x=>String(x).trim()))return;const g=k=>idx[k]>=0?String(row[idx[k]]??'').trim():'',n=i+2;
    const kind=SCH_KIND(g('k')),a=csvDate(g('a')),bs=g('b'),b=csvDate(bs),toEnd=!b&&/끝/.test(bs),hs=g('h').replace(/\s*시간$/,''),m=g('m');
    if(!kind)return bad.push(`${n}행: 구분은 휴강·시간변경·비대면·휴일훈련·강의장변경 중 하나`);
    if(!a)return bad.push(`${n}행: 시작일 형식`);if(bs&&!b&&!toEnd)return bad.push(`${n}행: 종료일 형식`);
    let er;
    if(kind==='off')er=putOff(a,b||a,m);
    else if(kind==='move'){const key=g('room').replace(/\s/g,''),rm=S.rooms.find(x=>x.name.replace(/\s/g,'')===key);er=!key?'옮겨 갈 강의장 이름이 없습니다':!rm?`강의장 ‘${g('room')}’을 찾을 수 없습니다`:putMove(a,toEnd?'':(b||a),rm.id,m)}
    else er=putOv(a,b||a,hs,m,kind);
    if(er)bad.push(`${n}행: ${er}`);else{okN++;cnt[kind]++}
  });
  if(!okN&&how==='replace')Object.assign(E,keep);
  updateRes();
  const what=[['off','휴강'],['face','시간 변경'],['online','비대면'],['hol','휴일훈련'],['move','강의장 변경']].filter(([k])=>cnt[k]).map(([k,l])=>`${l} ${cnt[k]}`).join(' · ');
  eErr(bad.length?`일정 CSV ${okN}줄 반영, ${bad.length}줄 건너뜀 — ${bad.slice(0,3).join(' / ')}${bad.length>3?' …':''}`:'');
  toast(okN?`일정 CSV ${okN}줄을 넣었습니다${what?` (${what})`:''}${bad.length?` · ${bad.length}줄 건너뜀`:''} · 저장을 눌러야 반영됩니다`:'넣을 수 있는 줄이 없었습니다');
}
/* 등록한 휴강일·특정일·강의장 변경 수정: ‘수정’을 누르면 아래 입력 칸에 값을 불러오고, ‘수정 적용’을 누르면 원래 항목을 새 값으로 바꿉니다 */
const isEd=(k,g)=>ED?.k===k&&ED.ds.join()===g.it.map(o=>o.d).join();
/* 달력이 처음 열리는 달
   - 휴강일·특정일: 과정 시작일이 있으면 빈 날짜 칸을 누를 때 시작일을 미리 넣어(흐린 글자) 그 달부터 보이게 하고, 시작일 이전 날짜는 고를 수 없게 합니다
   - 시작일(복제·회차 추가): 같은 과정 앞 회차의 종료일을 잠깐 넣어 그 달부터 보이게 하고, 다른 날을 고르지 않고 나가면 다시 비웁니다 */
const unauto=ids=>ids.forEach(id=>{const el=$('#'+id);if(el){delete el.dataset.auto;el.classList.remove('auto')}});
function dateBounds(){
  const st=isDate(E.start)?E.start:'';
  for(const k of['o','v']){const f=$(`#${k}-from`),t=$(`#${k}-to`);if(!f||!t)continue;f.min=st;t.min=isDate(f.value)?f.value:st;
    for(const el of[f,t])if(!el.value){delete el.dataset.auto;el.classList.remove('auto')}}
}
// 같은 과정의 앞 회차: 회차 번호가 더 작은 것 중 가장 가까운 회차, 번호가 없으면 가장 늦게 끝나는 회차 (일정이 있는 것만)
function prevRun(){
  if(!E)return null;
  const same=S.courses.filter(c=>c.id!==E.id&&(E.pid?c.pid===E.pid:!!E.name&&c.name===E.name)&&SCH.get(c.id));if(!same.length)return null;
  const num=c=>parseInt(c.cohort),k=num(E),before=isNaN(k)?[]:same.filter(c=>num(c)<k),top=(l,f)=>l.reduce((a,c)=>f(c)>f(a)?c:a);
  return before.length?top(before,num):top(same,c=>SCH.get(c.id).end);
}
function paintPrev(){
  const el=$('#f-prev');if(!el)return;const p=(isNew||!isDate(E.start))?prevRun():null;el.hidden=!p;
  if(p)el.textContent=`앞 회차(${p.cohort||lab(p)}) 종료일 ${ymdw(toS(SCH.get(p.id).end))}${isDate(E.start)?'':' · 시작일 달력이 이 달부터 열립니다'}`;
}
function anchorOf(el){
  if(el.id==='f-start'){const p=prevRun();return p?toS(SCH.get(p.id).end):''}
  if(!isDate(E.start))return'';
  if(el.id==='o-to'||el.id==='v-to'||el.id==='s-to'){const f=$(el.id==='o-to'?'#o-from':el.id==='v-to'?'#v-from':'#s-from').value;return isDate(f)?f:E.start}
  return E.start;
}
function preDate(e){
  const el=e.target;if(!E||!el.matches?.('#f-start,#o-from,#o-to,#v-from,#v-to,#s-from,#s-to')||el.value||el.disabled)return;
  const a=anchorOf(el);if(!isDate(a))return;el.value=a;el.dataset.auto=a;el.classList.add('auto');
}
function paintEdit(){
  const o=ED?.k==='o',v=!!ED&&!o;
  $('#o-add').textContent=o?'수정 적용':'추가';$('#o-cancel').hidden=!o;$('#o-add').closest('.add').classList.toggle('ing',o);
  $('#v-add').textContent=v?'수정 적용':'추가';$('#v-cancel').hidden=!v;$('#v-add').closest('.add').classList.toggle('ing',v);
}
function clearRow(k){
  unauto(k==='o'?['o-from','o-to']:['v-from','v-to']);
  if(k==='o'){$('#o-from').value=$('#o-to').value=$('#o-memo').value='';$('#o-to').min=''}
  else{$('#v-from').value=$('#v-to').value=$('#v-h').value=$('#v-memo').value='';$('#v-to').min='';$('#v-end').checked=false;$('#v-mode').value='face';paintVMode()}
}
function cancelEdit(quiet){if(!ED)return;const k=ED.k==='o'?'o':'v';ED=null;clearRow(k);if(!quiet){eErr('');updateRes()}}
function editOff(i){
  const g=OG[i];if(!g)return;cancelEdit(true);ED={k:'o',ds:g.it.map(o=>o.d)};
  unauto(['o-from','o-to']);const a=g.it[0].d;$('#o-from').value=a;$('#o-to').min=a;$('#o-to').value=g.it.at(-1).d;$('#o-memo').value=g.it[0].m||'';
  eErr('');updateRes();$('#o-from').focus();
}
function editOv(i){
  const g=VG[i];if(!g)return;cancelEdit(true);ED={k:'v',ds:g.it.map(o=>o.d)};
  const o=g.it[0],a=o.d,holi=o.h!==0&&g.it.every(x=>!isWork(toN(x.d)));
  unauto(['v-from','v-to']);$('#v-mode').value=E.mode!=='online'&&o.mode==='online'?'online':holi?'hol':'face';$('#v-end').checked=false;paintVMode();
  $('#v-from').value=a;$('#v-to').min=a;$('#v-to').value=g.it.at(-1).d;$('#v-h').value=o.h==null?'':o.h;$('#v-memo').value=o.m||'';
  eErr('');updateRes();$('#v-from').focus();
}
function editMove(i){
  const m=E.mvs[i];if(!m)return;cancelEdit(true);ED={k:'m',mv:m};
  unauto(['v-from','v-to']);$('#v-mode').value='move';$('#v-end').checked=!m.to;paintVMode();
  $('#v-room').value=m.room;$('#v-from').value=m.d;$('#v-to').min=m.d;$('#v-to').value=m.to||'';$('#v-memo').value=m.m||'';
  eErr('');updateRes();$('#v-from').focus();
}
// 추가 버튼: 수정 중이면 원래 항목을 빼고 새 값으로 넣습니다. 입력이 잘못되면 원래 항목을 그대로 둡니다
function runAdd(k){
  const fn=k==='o'?addOff:addOv;
  if(!ED||(ED.k==='o')!==(k==='o'))return fn();
  const ed=ED,bak=[E.offs,E.ovs,E.mvs];
  if(ed.k==='m')E.mvs=E.mvs.filter(x=>x!==ed.mv);
  else{const ds=new Set(ed.ds);if(ed.k==='o')E.offs=E.offs.filter(o=>!ds.has(o.d));else E.ovs=E.ovs.filter(o=>!ds.has(o.d))}
  ED=null;
  if(fn())return;
  [E.offs,E.ovs,E.mvs]=bak;ED=ed;
}
// 삭제한 항목을 고치는 중이었다면 수정을 끝냅니다
const dropEd=hit=>{if(ED&&hit)cancelEdit(true)};
async function saveE(){
  readE();if(E.mode==='online')E.mvs=[];
  if(!canEdit())return;
  if(!E.pid){$('#f-pid').focus();return eErr('과정명을 고르세요. 목록에 없으면 ‘과정 정보 추가’를 누르세요.')}
  const dp=checkDup();if(dp){$('#f-cohort').focus();return eErr(`같은 과정의 ${E.cohort}이(가) 이미 있습니다`)}
  if(!(E.total>0))return eErr('과정 정보의 훈련시간을 확인하세요');
  if(E.trainees!=null&&!(Number.isInteger(E.trainees)&&E.trainees>=0&&E.trainees<=10000)){$('#f-tr').focus();return eErr('수강생은 0~10000 사이의 정수로 넣으세요')}
  if(!(E.daily>0)||E.daily>24){$('#f-daily').focus();return eErr('1일 훈련시간은 0보다 크고 24 이하여야 합니다')}
  if(E.room&&!isDate(E.start)){$('#f-start').focus();return eErr('강의장에 배정하려면 시작일을 입력하세요')}
  let r=isDate(E.start)?calc(E):null;
  if(isDate(E.start)&&!r)return eErr('일정을 계산할 수 없습니다');
  // 강사·멘토: 일정 밖으로 밀려난 투입은 정리하고, 남은 투입이 규칙(그날 시간·1인 하루 ${PMAX}시간)에 맞는지 확인합니다
  let staffDrop=0;
  if(E.staff?.length){
    const okN=new Set((r?.days||[]).map(d=>d.n)),keep=E.staff.filter(x=>okN.has(toN(x.d)));staffDrop=E.staff.length-keep.length;
    const iss=staffIssues({...E,staff:keep},r||{days:[]});if(iss.length){paintStaff();return eErr('강사·멘토: '+issueText(iss))}
    E.staff=keep;
  }
  // 일정이 늦어지고 같은 강의장에 이후 과정이 있으면 함께 미룰지 묻습니다
  const orig=isNew?null:S.courses.find(x=>x.id===E.id),r0=orig&&!orig.hidden&&orig.mode!=='online'&&orig.room===E.room?SCH.get(orig.id):null;
  let later=null;
  {const lp=laterPlan(E,r,r0);
    if(lp){
      const li=lp.ok?lp.moves.map(m=>`<li>${esc(lab(m.c))}: ${md(m.a0)}~${md(m.b0)} → <b>${md(m.a1)}~${md(m.b1)}</b>${m.more?' <span class="muted">(겹치지 않게 더 미룸)</span>':''}</li>`).join(''):lp.subs.map(o=>`<li>${esc(lab(o.x))} (${md(o.r.start)}~${md(o.r.end)})</li>`).join('');
      const v=await ask('이후 과정도 미룰까요?',`<p><b>${esc(lab(E))}</b> 종료일이 ${esc(ymdw(toS(r0.end)))} → <b>${esc(ymdw(toS(r.end)))}</b>로 훈련일 ${lp.delta}일 늦어집니다.</p>
        <p>같은 강의장(${esc(rname(E.room))})에 이후 배정된 과정이 ${lp.ok?lp.moves.length:lp.subs.length}개 있습니다.${lp.ok?` 모두 훈련일 ${lp.delta}일씩 미룰까요?`:''}</p><ul>${li}</ul>
        ${lp.ok?'<p class="muted">미루는 과정의 휴강·특정일·강의장 변경 날짜는 그대로 둡니다. 되돌리기로 원래대로 돌릴 수 있습니다.</p>':`<p class="muted">자동으로 미룰 수 없습니다: ${esc(lp.why)}</p>`}`,
        [{t:'돌아가기',v:null},{t:'이 과정만 저장',v:'only'},...(lp.ok?[{t:`이후 ${lp.moves.length}개 과정 미루기`,v:'push',p:1}]:[])]);
      if(!v)return;if(v==='push')later=lp.moves;
    }
  }
  const skip=new Set((later||[]).map(m=>m.c.id)),clashE=(room,rr)=>clash(room,rr,E.id).map(x=>({...x,cs:x.cs.filter(c=>!skip.has(c.id))})).filter(x=>x.cs.length);
  // 감춘 과정은 현황표에 없으므로 겹침을 따지지 않습니다 (다시 보이게 할 때 확인합니다)
  if(!E.hidden&&E.mode!=='online'&&E.room&&!isT(E.room)){
    const cl=clashE(E.room,r);
    if(cl.length){
      // 이미 저장돼 있던 겹침만 남은 경우는 막지 않고, 새로 생기는 대면 겹침은 막습니다
      const orig=S.courses.find(x=>x.id===E.id),old=new Set(orig&&orig.mode!=='online'&&orig.room===E.room?clash(E.room,SCH.get(orig.id),orig.id).map(x=>x.n):[]),neu=cl.filter(x=>!old.has(x.n));
      if(neu.length){
        const f=fit(E,E.room),btns=[{t:'돌아가기',v:null}];if(f!=null)btns.push({t:`${md(f)} 시작으로 바꿔 저장`,v:'fit',p:1});
        const v=await ask('대면 과정끼리 겹쳐 저장할 수 없습니다',`<p>${esc(rname(E.room))}${E.mvs.length?'·변경 강의장':''}에서 다른 대면 과정과 ${neu.length}일 겹칩니다.</p><p class="warn">${clashText(neu,E.room)}</p><p class="muted">시작일이나 강의장을 바꾸거나, 겹치는 날을 ‘특정일 교육시간·방식’에서 비대면으로 지정하거나 다른 강의장으로 ‘변경’하면 저장할 수 있습니다.</p>${f!=null?`<p class="okt">${ymdw(toS(f))}에 시작하면 겹치지 않습니다.</p>`:''}`,btns);
        if(v!=='fit')return;
        E.start=toS(f);$('#f-start').value=E.start;r=calc(E);
        if(later){const lp=laterPlan(E,r,r0);later=lp?.ok?lp.moves:null}
      }else{const v=await ask('이전부터 있던 겹침이 남아 있습니다',`<p>${esc(rname(E.room))}에서 이전부터 겹치던 ${cl.length}일이 그대로 남아 있습니다.</p><p class="warn">${clashText(cl,E.room)}</p>`,[{t:'돌아가기',v:null},{t:'그대로 저장',v:1}]);if(!v)return}
    }
  }
  const c=JSON.parse(JSON.stringify(E));c.color=okColor(c.color);c.ex=false;
  if(!commit(()=>{const i=S.courses.findIndex(x=>x.id===c.id);if(i<0)S.courses.push(c);else S.courses[i]=c;if(later)pushApply({moves:later})},(isNew?'등록했습니다 · ':'저장했습니다 · ')+lab(c)+(later?` · 이후 ${later.length}개 과정 미룸`:'')+(staffDrop?` · 과정 기간 밖 강사·멘토 배정 ${staffDrop}건 정리`:'')))return;
  $('#dlg').close();
}
// 훈련일(평일·공휴일 제외) 세기와 더하기
const wdBetween=(a,b)=>{let k=0;for(let n=a+1;n<=b;n++)if(isWork(n))k++;return k};
const addWork=(n,k)=>{while(k>0){n++;if(isWork(n))k--}return n};
// 일정이 늦어질 때 같은 강의장의 이후 과정을 늦어진 훈련일 수만큼 미루는 계획.
// 미룬 뒤에도 서로 겹치면 겹치지 않을 때까지 더 미룹니다. 휴강·특정일·강의장 변경 날짜는 그대로 둡니다.
function laterPlan(c2,r2,r0){
  if(!r0||!r2||c2.mode==='online'||!c2.room)return null;
  const delta=wdBetween(r0.end,r2.end);if(delta<1)return null;
  const subs=S.courses.filter(x=>x.id!==c2.id&&!x.hidden&&x.mode!=='online'&&x.room===c2.room).map(x=>({x,r:SCH.get(x.id)})).filter(o=>o.r&&o.r.start>r0.end).sort((p,q)=>p.r.start-q.r.start);
  if(!subs.length)return null;
  const occ=new Map(),put=r=>r.days.forEach(d=>{if(d.on)return;let z=occ.get(d.rm);if(!z)occ.set(d.rm,z=new Set());z.add(d.n)});put(r2);
  const ids=new Set([c2.id,...subs.map(o=>o.x.id)]),moves=[];
  for(const{x,r}of subs){
    const s0=addWork(r.start,delta);let st=s0,rr=calc(x,st),g=0;
    while(rr&&g<400&&rr.days.some(d=>!d.on&&occ.get(d.rm)?.has(d.n))){g++;st++;while(!isWork(st))st++;rr=calc(x,st)}
    if(!rr||g>=400)return{ok:false,delta,subs,why:`‘${lab(x)}’ 과정의 일정을 다시 만들 수 없습니다`};
    moves.push({c:x,a0:r.start,b0:r.end,a1:rr.start,b1:rr.end,more:rr.start>s0});put(rr);
  }
  for(const m of moves)for(const d of calc(m.c,m.a1).days){if(d.on)continue;const l=OCC.get(d.rm)?.get(d.n);if(l&&l.some(e=>!ids.has(e.c.id)&&!e.d.on))return{ok:false,delta,subs,why:`‘${lab(m.c)}’ 과정이 ${rname(d.rm)} ${md(d.n)}에 다른 과정과 겹치게 됩니다`}}
  return{ok:true,delta,moves};
}
function dupOf(c){const o={...JSON.parse(JSON.stringify(c)),id:uid(),room:'',start:'',offs:[],ovs:[],mvs:[],staff:[],ex:false,hidden:false,color:nextColor()};if(o.cut){o.total=Math.round((+o.total+ +o.cut)*100)/100;o.cut=0}o.cohort=c.pid?nextCohort(c.pid,null):/\d/.test(c.cohort)?c.cohort.replace(/\d+/,m=>String(+m+1)):c.cohort;return o}
async function delCourse(id){
  const c=S.courses.find(x=>x.id===id);if(!c)return false;
  const v=await ask('과정 삭제',`<p><b>${esc(eul(lab(c)))}</b> 삭제합니다. 되돌리기로 복구할 수 있습니다.</p>`,[{t:'취소',v:null},{t:'삭제',v:1,d:1}]);
  return !!v&&commit(()=>{S.courses=S.courses.filter(x=>x.id!==id)},'삭제했습니다 · '+lab(c));
}

/* ---------- export / backup ---------- */
let DL=null;
(async()=>{try{DL=await window.claude?.use?.('downloads')||null}catch(e){DL=null}document.documentElement.classList.toggle('dl',!!DL)})();
async function saveFile(name,data){
  if(!DL)return toast('이 화면에서는 파일 저장을 쓸 수 없습니다. 복사 기능을 이용하세요.');
  try{await DL.save({filename:name,data});toast('파일을 저장했습니다')}catch(e){if(e?.code!=='declined')toast('저장하지 못했습니다'+(e?.message?': '+e.message:''))}
}
function cv(rid,n){
  const l=OCC.get(rid)?.get(n)||[],on=isOn(rid),face=l.filter(e=>!e.d.on);
  if(face.length>1)return['중복: '+face.map(e=>lab(e.c)).join(' / '),''];
  if(l.length){const e=face[0]||l[0],tag=x=>lab(x.c)+(x.i===0?' (시작)':x.i===x.r.days.length-1?' (종료)':'')+(x.d.ex?' 휴일훈련':'')+(x.d.on&&!on?' (비대면)':'');return[[e,...l.filter(x=>x!==e)].map(tag).join(' / '),e.d.h]}
  const o=OFF.get(rid)?.get(n);if(o&&o.length)return['휴강 · '+lab(o[0]),''];return['',''];
}
function boardAOA(){
  const hr=new Set(S.view.hidR),[a,b]=range(),cols=boardCols().cols.filter(c=>!hr.has(c.id)),h1=['날짜','요일','구분'],h2=['','',''];
  cols.forEach(r=>{h1.push(r.name+(isT(r.id)?' (임시)':''),'');h2.push('과정','시간')});
  const rows=[h1,h2];
  for(let n=a;n<=b;n++){const row=[toS(n),WK[dow(n)],HOL.get(n)||''];cols.forEach(r=>row.push(...cv(r.id,n)));rows.push(row)}
  return{rows,cols};
}
async function copyText(txt,what){
  try{await navigator.clipboard.writeText(txt);toast(what+' 복사했습니다')}
  catch(e){ask('아래 내용을 직접 복사하세요',`<textarea class="cp" readonly>${esc(txt)}</textarea>`,[{t:'닫기',v:null}]);setTimeout(()=>{const t=$('#ask textarea');if(t){t.focus();t.select()}},60)}
}
let XP=null;
function loadX(){return XP||(XP=new Promise((res,rej)=>{if(window.XLSX)return res(window.XLSX);const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';s.onload=()=>window.XLSX?res(window.XLSX):rej();s.onerror=()=>{XP=null;rej()};document.head.appendChild(s)}))}
async function saveXlsx(){
  if(!DL)return;toast('엑셀 파일을 만드는 중입니다');let X;
  try{X=await loadX()}catch(e){return toast('엑셀 도구를 불러오지 못했습니다. ‘표 복사’를 이용하세요.')}
  const{rows,cols}=boardAOA(),ws=X.utils.aoa_to_sheet(rows);
  ws['!merges']=[{s:{r:0,c:0},e:{r:1,c:0}},{s:{r:0,c:1},e:{r:1,c:1}},{s:{r:0,c:2},e:{r:1,c:2}},...cols.map((c,i)=>({s:{r:0,c:3+i*2},e:{r:0,c:4+i*2}}))];
  ws['!cols']=[{wch:11},{wch:5},{wch:10},...cols.flatMap(()=>[{wch:22},{wch:5}])];
  const cs=X.utils.aoa_to_sheet([['과정명','현황표용','회차','방식','총 훈련시간','1일 훈련시간','강의장','상태','시작일','종료일','훈련일수','휴강일','특정일 교육시간·방식','메모'],...S.courses.slice().sort(byStart).map(c=>{const r=SCH.get(c.id);return[c.name,c.short,c.cohort,kindOf(c)[0],c.total,c.daily,placeLong(c),status(c)[0],r?toS(r.start):c.start,r?toS(r.end):'',r?r.days.length:'',c.offs.map(o=>o.d+(o.m?' '+o.m:'')).join(', '),[...c.ovs.map(o=>o.d+' '+(o.h==null?'기본':fh(o.h)+'시간')+(o.mode==='online'?' 비대면':'')+(o.m?' '+o.m:'')),...c.mvs.map(m=>m.d+(m.to?(m.to!==m.d?'~'+m.to:''):'~끝')+' '+rname(m.room)+' 변경'+(m.m?' '+m.m:''))].join(', '),c.memo]})]);
  cs['!cols']=[{wch:34},{wch:12},{wch:8},{wch:8},{wch:10},{wch:10},{wch:24},{wch:9},{wch:11},{wch:11},{wch:8},{wch:30},{wch:30},{wch:20}];
  const hs=X.utils.aoa_to_sheet([['날짜','요일','이름'],...S.holidays.slice().sort((a,b)=>a.d<b.d?-1:1).map(h=>[h.d,WK[dow(toN(h.d))],h.n])]);
  const rs=X.utils.aoa_to_sheet([['구분','순서','시설 이름','정원','면적(㎡)','호실'],...S.rooms.map((r,i)=>['강의실',i+1,r.name,r.cap,r.area,r.ho]),...S.meets.map((r,i)=>['회의실',i+1,r.name,r.cap,r.area,r.ho])]);rs['!cols']=[{wch:7},{wch:6},{wch:16},{wch:8},{wch:10},{wch:10}];
  const bs=X.utils.aoa_to_sheet(booksAOA(true));bs['!cols']=[{wch:14},{wch:12},{wch:12},{wch:6},{wch:16},{wch:34},{wch:9}];
  const wb=X.utils.book_new();X.utils.book_append_sheet(wb,ws,'강의장 현황');X.utils.book_append_sheet(wb,cs,'과정 목록');
  const frows=[];for(const c of S.courses.slice().sort(byStart)){const f=feeOf(c),pr=progOf(c);if(f.ok)f.rows.forEach(x=>frows.push([c.name,c.cohort,f.biz,x.label,x.from!=null?toS(x.from):'',x.to!=null?toS(x.to):'',x.days??'',x.h??f.h??'',f.price,f.n,x.amount,x.pay?ymTxt(x.pay):'']));else frows.push([c.name,c.cohort,pr?pr.biz:'',f.note,'','','','',pr?.price??'',c.trainees??'','',''])}
  const fs=X.utils.aoa_to_sheet([['과정명','회차','사업명','구분','기간 시작','기간 끝','훈련일','시간','단가','수강생','금액(원)','지급 예정월'],...frows]);fs['!cols']=[{wch:34},{wch:8},{wch:8},{wch:14},{wch:11},{wch:11},{wch:7},{wch:7},{wch:9},{wch:7},{wch:14},{wch:10}];X.utils.book_append_sheet(wb,fs,'훈련비');
  const ps=X.utils.aoa_to_sheet([['사업명','과정명','현황표용','훈련시간','단가','배정 수'],...S.programs.map(x=>[x.biz,x.name,x.short,x.total,x.price??'',runsOf(x.id).length])]);ps['!cols']=[{wch:8},{wch:34},{wch:14},{wch:8},{wch:9},{wch:8}];X.utils.book_append_sheet(wb,ps,'과정 정보');X.utils.book_append_sheet(wb,rs,'시설 정보');X.utils.book_append_sheet(wb,bs,'회의실 예약');X.utils.book_append_sheet(wb,hs,'공휴일');
  const[ra,rb]=range();
  await saveFile(`강의장_사용현황_${toS(ra).slice(0,7)}~${toS(rb).slice(0,7)}.xlsx`,X.write(wb,{bookType:'xlsx',type:'array'}));
}
async function importText(t){
  let o;try{o=JSON.parse(t)}catch(e){return toast('백업 내용을 읽을 수 없습니다')}
  if(!o||!Array.isArray(o.courses))return toast('강의장 관리 백업 형식이 아닙니다');
  const n=linkPrograms(norm(o)),exN=MODE.db?n.courses.filter(c=>c.ex).length:0;if(exN)n.courses=n.courses.filter(c=>!c.ex);if(MODE.db)n.programs=n.programs.filter(x=>!x.ex||n.courses.some(c=>c.pid===x.id));
  const add=n.courses.filter(c=>!S.courses.some(x=>x.id===c.id)),exTxt=exN?`<p class="muted">백업에 들어 있던 예시 과정 ${exN}개는 DB에 넣지 않습니다.</p>`:'';
  const v=MODE.db
    ?await ask('백업 불러오기',`<p>백업에는 과정 ${n.courses.length}개, 임시 강의장 ${n.temps.length}개, 회의실 예약 ${n.books.length}건, 공휴일 ${n.holidays.length}일이 들어 있습니다.</p><ul><li><b>없는 과정만 추가</b>: DB에 없는 과정 ${add.length}개만 더합니다(지금 있는 회의실의 새 예약도 함께). DB에 있는 과정·시설·공휴일은 그대로 둡니다.</li><li><b>전체 바꾸기</b>: 함께 쓰는 DB 전체가 백업 내용으로 바뀝니다.</li></ul>${exTxt}`,[{t:'취소',v:null},{t:'전체 바꾸기',v:'all',d:1},{t:'없는 과정만 추가',v:'add',p:1}])
    :await ask('백업 불러오기',`<p>과정 ${n.courses.length}개, 임시 강의장 ${n.temps.length}개, 공휴일 ${n.holidays.length}일을 불러와 이 예시 화면에 보여 줍니다. 저장되지는 않습니다.</p>`,[{t:'취소',v:null},{t:'불러오기',v:'all',p:1}]);
  if(v==='add'){
    // 회의실 예약: 지금 있는 회의실에, 아직 없는 예약만 더합니다
    const ms=new Set(S.meets.map(m=>m.id)),bk=n.books.filter(b=>ms.has(b.room)&&!S.books.some(x=>x.id===b.id));
    if(!add.length&&!bk.length)return toast('DB에 없는 새 과정·회의실 예약이 없습니다');const ids=new Set([...S.rooms,...S.temps].map(r=>r.id)),raw=new Map(o.courses.map(c=>[c&&c.id,c])),ad=adopt(add,n.programs);commit(()=>{S.programs.push(...ad.programs);for(const c of ad.courses){const rm=raw.get(c.id)?.room||'';S.courses.push({...c,room:c.mode==='online'||!ids.has(rm)?'':rm})}S.books.push(...bk.map(b=>({...b})))},[add.length?`과정 ${add.length}개`:'',bk.length?`회의실 예약 ${bk.length}건`:''].filter(Boolean).join(', ')+'을 추가했습니다')}
  else if(v==='all')commit(()=>{S={...n,view:S.view}},'백업을 불러왔습니다');
}

/* ---------- NeonDB sync ---------- */
const OPKEY={rooms:'id',programs:'id',courses:'id',holidays:'d',inst:'id',books:'id'};
// 키 순서와 상관없이 같은 내용이면 같은 문자열이 되도록 비교합니다
const canon=v=>JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.keys(x).sort().reduce((a,y)=>(a[y]=x[y],a),{}):x);
function roomRows(s){return[...s.rooms.map((r,i)=>({id:r.id,kind:'room',name:r.name,cap:r.cap,area:r.area,ho:r.ho,sort:i,hidden:!!r.hidden})),...s.temps.map((t,i)=>({id:t.id,kind:'temp',name:t.name,cap:'',area:'',ho:'',sort:i,hidden:false})),...(s.meets||[]).map((r,i)=>({id:r.id,kind:'meeting',name:r.name,cap:r.cap,area:r.area,ho:r.ho,sort:i,hidden:!!r.hidden}))]}
const rowsOf=(s,t)=>t==='rooms'?roomRows(s):t==='programs'?s.programs:t==='courses'?s.courses:t==='inst'?(s.inst||[]).map((x,i)=>({...x,sort:i})):t==='books'?(s.books||[]):s.holidays;
function diffList(a,b,key,out){const A=new Map(a.map(x=>[x[key],canon(x)]));const B=new Set();for(const x of b){B.add(x[key]);if(A.get(x[key])!==canon(x))out.upsert.push(x)}for(const k of A.keys())if(!B.has(k))out.delete.push(k)}
const emptyOps=()=>Object.fromEntries(Object.keys(OPKEY).map(t=>[t,{upsert:[],delete:[]}]));
const emptyBase=()=>Object.fromEntries(Object.keys(OPKEY).map(t=>[t,{}]));
function diff(a,b){const o=emptyOps();for(const t of Object.keys(OPKEY))diffList(rowsOf(a,t),rowsOf(b,t),OPKEY[t],o[t]);return o}
const opsEmpty=o=>Object.values(o).every(t=>!t.upsert.length&&!t.delete.length);
const opsCount=o=>Object.values(o).reduce((a,t)=>a+t.upsert.length+t.delete.length,0);
function mergeOps(a,b){const o={};for(const t of Object.keys(OPKEY)){const k=OPKEY[t],up=new Map((a[t]?.upsert||[]).map(x=>[x[k],x])),del=new Set(a[t]?.delete||[]);for(const x of b[t]?.upsert||[]){up.set(x[k],x);del.delete(x[k])}for(const d of b[t]?.delete||[]){del.add(d);up.delete(d)}o[t]={upsert:[...up.values()],delete:[...del]}}return o}
// 대기 중인 변경: ops(보낼 내용) + base(고치기 시작할 때의 DB 값) — 충돌 판단에 씁니다
function combine(p,q){const base={};for(const t of Object.keys(OPKEY))base[t]={...(q.base?.[t]||{}),...(p.base?.[t]||{})};return{ops:mergeOps(p.ops,q.ops),base,at:Math.max(p.at||0,q.at||0)}}
// 저장 대기 중인 변경은 메모리에만 둡니다 (브라우저에 남기지 않음)
function keepPending(){if(MODE.offline&&booted)renderNote()}
const isConn=e=>e&&(e.name==='TypeError'||e.name==='AbortError'||e.noapi||e.status>=500);
function setOffline(on,msg){const was=MODE.offline;MODE.offline=on;if(on)setSync('offline',/fetch|network|abort/i.test(msg||'')?'서버에 연결할 수 없습니다':msg);if(was!==on&&booted)renderNote()}
let retryT=0;function retry(){clearTimeout(retryT);retryT=setTimeout(flush,Math.min(15000,1500*2**MODE.fail))}
function queue(before){
  const ops=diff(before,dataOf(S));if(opsEmpty(ops))return;
  const base=emptyBase();
  for(const t of Object.keys(OPKEY)){const k=OPKEY[t],B=new Map(rowsOf(before,t).map(x=>[x[k],canon(x)]));for(const key of[...ops[t].upsert.map(x=>x[k]),...ops[t].delete])base[t][key]=B.get(key)??null}
  const p={ops,base,at:Date.now()};
  MODE.pending=MODE.pending?combine(MODE.pending,p):p;keepPending();flush();
}
// DB 우선: 그사이 다른 사람이 바꾼 항목은 내 변경을 버리고 DB 내용을 그대로 둡니다
function dropConflicts(p,st){
  const srv=norm({...st,v:4,view:S.view}),lost=[];
  for(const t of Object.keys(OPKEY)){
    const k=OPKEY[t],now=new Map(rowsOf(srv,t).map(x=>[x[k],x])),same=key=>p.base?.[t]&&Object.hasOwn(p.base[t],key)&&p.base[t][key]===(now.has(key)?canon(now.get(key)):null);
    const name=(key,x)=>t==='courses'?lab(now.get(key)||x||{name:key}):t==='rooms'||t==='programs'?((now.get(key)||x)?.name||key):dot(key);
    p.ops[t].upsert=p.ops[t].upsert.filter(x=>{if(same(x[k]))return true;lost.push(name(x[k],x));return false});
    p.ops[t].delete=p.ops[t].delete.filter(key=>{if(same(key))return true;lost.push(name(key));return false});
  }
  return lost;
}
async function api(path,opt={}){
  const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),15000);
  try{
    const r=await fetch('/api/'+path,{method:opt.method||'GET',body:opt.body,headers:{'content-type':'application/json',...(MODE.key?{'x-app-key':MODE.key}:{})},cache:'no-store',signal:ctl.signal});
    if(!(r.headers.get('content-type')||'').includes('application/json')){const e=new Error(r.status>=500?'서버 오류 '+r.status+' (Worker 로그를 확인하세요)':'API가 없습니다');if(r.status>=500)e.status=r.status;else e.noapi=true;throw e}
    if(r.status===404||r.status===405){const e=new Error('API가 없습니다');e.noapi=true;throw e}
    const d=await r.json();
    if(r.status===401){const e=new Error(d.error||'접속 키가 필요합니다');e.auth=true;throw e}
    if(!r.ok){const e=new Error(d.error||'서버 오류 '+r.status);e.status=r.status;throw e}
    return d;
  }finally{clearTimeout(t)}
}
// 서버(src/core.js)가 화면보다 예전 버전이면 새 항목(회의실 구분·예약·강사 순서)을 모르고 버리므로 저장을 막습니다
const API_NEED=12;
function applyServer(st){MODE.rev=st.revision;MODE.api=+st.api||0;MODE.oldApi=MODE.api<API_NEED;S=norm({...st,v:4,view:S.view});save()}
function setSync(st,err){MODE.status=st;MODE.err=err||'';if(st==='saved'){const d=new Date();MODE.at=pad(d.getHours())+':'+pad(d.getMinutes())}const b=$('#sync');if(!b)return;
  const t={preview:'예시 화면 · 저장 안 됨',saving:'DB에 저장 중…',saved:'DB 저장됨 · '+MODE.at,error:'저장 안 됨 · 다시 시도',offline:'연결 끊김 · 읽기 전용'}[st]||'';
  renderVer();b.textContent=t;b.className='sync s-'+st;b.title=st==='error'||st==='offline'?MODE.err:st==='preview'?'NeonDB에 연결되지 않은 예시 화면이라 아무것도 저장되지 않습니다':'NeonDB에 저장됩니다. 다른 사람이 바꾼 내용은 1분마다 불러옵니다.'}
// 버전 정보: 머리글 제목 옆 'v…' 버튼과 공휴일·백업 탭의 '버전 정보' 카드
function verHTML(){
  const srv=!MODE.db?'<span class="muted">연결 안 됨 (예시 화면)</span>':!MODE.api?'<span class="muted">확인 중…</span>':MODE.oldApi?`<span class="bad">API ${MODE.api} · 서버 파일이 오래됐습니다 (src 파일을 다시 배포해 주세요, 필요 ${API_NEED} 이상)</span>`:`API ${MODE.api} <span class="okt">· 화면과 맞음</span>`;
  return`<dl class="verl"><div><dt>화면</dt><dd><b>v${APP_VERSION}</b> <span class="muted">(public 파일)</span></dd></div><div><dt>서버</dt><dd>${srv}</dd></div><div><dt>저장</dt><dd>${MODE.db?'NeonDB':'이 브라우저 (예시)'}</dd></div></dl>
  <details class="chg"><summary>변경 기록</summary><ul>${CHANGES.map(([v,t])=>`<li><b>v${v}</b> ${esc(t)}</li>`).join('')}</ul></details>`}
function renderVer(){for(const b of $$('.ver')){b.textContent='v'+APP_VERSION;b.title=`강의장 사용 관리 v${APP_VERSION}${MODE.api?` · 서버 API ${MODE.api}`:''} · 눌러서 버전 정보 보기`;b.classList.toggle('bad',!!(MODE.db&&MODE.oldApi))}
  const c=$('#verInfo');if(c){const o=c.querySelector('details.chg')?.open;c.innerHTML=verHTML();if(o)c.querySelector('details.chg').open=true}}
function lostNote(lost){if(lost.length)toast(`다른 사람이 먼저 바꾼 ${lost.length}건은 DB 내용을 유지했습니다: ${lost.slice(0,3).join(', ')}${lost.length>3?' 외':''}`)}
async function flush(){
  if(!MODE.db||MODE.busy||!MODE.pending)return;
  clearTimeout(retryT);const p=MODE.pending,sent=MODE.rev;MODE.pending=null;MODE.busy=true;setSync('saving');
  try{
    const st=await api('sync',{method:'POST',body:JSON.stringify({ops:p.ops,baseRevision:sent})});
    MODE.busy=false;MODE.fail=0;setOffline(false);
    const others=st.revision!==sent+1;
    if(MODE.pending){if(others){lostNote(dropConflicts(MODE.pending,st));clearHist()}MODE.rev=st.revision;keepPending();return opsEmpty(MODE.pending.ops)?(MODE.pending=null,keepPending(),applyServer(st),render(),setSync('saved')):flush()}
    keepPending();if(others)clearHist();applyServer(st);render();setSync('saved');
  }catch(e){
    MODE.busy=false;
    if(e.status===409){
      const all=MODE.pending?combine(p,MODE.pending):p;MODE.pending=all;keepPending();
      let st;try{st=await api('state')}catch(x){if(isConn(x))setOffline(true,x.message);else setSync('error',x.message);MODE.fail++;return retry()}
      lostNote(dropConflicts(all,st));MODE.rev=st.revision;clearHist();
      if(opsEmpty(all.ops)){MODE.pending=null;keepPending();applyServer(st);render();setSync('saved');return}
      keepPending();return flush();
    }
    if(e.status===400||e.status===413){MODE.pending=null;keepPending();setSync('error',e.message);toast('저장하지 못했습니다: '+e.message);return reloadDb()}
    MODE.pending=MODE.pending?combine(p,MODE.pending):p;
    if(e.auth){setSync('error',e.message);const k=await askKey(e.message);if(k){setKey(k);flush()}return}
    if(isConn(e))setOffline(true,e.message);else setSync('error',e.message);
    keepPending();MODE.fail++;retry();
  }
}
async function reloadDb(note){try{const st=await api('state');setOffline(false);applyServer(st);clearHist();render();setSync('saved');if(note)toast(note)}catch(e){if(isConn(e))setOffline(true,e.message);else setSync('error',e.message)}}
let lastPoll=0;
async function poll(){
  if(!MODE.db||MODE.busy||Date.now()-lastPoll<4000)return;lastPoll=Date.now();
  if(MODE.pending)return flush();
  try{const r=await api('revision');setOffline(false);if(r.revision!==MODE.rev&&!MODE.busy&&!MODE.pending)await reloadDb('다른 사용자가 바꾼 내용을 불러왔습니다');else if(MODE.status!=='saving')setSync('saved')}catch(e){if(e.auth)return;if(isConn(e))setOffline(true,e.message);else setSync('error',e.message)}
}
function setKey(k){MODE.key=k;try{sessionStorage.setItem(KKEY,k)}catch(e){}}
async function askKey(msg){const v=await ask('접속 키 입력',`<p>${esc(msg||'이 강의장 관리 페이지는 접속 키가 필요합니다.')}</p><input id="akey" type="password" autocomplete="current-password" style="width:100%" aria-label="접속 키">`,[{t:'취소',v:null},{t:'확인',v:1,p:1}]);return v?($('#akey')?.value||'').trim():''}
function bootScreen(msg,retry){const b=$('#boot');b.hidden=false;$('#bootMsg').textContent=msg||'';$('#bootRetry').hidden=!retry;$('#bootHint').hidden=!retry;return new Promise(res=>{$('#bootRetry').onclick=()=>{$('#bootRetry').hidden=true;$('#bootMsg').textContent='다시 연결하는 중입니다';res()}})}
// 지난번에 DB로 보내지 못한 변경: 자동으로 덮어쓰지 않고 먼저 묻습니다
async function resumePending(){
  const raw=readJSON(PKEY);if(!raw)return;
  const p=raw.ops?raw:{ops:raw,base:null,at:0},n=opsCount(p.ops);
  if(!n)return drop(PKEY);
  const when=p.at?new Date(p.at).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'이전';
  const v=await ask('저장되지 못한 변경이 남아 있습니다',`<p>이 브라우저에 DB로 보내지 못한 변경 ${n}건이 남아 있습니다 (${esc(when)}).</p><p class="muted">화면에는 DB 내용을 보여 주고 있습니다. 반영하더라도 그사이 다른 사람이 바꾼 항목은 DB 내용을 그대로 둡니다.</p>`,[{t:'버리고 DB 내용 사용',v:'drop'},{t:'남은 변경 반영',v:'send',p:1}]);
  if(v==='drop'){drop(PKEY);toast('남은 변경을 버리고 DB 내용을 사용합니다');return}
  if(v!=='send')return;
  drop(PKEY);
  if(!p.base){p.base=emptyBase();MODE.pending=p;keepPending();const st={...dataOf(S),revision:MODE.rev};lostNote(dropConflicts(p,st));if(opsEmpty(p.ops)){MODE.pending=null;keepPending();return}}
  MODE.pending=p;keepPending();flush();
}
let booted=false;
// claude.ai 안이나 파일로 연 화면은 DB에 연결할 수 없으므로 저장하지 않는 예시 화면으로 엽니다
const framed=(()=>{try{return window.top!==window.self}catch(e){return true}})();
const previewHost=location.protocol==='file:'||typeof window.claude?.use==='function'||window.origin==='null'||/(^|\.)claude\.(ai|site)$|claudeusercontent/i.test(location.hostname);
function startPreview(legacy){MODE.preview=true;MODE.db=false;S={...fresh(true),view:S.view};MODE.localLeft=legacy&&Array.isArray(legacy.courses)?legacy.courses.filter(c=>c&&!c.ex).length:0;if(!MODE.localLeft)drop(KEY);setSync('preview')}
async function boot(){
  // 예전 버전이 localStorage에 남긴 값 정리: 접속 키는 이 탭(sessionStorage)으로 옮기고 지웁니다
  try{MODE.key=sessionStorage.getItem(KKEY)||localStorage.getItem(KKEY)||'';if(MODE.key)sessionStorage.setItem(KKEY,MODE.key)}catch(e){}
  drop(KKEY);drop(CKEY);
  const legacy=readJSON(KEY);
  if(previewHost)startPreview(legacy);
  else for(let tries=0;;tries++){
    try{
      const st=await api('state');
      MODE.db=true;applyServer(st);clearHist();
      // 예전 버전이 이 브라우저에 저장해 둔 과정 중 DB에 없는 것은 섞지 않고 따로 알려 줍니다
      MODE.localLeft=legacy&&Array.isArray(legacy.courses)?legacy.courses.filter(c=>c&&!c.ex&&!S.courses.some(x=>x.id===c.id)).length:0;
      if(!MODE.localLeft)drop(KEY);
      setSync('saved');break;
    }catch(e){
      if(e.auth){const k=await askKey(e.message);if(k){setKey(k);continue}await bootScreen('접속 키가 있어야 데이터를 볼 수 있습니다.',true);continue}
      if(framed&&!tries&&(e.noapi||e.name==='TypeError')){startPreview(legacy);break}
      await bootScreen((e.noapi?'서버에서 API를 찾지 못했습니다. Worker 배포 상태를 확인하세요.':e.name==='AbortError'?'서버 응답이 늦습니다.':e.name==='TypeError'?'서버에 연결할 수 없습니다. 인터넷 연결을 확인하세요.':e.message)+' ',true);
    }
  }
  $('#boot').hidden=true;booted=true;route();
  if(MODE.db){await resumePending();setInterval(()=>{if(!document.hidden&&(MODE.offline||Date.now()-lastPoll>=60000))poll()},15000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)poll()});addEventListener('focus',poll)}
}
addEventListener('beforeunload',e=>{if(MODE.pending||MODE.busy){e.preventDefault();e.returnValue=''}});

/* ---------- routing / render ---------- */
/* ---------- 강사·멘토 ---------- */
// 투입 기록: 과정마다 staff:[{d 날짜, p 강사 id, r 't' 강사 | 'm' 멘토, h 시간(비우면 그날 훈련시간 전체)}]
const ROLE={t:'강사',m:'멘토'},PMAX=8;
const instOf=id=>S.inst.find(x=>x.id===id);
const iname=id=>instOf(id)?.name||'(삭제된 사람)';
// 그날 실제 투입시간: 시간을 비웠으면 그날 훈련시간 전체, 적었으면 그날 훈련시간을 넘지 않게
const effH=(s,dh)=>dh==null?0:s.h==null?dh:Math.min(+s.h,dh);
const dayMap=r=>new Map((r?.days||[]).map(d=>[d.n,d.h]));
// 사람·날짜별 투입(감춘 과정 제외): build() 때마다 다시 만듭니다
let PLOAD=new Map();
function buildLoad(){
  PLOAD=new Map();
  for(const c of S.courses){if(c.hidden||!c.staff?.length)continue;const r=SCH.get(c.id);if(!r)continue;const m=dayMap(r);
    for(const s of c.staff||[]){const n=toN(s.d),dh=m.get(n);if(dh==null)continue;const k=s.p+'|'+n;let l=PLOAD.get(k);if(!l)PLOAD.set(k,l=[]);l.push({c,r:s.r,h:effH(s,dh)})}}
}
const loadOf=(p,n,except)=>(PLOAD.get(p+'|'+n)||[]).filter(x=>x.c.id!==except).reduce((t,x)=>t+x.h,0);
// 한 과정의 강사·멘토 합계 [{p,r,h,days,from,to}]
function staffSum(c,r){
  const m=dayMap(r),g=new Map();
  for(const s of c.staff||[]){const n=toN(s.d),dh=m.get(n);if(dh==null)continue;const k=s.p+'|'+s.r;let o=g.get(k);if(!o)g.set(k,o={p:s.p,r:s.r,h:0,days:0,from:n,to:n});o.h+=effH(s,dh);o.days++;o.from=Math.min(o.from,n);o.to=Math.max(o.to,n)}
  return[...g.values()].sort((a,b)=>a.r<b.r?1:a.r>b.r?-1:b.h-a.h);
}
const sumText=l=>l.map(x=>`${ROLE[x.r]} ${esc(iname(x.p))} ${fh(x.h)}시간`).join(' · ');
// 규칙 검사: 기간 밖, 멘토 1인 시간 > 그날 시간, 강사 합 > 그날 시간, 1인 하루 합 > 8시간(다른 과정 포함)
function staffIssues(c,r,only){
  const m=dayMap(r),out=[],by=new Map();
  for(const s of c.staff||[]){const n=toN(s.d);(by.get(n)||by.set(n,[]).get(n)).push(s)}
  for(const[n,l]of [...by].sort((a,b)=>a[0]-b[0])){
    if(only&&!only.has(n))continue;
    const dh=m.get(n);if(dh==null){out.push(`${md(n)}은 과정 훈련일이 아닙니다`);continue}
    for(const s of l)if(s.h!=null&&+s.h>dh)out.push(`${md(n)} ${ROLE[s.r]} ${iname(s.p)}: 투입 ${fh(s.h)}시간이 그날 훈련시간 ${fh(dh)}시간을 넘습니다`);
    const lt=l.filter(s=>s.r==='t').reduce((t,s)=>t+effH(s,dh),0);
    if(lt>dh+1e-9)out.push(`${md(n)} 강사 투입 합계 ${fh(lt)}시간이 그날 훈련시간 ${fh(dh)}시간을 넘습니다`);
    const per=new Map();for(const s of l)per.set(s.p,(per.get(s.p)||0)+effH(s,dh));
    for(const[p,h]of per){const tot=h+loadOf(p,n,c.id);if(tot>PMAX+1e-9)out.push(`${md(n)} ${iname(p)}: 다른 과정 포함 하루 ${fh(tot)}시간 (1인 하루 최대 ${PMAX}시간)`)}
  }
  return out;
}
const issueText=l=>l.slice(0,4).join(' / ')+(l.length>4?` 외 ${l.length-4}건`:'');
// 기간(또는 하루) 안의 과정 훈련일에 투입을 넣습니다. 같은 사람·구분·날짜는 새 값으로 바꿉니다
function staffPut(c,r,{p,role,a,b,h}){
  if(!r)return{err:'시작일을 먼저 넣어 일정을 계산하세요'};
  if(!p)return{err:'강사·멘토를 고르세요'};
  if(!isDate(a))return{err:'투입 날짜를 고르세요'};
  const x=toN(a),y=isDate(b)?toN(b):x;if(y<x)return{err:'끝나는 날이 시작일보다 빠릅니다'};
  if(x<r.start||y>r.end)return{err:`과정 기간(${dot(toS(r.start))}~${dot(toS(r.end))}) 안의 날짜만 지정할 수 있습니다`};
  const ns=r.days.filter(d=>d.n>=x&&d.n<=y).map(d=>d.n);if(!ns.length)return{err:'그 기간에는 과정 훈련일이 없습니다'};
  if(h!=null&&!(h>0&&h<=24))return{err:'투입시간은 0보다 크고 24시간 이하로 넣으세요'};
  const keep=(c.staff||[]).filter(s=>!(s.p===p&&s.r===role&&ns.includes(toN(s.d)))),add=ns.map(n=>({d:toS(n),p,r:role,h}));
  const t={...c,staff:[...keep,...add].sort((u,v)=>u.d<v.d?-1:u.d>v.d?1:0)},iss=staffIssues(t,r,new Set(ns));
  if(iss.length)return{err:issueText(iss)};
  return{staff:t.staff,n:ns.length};
}
// 목록용 묶음: 같은 사람·구분·시간이 이어지는 훈련일끼리
function staffGroups(c,r){
  const m=dayMap(r),idx=new Map((r?.days||[]).map((d,i)=>[d.n,i])),l=[...(c.staff||[])].sort((u,v)=>u.p<v.p?-1:u.p>v.p?1:u.r<v.r?-1:u.r>v.r?1:u.d<v.d?-1:1),gs=[];
  for(const s of l){const n=toN(s.d),i=idx.get(n),g=gs[gs.length-1];
    if(g&&g.p===s.p&&g.r===s.r&&g.h===s.h&&i!=null&&g.li!=null&&i===g.li+1){g.it.push(s);g.li=i;g.to=n;g.sum+=effH(s,m.get(n))}
    else gs.push({p:s.p,r:s.r,h:s.h,it:[s],li:i??null,from:n,to:n,out:i==null,sum:effH(s,m.get(n))})}
  return gs.sort((a,b)=>a.from-b.from||(a.r<b.r?1:-1));
}
// 과정을 끌어 옮기거나 뒤로 밀면 강사·멘토 투입도 같은 ‘몇째 훈련일’로 따라 옮깁니다 (r0: 옮기기 전 일정)
function moveStaff(t,r0){
  if(!t?.staff?.length)return;const r1=calc(t);if(!r0||!r1){t.staff=[];return}
  const idx=new Map(r0.days.map((d,i)=>[d.n,i])),seen=new Set();
  t.staff=t.staff.map(x=>{const i=idx.get(toN(x.d)),d=i==null?null:r1.days[i];return d?{...x,d:toS(d.n)}:null})
    .filter(x=>{if(!x)return false;const k=x.d+'|'+x.p+'|'+x.r;if(seen.has(k))return false;seen.add(k);return true});
}
// 기간이 줄어 훈련일이 아니게 된 날의 투입은 지웁니다
function fitStaff(t){if(!t?.staff?.length)return;const r=calc(t),ok=new Set((r?.days||[]).map(d=>d.n));t.staff=t.staff.filter(x=>ok.has(toN(x.d)))}
let SG=[],SED=null;
function paintStaff(){
  const ul=$('#s-list');if(!ul)return;
  const r=isDate(E.start)?calc(E):null;SG=staffGroups(E,r);
  ul.innerHTML=SG.length?SG.map((g,i)=>`<li class="${g.out?'out':''}${SED&&SED.i===i?' ing':''}"><span class="sp"><i class="rl ${g.r}">${ROLE[g.r]}</i><b>${esc(iname(g.p))}</b></span><span class="mm"><span class="dt">${g.from===g.to?ymdw(toS(g.from)):`${ymdw(toS(g.from))} ~ ${ymdw(toS(g.to))}`}</span><br>${g.it.length}일 · ${g.h==null?'그날 시간 전체':fh(g.h)+'시간/일'}${g.out?' <em>기간 밖</em>':` · 합계 ${fh(g.sum)}시간`}</span><span class="xb"><button type="button" class="btn sm" data-se="${i}">수정</button><button type="button" class="btn sm" data-sd="${i}">삭제</button></span></li>`).join(''):'<li class="emp">없음</li>';
  const sum=r?staffSum(E,r):[];
  $('#s-sum').innerHTML=sum.length?`<div class="ssum"><b>투입 합계</b>${sum.map(x=>`<span class="chip"><i class="rl ${x.r}">${ROLE[x.r]}</i>${esc(iname(x.p))} <b>${fh(x.h)}시간</b><small>${x.days}일</small></span>`).join('')}</div>`:'';
  const sel=$('#s-p'),cur=sel.value;
  sel.innerHTML=`<option value="">${S.inst.length?'이름 선택':'먼저 강사를 등록하세요'}</option>`+[...S.inst].sort((a,b)=>a.name.localeCompare(b.name,'ko')).map(x=>`<option value="${x.id}">${esc(x.name)}${x.org||x.job?` (${esc([x.org,x.job].filter(Boolean).join(' · '))})`:''}</option>`).join('');
  if(S.inst.some(x=>x.id===cur))sel.value=cur;
  const f=$('#s-from'),t=$('#s-to');if(r){f.min=t.min=toS(r.start);f.max=t.max=toS(r.end);if(isDate(f.value))t.min=f.value}else{f.min=t.min=f.max=t.max=''}
  $('#s-add').textContent=SED?'수정 적용':'추가';$('#s-cancel').hidden=!SED;$('#s-add').closest('.add').classList.toggle('ing',!!SED);
}
function clearStaffRow(){$('#s-from').value=$('#s-to').value=$('#s-h').value='';unauto(['s-from','s-to'])}
function staffAdd(){
  const r=isDate(E.start)?calc(E):null,hv=$('#s-h').value.trim(),h=hv===''?null:+hv;
  const base=SED?{...E,staff:E.staff.filter(s=>!SED.keys.has(s.d+'|'+s.p+'|'+s.r))}:E;
  const res=staffPut(base,r,{p:$('#s-p').value,role:$('#s-role').value,a:$('#s-from').value,b:$('#s-to').value,h});
  if(res.err)return eErr(res.err);
  E.staff=res.staff;SED=null;clearStaffRow();eErr('');updateRes();
}
function staffEdit(i){
  const g=SG[i];if(!g)return;SED={i,keys:new Set(g.it.map(s=>s.d+'|'+s.p+'|'+s.r))};
  $('#s-role').value=g.r;$('#s-p').value=g.p;$('#s-from').value=toS(g.from);$('#s-to').value=toS(g.to);$('#s-h').value=g.h??'';unauto(['s-from','s-to']);
  eErr('');paintStaff();$('#s-from').focus();
}
function staffDel(i){const g=SG[i];if(!g)return;const ks=new Set(g.it.map(s=>s.d+'|'+s.p+'|'+s.r));E.staff=E.staff.filter(s=>!ks.has(s.d+'|'+s.p+'|'+s.r));if(SED)SED=null;updateRes()}

/* CSV: Excel이 저장한 CP949(EUC-KR)와 UTF-8을 모두 읽습니다 */
function decodeCSV(buf){try{return new TextDecoder('utf-8',{fatal:true}).decode(buf).replace(/^﻿/,'')}catch(e){try{return new TextDecoder('euc-kr').decode(buf)}catch(e2){return new TextDecoder().decode(buf)}}}
function parseCSV(t){
  const rows=[];let row=[],cell='',q=false;
  for(let i=0;i<t.length;i++){const ch=t[i];
    if(q){if(ch==='"'){if(t[i+1]==='"'){cell+='"';i++}else q=false}else cell+=ch;continue}
    if(ch==='"')q=true;else if(ch===','){row.push(cell);cell=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;row.push(cell);rows.push(row);row=[];cell=''}else cell+=ch}
  if(cell!==''||row.length){row.push(cell);rows.push(row)}
  return rows.map(r=>r.map(x=>x.trim())).filter(r=>r.some(x=>x!==''));
}
// 첫 줄 제목으로 열을 찾습니다 (순서는 상관없음)
function csvTable(rows,cols){
  if(!rows.length)return{err:'빈 파일입니다'};
  const h=rows[0].map(x=>x.replace(/\s/g,'')),idx={};
  for(const[k,names]of Object.entries(cols)){const i=h.findIndex(x=>names.includes(x));idx[k]=i}
  return{idx,body:rows.slice(1)};
}
// 2027-03-02, 2027.3.2, 2027/03/02 모두 받되, 없는 날짜(13월·2월 30일 등)는 버립니다
const csvDate=v=>{const m=String(v||'').trim().match(/^(\d{4})[-./](\d{1,2})[-./](\d{1,2})\.?$/);if(!m)return'';const d=`${m[1]}-${pad(+m[2])}-${pad(+m[3])}`;return isDate(d)&&toS(toN(d))===d?d:''};
async function readCSVFile(inp){const f=inp.files?.[0];inp.value='';if(!f)return null;if(f.size>2e6){toast('파일이 너무 큽니다 (2MB 이하)');return null}return parseCSV(decodeCSV(await f.arrayBuffer()))}
// 예시 CSV 내려받기 (Excel에서 한글이 깨지지 않도록 BOM 포함)
async function dlText(name,text){
  const data='﻿'+text.replace(/\r?\n/g,'\r\n'); // 엑셀이 한글·줄바꿈을 바로 읽도록 BOM + CRLF
  if(DL){try{await DL.save({filename:name,data});toast('파일을 저장했습니다')}catch(e){if(e?.code!=='declined')toast('저장하지 못했습니다')}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/csv;charset=utf-8'}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);
}
const SAMPLE_INST='이름,교육직무,소속,직책\n김하늘,데이터 분석,한경닷컴 IT교육센터,책임강사\n이도윤,UXUI 디자인,프리랜서,강사\n박서연,프로젝트 멘토링,○○테크,선임연구원\n';
const SAMPLE_STAFF=()=>{const r=isDate(E?.start)?calc(E):null,a=r?toS(r.start):'2027-03-02',b=r?toS(r.days[Math.min(4,r.days.length-1)].n):'2027-03-08',c=r?toS(r.days[Math.min(1,r.days.length-1)].n):'2027-03-03';
  return`구분,이름,시작일,종료일,투입시간,교육직무,소속,직책\n강사,김하늘,${a},${b},6,데이터 분석,한경닷컴 IT교육센터,책임강사\n강사,이도윤,${a},${b},2,UXUI 디자인,프리랜서,강사\n멘토,박서연,${c},,,프로젝트 멘토링,○○테크,선임연구원\n`};
// 명단에서 이름으로 찾고, 없으면 새로 만들 목록에 넣습니다
function findOrNew(name,extra,fresh){
  const n=name.trim();let x=S.inst.find(y=>y.name===n)||fresh.find(y=>y.name===n);
  if(!x){x={id:uid(),name:n.slice(0,40),job:(extra.job||'').slice(0,60),org:(extra.org||'').slice(0,60),title:(extra.title||'').slice(0,40)};fresh.push(x)}
  return x;
}
// 과정 배정 창: CSV로 강사·멘토 투입을 한꺼번에 넣습니다
async function staffCSV(inp){
  const rows=await readCSVFile(inp);if(!rows)return;
  const{idx,body,err}=csvTable(rows,{role:['구분','역할'],name:['이름','성명'],a:['시작일','날짜','투입일'],b:['종료일','끝','종료'],h:['투입시간','시간'],job:['교육직무','직무'],org:['소속'],title:['직책']});
  if(err)return eErr(err);if(idx.name<0||idx.a<0)return eErr('첫 줄에 ‘이름’과 ‘시작일’ 열이 있어야 합니다. 예시 CSV를 참고하세요.');
  const r=isDate(E.start)?calc(E):null;if(!r)return eErr('시작일을 먼저 넣어 일정을 계산하세요');
  const fresh=[],plan=[],bad=[];
  body.forEach((row,i)=>{const g=k=>idx[k]>=0?row[idx[k]]||'':'';const name=g('name');if(!name)return bad.push(`${i+2}행: 이름 없음`);
    const a=csvDate(g('a'));if(!a)return bad.push(`${i+2}행: 시작일 형식`);const hv=g('h').replace(/시간$/,'');
    plan.push({row:i+2,x:findOrNew(name,{job:g('job'),org:g('org'),title:g('title')},fresh),role:/멘토|mentor/i.test(g('role'))?'m':'t',a,b:csvDate(g('b'))||a,h:hv===''?null:+hv})});
  // 새 사람은 명단에 먼저 등록합니다 (되돌리기 한 번으로 취소 가능)
  if(fresh.length)commit(()=>{S.inst.push(...fresh.map(x=>({...x})))},`강사 ${fresh.length}명 등록 (CSV)`);
  let cur=E,okN=0;
  for(const o of plan){const res=staffPut(cur,r,{p:o.x.id,role:o.role,a:o.a,b:o.b,h:o.h});if(res.err)bad.push(`${o.row}행 ${o.x.name}: ${res.err}`);else{cur={...cur,staff:res.staff};okN++}}
  E.staff=cur.staff;updateRes();
  eErr(bad.length?`CSV ${okN}건 반영, ${bad.length}건 건너뜀 — ${bad.slice(0,3).join(' / ')}${bad.length>3?' …':''}`:'');
  toast(`CSV에서 ${okN}건을 넣었습니다${fresh.length?` · 새 강사 ${fresh.length}명 등록`:''}${bad.length?` · ${bad.length}건 건너뜀`:''} (저장을 눌러야 반영됩니다)`);
}

/* 강사정보 화면 */
const TSORT={name:'이름',job:'교육직무',org:'소속',title:'직책'};
function instUse(id){ // [{c,r,sum:[...]}]
  const out=[];
  for(const c of S.courses){if(!(c.staff||[]).some(s=>s.p===id))continue;const r=SCH.get(c.id);const sum=staffSum(c,r).filter(x=>x.p===id);out.push({c,r,sum})}
  return out.sort((a,b)=>(a.r?.start??1e9)-(b.r?.start??1e9));
}
const TCOLS=[['name','이름'],['job','교육직무'],['org','소속'],['title','직책'],['use','투입 과정 현황']];
const instHours=u=>u.reduce((t,o)=>t+o.sum.reduce((a,s)=>a+s.h,0),0);
function instApplySort(){const sv=sortOf('isrt');if(!sv.k)return;const U=new Map(S.inst.map(x=>[x.id,instUse(x.id)]));S.view.isrt={k:'',d:1};
  commit(()=>{S.inst=sortBy(S.inst,x=>sv.k==='use'?instHours(U.get(x.id))||'':x[sv.k],sv.d)},'정렬한 순서를 강사 목록 순서로 저장했습니다')}
function renderTeachers(){
  const q=$('#tq').value.trim().toLowerCase(),sv=sortOf('isrt'),man=!sv.k,U=new Map(S.inst.map(x=>[x.id,instUse(x.id)]));
  $('#tth').innerHTML=`<tr>${TCOLS.map(([k,l])=>thSort('isrt',k,l)).join('')}<th data-l=""></th></tr>`;
  $('#tsort').innerHTML=sortSelect('isrt',TCOLS);sortBar($('#tsb'),'isrt',TCOLS,'강사');
  const all=man?[...S.inst]:sortBy(S.inst,x=>sv.k==='use'?instHours(U.get(x.id))||'':x[sv.k],sv.d);
  const rows=all.filter(x=>!q||[x.name,x.job,x.org,x.title].some(v=>String(v).toLowerCase().includes(q)));
  $('#ttb').innerHTML=rows.length?rows.map(x=>{const u=U.get(x.id),hrs=instHours(u);
    return`<tr data-i="${x.id}"><td>${man?dhBtn(x.name):''}<b>${esc(x.name)}</b></td><td>${esc(x.job)||'—'}</td><td>${esc(x.org)||'—'}</td><td>${esc(x.title)||'—'}</td>
    <td class="use">${u.length?`<div class="uses">${u.map(o=>`<button type="button" class="use1${o.c.hidden?' hid':''}" data-uc="${o.c.id}" style="--c:${o.c.color}"><span class="cd"></span><b>${esc(lab(o.c))}</b><small>${o.sum.length?o.sum.map(s=>`${ROLE[s.r]} ${fh(s.h)}시간`).join(' · ')+` · ${md(Math.min(...o.sum.map(s=>s.from)))}~${md(Math.max(...o.sum.map(s=>s.to)))}`:'기간 밖'}${o.c.hidden?' · 숨김':''}</small></button>`).join('')}</div><small class="muted">${u.length}개 과정 · 합계 ${fh(hrs)}시간</small>`:'<span class="muted">투입 없음</span>'}</td>
    <td class="act nw"><button type="button" class="btn sm" data-ie>수정</button> <button type="button" class="btn sm dng" data-id>삭제</button></td></tr>`}).join(''):`<tr><td colspan="6" class="emp">${S.inst.length?'검색 결과가 없습니다.':'등록된 강사가 없습니다. ‘+ 강사 등록’으로 한 명씩 넣거나, <button type="button" class="lnk" data-tsample>예시 CSV 내려받기</button>로 받은 파일을 채워 ‘CSV로 등록’하세요.'}</td></tr>`;
  $('#tcount').textContent=`${rows.length}명 / 전체 ${S.inst.length}명`;
}
let IE=null,IFROM=null;
function openInst(id,from){
  IE=id?{...instOf(id)}:{id:uid(),name:'',job:'',org:'',title:''};IFROM=from||null;const isN=!id;
  const d=$('#idlg');
  d.innerHTML=`<form id="if" novalidate><div class="eh"><h2>${isN?'강사 등록':'강사 정보 수정'}</h2><button type="button" class="btn ic" data-iclose aria-label="닫기">&#10005;</button></div>
  <div class="ib">
    <label class="f">이름 <small>필수</small><input id="i-name" maxlength="40" autocomplete="off"></label>
    <label class="f">교육직무<input id="i-job" maxlength="60" placeholder="예: 데이터 분석, UXUI 디자인"></label>
    <div class="r2"><label class="f">소속<input id="i-org" maxlength="60"></label><label class="f">직책<input id="i-title" maxlength="40"></label></div>
    <p class="warn" id="i-dup" hidden></p>
    ${isN?'':(u=>u.length?`<div class="f">투입 과정 현황<div class="uses">${u.map(o=>`<span class="use1" style="--c:${o.c.color}"><span class="cd"></span><b>${esc(lab(o.c))}</b><small>${o.sum.map(s=>`${ROLE[s.r]} ${fh(s.h)}시간`).join(' · ')||'기간 밖'}</small></span>`).join('')}</div></div>`:'<p class="muted">아직 투입된 과정이 없습니다. 과정 배정 창의 ‘강사·멘토’에서 배정하면 여기에 자동으로 보입니다.</p>')(instUse(IE.id))}
  </div>
  <div class="ef">${isN?'':'<button type="button" class="btn dng" id="i-del">삭제</button>'}<span class="sp"></span><span class="err" id="i-err"></span><button type="button" class="btn" data-iclose>취소</button><button type="submit" class="btn pri">${isN?'등록':'저장'}</button></div></form>`;
  $('#i-name').value=IE.name;$('#i-job').value=IE.job;$('#i-org').value=IE.org;$('#i-title').value=IE.title;
  d.showModal();$('#i-name').focus();
}
function saveInst(){
  const name=$('#i-name').value.trim();if(!name){$('#i-err').textContent='이름을 넣으세요';return $('#i-name').focus()}
  const x={id:IE.id,name,job:$('#i-job').value.trim(),org:$('#i-org').value.trim(),title:$('#i-title').value.trim()},isN=!instOf(x.id);
  if(!commit(()=>{const i=S.inst.findIndex(y=>y.id===x.id);if(i<0)S.inst.push(x);else S.inst[i]=x},`${isN?'강사를 등록했습니다':'강사 정보를 저장했습니다'} · ${x.name}`))return;
  $('#idlg').close();
  if(IFROM==='staff'&&$('#dlg').open){paintStaff();$('#s-p').value=x.id}
}
async function delInst(id){
  const x=instOf(id);if(!x)return;const u=instUse(id);
  const v=await ask('강사 삭제',`<p><b>${esc(x.name)}</b>을(를) 명단에서 삭제합니다.</p>${u.length?`<p class="warn">투입된 과정 ${u.length}개(${esc(u.slice(0,3).map(o=>lab(o.c)).join(', '))}${u.length>3?' 외':''})에서 이 사람의 강사·멘토 배정도 함께 지워집니다.</p>`:''}<p class="muted">되돌리기로 복구할 수 있습니다.</p>`,[{t:'취소',v:null},{t:'삭제',v:1,d:1}]);
  if(!v)return;
  commit(()=>{S.inst=S.inst.filter(y=>y.id!==id);for(const c of S.courses)if(c.staff?.some(s=>s.p===id))c.staff=c.staff.filter(s=>s.p!==id)},`강사를 삭제했습니다 · ${x.name}`);
  if($('#idlg').open)$('#idlg').close();
}
async function instCSV(inp){
  const rows=await readCSVFile(inp);if(!rows)return;
  const{idx,body,err}=csvTable(rows,{name:['이름','성명'],job:['교육직무','직무'],org:['소속'],title:['직책']});
  if(err)return toast(err);if(idx.name<0)return toast('첫 줄에 ‘이름’ 열이 있어야 합니다. 예시 CSV를 참고하세요.');
  let add=0,upd=0;const next=S.inst.map(x=>({...x})),seen=new Set();
  for(const row of body){const g=k=>idx[k]>=0?(row[idx[k]]||'').trim():'';const name=g('name').slice(0,40);if(!name||seen.has(name))continue;seen.add(name);
    const cur=next.find(y=>y.name===name),vals={job:g('job').slice(0,60),org:g('org').slice(0,60),title:g('title').slice(0,40)};
    if(cur){let ch=false;for(const k of['job','org','title'])if(vals[k]&&vals[k]!==cur[k]){cur[k]=vals[k];ch=true}if(ch)upd++}
    else{next.push({id:uid(),name,...vals});add++}}
  if(!add&&!upd)return toast('새로 등록하거나 바꿀 강사가 없습니다');
  commit(()=>{S.inst=next},`CSV로 강사 ${add}명 등록${upd?`, ${upd}명 정보 수정`:''}`);
}

/* ---------- 타임라인: 강의장을 행, 날짜를 가로로 ---------- */
// 일·주·월·년 단위(하루 폭), 좌우 스크롤로 전체 과정 확인, 막대를 끌어 다른 강의장·날짜로 옮기기, 클릭하면 배정 수정
const TLZ={d:{px:44,t:'일'},w:{px:14,t:'주'},m:{px:4,t:'월'},q:{px:2.5,t:'분기'},h:{px:1.6,t:'반기'},y:{px:1,t:'년'}},TLZO=Object.keys(TLZ),TLW=150,TLB=30;
// 머리글 [위 줄, 아래 줄]: m 월 · y 연 · q 분기 · h 반기 · d 일 · w 주
const TLHD={d:['m','d'],w:['m','w'],m:['y','m'],q:['y','q'],h:['y','h'],y:['y','m']};
let TL=null,TLD=null,TLP=null,TLF=null,tlLeftN=null,tlSkip=false;
// 타임라인의 강의장 감추기는 현황표(hidR)와 따로 tlHid에 둡니다
function tlRows(){
  const hr=new Set(S.view.tlHid||[]),rows=S.rooms.map(r=>({col:r,kind:'room'}));
  if(S.view.online!==false)rows.push(...(LANES.length?LANES:[{id:'ON1',name:'비대면'}]).map(l=>({col:l,kind:'on'})));
  if(S.view.temp)rows.push(...S.temps.map(t=>({col:t,kind:'temp'})));
  // 강의실 사용 현황 뒤에 회의실 사용 현황
  rows.push(...S.meets.map(m=>({col:m,kind:'meet'})));
  for(const o of rows)o.off=hr.has(o.col.id);
  return rows;
}
const tlSw=(id,name,off)=>`<button type="button" class="hx" data-tlhx="${id}" role="switch" aria-checked="${off?'false':'true'}" aria-label="${esc(name)} 타임라인에 보이기" title="${off?'타임라인에 다시 보기':'타임라인에서 감추기 (현황표와 따로)'}"><i></i></button>`;
function toggleTlRoom(id){
  const hr=new Set(S.view.tlHid||[]),off=!hr.has(id);if(off)hr.add(id);else hr.delete(id);
  S.view.tlHid=[...hr];save();renderTimeline();
  const nm=tlRows().find(o=>o.col.id===id)?.col.name||id;
  toast(off?`${nm} · 타임라인에서 감췄습니다 (강의장 현황표는 그대로)`:`${nm} · 타임라인에 다시 보입니다`);
}
// 한 줄(강의장)에 놓인 과정 구간: 그 강의장에서 이어지는 훈련일끼리 하나의 막대
function tlSegs(rid){
  const m=OCC.get(rid);if(!m)return{segs:[],lanes:1};
  const by=new Map(),bad=new Set();
  for(const[,l]of m){const face=l.filter(e=>!e.d.on);if(face.length>1&&!isT(rid))face.forEach(e=>bad.add(e.c.id+'|'+e.d.n));for(const e of l){let a=by.get(e.c.id);if(!a)by.set(e.c.id,a=[]);a.push(e)}}
  const segs=[];
  for(const[,es]of by){es.sort((a,b)=>a.i-b.i);let cur=null;
    for(const e of es){if(cur&&e.i===cur.li+1){cur.to=e.d.n;cur.li=e.i;cur.days.push(e.d)}else{cur={c:e.c,r:e.r,from:e.d.n,to:e.d.n,li:e.i,days:[e.d],x:false};segs.push(cur)}
      if(bad.has(e.c.id+'|'+e.d.n))cur.x=true}}
  segs.sort((a,b)=>a.from-b.from||a.r.start-b.r.start);
  const ends=[];for(const g of segs){let k=ends.findIndex(t=>t<g.from);if(k<0){k=ends.length;ends.push(0)}ends[k]=g.to;g.lane=k}
  return{segs,lanes:Math.max(1,ends.length)};
}
// 회의실 줄의 예약 막대 (겹치면 줄을 나눠 담습니다)
function tlBkSegs(rid){
  const segs=S.books.filter(b=>b.room===rid).map(b=>({b,from:toN(b.d),to:toN(b.e)})).sort((a,b)=>a.from-b.from||a.to-b.to);
  const ends=[];for(const g of segs){let k=ends.findIndex(t=>t<g.from);if(k<0){k=ends.length;ends.push(0)}ends[k]=g.to;g.lane=k}
  return{segs,lanes:Math.max(1,ends.length)};
}
// 이어지는 비대면 수업일 묶음
const onRuns=days=>{const o=[];let u=null;for(const d of days){if(d.on){if(u)u.e=d.n;else u={s:d.n,e:d.n}}else if(u){o.push(u);u=null}}if(u)o.push(u);return o};
function tlRange(){
  let a=toN(todayS)-45,b=toN(todayS)+120;
  // 숨긴 과정 기간도 범위에 넣어, 숨기거나 다시 보일 때 축이 흔들리지 않게 합니다
  for(const c of S.courses){const r=SCH.get(c.id);if(!r)continue;a=Math.min(a,r.start);b=Math.max(b,r.end)}
  for(const x of S.books){a=Math.min(a,toN(x.d));b=Math.max(b,toN(x.e))}
  const s=toS(a),e=toS(b);a=toN(s.slice(0,7)+'-01');b=toN(addM(e.slice(0,7),1)+'-01')-1+14;
  return[a,Math.min(b,a+366*8)];
}
function renderTimeline(){
  const z=TLZ[S.view.tlz]?S.view.tlz:'w',px=TLZ[z].px,wrap=$('#tlw');let[a,b]=tlRange();
  wrap.dataset.z=z;
  // 화면보다 짧으면 오른쪽을 채울 만큼 늘립니다
  $$('#p-timeline input[name=tlz]').forEach(x=>{x.checked=x.value===z});
  if(TL&&wrap.clientWidth)tlLeftN=TL.a+(wrap.scrollLeft)/TL.px;
  // 보던 자리가 범위 밖으로 밀리지 않게 앞뒤를 넓힙니다
  const vw=Math.ceil(((wrap.clientWidth||1200)-TLW)/px)+1;
  if(tlLeftN!=null){a=Math.min(a,Math.floor(tlLeftN));b=Math.max(b,Math.ceil(tlLeftN)+vw)}
  b=Math.max(b,a+vw);const W=Math.round((b-a+1)*px);
  const today=toN(todayS),X=n=>Math.round((n-a)*px);
  // 머리글: 위 줄(월 또는 연), 아래 줄(일·주·월·분기·반기)
  let top='',bot='',bg='';
  const[tu,bu]=TLHD[z];
  // 월·분기·반기·연 단위 구간 (단위 시작 월에 맞춤)
  const per=k=>{const st={m:1,q:3,h:6,y:12}[k],out=[];let y=+toS(a).slice(0,4),m=+toS(a).slice(5,7);m-=(m-1)%st;
    for(let i=0;i<2000;i++){const s0=toN(`${y}-${pad(m)}-01`);if(s0>b)break;let y2=y,m2=m+st;if(m2>12){y2++;m2-=12}
      out.push({s0,s:Math.max(a,s0),e:Math.min(b,toN(`${y2}-${pad(m2)}-01`)-1),y,m});y=y2;m=m2}
    return out};
  const lb={m:(p,w)=>w>=26?p.m+'월':'',q:(p,w)=>w>=34?`${(p.m+2)/3}분기`:w>=16?`${(p.m+2)/3}Q`:'',h:(p,w)=>w>=40?(p.m===1?'상반기':'하반기'):''};
  for(const p of per(tu))top+=`<span class="tla" style="left:${X(p.s)}px;width:${X(p.e+1)-X(p.s)}px"><em>${tu==='m'?`${p.y}년 ${p.m}월`:`${p.y}년`}</em></span>`;
  if(bu==='m'||bu==='q'||bu==='h')for(const p of per(bu)){const w=X(p.e+1)-X(p.s);bot+=`<span class="tlt" style="left:${X(p.s)}px;width:${w}px">${lb[bu](p,w)}</span>`}
  // 세로 줄: 월마다, 분기·연 경계는 진하게
  for(const p of per('m'))if(p.s0>=a)bg+=`<i class="tlm${p.m===1?' yr':(p.m-1)%3===0&&!(z==='d'||z==='w')?' qt':''}" style="left:${X(p.s)}px"></i>`;
  if(z==='d'||z==='w')for(let n=a;n<=b;n++){const w=dow(n),hol=HOL.has(n),off=w===0||w===6||hol;
      if(off)bg+=`<i class="tlo${w===6&&!hol?' sat':''}" style="left:${X(n)}px;width:${Math.max(1,X(n+1)-X(n))}px"${hol?` title="${esc(HOL.get(n))}"`:''}></i>`;
      if(z==='d')bot+=`<span class="tlt d${w===6&&!hol?' sat':off?' sun':''}" style="left:${X(n)}px;width:${px}px">${+toS(n).slice(8)}<small>${WK[w]}</small></span>`;
      else if(w===1)bot+=`<span class="tlt" style="left:${X(n)}px;width:${px*7}px">${md(n)}</span>`}
  bg+=`<i class="tlnow" style="left:${X(today)+Math.round(px/2)}px" title="오늘 ${dot(todayS)}"></i>`;
  // 줄과 막대
  const rows=tlRows();let body='',nC=new Set(),nB=0,sep=false;
  for(const{col,kind,off}of rows){
    if(kind==='meet'&&!sep){sep=true;body+=`<div class="tlsep"><div class="tlrl"><b>회의실</b><small>사용 현황</small></div><div class="tlrt" style="width:${W}px"></div></div>`}
    const{segs,lanes}=kind==='meet'?tlBkSegs(col.id):tlSegs(col.id),sub=kind==='on'?'강의장 없이 진행':kind==='temp'?'임시 편성':esc(rsub(col))||'&nbsp;',
      lbl=`<div class="tlrl"><span class="tlrn"><b>${esc(col.name)}</b><small>${off?'타임라인에서 감춤':sub}</small></span>${tlSw(col.id,col.name,off)}</div>`,cls=kind==='temp'?' tmp':kind==='on'?' onr':kind==='meet'?' mtr':'';
    if(off){ // 접힌 줄: 과정이 있는 기간만 옅게 표시
      const gh=segs.map(g=>`<i class="tgh" style="left:${X(g.from)}px;width:${Math.max(2,X(g.to+1)-X(g.from))}px;--c:${g.b?bkColor(g.b):g.c.color}"></i>`).join('');
      body+=`<div class="tlr off${cls}" data-r="${col.id}" data-k="${kind}" style="height:34px">${lbl}<div class="tlrt" style="width:${W}px">${gh}</div></div>`;continue}
    const h=Math.max(50,lanes*TLB+12),y0=Math.round((h-lanes*TLB)/2)+3;
    if(kind==='meet'){ // 회의실 예약 막대
      const bars=segs.map(g=>{const b=g.b,x0=X(g.from),w=Math.max(4,X(g.to+1)-x0);nB++;
        return`<div class="tbar bk${w<30?' nar':''}${bkCls(b)}${BCLIP===b.id?' clip':''}" data-b="${b.id}" style="left:${x0}px;width:${w}px;top:${y0+g.lane*TLB}px;--c:${bkColor(b)}" title="${esc(bkTip(b)+'\n클릭: 예약 수정 · 끌기: 옮기기 · 오른쪽 버튼: 도구')}"><span>${esc(bkLab(b))}${b.why&&w>90?` <small>${esc(b.why)}</small>`:''}</span></div>`}).join('');
      body+=`<div class="tlr${cls}" data-r="${col.id}" data-k="meet" style="height:${h}px">${lbl}<div class="tlrt" style="width:${W}px">${bars}</div></div>`;continue}
    const bars=(segs||[]).map(g=>{nC.add(g.c.id);const c=g.c,x0=X(g.from),w=Math.max(4,X(g.to+1)-x0),st=status(c),rr=g.r,
        on=(z==='d'||z==='w')&&kind!=='on'?onRuns(g.days).map(u=>`<i class="ton" style="left:${X(u.s)-x0}px;width:${X(u.e+1)-X(u.s)}px"></i>`).join(''):'',
        pg=st[1]==='st-r'?Math.max(0,Math.min(1,(today-g.from+1)/(g.to-g.from+1))):0,
        tip=`${c.name}${c.cohort?' '+c.cohort:''}\n${col.name} · ${dot(toS(g.from))} ~ ${dot(toS(g.to))} (${g.days.length}일)\n과정 전체: ${dot(toS(rr.start))} ~ ${dot(toS(rr.end))} (${stay(rr)})\n상태: ${st[0]}${c.tent?' · 미확정 일정':''}${g.x?'\n다른 대면 과정과 겹치는 날이 있습니다':''}${MOVED.has(c.id)?'\n강의장 변경: '+moveText(c,rr)+'\n마우스를 올리면 옮겨 가는 강의장을 화살표로 보여 줍니다':''}\n클릭: 배정 수정 · 끌기: 옮기기 · 오른쪽 버튼: 도구`;
        return`<div class="tbar${w<30?' nar':''}${stCls(c)}${g.x?' x':''}${kind==='on'||g.days.every(d=>d.on)?' onl':''}${CLIP===c.id?' clip':''}" data-c="${c.id}" data-f="${g.from}" data-t="${g.to}" style="left:${x0}px;width:${w}px;top:${y0+g.lane*TLB}px;--c:${c.color}" title="${esc(tip)}">${pg?`<i class="tpg" style="width:${(pg*100).toFixed(1)}%"></i>`:''}${on}<span>${c.tent&&w>110?TNT:''}${esc(lab(c))}${w>170?` <small>${md(g.from)}~${md(g.to)}</small>`:''}</span></div>`}).join('');
    body+=`<div class="tlr${cls}" data-r="${col.id}" data-k="${kind}" style="height:${h}px">${lbl}<div class="tlrt" style="width:${W}px">${bars}</div></div>`;
  }
  const hid=S.courses.filter(c=>c.hidden).length;
  const nOff=rows.filter(r=>r.off).length;
  $('#tlInfo').textContent=`강의장 ${rows.filter(r=>r.kind!=='on'&&r.kind!=='meet'&&!r.off).length}곳 · 과정 ${nC.size}개${S.meets.length?` · 회의실 예약 ${nB}건`:''}${nOff?` · 감춘 줄 ${nOff}개`:''}${hid?` · 숨긴 과정 ${hid}개는 보이지 않음`:''}`;
  $('#tlBk').hidden=!S.meets.length;
  tlFlowOff();$('#tl').style.width=(TLW+W)+'px';
  $('#tl').innerHTML=`<div class="tlh"><div class="tlc0">강의장</div><div class="tlax" style="width:${W}px"><div class="tlr1">${top}</div><div class="tlr2">${bot}</div></div></div><div class="tlbd"><div class="tlbg" style="left:${TLW}px;width:${W}px">${bg}</div>${body||'<p class="emp">강의장이 없습니다.</p>'}</div>`;
  TL={a,b,px,W,z};
  const want=tlLeftN==null?today-Math.round(wrap.clientWidth*0.25/px):tlLeftN;
  wrap.scrollLeft=Math.max(0,Math.round((want-a)*px));
}
// 강의장 변경 과정에 마우스를 올리면 그 과정 막대만 또렷하게 두고, 강의장이 바뀌는 곳을 점선 화살표로 잇습니다 (현황표와 같은 방식)
function tlFlowOff(){if(TLF==null)return;TLF=null;const t=$('#tl');t.classList.remove('flowing');t.querySelectorAll('.tbar.lk').forEach(b=>b.classList.remove('lk'));$('#tlflow')?.remove()}
function tlFlowOn(id){
  if(TLF===id)return;tlFlowOff();const r=SCH.get(id),t=$('#tl'),bd=t.querySelector('.tlbd');if(!r||!bd||!TL)return;
  const sg=segsOf(r);if(sg.length<2)return;TLF=id;
  const bars=[...t.querySelectorAll(`.tbar[data-c="${CSS.escape(id)}"]`)];t.classList.add('flowing');bars.forEach(b=>b.classList.add('lk'));
  const B=bd.getBoundingClientRect(),f1=v=>v.toFixed(1);
  // 구간 끝(end) 또는 시작 지점: 막대가 있으면 막대 끝에서, 타임라인에서 감춘 줄이면 접힌 줄 가운데에서
  const pt=(n,rid,end)=>{
    const row=t.querySelector(`.tlr[data-r="${CSS.escape(rid)}"]`);if(!row)return null;
    const bar=bars.find(b=>b.closest('.tlr')===row&&+b.dataset[end?'t':'f']===n);
    if(bar){const a=bar.getBoundingClientRect(),i=Math.min(10,a.width/3);return{x:(end?a.right-i:a.left+i)-B.left,t:a.top-B.top,b:a.bottom-B.top}}
    const a=row.getBoundingClientRect(),y=(a.top+a.bottom)/2-B.top,x=TLW+((end?n+1:n)-TL.a)*TL.px+(end?-2:2);return{x,t:y-3,b:y+3}};
  let p='';
  for(let k=1;k<sg.length;k++){
    const A=pt(sg[k-1].b,sg[k-1].room,true),Z=pt(sg[k].a,sg[k].room,false);if(!A||!Z)continue;
    const dn=Z.t>=A.t,s=dn?1:-1,y1=dn?A.b:A.t,y2=dn?Z.t:Z.b,dy=s*Math.max(16,Math.abs(y2-y1)/2);
    p+=`<path d="M${f1(A.x)} ${f1(y1)}C${f1(A.x)} ${f1(y1+dy)} ${f1(Z.x)} ${f1(y2-dy)} ${f1(Z.x)} ${f1(y2-s)}" marker-end="url(#tfla)"/><circle cx="${f1(A.x)}" cy="${f1(y1)}" r="3.5"/>`;
  }
  const f=document.createElementNS('http://www.w3.org/2000/svg','svg');f.id='tlflow';f.setAttribute('aria-hidden','true');
  f.setAttribute('width',bd.offsetWidth);f.setAttribute('height',bd.offsetHeight);
  f.innerHTML=`<defs><marker id="tfla" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker></defs>${p}`;
  bd.appendChild(f);
}
$('#tl').addEventListener('mouseover',e=>{if(TLD?.on||TLBK?.on||TLP?.on)return;const b=e.target.closest('.tbar[data-c]'),id=b?b.dataset.c:'';if(id&&MOVED.has(id))tlFlowOn(id);else if(TLF!=null&&id!==TLF)tlFlowOff()});
$('#tl').addEventListener('mouseleave',tlFlowOff);
function tlGo(n){if(!TL)return;const w=$('#tlw');w.scrollLeft=Math.max(0,(n-TL.a)*TL.px-(w.clientWidth-TLW)*0.25)}
function paintTlClip(){$$('#tl .tbar[data-c]').forEach(b=>b.classList.toggle('clip',b.dataset.c===CLIP))}
// 포인터 위치 → 날짜·줄
// meet: 회의실 줄만 대상(예약), 아니면 강의실·비대면·임시 줄만 대상(과정)
function tlAt(x,y,meet=false){
  if(!TL)return null;const tr=$('#tl .tlrt');if(!tr)return null;
  const r=tr.getBoundingClientRect(),n=TL.a+Math.floor((x-r.left)/TL.px);
  // 끌고 있는 막대가 포인터 아래 있어도 줄은 세로 위치로 찾습니다
  const row=$$('#tl .tlr').find(e=>{const b=e.getBoundingClientRect();return y>=b.top&&y<b.bottom});
  const ok=row&&!row.classList.contains('off')&&(row.dataset.k==='meet')===meet,rid=ok?row.dataset.r:null,col=rid?tlRows().find(o=>o.col.id===rid)?.col:null;
  return{n:Math.max(TL.a,Math.min(TL.b,n)),col,meetRow:row?.dataset.k==='meet'};
}
// 보기 단위 바꾸기: 화면 안 cx 위치(없으면 왼쪽 25% 지점)의 날짜가 그 자리에 그대로 남게 합니다
function tlZoom(z,cx){
  if(!TLZ[z])return;const w=$('#tlw');
  if(TL){const x=cx==null?TLW+(w.clientWidth-TLW)*0.25:Math.max(TLW,cx),n=TL.a+(w.scrollLeft+x-TLW)/TL.px;tlLeftN=n-(x-TLW)/TLZ[z].px}
  S.view.tlz=z;save();TL=null;renderTimeline();
}
$$('#p-timeline input[name=tlz]').forEach(x=>x.addEventListener('change',()=>tlZoom(x.value)));
// 마우스 휠: 위로 굴리면 확대(년→반기→분기→월→주→일), 아래로 굴리면 축소. Shift+휠·가로 휠은 좌우 스크롤
let tlWA=0,tlWT=0;
$('#tlw').addEventListener('wheel',e=>{
  if(!TL||TLD?.on||TLBK?.on||e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
  e.preventDefault();tlWA+=e.deltaY*(e.deltaMode===1?40:e.deltaMode===2?800:1);
  const now=performance.now();if(Math.abs(tlWA)<50||now-tlWT<140)return;
  const i=TLZO.indexOf(TL.z),j=Math.max(0,Math.min(TLZO.length-1,i+(tlWA>0?1:-1)));tlWA=0;tlWT=now;
  if(j===i)return;closeCtx();tlZoom(TLZO[j],e.clientX-e.currentTarget.getBoundingClientRect().left);
},{passive:false});
// 빈 곳을 누른 채 끌면 화면이 따라 움직입니다 (막대·강의장 이름 칸 제외)
$('#tlw').addEventListener('pointerdown',e=>{
  const w=e.currentTarget;if(e.button!==0||e.pointerType==='touch'||TLD||TLBK)return;
  if(e.target===w&&(e.offsetX>=w.clientWidth||e.offsetY>=w.clientHeight))return; // 스크롤 막대
  if(e.target.closest('.tbar,.tlrl,.tlc0,button,input,a,label'))return;
  TLP={x:e.clientX,y:e.clientY,sl:w.scrollLeft,st:w.scrollTop,on:false};
});
addEventListener('pointermove',e=>{
  if(!TLP)return;const dx=e.clientX-TLP.x,dy=e.clientY-TLP.y,w=$('#tlw');
  if(!TLP.on){if(Math.abs(dx)+Math.abs(dy)<4)return;TLP.on=true;w.classList.add('tpan');closeCtx();tlFlowOff()}
  w.scrollLeft=TLP.sl-dx;w.scrollTop=TLP.st-dy;
});
const tlPanEnd=()=>{if(!TLP)return;const on=TLP.on;TLP=null;$('#tlw').classList.remove('tpan');if(on){tlSkip=true;setTimeout(()=>{tlSkip=false},0)}};
addEventListener('pointerup',tlPanEnd);addEventListener('pointercancel',tlPanEnd);
$('#tlToday').onclick=()=>tlGo(toN(todayS));
$('#tlNew').onclick=()=>openEditor(null);
$('#tlBk').onclick=()=>openBook(null);
$('#tl').addEventListener('click',e=>{const sw=e.target.closest('[data-tlhx]');if(sw)return toggleTlRoom(sw.dataset.tlhx);if(tlSkip){tlSkip=false;return}const b=e.target.closest('.tbar');if(!b)return;if(b.dataset.b)return openBook(b.dataset.b);openEditor(b.dataset.c)});
$('#tl').addEventListener('contextmenu',e=>{
  const t=e.target.closest('.tlrt');if(!t||TLD?.on||TLBK?.on)return;
  const row=e.target.closest('.tlr');if(row?.dataset.k==='meet'){ // 회의실 줄: 예약 도구
    const at=tlAt(e.clientX,e.clientY,true);if(!at?.col)return;e.preventDefault();
    const b=e.target.closest('.tbar[data-b]');return showBkToolbox(at.col.id,at.n,b?S.books.find(x=>x.id===b.dataset.b):null,e.clientX,e.clientY)}
  const at=tlAt(e.clientX,e.clientY);if(!at?.col)return;e.preventDefault();
  const b=e.target.closest('.tbar'),c=b?S.courses.find(x=>x.id===b.dataset.c):null;
  showToolbox(at.col,at.n,c,e.clientX,e.clientY);
});
// 회의실 예약 막대 끌기: 날짜와 회의실(회의실 줄 안에서만)을 옮깁니다
let TLBK=null;
$('#tl').addEventListener('pointerdown',e=>{
  if(e.button!==0||e.pointerType==='touch')return;const el=e.target.closest('.tbar[data-b]');if(!el)return;
  const b=S.books.find(x=>x.id===el.dataset.b),at=tlAt(e.clientX,e.clientY,true);if(!b||!at?.col)return;
  TLBK={b,el,n0:at.n,n1:at.n,col1:b.room,x:e.clientX,y:e.clientY,on:false,p:null};
});
addEventListener('pointermove',e=>{
  if(!TLBK)return;const d=TLBK;
  if(!d.on){if(Math.abs(e.clientX-d.x)+Math.abs(e.clientY-d.y)<5)return;d.on=true;d.el.classList.add('drag');$('#tl').classList.add('tdrag');closeCtx()}
  const at=tlAt(e.clientX,e.clientY,true);if(at){d.n1=at.n;if(at.col)d.col1=at.col.id}
  const p=bkPlan(d.b,d.col1,toN(d.b.d)+(d.n1-d.n0));d.p=p;
  const rowEl=$(`#tl .tlr[data-r="${CSS.escape(d.col1)}"]`),r0=d.el.closest('.tlr'),dy=rowEl&&r0?rowEl.getBoundingClientRect().top-r0.getBoundingClientRect().top:0;
  d.el.style.transform=`translate(${(d.n1-d.n0)*TL.px}px,${dy}px)`;d.el.classList.toggle('bad',!!p.cl.length);
  let tip=$('#tltip');if(!tip){tip=document.createElement('div');tip.id='tltip';document.body.appendChild(tip)}
  tip.hidden=false;tip.style.left=(e.clientX+14)+'px';tip.style.top=(e.clientY+14)+'px';
  tip.textContent=p.same?'제자리':p.cl.length?clashMsg(p.cl):`${bkLab(d.b)} → ${mname(p.room)} ${md(toN(p.d))}${p.e!==p.d?'~'+md(toN(p.e)):''}`;
});
function tlBkEnd(apply){const d=TLBK;TLBK=null;if(!d)return;$('#tltip')&&($('#tltip').hidden=true);if(!d.on)return;
  $('#tl').classList.remove('tdrag');tlSkip=true;setTimeout(()=>{tlSkip=false},0);d.el.classList.remove('drag','bad');d.el.style.transform='';
  if(apply&&d.p&&!d.p.same)moveBook(d.b,d.p.room,toN(d.p.d))}
addEventListener('pointerup',()=>tlBkEnd(true));addEventListener('pointercancel',()=>tlBkEnd(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&TLBK?.on){e.stopImmediatePropagation();tlBkEnd(false)}},true);
$('#tl').addEventListener('pointerdown',e=>{
  if(e.button!==0||e.pointerType==='touch')return;const b=e.target.closest('.tbar');if(!b||b.dataset.b)return;
  const c=S.courses.find(x=>x.id===b.dataset.c),at=tlAt(e.clientX,e.clientY);if(!c||!at?.col||!isDate(c.start))return;
  TLD={c,el:b,n0:at.n,g0:at.col.id,n1:at.n,col1:at.col.id,x:e.clientX,y:e.clientY,on:false};
});
addEventListener('pointermove',e=>{
  if(!TLD)return;
  if(!TLD.on){if(Math.abs(e.clientX-TLD.x)+Math.abs(e.clientY-TLD.y)<5)return;TLD.on=true;tlFlowOff();TLD.el.classList.add('drag');$('#tl').classList.add('tdrag');closeCtx()}
  const at=tlAt(e.clientX,e.clientY);if(at){TLD.n1=at.n;if(at.col)TLD.col1=at.col.id}
  // 회의실 줄 위에서는 놓을 수 없습니다 (과정은 강의실·비대면·임시 줄에만)
  const p=at?.meetRow?{bad:'회의실 줄에는 과정을 옮길 수 없습니다'}:bdPlan(TLD);TLD.p=p;
  const rowEl=$(`#tl .tlr[data-r="${CSS.escape(TLD.col1)}"]`),r0=TLD.el.closest('.tlr');
  const dy=rowEl&&r0?rowEl.getBoundingClientRect().top-r0.getBoundingClientRect().top:0;
  TLD.el.style.transform=`translate(${(TLD.n1-TLD.n0)*TL.px}px,${dy}px)`;
  TLD.el.classList.toggle('bad',!!(p.bad||p.cl?.length));
  let tip=$('#tltip');if(!tip){tip=document.createElement('div');tip.id='tltip';document.body.appendChild(tip)}
  tip.hidden=false;tip.style.left=(e.clientX+14)+'px';tip.style.top=(e.clientY+14)+'px';
  tip.textContent=p.bad?p.bad:p.same?'제자리':`${lab(TLD.c)} → ${bdWhere(p.c2,p.r2)} ${md(p.r2.start)}~${md(p.r2.end)}${p.cl.length?` · ${p.cl.length}일 겹침`:''}`;
});
function tlEnd(apply){
  const d=TLD;TLD=null;if(!d)return;$('#tltip')&&($('#tltip').hidden=true);$('#tl').classList.remove('tdrag');
  if(!d.on)return;tlSkip=true;setTimeout(()=>{tlSkip=false},0);d.el.classList.remove('drag','bad');d.el.style.transform='';
  if(apply&&d.p&&!d.p.same)bdDrop(d);
}
addEventListener('pointerup',()=>tlEnd(true));
addEventListener('pointercancel',()=>tlEnd(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&TLD?.on){e.stopImmediatePropagation();tlEnd(false)}},true);

/* 강사정보 화면 이벤트 */
$('#tq').addEventListener('input',renderTeachers);
// 정렬 머리글·휴대폰 정렬 선택·정렬 줄 버튼, 끌어서 순서 바꾸기
for(const[key,th,sel,bar,apply]of[['isrt','#tth','#tsort','#tsb',()=>instApplySort()],['rsrt','#rth','#rsort','#rsb',()=>facApplySort()]]){
  $(th).addEventListener('click',e=>{const b=e.target.closest('[data-sk]');if(b)sortClick(key,b.dataset.sk)});
  $(sel).onchange=e=>{const[k,d]=e.target.value.split(':');S.view[key]=k?{k,d:+d===-1?-1:1}:{k:'',d:1};save();render()};
  $(bar).addEventListener('click',e=>{if(e.target.closest('[data-sapply]'))apply();else if(e.target.closest('[data-sreset]')){S.view[key]={k:'',d:1};save();render()}});
}
dragRows($('#ttb'),{attr:'data-i',move:(id,tid,after)=>{const a=[...S.inst];if(!moveIn(a,id,tid,after))return;commit(()=>{S.inst=a},`${iname(id)} · 순서를 바꿨습니다`)}});
dragRows($('#rtb'),{attr:'data-r',group:t=>t.dataset.k,move:(id,tid,after)=>{const f=facOf(id);if(!f)return;const a=[...facArr(f.k)];if(!moveIn(a,id,tid,after))return;commit(()=>{const A=facArr(f.k);A.splice(0,A.length,...a)},`${f.r.name} · 순서를 바꿨습니다`)}});
$('#tNew').onclick=()=>openInst(null);
$('#tCsv').onclick=()=>$('#tFile').click();
$('#tFile').onchange=e=>instCSV(e.target);
$('#tSample').onclick=()=>dlText('강사정보_예시.csv',SAMPLE_INST);
$('#ttb').addEventListener('click',e=>{if(e.target.closest('[data-tsample]'))dlText('강사정보_예시.csv',SAMPLE_INST)});
$('#ttb').addEventListener('click',e=>{const u=e.target.closest('[data-uc]');if(u)return openEditor(u.dataset.uc);const tr=e.target.closest('tr[data-i]');if(!tr)return;const id=tr.dataset.i;if(e.target.closest('[data-id]'))return delInst(id);openInst(id)});
$('#idlg').addEventListener('submit',e=>{e.preventDefault();saveInst()});
$('#idlg').addEventListener('click',e=>{if(e.target.closest('[data-iclose]'))return $('#idlg').close();if(e.target.closest('#i-del'))return delInst(IE.id)});
$('#idlg').addEventListener('input',e=>{if(e.target.id!=='i-name')return;const n=e.target.value.trim(),d=S.inst.find(x=>x.name===n&&x.id!==IE.id);$('#i-dup').hidden=!d;if(d)$('#i-dup').textContent=`같은 이름(${n})이 이미 있습니다${d.org?` · ${d.org}`:''}. 다른 사람이면 소속이나 직책으로 구분하세요.`;$('#i-err').textContent=''});

/* ---------- 회의실: 예약 · 회의실 현황표 · 회의실 관리 ---------- */
// 예약 하나 = 회의실(room) · 사용일(d~e) · 사용자(who) · 사용목적(why). 같은 회의실·같은 날에는 예약 하나만 둡니다
const MPAL=['#7a4cc2','#0f7b6c','#c2410c','#1d4ed8','#be185d','#4d7c0f','#a16207','#0e7490'];
const bkColor=b=>{let h=0;for(const ch of(b.who||b.why||b.id))h=(h*31+ch.charCodeAt(0))>>>0;return MPAL[h%MPAL.length]};
const mname=id=>S.meets.find(m=>m.id===id)?.name||'(없는 회의실)';
const bkLab=b=>b.who||'(사용자 없음)';
const bkDays=b=>toN(b.e)-toN(b.d)+1;
const bkSpan=b=>`${md(toN(b.d))}${b.e!==b.d?'~'+md(toN(b.e)):''}`;
const bkWhen=b=>b.d===b.e?ymdw(b.d):`${ymdw(b.d)} ~ ${ymdw(b.e)} · ${bkDays(b)}일`;
const bkStat=b=>toN(b.e)<TODAY?['지난 사용','st-e']:toN(b.d)>TODAY?['예정','st-p']:['오늘 사용','st-r'];
const bkCls=b=>({'st-p':' cs-p','st-e':' cs-e'})[bkStat(b)[1]]||'';
const bkTip=b=>`${mname(b.room)} · ${bkWhen(b)}\n사용자: ${b.who||'—'}\n사용목적: ${b.why||'—'}\n상태: ${bkStat(b)[0]}`;
let MOC=new Map(),BCLIP=null,BE=null; // MOC: 회의실 → 날짜 → 예약들
function buildMeet(){MOC=new Map();for(const b of S.books){let m=MOC.get(b.room);if(!m)MOC.set(b.room,m=new Map());for(let n=toN(b.d),z=toN(b.e);n<=z;n++){const l=m.get(n);if(l)l.push(b);else m.set(n,[b])}}}
const bkClash=(room,d,e,skip)=>S.books.filter(b=>b.id!==skip&&b.room===room&&b.d<=e&&b.e>=d);
const clashMsg=cl=>`이미 예약이 있습니다: ${cl.slice(0,2).map(x=>`${bkLab(x)}${x.why?'('+x.why+')':''} ${bkSpan(x)}`).join(', ')}${cl.length>2?` 외 ${cl.length-2}건`:''}`;
// 예약을 room 회의실 n일 시작으로 옮기거나 붙일 때 (기간 길이는 그대로). skip: 겹침에서 뺄 예약(옮길 때 자기 자신)
function bkPlan(b,room,n,skip=b.id){const d=toS(n),e=toS(n+bkDays(b)-1);return{room,d,e,cl:bkClash(room,d,e,skip),same:room===b.room&&d===b.d}}
function moveBook(b,room,n){
  const p=bkPlan(b,room,n);if(p.same)return;if(p.cl.length)return toast(clashMsg(p.cl));
  commit(()=>{const t=S.books.find(x=>x.id===b.id);if(t){t.room=p.room;t.d=p.d;t.e=p.e}},`${bkLab(b)} · ${mname(p.room)} ${md(n)}${p.e!==p.d?'~'+md(toN(p.e)):''}로 옮겼습니다`);
}
function paintBClip(){$$('#mgrid td[data-b]').forEach(t=>t.classList.toggle('bclip',t.dataset.b===BCLIP));$$('#tl .tbar[data-b]').forEach(t=>t.classList.toggle('clip',t.dataset.b===BCLIP))}
function copyBook(b){BCLIP=b.id;paintBClip();toast(`${bkLab(b)} 예약을 복사했습니다 · 빈 칸에서 오른쪽 버튼 → 붙여넣기`)}
function pasteBook(room,n){
  const src=S.books.find(x=>x.id===BCLIP);if(!src)return;const p=bkPlan(src,room,n,null);
  if(p.cl.length)return toast(clashMsg(p.cl));const id=rid('B');
  commit(()=>S.books.push({id,room:p.room,d:p.d,e:p.e,who:src.who,why:src.why}),`붙여넣었습니다 · ${mname(room)} ${md(n)}${p.e!==p.d?'~'+md(toN(p.e)):''} ${bkLab(src)}`);
}
async function delBook(id){
  const b=S.books.find(x=>x.id===id);if(!b||!canEdit())return false;
  const v=await ask('회의실 예약 삭제',`<p><b>${esc(mname(b.room))}</b> ${esc(bkWhen(b))} · ${esc(bkLab(b))}${b.why?' · '+esc(b.why):''} 예약을 지웁니다. 되돌리기로 복구할 수 있습니다.</p>`,[{t:'취소',v:null},{t:'삭제',v:1,d:1}]);
  if(!v)return false;if($('#bdlg').open)$('#bdlg').close();if(BCLIP===id){BCLIP=null}
  commit(()=>{S.books=S.books.filter(x=>x.id!==id)},`예약을 지웠습니다 · ${mname(b.room)} ${bkSpan(b)} ${bkLab(b)}`);return true;
}
// 예약 입력 창
function openBook(id,pre={}){
  if(!S.meets.length)return toast('회의실이 없습니다. ‘시설 정보’에서 구분을 ‘회의실’로 등록하세요');
  const b=id?S.books.find(x=>x.id===id):null;if(id&&!b)return;
  const room=pre.room&&S.meets.some(m=>m.id===pre.room)?pre.room:(S.meets.find(m=>!m.hidden)||S.meets[0]).id;
  BE=b?{...b}:{id:rid('B'),room,d:pre.d||todayS,e:pre.e||pre.d||todayS,who:pre.who||'',why:pre.why||''};const isN=!b,d=$('#bdlg');
  d.innerHTML=`<form id="bf" novalidate><div class="eh"><h2>${isN?'회의실 예약':'회의실 예약 수정'}</h2><button type="button" class="btn ic" data-bclose aria-label="닫기">&#10005;</button></div>
  <div class="ib">
    <label class="f">회의실<select id="b-room">${S.meets.map(m=>`<option value="${m.id}">${esc(m.name)}${m.ho?' · '+esc(m.ho):''}${m.cap!==''?' · '+m.cap+'명':''}</option>`).join('')}</select></label>
    <div class="r2"><label class="f">사용일 <small>필수</small><input type="date" id="b-d"></label><label class="f">사용 종료일 <small>하루만 쓰면 비워 두세요</small><input type="date" id="b-e"></label></div>
    <label class="f">사용자 <small>필수</small><input id="b-who" maxlength="40" placeholder="예: KDT 운영팀, 홍길동" autocomplete="off"></label>
    <label class="f">사용목적<input id="b-why" maxlength="200" placeholder="예: 주간 회의, 기업 미팅, 수강생 상담" autocomplete="off"></label>
    <p class="warn" id="b-cl" hidden></p>
  </div>
  <div class="ef">${isN?'':'<button type="button" class="btn dng" id="b-del">삭제</button><button type="button" class="btn" id="b-dup">복제</button>'}<span class="sp"></span><span class="err" id="b-err"></span><button type="button" class="btn" data-bclose>취소</button><button type="submit" class="btn pri">${isN?'예약':'저장'}</button></div></form>`;
  $('#b-room').value=BE.room;$('#b-d').value=BE.d;$('#b-e').value=BE.e===BE.d?'':BE.e;$('#b-e').min=BE.d;$('#b-who').value=BE.who;$('#b-why').value=BE.why;
  d.showModal();(BE.who?$('#b-why'):$('#b-who')).focus();bkCheck();
}
function readBook(){
  const room=$('#b-room').value,d=$('#b-d').value,e0=$('#b-e').value,e=e0||d,who=$('#b-who').value.trim(),why=$('#b-why').value.trim();
  if(!S.meets.some(m=>m.id===room))return{err:'회의실을 고르세요',f:'b-room'};
  if(!isDate(d))return{err:'사용일을 고르세요',f:'b-d'};
  if(e0&&!isDate(e0))return{err:'사용 종료일을 확인하세요',f:'b-e'};
  if(e<d)return{err:'종료일이 사용일보다 앞입니다',f:'b-e'};
  if(toN(e)-toN(d)>366)return{err:'한 번에 1년(366일)까지 예약할 수 있습니다',f:'b-e'};
  if(!who)return{err:'사용자를 넣으세요',f:'b-who'};
  return{v:{room,d,e,who,why}};
}
// 입력하는 동안 같은 회의실·날짜의 예약을 바로 알려 줍니다
function bkCheck(){
  const w=$('#b-cl');if(!w||!BE)return;const room=$('#b-room').value,d=$('#b-d').value,e=$('#b-e').value||d;
  const cl=isDate(d)&&isDate(e)&&e>=d?bkClash(room,d,e,BE.id):[];w.hidden=!cl.length;if(cl.length)w.textContent=clashMsg(cl)+' · 날짜나 회의실을 바꾸세요';
}
function saveBook(){
  const x=readBook(),er=$('#b-err');if(x.err){er.textContent=x.err;$('#'+x.f)?.focus();return}
  const v=x.v;if(bkClash(v.room,v.d,v.e,BE.id).length){er.textContent='같은 회의실·날짜에 예약이 있어 저장할 수 없습니다';return}
  if(!canEdit())return;const id=BE.id,isN=!S.books.some(b=>b.id===id);$('#bdlg').close();
  commit(()=>{const t=S.books.find(b=>b.id===id);if(t)Object.assign(t,v);else S.books.push({id,...v})},`${isN?'예약했습니다':'예약을 저장했습니다'} · ${mname(v.room)} ${md(toN(v.d))}${v.e!==v.d?'~'+md(toN(v.e)):''} ${v.who}`);
}
$('#bdlg').addEventListener('submit',e=>{e.preventDefault();saveBook()});
$('#bdlg').addEventListener('click',e=>{
  if(e.target.closest('[data-bclose]'))return $('#bdlg').close();
  if(e.target.closest('#b-del'))return delBook(BE.id);
  if(e.target.closest('#b-dup')){const x=readBook();const v=x.v||BE;$('#bdlg').close();openBook(null,{room:v.room,d:v.d,e:v.e,who:v.who,why:v.why});$('#b-err').textContent='복제했습니다. 날짜나 회의실을 바꾼 뒤 예약하세요'}
});
$('#bdlg').addEventListener('input',e=>{$('#b-err').textContent='';if(e.target.id==='b-d'){$('#b-e').min=e.target.value;if($('#b-e').value&&$('#b-e').value<e.target.value)$('#b-e').value=''}bkCheck()});
$('#bdlg').addEventListener('change',bkCheck);

// ── 회의실 관리: 예약 목록 ──
function booksAOA(all){
  const l=all?S.books.slice().sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:mname(a.room)<mname(b.room)?-1:1):meetList().l;
  return[['회의실','사용일','종료일','일수','사용자','사용목적','상태'],...l.map(b=>[mname(b.room),b.d,b.e,bkDays(b),b.who,b.why,bkStat(b)[0]])];
}
function meetList(){
  const q=$('#mq').value.trim().toLowerCase(),rf=$('#mroom').value,past=S.view.mpast;
  const base=S.books.filter(b=>!rf||b.room===rf),hidPast=past?0:base.filter(b=>toN(b.e)<TODAY).length;
  const l=base.filter(b=>(past||toN(b.e)>=TODAY)&&(!q||[b.who,b.why,mname(b.room)].some(t=>t.toLowerCase().includes(q))))
    .sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:S.meets.findIndex(m=>m.id===a.room)-S.meets.findIndex(m=>m.id===b.room));
  return{l,hidPast};
}
function renderMeetings(){
  const sel=$('#mroom'),cur=sel.value;
  sel.innerHTML='<option value="">전체 회의실</option>'+S.meets.map(m=>`<option value="${m.id}">${esc(m.name)}</option>`).join('');sel.value=S.meets.some(m=>m.id===cur)?cur:'';
  $('#mpast').checked=S.view.mpast;$('#mNew').disabled=!S.meets.length;
  if(!S.meets.length){$('#mcount').textContent='';$('#mtb').innerHTML='<tr><td colspan="6" class="emp">회의실이 없습니다. <a href="#rooms">시설 정보</a>에서 구분을 ‘회의실’로 등록하면 여기서 예약할 수 있습니다.</td></tr>';return}
  const{l,hidPast}=meetList(),today=S.books.filter(b=>toN(b.d)<=TODAY&&toN(b.e)>=TODAY).length;
  $('#mcount').textContent=`${l.length}건${today?` · 오늘 사용 ${today}건`:''}${hidPast?` · 지난 사용 ${hidPast}건 숨김`:''}`;
  $('#mtb').innerHTML=l.length?l.map(b=>{const st=bkStat(b);return`<tr data-b="${b.id}"${st[1]==='st-e'?' class="past"':''}><td><span class="cd" style="--c:${bkColor(b)}"></span><b>${esc(mname(b.room))}</b></td><td class="nw">${esc(bkWhen(b))}</td><td>${esc(b.who)||'—'}</td><td>${esc(b.why)||'—'}</td><td><span class="pill ${st[1]}">${st[0]}</span></td><td class="act"><button class="btn sm" data-be>수정</button><button class="btn sm" data-bdup>복제</button><button class="btn sm dng" data-bx>삭제</button></td></tr>`}).join('')
    :`<tr><td colspan="6" class="emp">${S.books.length?'조건에 맞는 예약이 없습니다.':'예약이 없습니다. ‘+ 회의실 예약’으로 등록하세요.'}</td></tr>`;
}
$('#mq').addEventListener('input',renderMeetings);
$('#mroom').onchange=renderMeetings;
$('#mpast').onchange=e=>setView('mpast',e.target.checked);
$('#mNew').onclick=()=>openBook(null,{room:$('#mroom').value||undefined});
$('#mCopy').onclick=()=>{if(!meetList().l.length)return toast('복사할 예약이 없습니다');copyAOA(booksAOA(false),'회의실 예약 목록을')};
$('#mtb').addEventListener('click',e=>{const tr=e.target.closest('tr[data-b]');if(!tr)return;const id=tr.dataset.b,b=S.books.find(x=>x.id===id);if(!b)return;
  if(e.target.closest('[data-bx]'))return delBook(id);
  if(e.target.closest('[data-bdup]'))return openBook(null,{room:b.room,d:b.d,e:b.e,who:b.who,why:b.why});
  openBook(id)});

// ── 회의실 현황표: 강의장 현황표와 같은 모양 (날짜 × 회의실) ──
let MCOLS=[],mFirst=true,MBD=null,mSkip=false;
function mRange(){
  const v=S.view;if(v.mmonths>0){const[y,m]=v.mfrom.split('-').map(Number);return[Math.round(Date.UTC(y,m-1,1)/DAY),Math.round(Date.UTC(y,m-1+v.mmonths,1)/DAY)-1]}
  let lo=TODAY-14,hi=TODAY+90;for(const b of S.books){lo=Math.min(lo,toN(b.d));hi=Math.max(hi,toN(b.e))}
  return[toN(toS(lo).slice(0,7)+'-01'),hi+14];
}
const mSw=(m,off)=>`<button type="button" class="hx" data-mhx="${m.id}" role="switch" aria-checked="${off?'false':'true'}" aria-label="${esc(m.name)} 보이기" title="${off?'다시 보기':'감추기 (회의실 현황표에서만)'}"><i></i></button>`;
function mcell(m,n,off){
  const l=MOC.get(m.id)?.get(n)||[],at=`data-r="${m.id}" data-n="${n}"`;
  if(off)return l.length?`<td class="rc hcol occ" style="--c:${bkColor(l[0])}" ${at} title="${esc(m.name+' (감춤) · '+l.map(bkLab).join(' / '))}"></td>`:`<td class="rc hcol" ${at}></td>`;
  if(!l.length)return`<td class="rc e" ${at}></td>`;
  if(l.length>1)return`<td class="rc x" ${at} data-b="${l[0].id}" title="${esc('겹친 예약: '+l.map(b=>bkLab(b)+' '+bkSpan(b)).join(' / '))}"><div class="ci"><span class="nm">중복 · ${esc(l.map(bkLab).join(' / '))}</span></div></td>`;
  const b=l[0],s=toS(n),st=s===b.d,en=s===b.e;
  return`<td class="rc k mk${bkCls(b)}${st?' st':''}${en?' en':''}${BCLIP===b.id?' bclip':''}" style="--c:${bkColor(b)}" ${at} data-b="${b.id}" title="${esc(bkTip(b)+'\n클릭: 예약 수정 · 끌기: 옮기기 · 오른쪽 버튼: 도구')}"><div class="ci"><span class="nm">${st&&b.d!==b.e?'▶ ':''}${esc(bkLab(b))}${b.why?`<small class="mp"> · ${esc(b.why)}</small>`:''}</span></div></td>`;
}
function syncMView(){
  const v=S.view,[a,b]=mRange(),cy=now.getFullYear(),ys=[];for(let i=Math.min(cy-2,+toS(a).slice(0,4));i<=Math.max(cy+3,+toS(b).slice(0,4));i++)ys.push(i);
  $('#mY').innerHTML=ys.map(i=>`<option value="${i}">${i}년</option>`).join('');
  $('#mM').innerHTML=Array.from({length:12},(_,i)=>`<option value="${i+1}">${i+1}월</option>`).join('');
  const ym=v.mmonths>0?v.mfrom:todayS.slice(0,7);$('#mY').value=+ym.slice(0,4);$('#mM').value=+ym.slice(5,7);$('#mN').value=v.mmonths;$('#mW').checked=v.mwe;
}
function renderMBoard(){
  syncMView();const v=S.view,gw=$('#mgw'),g=$('#mgrid'),sl=gw.scrollLeft,stp=gw.scrollTop;
  $('#mempty').hidden=!!S.meets.length;gw.hidden=!S.meets.length;if(!S.meets.length){g.innerHTML='';return}
  const[a,b]=mRange(),cols=S.meets,hid=new Set(v.mhid);MCOLS=cols;
  let h=`<thead><tr><th class="s0"><div class="tx">날짜</div></th><th class="s1"><div class="tx">요일</div></th><th class="s2"><div class="tx">구분</div></th>`;
  for(const m of cols)h+=hid.has(m.id)?`<th class="rh hcol" data-h="${m.id}" title="${esc(m.name)} (감춤)"><div class="tx"><span class="rhd">${mSw(m,true)}</span><small>${esc(m.name)}</small></div></th>`
    :`<th class="rh mh" data-h="${m.id}"><div class="tx"><span class="rhd"><b>${esc(m.name)}</b>${mSw(m,false)}</span><small>${esc(rsub(m))||'&nbsp;'}</small></div></th>`;
  h+='</tr></thead><tbody>';let lm='';
  for(let n=a;n<=b;n++){
    const s=toS(n),w=dow(n),we=w===0||w===6,hol=HOL.get(n),td=n===TODAY;
    if(v.mwe&&we&&!td&&!cols.some(m=>MOC.get(m.id)?.has(n)))continue;
    if(s.slice(0,7)!==lm){lm=s.slice(0,7);h+=`<tr class="mo" data-ym="${lm}"><td colspan="${3+cols.length}"><span>${s.slice(0,4)}년 ${+s.slice(5,7)}월</span></td></tr>`}
    const cls=[we?'we':'',hol?'ho':'',w===6&&!hol?'rsat':'',w===0||hol?'rsun':'',td?'td':'',n<TODAY?'past':'',w===1?'mon':''].filter(Boolean).join(' ');
    h+=`<tr class="${cls}" data-n="${n}"><td class="s0"><div class="tx">${s.slice(5).replace('-','.')}</div></td><td class="s1${w===0?' sun':w===6?' sat':''}"><div class="tx">${WK[w]}</div></td><td class="s2"><div class="tx">${td?(hol?'오늘 · '+esc(hol):'오늘'):(hol?esc(hol):'')}</div></td>`;
    for(const m of cols)h+=mcell(m,n,hid.has(m.id));
    h+='</tr>';
  }
  g.innerHTML=h+'</tbody>';
  const th=g.querySelectorAll('thead th');if(th.length>2){g.style.setProperty('--l1',th[0].offsetWidth+'px');g.style.setProperty('--l2',(th[0].offsetWidth+th[1].offsetWidth)+'px')}
  if(mFirst){mFirst=false;mGo(TODAY)}else{gw.scrollTop=stp}gw.scrollLeft=sl;
  if(!v.mmonths)gw.dispatchEvent(new Event('scroll'));
}
// n일(또는 그 달)이 표 맨 위에 오도록 스크롤
function mGo(n){const gw=$('#mgw'),g=$('#mgrid'),hd=g.querySelector('thead')?.offsetHeight||0;let tr=g.querySelector(`tr[data-n="${n}"]`);
  if(!tr){const rows=[...g.querySelectorAll('tbody tr[data-n]')];tr=rows.find(r=>+r.dataset.n>=n)||rows[rows.length-1]}
  if(tr)gw.scrollTop=Math.max(0,tr.offsetTop-hd-(tr.previousElementSibling?.classList.contains('mo')?tr.previousElementSibling.offsetHeight:0))}
function mJump(ym){if(S.view.mmonths>0){S.view.mfrom=ym;save();mFirst=false;renderMBoard();$('#mgw').scrollTop=0;return}
  const tr=$('#mgrid').querySelector(`tr.mo[data-ym="${ym}"]`);if(tr){$('#mgw').scrollTop=tr.offsetTop-($('#mgrid thead')?.offsetHeight||0)}else toast('그 달은 표 범위 밖입니다. 기간을 바꿔 보세요')}
const mShift=k=>{const ym=addM(S.view.mmonths>0?S.view.mfrom:(()=>{const g=$('#mgw'),hd=$('#mgrid thead')?.offsetHeight||0;const r=[...$('#mgrid').querySelectorAll('tbody tr[data-n]')].find(t=>t.offsetTop>=g.scrollTop+hd);return r?toS(+r.dataset.n).slice(0,7):S.view.mfrom})(),k);if(S.view.mmonths===0){S.view.mfrom=ym;save()}mJump(ym)};
$('#mPrev').onclick=()=>mShift(-1);$('#mNext').onclick=()=>mShift(1);
$('#mY').onchange=$('#mM').onchange=()=>{const ym=$('#mY').value+'-'+pad($('#mM').value);S.view.mfrom=ym;save();mJump(ym)};
$('#mN').onchange=()=>{S.view.mmonths=+$('#mN').value;save();mFirst=true;renderMBoard()};
$('#mW').onchange=e=>setView('mwe',e.target.checked);
$('#mToday').onclick=()=>{if(S.view.mmonths>0&&(TODAY<mRange()[0]||TODAY>mRange()[1])){S.view.mfrom=todayS.slice(0,7);save();renderMBoard()}mGo(TODAY)};
$('#mbNew').onclick=()=>openBook(null);
$('#mbCopy').onclick=()=>{const[a,b]=mRange(),cols=MCOLS,rows=[['날짜','요일','구분',...cols.map(m=>m.name)]];
  for(let n=a;n<=b;n++){const s=toS(n);rows.push([s,WK[dow(n)],n===TODAY?'오늘':HOL.get(n)||'',...cols.map(m=>(MOC.get(m.id)?.get(n)||[]).map(x=>bkLab(x)+(x.why?' · '+x.why:'')).join(' / '))])}
  copyAOA(rows,'회의실 현황표를')};
function toggleMCol(id){const s0=new Set(S.view.mhid),off=!s0.has(id);if(off)s0.add(id);else s0.delete(id);S.view.mhid=[...s0];save();renderMBoard();toast(off?`${mname(id)} 감춤 · 이름 옆 스위치를 다시 켜면 보입니다`:`${mname(id)} 다시 보기`)}
$('#mgrid').addEventListener('click',e=>{
  const sw=e.target.closest('[data-mhx]');if(sw)return toggleMCol(sw.dataset.mhx);
  if(mSkip){mSkip=false;return}
  const td=e.target.closest('tbody td[data-r]');if(!td||td.classList.contains('hcol'))return;
  if(td.dataset.b)return openBook(td.dataset.b);
  openBook(null,{room:td.dataset.r,d:toS(+td.dataset.n)});
});
$('#mgrid').addEventListener('contextmenu',e=>{
  if(MBD?.on)return;const td=e.target.closest('tbody td[data-r]');if(!td||td.classList.contains('hcol'))return;e.preventDefault();
  showBkToolbox(td.dataset.r,+td.dataset.n,td.dataset.b?S.books.find(x=>x.id===td.dataset.b):null,e.clientX,e.clientY);
});
$('#mgw').addEventListener('scroll',closeCtx,{passive:true});
// 전체 기간 보기에서는 위쪽에 보이는 달을 연·월 칸에 맞춰 둡니다
{let mq=0;$('#mgw').addEventListener('scroll',()=>{if(mq||S.view.mmonths>0)return;mq=requestAnimationFrame(()=>{mq=0;const g=$('#mgw'),hd=$('#mgrid thead')?.offsetHeight||0,r=[...$('#mgrid').querySelectorAll('tbody tr[data-n]')].find(t=>t.offsetTop+t.offsetHeight>g.scrollTop+hd+1);if(!r)return;const ym=toS(+r.dataset.n).slice(0,7);$('#mY').value=+ym.slice(0,4);$('#mM').value=+ym.slice(5,7)})},{passive:true})}
// 예약을 누른 채 끌어 날짜·회의실을 옮깁니다 (끈 만큼 시작일이 바뀌고 기간 길이는 그대로)
const mCells=(room,d,e)=>{const out=[];for(let n=toN(d);n<=toN(e);n++){const t=$('#mgrid').querySelector(`td[data-r="${CSS.escape(room)}"][data-n="${n}"]`);if(t)out.push(t)}return out};
function mClearDrop(){$$('#mgrid td.mdrop,#mgrid td.mbad').forEach(t=>t.classList.remove('mdrop','mbad'))}
$('#mgrid').addEventListener('pointerdown',e=>{
  if(e.button!==0||e.pointerType==='touch')return;const td=e.target.closest('tbody td[data-b]');if(!td||td.classList.contains('hcol'))return;
  const b=S.books.find(x=>x.id===td.dataset.b);if(!b)return;MBD={b,n0:+td.dataset.n,x:e.clientX,y:e.clientY,on:false,p:null};
});
addEventListener('pointermove',e=>{
  if(!MBD)return;
  if(!MBD.on){if(Math.hypot(e.clientX-MBD.x,e.clientY-MBD.y)<6)return;MBD.on=true;closeCtx();$('#mgrid').classList.add('mdrag');mCells(MBD.b.room,MBD.b.d,MBD.b.e).forEach(t=>t.classList.add('msrc'))}
  e.preventDefault();
  const td=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('#mgrid tbody td[data-r]');
  if(td&&!td.classList.contains('hcol')){const p=bkPlan(MBD.b,td.dataset.r,toN(MBD.b.d)+(+td.dataset.n-MBD.n0));
    if(!MBD.p||p.room!==MBD.p.room||p.d!==MBD.p.d){MBD.p=p;mClearDrop();mCells(p.room,p.d,p.e).forEach(t=>t.classList.add(p.cl.length?'mbad':'mdrop'))}}
  const p=MBD.p;let tip=$('#tltip');if(!tip){tip=document.createElement('div');tip.id='tltip';document.body.appendChild(tip)}
  tip.hidden=false;tip.style.left=(e.clientX+14)+'px';tip.style.top=(e.clientY+14)+'px';
  tip.textContent=!p||p.same?'제자리':p.cl.length?clashMsg(p.cl):`${bkLab(MBD.b)} → ${mname(p.room)} ${md(toN(p.d))}${p.e!==p.d?'~'+md(toN(p.e)):''}`;
});
function mEnd(apply){const d=MBD;MBD=null;if(!d)return;$('#tltip')&&($('#tltip').hidden=true);if(!d.on)return;
  mSkip=true;setTimeout(()=>{mSkip=false},0);mClearDrop();$$('#mgrid td.msrc').forEach(t=>t.classList.remove('msrc'));$('#mgrid').classList.remove('mdrag');
  if(apply&&d.p&&!d.p.same)moveBook(d.b,d.p.room,toN(d.p.d))}
addEventListener('pointerup',()=>mEnd(true));addEventListener('pointercancel',()=>mEnd(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&MBD?.on){e.stopImmediatePropagation();mEnd(false)}},true);
// 회의실 툴박스 (회의실 현황표·타임라인 공용): room 회의실, n 날짜, b 커서 아래 예약
function showBkToolbox(room,n,b,x,y){
  let src=BCLIP?S.books.find(z=>z.id===BCLIP):null;if(BCLIP&&!src){BCLIP=null;paintBClip()}
  const p=src?bkPlan(src,room,n,null):null;
  const head=`<b>${esc(mname(room))} · ${esc(ymdw(toS(n)))}</b>${b?`<span><i class="sw" style="--c:${bkColor(b)}"></i>${esc(bkLab(b))}${b.why?' · '+esc(b.why):''} · ${bkSpan(b)}</span>`:''}`;
  const items=[
    b?{ic:'copy',t:'복사',s:`${esc(bkLab(b))} 예약`,f:()=>copyBook(b)}:{ic:'copy',t:'복사',s:'예약이 있는 칸에서 쓸 수 있습니다',dis:1},
    !src?{ic:'paste',t:'붙여넣기',s:'먼저 예약을 복사하세요',dis:1}
      :p.cl.length?{ic:'paste',t:'붙여넣기',s:esc(clashMsg(p.cl)),dis:1}
      :{ic:'paste',t:`붙여넣기 · ${esc(bkLab(src))}`,s:`${esc(ymdw(p.d))}${p.e!==p.d?' ~ '+md(toN(p.e)):''}`,p:1,f:()=>pasteBook(room,n)},
    {sep:1},
    b?{ic:'edit',t:'예약 수정',f:()=>openBook(b.id)}:{ic:'add',t:'여기에 새 예약',f:()=>openBook(null,{room,d:toS(n)})}
  ];
  if(src)items.push({ic:'x',t:'복사 취소',s:`복사한 예약: ${esc(bkLab(src))}`,f:()=>{BCLIP=null;paintBClip();toast('복사를 취소했습니다')}});
  if(b)items.push({sep:1},{ic:'del',t:'삭제',s:`${esc(bkLab(b))} 예약`,d:1,f:()=>delBook(b.id)});
  showCtx(x,y,head,items);
}

const TABS=['timeline','board','mboard','courses','meetings','draft','programs','teachers','rooms','setup'];
function render(){
  build();renderKpi();renderNote();
  $$('.tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t===tab));
  {const on=$('.tabs a.on'),nv=$('.tabs');if(on&&nv.scrollWidth>nv.clientWidth)nv.scrollLeft=Math.max(0,on.offsetLeft-(nv.clientWidth-on.offsetWidth)/2)}
  $$('.pane').forEach(p=>p.classList.toggle('on',p.id==='p-'+tab));
  if(tab==='board'){syncView();renderGrid();renderDay()}
  else if(tab==='programs')renderPrograms();
  else if(tab==='courses')renderCourses();
  else if(tab==='draft')renderDraft();
  else if(tab==='rooms')renderRooms();
  else if(tab==='teachers')renderTeachers();
  else if(tab==='timeline')renderTimeline();
  else if(tab==='mboard')renderMBoard();
  else if(tab==='meetings')renderMeetings();
  else renderSetup();
  refocus();
  paintUndo();
}
function route(){if(!booted)return;const h=location.hash.slice(1);tab=TABS.includes(h)?h:'board';if(!FS_TABS.has(tab))setFull(false);render()}
// ── 전체보기: 위쪽 제목·지표·메뉴·안내 줄을 숨기고 표가 화면을 채웁니다 (강의장 현황표·타임라인·회의실 현황표, PC·휴대폰 공통)
// 브라우저 전체 화면도 함께 시도하고, 안 되는 환경(아이폰, 미리보기 창 등)에서는 화면 안에서만 넓힙니다
const FS_TABS=new Set(['board','timeline','mboard']);
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement||null;
const isFull=()=>document.body.classList.contains('fsv');
function setFull(on){
  on=!!on&&FS_TABS.has(tab);if(on===isFull())return;
  document.body.classList.toggle('fsv',on);closeCtx();
  $$('[data-fs]').forEach(b=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));b.title=on?'전체보기 닫기 (Esc)':'전체보기 · 표를 화면 가득 (Esc로 닫기)';const l=b.querySelector('.fsl');if(l)l.textContent=on?'전체보기 닫기':'전체보기'});
  const de=document.documentElement;
  try{if(on&&!fsEl()){const r=(de.requestFullscreen||de.webkitRequestFullscreen)?.call(de,{navigationUI:'hide'});r?.catch?.(()=>{})}
    else if(!on&&fsEl()){const r=(document.exitFullscreen||document.webkitExitFullscreen)?.call(document);r?.catch?.(()=>{})}}catch{}
  requestAnimationFrame(()=>render());
}
document.addEventListener('click',e=>{if(e.target.closest('[data-fs]'))setFull(!isFull())});
for(const ev of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(ev,()=>{if(!fsEl()&&isFull())setFull(false);else requestAnimationFrame(()=>render())});
// Esc: 열린 창·도구·끌기·복사 표시를 먼저 닫고, 아무것도 없을 때 전체보기를 닫습니다
{let busy=false;
  addEventListener('keydown',e=>{if(e.key==='Escape')busy=!!(document.querySelector('dialog[open]')||($('#ctx')&&!$('#ctx').hidden)||CLIP||BCLIP||TLD||TLBK||MBD||BD||TLP)},true);
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!busy&&isFull())setFull(false)})}
addEventListener('hashchange',route);
const setView=(k,v)=>{S.view[k]=v;save();render()};
const addM=(ym,d)=>{const[y,m]=ym.split('-').map(Number),t=new Date(Date.UTC(y,m-1+d,1));return t.getUTCFullYear()+'-'+pad(t.getUTCMonth()+1)};
const setFrom=ym=>{S.view.from=ym;topN=toN(ym+'-01');save();render()};
const shiftM=d=>{if(allMode())return jumpYM(addM(toS(topN).slice(0,7),d));setFrom(addM(S.view.from,d))};

/* ---------- events ---------- */
$('#vY').onchange=$('#vM').onchange=()=>{const ym=$('#vY').value+'-'+pad($('#vM').value);if(allMode())jumpYM(ym);else setFrom(ym)};
$('#vN').onchange=()=>{const v=+$('#vN').value;if(v>0&&allMode())S.view.from=toS(topN).slice(0,7);if(v>0&&S.view.months>0)topN=toN(S.view.from+'-01');setView('months',v)};
// 보기 설정 메뉴 (PC): 버튼으로 열고, 바깥을 누르거나 Esc·탭 이동으로 닫습니다. 휴대폰에서는 '보기' 패널 안에 늘 펼쳐 둡니다
const vpOpen=()=>$('#vwrap').classList.contains('open');
function vpopSet(o){$('#vwrap').classList.toggle('open',o);$('#bView').setAttribute('aria-expanded',String(o))}
$('#bView').onclick=()=>vpopSet(!vpOpen());
document.addEventListener('pointerdown',e=>{if(vpOpen()&&!e.target.closest('#vwrap'))vpopSet(false)},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&vpOpen()){e.stopImmediatePropagation();vpopSet(false);$('#bView').focus()}},true);
addEventListener('hashchange',()=>{if(vpOpen())vpopSet(false)});
$$('.ver').forEach(b=>b.onclick=()=>ask('버전 정보',verHTML(),[{t:'닫기',v:null,p:1}]));
$('#vT').onchange=e=>setView('temp',e.target.checked);
$('#vU').onchange=e=>setView('unused',e.target.checked);
$('#vO').onchange=e=>setView('online',e.target.checked);
$('#bCW').onclick=()=>{S.view.colW={};save();colRules();updSticky();toast('열 너비를 원래대로 되돌렸습니다')};
$('#vW').onchange=e=>setView('hideWe',e.target.checked);
$('#vC').onchange=e=>setView('cum',e.target.checked);
$('#vS').onchange=e=>setView('staff',e.target.checked);
$('#bPrev').onclick=()=>shiftM(-1);$('#bNext').onclick=()=>shiftM(1);
$('#bToday').onclick=toToday;
$('#gw').addEventListener('scroll',()=>requestAnimationFrame(onGridScroll),{passive:true});
['wheel','touchstart','pointerdown','keydown'].forEach(t=>$('#gw').addEventListener(t,()=>{userMoved=true},{passive:true}));
const gwRO=new ResizeObserver(()=>{if(tab==='board'){const n=topN;cacheRows();if(!userMoved)scrollToN(n)}});gwRO.observe($('#gw'));
document.fonts?.ready?.then(()=>{if(tab==='board'){cacheRows();if(!userMoved)scrollToN(topN)}});
$('#grid').addEventListener('mouseover',e=>{const tr=e.target.closest('tbody tr[data-n]');if(tr===hovTr)return;hovTr?.classList.remove('hov');hovTr=tr;tr?.classList.add('hov')});
$('#grid').addEventListener('mouseleave',()=>{hovTr?.classList.remove('hov');hovTr=null;flowOff()});
$('#grid').addEventListener('mouseover',e=>{if(BD?.on)return;const td=e.target.closest('td[data-c]'),id=td?cidAt(e.target,td):'';if(id&&MOVED.has(id))flowOn(id);else if(FLOW!=null&&id!==FLOW)flowOff()});
$('#bNew').onclick=$('#cNew').onclick=()=>openEditor();
$('#bNewM').onclick=()=>S.view.mb==='grid'?openEditor():openEditor(null,{start:toS(curDay())});
$$('input[name=mb]').forEach(x=>x.onchange=()=>setView('mb',x.value));
$('#bOpt').onclick=()=>{const o=$('#p-board').classList.toggle('opt');$('#bOpt').setAttribute('aria-expanded',String(o))};
// 휴대폰에서 PC 화면으로 보기 ↔ 모바일 화면으로 보기 (이 기기에만 저장, 화면을 다시 엽니다)
const setDesk=v=>{S.view.desk=v;save();location.reload()};
$('#deskT').onclick=()=>setDesk(!S.view.desk);$('#mobBack').onclick=()=>setDesk(false);
$('#deskT').textContent=S.view.desk?'모바일 화면으로 보기':'PC 화면으로 보기';
$('#bCopy').onclick=()=>copyAOA(boardAOA().rows,'현황표를');
$('#cCopy').onclick=()=>copyAOA(coursesAOA(),'과정 관리 목록을');
$('#pCopy').onclick=()=>copyAOA(programsAOA(),'과정 정보 목록을');
$('#mCopy').onclick=()=>{if(!cands().length)return toast('임시 강의장에 올린 과정이 없습니다');copyAOA(draftAOA(),'비교표를')};
$('#rCopy').onclick=()=>copyAOA(roomsAOA(),'시설 목록을');
$('#hCopy').onclick=()=>copyAOA(holidaysAOA(),`${hy}년 공휴일을`);
document.addEventListener('click',e=>{const b=e.target.closest('[data-fcopy]');if(!b)return;const c=S.courses.find(x=>x.id===b.dataset.fcopy);if(c)copyAOA(feeAOA(c),'훈련비 내역을')});
$('#bXlsx').onclick=saveXlsx;
$('#vpCopy').onclick=()=>{vpopSet(false);$('#bCopy').click()};$('#vpXlsx').onclick=()=>{vpopSet(false);saveXlsx()};
$('#grid').addEventListener('pointerdown',e=>{const hd=e.target.closest('.rz');if(!hd)return;e.preventDefault();e.stopPropagation();RZ={k:hd.dataset.k,x:e.clientX,w:hd.parentElement.offsetWidth,hd};hd.classList.add('on');document.body.classList.add('rzing');try{hd.setPointerCapture(e.pointerId)}catch(x){}});
$('#grid').addEventListener('pointermove',e=>{if(!RZ)return;const w=Math.max(RZ.k==='s1'?22:32,Math.min(800,Math.round(RZ.w+e.clientX-RZ.x)));if(!S.view.colW)S.view.colW={};S.view.colW[RZ.k]=w;colRules();updSticky()});
const endRZ=()=>{if(!RZ)return;RZ.hd.classList.remove('on');document.body.classList.remove('rzing');RZ=null;save();justRZ=true;setTimeout(()=>{justRZ=false},0)};
$('#grid').addEventListener('pointerup',endRZ);$('#grid').addEventListener('pointercancel',endRZ);
$('#grid').addEventListener('dblclick',e=>{const hd=e.target.closest('.rz');if(!hd)return;delete S.view.colW[hd.dataset.k];save();colRules();updSticky()});
$('#grid').onclick=e=>{
  if(justRZ||BDskip||e.target.closest('.rz'))return;
  const hx=e.target.closest('[data-hx]');if(hx)return toggleRoom(hx.dataset.hx);
  const td=e.target.closest('td');
  if(td&&td.dataset.c)return openEditor(cidAt(e.target,td));
  if(td&&td.dataset.r)return openEditor(null,isOn(td.dataset.r)?{mode:'online',start:toS(+td.dataset.n)}:{room:td.dataset.r,start:toS(+td.dataset.n)});
  const th=e.target.closest('th[data-h]');if(th)location.hash=isT(th.dataset.h)?'#draft':isOn(th.dataset.h)?'#courses':'#rooms';
};
// ── 현황표에서 과정 끌어 옮기기 ──
// 과정 칸을 누른 채 끌면 옆 강의장으로는 같은 시작일 그대로, 위아래로는 움직인 날짜만큼 시작일이 바뀝니다.
// 놓을 자리에 다른 대면 과정이 있으면 덮어쓸지(겹치는 과정 삭제), 겹치는 과정을 뒤로 밀지 묻습니다.
// 일정은 새 시작일부터 과정 관리에 등록된 배정 정보(훈련시간·1일 시간·휴강·특정일)로 다시 계산합니다.
let BD=null,BDskip=false;
const bdCell=(n,rid)=>{const tr=$('#grid').querySelector(`tbody tr[data-n="${n}"]`),k=curCols.findIndex(x=>x.id===rid);return tr&&k>=0?tr.children[k+3]:null};
const hasEx=c=>c.offs.length||c.ovs.length||c.mvs.length;
function bdPlan(b){
  const c=b.c,dn=b.n1-b.n0;let room=c.room,mvs=c.mvs,bad='';
  if(c.mode!=='online'&&b.col1&&b.col1!==b.g0){
    if(isOn(b.col1))bad='대면 과정은 비대면 열로 옮길 수 없습니다';
    else{const m=mvAt(mvList(c),b.n0);
      // 강의장 변경으로 옮겨 간 구간을 잡았으면 그 변경의 강의장을, 아니면 과정의 강의장을 바꿉니다
      if(m&&m.room!==c.room){const k=c.mvs.findIndex(x=>toN(x.d)===m.a);mvs=c.mvs.map((x,i)=>i===k?{...x,room:b.col1}:x)}
      else room=b.col1}
  }
  const c2={...c,room,mvs,start:toS(toN(c.start)+dn)},r2=calc(c2);
  if(!r2)return{bad:'이 위치로는 일정을 만들 수 없습니다'};
  c2.start=toS(r2.start);
  const same=c2.start===c.start&&c2.room===c.room&&JSON.stringify(c2.mvs)===JSON.stringify(c.mvs);
  const cl=!bad&&c2.mode!=='online'&&c2.room&&!isT(c2.room)?clash(c2.room,r2,c.id):[];
  return{c2,r2,cl,bad,same};
}
const bdWhere=(c2,r2)=>c2.mode==='online'?'비대면':rname(c2.room)+(segsOf(r2).length>1?' (강의장 변경 포함)':'');
function bdPaint(p){
  const g=$('#grid');g.querySelectorAll('td.dpk,td.dpx').forEach(t=>t.classList.remove('dpk','dpx'));
  if(!p||p.bad||!p.r2)return;
  g.style.setProperty('--dc',p.c2.color);
  const xs=new Set(p.cl.map(x=>x.n+'|'+x.room));
  for(const d of p.r2.days){const rid=p.c2.mode==='online'?BD.g0:d.rm,td=bdCell(d.n,rid);if(td)td.classList.add(xs.has(d.n+'|'+rid)?'dpx':'dpk')}
}
function bdTip(p){
  const t=$('#bdtip');if(!t)return;
  if(!p){t.hidden=true;return}
  const c=BD.c,names=[...new Map(p.cl.flatMap(x=>x.cs).map(x=>[x.id,lab(x)])).values()];
  t.innerHTML=p.bad?`<b>${esc(lab(c))}</b><span class="warn">${esc(p.bad)}</span>`:
    `<b>${esc(lab(c))}</b><span>${esc(bdWhere(p.c2,p.r2))} · ${esc(ymdw(toS(p.r2.start)))} 시작 ~ ${md(p.r2.end)}</span>`+
    (p.same?'<span class="muted">제자리</span>':p.cl.length?`<span class="warn">${esc(names.join(', '))}와 ${p.cl.length}일 겹침 · 놓으면 덮어쓰기·뒤로 밀기를 고릅니다</span>`:'<span class="okt">겹치는 과정 없음</span>')+
    (hasEx(c)&&!p.same?'<span class="muted">휴강·특정일·강의장 변경 날짜는 그대로 둡니다</span>':'');
  t.hidden=false;const w=t.offsetWidth,h=t.offsetHeight;
  t.style.left=Math.min(innerWidth-w-8,BD.lx+16)+'px';t.style.top=(BD.ly+18+h>innerHeight?BD.ly-h-12:BD.ly+18)+'px';
}
function bdUpd(){
  if(!BD?.on)return;
  const td=document.elementFromPoint(BD.lx,BD.ly)?.closest('#grid td'),tr=td?.closest('tbody tr[data-n]');
  if(tr&&td.cellIndex>=3){const col=curCols[td.cellIndex-3];if(col&&!HIDC.has(col.id)){BD.n1=+tr.dataset.n;BD.col1=col.id}}
  const k=BD.n1+'|'+BD.col1;if(k!==BD.k){BD.k=k;BD.p=bdPlan(BD);bdPaint(BD.p)}
  bdTip(BD.p);
}
function bdTick(){
  if(!BD?.on)return;
  const gw=$('#gw'),R=gw.getBoundingClientRect(),s2=$('#grid thead th.s2')?.getBoundingClientRect().right||R.left,top=R.top+theadH+22,bot=R.bottom-22;
  let dy=0,dx=0;
  if(BD.ly<top)dy=-Math.min(28,(top-BD.ly)/2+4);else if(BD.ly>bot)dy=Math.min(28,(BD.ly-bot)/2+4);
  if(BD.lx<s2+24)dx=-Math.min(24,(s2+24-BD.lx)/2+4);else if(BD.lx>R.right-24)dx=Math.min(24,(BD.lx-R.right+24)/2+4);
  if(dx||dy){const y=gw.scrollTop,x=gw.scrollLeft;gw.scrollTop+=dy;gw.scrollLeft+=dx;if(gw.scrollTop!==y||gw.scrollLeft!==x)bdUpd()}
  BD.raf=requestAnimationFrame(bdTick);
}
function bdStart(){
  BD.on=true;flowOff();hovTr?.classList.remove('hov');hovTr=null;getSelection()?.removeAllRanges();
  document.body.classList.add('bdrag');const g=$('#grid');g.classList.add('bdrag');cellsOf(BD.c.id).forEach(t=>t.classList.add('dsrc'));
  if(!$('#bdtip')){const t=document.createElement('div');t.id='bdtip';t.hidden=true;t.setAttribute('role','status');document.body.appendChild(t)}
  BD.raf=requestAnimationFrame(bdTick);
}
function bdEnd(){
  const b=BD;BD=null;if(!b)return null;cancelAnimationFrame(b.raf);
  if(b.on){document.body.classList.remove('bdrag');const g=$('#grid');g.classList.remove('bdrag');g.querySelectorAll('.dsrc,td.dpk,td.dpx').forEach(t=>t.classList.remove('dsrc','dpk','dpx'));const t=$('#bdtip');if(t)t.hidden=true;
    BDskip=true;setTimeout(()=>BDskip=false,0)}
  return b;
}
// 놓을 자리에 겹치는 과정을 뒤로 미는 계획: 놓은 과정이 쓰는 강의장에서 시작일 순서대로, 겹치면 앞 과정이 끝난 다음 평일로 옮깁니다
function pushPlan(c2,r2){
  const rooms=new Set(r2.days.filter(d=>!d.on).map(d=>d.rm)),occ=new Map(),moved=new Set([c2.id]);
  const add=r=>{for(const g of segsOf({days:r.days.filter(d=>!d.on)})){let m=occ.get(g.room);if(!m)occ.set(g.room,m=new Map());for(const d of r.days)if(!d.on&&d.rm===g.room&&d.n>=g.a&&d.n<=g.b)m.set(d.n,g.b)}};
  add(r2);
  const cand=S.courses.filter(x=>x.id!==c2.id&&!x.hidden&&x.mode!=='online'&&x.room&&!isT(x.room)).map(x=>({x,r:SCH.get(x.id)})).filter(o=>o.r&&o.r.days.some(d=>!d.on&&rooms.has(d.rm))).sort((p,q)=>p.r.start-q.r.start);
  const moves=[];
  for(const{x,r}of cand){
    let rr=r,k=0;
    for(;k<80;k++){
      const hit=rr.days.filter(d=>!d.on&&occ.get(d.rm)?.has(d.n));if(!hit.length)break;
      let s=Math.max(...hit.map(d=>occ.get(d.rm).get(d.n)))+1;while(!isWork(s))s++;
      rr=calc(x,s);if(!rr)return{ok:false,why:`‘${lab(x)}’ 과정의 일정을 다시 만들 수 없어 자동으로 밀 수 없습니다`};
    }
    if(k>=80)return{ok:false,why:'옮길 자리를 찾지 못했습니다'};
    if(rr.start!==r.start){moves.push({c:x,a0:r.start,a1:rr.start,b1:rr.end});moved.add(x.id)}
    add(rr);
  }
  if(!moves.length)return{ok:false,why:'밀어서 풀 수 있는 겹침이 아닙니다'};
  // 강의장 변경이 있는 과정은 다른 강의장과 새로 겹칠 수 있어 확인합니다
  for(const m of moves){const rr=calc(m.c,m.a1);for(const d of rr.days){if(d.on||rooms.has(d.rm))continue;const l=OCC.get(d.rm)?.get(d.n);if(l&&l.some(e=>!moved.has(e.c.id)&&!e.d.on))return{ok:false,why:`‘${lab(m.c)}’ 과정이 ${rname(d.rm)}에서 다른 과정과 겹치게 되어 자동으로 밀 수 없습니다`}}}
  return{ok:true,moves};
}
// 비대면 변경: 옮기는(붙여넣는) 과정의 겹치는 날을 비대면 수업일로 바꿔 같은 강의장을 함께 쓰게 합니다
function onlinePlan(c2,cl){
  const ns=[...new Set(cl.map(x=>x.n))].sort((a,b)=>a-b),ovs=c2.ovs.map(o=>({...o}));
  for(const n of ns){const ds=toS(n),o=ovs.find(x=>x.d===ds);if(o)o.mode='online';else ovs.push({d:ds,h:null,mode:'online',m:'강의장 겹침 → 비대면'})}
  ovs.sort((p,q)=>p.d<q.d?-1:1);
  const c3={...c2,ovs},r3=calc(c3),left=r3&&c3.room&&!isT(c3.room)?clash(c3.room,r3,c3.id):[];
  return r3&&!left.length?{ok:true,ovs,ns}:{ok:false,ns,why:left.length?'비대면으로 바꿔도 겹치는 날이 남습니다':'일정을 다시 만들 수 없습니다'};
}
const nsText=ns=>ns.length<=6?ns.map(md).join(', '):`${md(ns[0])}~${md(ns[ns.length-1])} 중 ${ns.length}일`;
// 놓을(붙여넣을) 자리에 다른 대면 과정이 있을 때: 덮어쓰기 · 비대면 변경 · 뒤로 밀기 · 취소
async function askOverlap(c2,r2,cl,title,verb){
  const where=bdWhere(c2,r2),ids=[...new Set(cl.flatMap(x=>x.cs.map(y=>y.id)))],cs=ids.map(id=>S.courses.find(x=>x.id===id)).filter(Boolean),pl=pushPlan(c2,r2),op=c2.mode!=='online'?onlinePlan(c2,cl):{ok:false,ns:[],why:''};
  const per=x=>{const r=SCH.get(x.id);return r?` (${md(r.start)}~${md(r.end)})`:''};
  const v=await ask(title,
    `<p><b>${esc(eul(lab(c2)))}</b> ${esc(where)} ${esc(ymdw(toS(r2.start)))}~${md(r2.end)}에 ${verb} 아래 과정과 ${cl.length}일 겹칩니다.</p>
    <ul>${cs.map(x=>`<li>${esc(lab(x))}${per(x)}</li>`).join('')}</ul>
    <p><b>덮어쓰기</b>: 겹치는 과정 ${cs.length}개를 삭제하고 이 자리에 놓습니다.</p>
    ${op.ok?`<p><b>비대면 변경</b>: 겹치는 ${op.ns.length}일(${esc(nsText(op.ns))}) 동안 ‘${esc(lab(c2))}’ 과정을 비대면으로 바꿔 이 자리에 놓습니다. 원래 있던 과정은 그대로 둡니다.</p>`:op.why?`<p class="muted">비대면 변경은 쓸 수 없습니다: ${esc(op.why)}</p>`:''}
    ${pl.ok?`<p><b>뒤로 밀기</b>: 겹치는 과정을 ‘${esc(lab(c2))}’ 과정이 끝난 다음으로 옮기고, 그 뒤 과정도 겹치면 차례로 밉니다.</p><ul>${pl.moves.map(m=>`<li>${esc(lab(m.c))}: ${md(m.a0)} → <b>${md(m.a1)}</b> 시작 (${md(m.b1)} 종료)</li>`).join('')}</ul>`:`<p class="muted">뒤로 밀기는 쓸 수 없습니다: ${esc(pl.why)}</p>`}
    <p class="muted">어느 쪽이든 되돌리기로 원래대로 돌릴 수 있습니다.</p>`,
    [{t:'취소',v:null},{t:'덮어쓰기',v:'over',d:1},...(op.ok?[{t:'비대면 변경',v:'online'}]:[]),...(pl.ok?[{t:'뒤로 밀기',v:'push',p:1}]:[])]);
  return{v,ids,cs,pl,op};
}
const pushApply=pl=>{for(const m of pl.moves){const t=S.courses.find(x=>x.id===m.c.id);if(!t)continue;const r0=SCH.get(t.id);t.start=toS(m.a1);moveStaff(t,r0)}};
async function bdDrop(b){
  const p=b.p;if(!p||p.same)return;
  if(p.bad)return toast(p.bad);
  const c=b.c,c2=p.c2,r2=p.r2,where=bdWhere(c2,r2),msg=`${lab(c)} → ${where} ${md(r2.start)} 시작`;
  const apply=(extra,tail='')=>commit(()=>{const t=S.courses.find(x=>x.id===c.id);if(!t)return;const r0=SCH.get(t.id);t.room=c2.room;t.start=c2.start;t.mvs=c2.mvs;extra?.(t);moveStaff(t,r0)},msg+tail);
  if(!p.cl.length)return apply();
  const{v,ids,cs,pl,op}=await askOverlap(c2,r2,p.cl,'옮길 자리에 다른 과정이 있습니다','놓으면');
  if(v==='over')apply(()=>{S.courses=S.courses.filter(x=>!ids.includes(x.id))},` · 겹친 ${cs.length}개 과정 삭제`);
  else if(v==='online')apply(t=>{t.ovs=op.ovs},` · 겹치는 ${op.ns.length}일 비대면으로 변경`);
  else if(v==='push')apply(()=>pushApply(pl),` · ${pl.moves.length}개 과정 뒤로 밀기`);
}

// ── 현황표 과정 복사·붙여넣기 (마우스 오른쪽 버튼) ──
// 과정 칸에서 ‘과정 복사’ → 다른(또는 같은) 강의장의 날짜 칸에서 ‘여기에 붙여넣기’를 고르면
// 그날부터 시작하는 같은 과정의 다음 회차를 배정합니다.
// 휴강일·특정일은 원래 과정 기간과 새 기간이 겹치는 날짜의 것만 그대로 두고,
// 겹치지 않는 날짜의 것은 지웁니다. 단 비대면 지정은 같은 ‘몇째 수업일’로 옮겨 유지합니다.
// 강의장 변경은 같은 강의장에 붙여넣을 때 겹치는 기간의 것만 둡니다.
let CLIP=null,CTX=null;
function markClip(){const g=$('#grid');if(!g)return;g.querySelectorAll('.clip').forEach(t=>t.classList.remove('clip'));if(CLIP)cellsOf(CLIP).forEach(t=>t.classList.add('clip'))}
function pastePlan(src,colId,n){
  const on=isOn(colId);
  const c2={...dupOf(src),color:src.color,hidden:false,mode:on?'online':'face',room:on?'':colId,start:toS(n)};
  const r0=SCH.get(src.id),inR=(d,a,b)=>{const k=toN(d);return k>=a&&k<=b},byD=(p,q)=>p.d<q.d?-1:p.d>q.d?1:0;
  const fixMode=o=>({...o,mode:c2.mode==='online'?'online':src.mode==='online'?'face':o.mode||'face'});
  let O=[],V=[],M=[],a=0,b=-1,moved=0;
  if(r0){
    // 겹치는 기간은 새 일정에 따라 달라지므로 바뀌지 않을 때까지 다시 계산합니다
    for(let it=0;it<8;it++){
      const r=calc({...c2,offs:O,ovs:V,mvs:[]});if(!r)break;
      a=Math.max(r0.start,r.start);b=Math.min(r0.end,r.end);
      const O2=src.offs.filter(o=>inR(o.d,a,b)).map(o=>({...o})),V2=src.ovs.filter(o=>inR(o.d,a,b)).map(fixMode);
      if(JSON.stringify(O2)===JSON.stringify(O)&&JSON.stringify(V2)===JSON.stringify(V))break;
      O=O2;V=V2;
    }
    if(src.mode!=='online'&&c2.mode!=='online'){
      const idx=new Map(r0.days.map((d,i)=>[d.n,i]));
      for(const o of src.ovs.filter(o=>o.mode==='online'&&!inR(o.d,a,b)&&idx.has(toN(o.d))).sort(byD)){
        const r=calc({...c2,offs:O,ovs:V,mvs:[]}),d=r?.days[idx.get(toN(o.d))];if(!d)continue;
        const ds=toS(d.n);if(O.some(x=>x.d===ds)||V.some(x=>x.d===ds))continue;
        V=[...V,{...o,d:ds}].sort(byD);moved++;
      }
    }
    if(c2.room&&c2.room===src.room&&!isT(c2.room))M=src.mvs.filter(m=>inR(m.d,a,b)&&m.room!==c2.room).map(m=>({...m}));
  }
  Object.assign(c2,{offs:O,ovs:V,mvs:M});
  const r2=calc(c2);if(!r2)return{bad:'이 날짜로는 일정을 만들 수 없습니다'};
  c2.start=toS(r2.start);
  const total=src.offs.length+src.ovs.length+src.mvs.length,kept=O.length+V.length+M.length;
  const cl=c2.mode!=='online'&&c2.room&&!isT(c2.room)?clash(c2.room,r2,c2.id):[];
  return{c2,r2,cl,where:bdWhere(c2,r2),kept,moved,dropped:Math.max(0,total-kept)};
}
function copyCourse(c){CLIP=c.id;markClip();paintTlClip();toast(`‘${lab(c)}’ 과정을 복사했습니다 · 붙여넣을 강의장의 날짜 칸에서 오른쪽 버튼을 누르세요`)}
async function pasteAt(src,colId,n){
  const p=pastePlan(src,colId,n);if(p.bad)return toast(p.bad);
  const{c2,r2}=p,opt=p.kept||p.dropped?` · 휴강·특정일 ${p.kept}개 유지${p.dropped?`, ${p.dropped}개 삭제`:''}`:'';
  const msg=`붙여넣었습니다 · ${lab(c2)} → ${p.where} ${md(r2.start)} 시작${opt}`;
  const add=(extra,tail='')=>commit(()=>{S.courses.push(JSON.parse(JSON.stringify(c2)));extra?.()},msg+tail);
  if(!p.cl.length)return add();
  const{v,ids,cs,pl,op}=await askOverlap(c2,r2,p.cl,'붙여넣을 자리에 다른 과정이 있습니다','붙여넣으면');
  if(v==='over')add(()=>{S.courses=S.courses.filter(x=>!ids.includes(x.id))},` · 겹친 ${cs.length}개 과정 삭제`);
  else if(v==='online'){c2.ovs=op.ovs;add(null,` · 겹치는 ${op.ns.length}일 비대면으로 변경`)}
  else if(v==='push')add(()=>pushApply(pl),` · ${pl.moves.length}개 과정 뒤로 밀기`);
}
const ICO={ok:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.8"/></svg>',
  tent:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-dasharray="2.2 3"><circle cx="12" cy="12" r="9"/></svg>',
  copy:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
  paste:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M9 11h6M9 15h4"/></svg>',
  edit:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  add:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  x:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  del:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13"/><path d="M9 7V4h6v3"/></svg>',
  hide:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/></svg>',
  show:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'};
// 이 칸(강의장·날짜)에 걸쳐 있는 감춘 과정들: 툴박스의 ‘감추기 끄기’ 대상
const hidAt=(col,n)=>S.courses.filter(x=>x.hidden&&SCH.get(x.id)?.days.some(d=>d.n===n&&(isOn(col.id)?x.mode==='online':x.mode!=='online'&&d.rm===col.id)));
// 확정 ↔ 미확정: 모양만 바뀌고 일정·강의장·훈련비 등은 그대로입니다 (되돌리기 가능)
function setTent(c,v){commit(()=>{const t=S.courses.find(x=>x.id===c.id);if(t)t.tent=!!v},`${lab(c)} · ${v?'미확정으로 바꿨습니다. 현황표·타임라인에서 점 무늬로 보입니다':'확정으로 바꿨습니다'}`)}
function hideCourse(c){commit(()=>{const t=S.courses.find(x=>x.id===c.id);if(t)t.hidden=true},`${lab(c)} · 숨겼습니다. 정보는 그대로 두고 현황표·타임라인에서 빠집니다 · 같은 자리 오른쪽 버튼 ‘숨김 해제’나 과정 관리 목록 끝 ‘펼치기’에서 다시 보이게 할 수 있습니다`)}
// 툴박스: 마우스 커서 위치가 툴박스의 왼쪽 위가 되게 엽니다 (화면 끝에 걸리면 보이는 만큼만 안쪽으로 당깁니다)
function showCtx(x,y,head,items){
  let m=$('#ctx');
  if(!m){m=document.createElement('div');m.id='ctx';m.setAttribute('role','menu');m.hidden=true;document.body.appendChild(m);
    m.addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(!b||b.disabled)return;const f=CTX?.[+b.dataset.i]?.f;closeCtx();f?.()});
    m.addEventListener('contextmenu',e=>e.preventDefault());
    m.addEventListener('keydown',e=>{if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;e.preventDefault();const bs=[...m.querySelectorAll('button:not([disabled])')],i=bs.indexOf(document.activeElement);bs[(i+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length]?.focus()})}
  CTX=items;
  m.innerHTML=(head?`<div class="cxh">${head}</div>`:'')+items.map((it,i)=>it.sep?'<hr>':`<button type="button" role="menuitem" data-i="${i}"${it.dis?' disabled':''}${it.p?' class="pri"':it.d?' class="dng"':''}>${it.ic?ICO[it.ic]:'<i></i>'}<span class="ct"><span>${it.t}</span>${it.s?`<small>${it.s}</small>`:''}</span></button>`).join('');
  m.hidden=false;const w=m.offsetWidth,h=m.offsetHeight;
  m.style.left=Math.max(4,Math.min(x,innerWidth-w-4))+'px';m.style.top=Math.max(4,Math.min(y,innerHeight-h-4))+'px';
  m.querySelector('button:not([disabled])')?.focus({preventScroll:true});
}
function closeCtx(){const m=$('#ctx');if(m&&!m.hidden){m.hidden=true;CTX=null}}
document.addEventListener('pointerdown',e=>{if(!e.target.closest?.('#ctx'))closeCtx()},true);
$('#gw').addEventListener('scroll',closeCtx,{passive:true});addEventListener('resize',closeCtx);
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if($('#ctx')&&!$('#ctx').hidden){closeCtx();return}
  if(CLIP&&!BD&&!document.querySelector('dialog[open]')&&(tab==='board'||tab==='timeline')){CLIP=null;markClip();paintTlClip();toast('복사를 취소했습니다');return}
  if(BCLIP&&!MBD&&!document.querySelector('dialog[open]')&&(tab==='mboard'||tab==='timeline')){BCLIP=null;paintBClip();toast('복사를 취소했습니다')}});
// 오른쪽 버튼 툴박스: 현황표와 타임라인이 함께 씁니다. col 강의장(열·행), n 날짜, c 커서 아래 과정
function showToolbox(col,n,c,x,y){
  let src=CLIP?S.courses.find(z=>z.id===CLIP):null;if(CLIP&&!src){CLIP=null;markClip()}
  const og=c||isOn(col.id)?[]:[...new Set((OCC.get(col.id)?.get(n)||[]).filter(e=>e.d.on).map(e=>e.c))];
  const r=c&&SCH.get(c.id),p=src?pastePlan(src,col.id,n):null;
  const head=`<b>${esc(col.name)} · ${esc(ymdw(toS(n)))}</b>${c?`<span><i class="sw" style="--c:${c.color}"></i>${esc(lab(c))}${r?` · ${md(r.start)}~${md(r.end)} · ${stay(r)}`:''}</span>`:og.length?`<span><i class="sw" style="--c:${og[0].color}"></i>비대면 수업일 · ${esc(og.map(lab).join(', '))}</span>`:''}`;
  const items=[
    c?{ic:'copy',t:'복사',s:`${esc(lab(c))} 과정`,f:()=>copyCourse(c)}:{ic:'copy',t:'복사',s:'과정이 있는 칸에서 쓸 수 있습니다',dis:1},
    !src?{ic:'paste',t:'붙여넣기',s:'먼저 과정을 복사하세요',dis:1}
      :p.bad?{ic:'paste',t:'붙여넣기',s:esc(p.bad),dis:1}
      :{ic:'paste',t:`붙여넣기 · ${esc(lab(p.c2))}`,s:`${esc(ymdw(toS(p.r2.start)))} 시작 ~ ${md(p.r2.end)}${p.cl.length?` · <em>${p.cl.length}일 겹침</em>`:''}`,p:1,f:()=>pasteAt(src,col.id,n)},
    {sep:1},
    c?{ic:'edit',t:'배정 수정',f:()=>openEditor(c.id)}:{ic:'add',t:og.length?'여기에 대면 과정 배정':'여기에 새 과정 배정',s:og.length?'이날 비대면 수업이라 강의장이 비어 있습니다':'',f:()=>openEditor(null,isOn(col.id)?{mode:'online',start:toS(n)}:{room:col.id,start:toS(n)})}
  ];
  // 빗금 칸(그날 비대면 수업): 그 과정을 고치거나 복사할 수도 있습니다
  if(c)items.push(c.tent?{ic:'ok',t:'확정으로 바꾸기',s:'점 무늬를 없애고 확정 일정으로 보입니다',f:()=>setTent(c,false)}:{ic:'tent',t:'미확정으로 바꾸기',s:'아직 확정되지 않은 일정으로 점 무늬로 보입니다',f:()=>setTent(c,true)});
  for(const g of og.slice(0,2))items.push({ic:'edit',t:`배정 수정 · ${esc(lab(g))}`,s:'비대면 수업일인 과정',f:()=>openEditor(g.id)});
  if(src)items.push({ic:'x',t:'복사 취소',s:`복사한 과정: ${esc(lab(src))}`,f:()=>{CLIP=null;markClip();paintTlClip();toast('복사를 취소했습니다')}});
  // 숨김(이 칸의 과정) · 숨김 해제(이 자리에 걸쳐 있던 숨긴 과정)
  if(c)items.push({ic:'hide',t:'숨김',s:'정보는 그대로 두고 현황표·타임라인에서 숨깁니다',f:()=>hideCourse(c)});
  for(const h of hidAt(col,n).slice(0,3))items.push({ic:'show',t:`숨김 해제 · ${esc(lab(h))}`,s:'이 자리에 다시 보이게 합니다',f:()=>unhideCourse(h)});
  // 삭제: 마우스를 올린 과정을 지웁니다 (확인 창을 거치고, 되돌리기로 복구 가능)
  if(c)items.push({sep:1},{ic:'del',t:'삭제',s:`${esc(lab(c))} 과정 전체`,d:1,f:()=>delCourse(c.id).then(ok=>{if(ok&&CLIP===c.id){CLIP=null;markClip()}})});
  showCtx(x,y,head,items);
}
$('#grid').addEventListener('contextmenu',e=>{
  if(BD?.on)return;
  const td=e.target.closest('tbody td'),tr=td?.closest('tr[data-n]');if(!tr||td.cellIndex<3)return;
  const col=curCols[td.cellIndex-3];if(!col||HIDC.has(col.id))return;
  e.preventDefault();
  const cid=cidAt(e.target,td);showToolbox(col,+tr.dataset.n,cid?S.courses.find(x=>x.id===cid):null,e.clientX,e.clientY);
});
$('#grid').addEventListener('pointerdown',e=>{
  if(e.button!==0||e.pointerType==='touch'||e.target.closest('.rz'))return;
  const td=e.target.closest('tbody td[data-c]'),tr=td?.closest('tr[data-n]');if(!tr||td.cellIndex<3)return;
  const c=S.courses.find(x=>x.id===cidAt(e.target,td)),col=curCols[td.cellIndex-3];if(!c||!col||!isDate(c.start))return;
  BD={c,n0:+tr.dataset.n,g0:col.id,n1:+tr.dataset.n,col1:col.id,x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,on:false};
});
addEventListener('pointermove',e=>{
  if(!BD)return;BD.lx=e.clientX;BD.ly=e.clientY;
  if(!BD.on){if(Math.hypot(e.clientX-BD.x,e.clientY-BD.y)<6)return;bdStart()}
  e.preventDefault();bdUpd();
});
addEventListener('pointerup',()=>{const b=bdEnd();if(b?.on)bdDrop(b)});
addEventListener('pointercancel',()=>bdEnd());
addEventListener('keydown',e=>{if(e.key==='Escape'&&BD?.on){bdEnd();toast('옮기기를 취소했습니다')}});
addEventListener('blur',()=>bdEnd());
$('#cq').oninput=$('#cf').onchange=$('#cbz').onchange=renderCourses;
$('#pq').oninput=$('#pbf').onchange=renderPrograms;
$('#pNew').onclick=()=>openProgram();
$('#pth').onclick=e=>{const b=e.target.closest('[data-pk]');if(!b)return;const k=b.dataset.pk,ps=S.view.psort;setPSort(k,ps.k===k?-ps.d:1)};
$('#pMan').onclick=()=>{if(S.view.psort.k==='manual')return toast('지금 직접 정한 순서로 보고 있습니다. 왼쪽 손잡이를 끌어 바꾸세요.');setPSort('manual')};
setupDrag('p','#ptb','#p-programs','p',applyPManual,renderPrograms);
$('#ptb').onclick=e=>{const b=e.target.closest('button');if(b?.dataset.showhid){SHOWH.p=!SHOWH.p;return renderPrograms()}const tr=e.target.closest('tr[data-p]');if(!tr)return;const id=tr.dataset.p;
  if(b?.classList.contains('hdl'))return;if(b?.hasAttribute('data-hide'))return toggleHide(S.programs,id,x=>x.name);
  if(b?.hasAttribute('data-padd'))return openEditor(null,{pid:id});if(b?.hasAttribute('data-pdel'))return delProgram(id);openProgram(id)};
const pdlg=$('#pdlg');
pdlg.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-pclose')){PDONE=null;return pdlg.close()}if(b.id==='p-del')delProgram(PE.id).then(ok=>{if(ok){PDONE=null;pdlg.close()}})});
pdlg.addEventListener('submit',e=>{e.preventDefault();saveProgram()});
pdlg.addEventListener('input',()=>{const el=$('#p-err');if(el)el.textContent=''});
pdlg.addEventListener('change',e=>{const t=e.target.id;if(t==='p-biz')paintKjobBox();if(t==='p-kg'){const v=e.target.value,keep=!!v&&kField($('#p-kf').value)?.g===v;fillKjob(v,keep?$('#p-kf').value:'',keep?$('#p-kj').value:'')}if(t==='p-kf')fillKjob($('#p-kg').value,e.target.value,'');if(e.target.id==='p-price'){const cu=e.target.value==='custom';$('#p-pc-w').hidden=!cu;if(cu)$('#p-pc').focus()}});
$('#cth').onclick=e=>{const b=e.target.closest('[data-sk]');if(!b)return;const k=b.dataset.sk,cs=S.view.csort;setSort(k,cs.k===k?-cs.d:1)};
$('#cMan').onclick=()=>{if(S.view.csort.k==='manual')return toast('지금 직접 정한 순서로 보고 있습니다. 왼쪽 손잡이를 끌어 바꾸세요.');setSort('manual')};
$('#csel').onchange=e=>{const[k,d]=e.target.value.split(':');setSort(k,+d||1)};
setupDrag('c','#ctb','#p-courses','c',applyManual,renderCourses);
// 색상 테마 (이 기기에만 저장)
const osDark=matchMedia('(prefers-color-scheme: dark)');
function applyTheme(){const t=S.view.theme||(osDark.matches?'night':'paper');document.documentElement.dataset.theme=t;$('#theme').value=t;$('#theme2').value=t}
osDark.addEventListener?.('change',()=>{if(!S.view.theme)applyTheme()});
$('#theme').onchange=$('#theme2').onchange=e=>{S.view.theme=THEMES[e.target.value]?e.target.value:'';save();applyTheme();toast(`${THEMES[e.target.value]} 테마로 바꿨습니다 · 이 기기에만 저장됩니다`)};
applyTheme();
$('#ctb').onclick=e=>{const b=e.target.closest('button'),tr=e.target.closest('tr[data-c]');if(b?.dataset.showhid){SHOWH.c=!SHOWH.c;return renderCourses()}if(!tr)return;const id=tr.dataset.c,c=S.courses.find(x=>x.id===id);
  if(b?.hasAttribute('data-fee'))return showFee(c);
  if(b?.hasAttribute('data-hide'))return toggleHide(S.courses,id,lab);
  if(b?.classList.contains('hdl'))return;
  if(!b||b.hasAttribute('data-ed'))return openEditor(id);if(b.hasAttribute('data-dup'))return openEditor(null,null,dupOf(c));if(b.hasAttribute('data-del'))delCourse(id)};
$('#p-draft').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.mc)return confirmTo(b.dataset.mc,b.dataset.mr);
  if(b.dataset.ed)return openEditor(b.dataset.ed);
  if(b.dataset.tadd)return openEditor(null,{room:b.dataset.tadd,start:''});
  if(b.dataset.tgo)return bulk(b.dataset.tgo,$(`select[data-tsel="${b.dataset.tgo}"]`).value);
  if(b.dataset.tdel){const t=S.temps.find(x=>x.id===b.dataset.tdel),k=S.courses.filter(c=>c.room===t.id).length;
    ask('임시 강의장 삭제',`<p><b>${esc(eul(t.name))}</b> 삭제합니다.${k?` 올려 둔 과정 ${k}개는 미배정으로 바뀝니다.`:''}</p>`,[{t:'취소',v:null},{t:'삭제',v:1,d:1}]).then(v=>{if(v)commit(()=>{S.courses.forEach(c=>{if(c.room===t.id)c.room=''});S.temps=S.temps.filter(x=>x.id!==t.id)},t.name+' 삭제')});return}
  if(b.id==='tAdd'){const id=rid('T'),nm='임시 '+String.fromCharCode(65+S.temps.length%26);commit(()=>S.temps.push({id,name:nm}),nm+' 추가')}
};
$('#p-draft').onchange=e=>{const i=e.target.closest('input[data-tn]');if(!i)return;const t=S.temps.find(x=>x.id===i.dataset.tn),v=i.value.trim();if(t&&v&&v!==t.name)commit(()=>{t.name=v},'이름을 바꿨습니다')};
$('#radd').onsubmit=e=>{e.preventDefault();const x=readRoom('ra'),er=$('#ra-err');
  if(x.err){er.textContent=x.err;return $('#ra-name').focus()}const v=x.v;
  if([...S.rooms,...S.meets].some(y=>y.name===v.name)){er.textContent='같은 이름의 시설이 이미 있습니다';return}
  er.textContent='';const id=rid('R');
  if(!commit(()=>facArr(x.k).push({id,...v,hidden:false}),`${KIND[x.k]} ${eul(v.name)} 추가했습니다`))return;
  ['ra-name','ra-cap','ra-area','ra-ho'].forEach(k=>$('#'+k).value='');$('#ra-name').focus()};
$('#rtb').onclick=async e=>{const b=e.target.closest('button');if(b?.dataset.showhid){SHOWH.r=!SHOWH.r;return renderRooms()}const tr=e.target.closest('tr[data-r]');if(!b||!tr)return;const id=tr.dataset.r,A=facArr(tr.dataset.k),i=A.findIndex(r=>r.id===id),r=A[i];if(!r)return;
  if(b.hasAttribute('data-hide'))return toggleHide(A,id,x=>x.name);
  // 위·아래: 같은 구분에서 감추지 않은 시설 사이로 옮깁니다
  const nb=dir=>{for(let k=i+dir;k>=0&&k<A.length;k+=dir)if(!A[k].hidden)return k;return -1};
  if(b.hasAttribute('data-up')||b.hasAttribute('data-dn')){const k=nb(b.hasAttribute('data-up')?-1:1);if(k<0)return;return commit(()=>{A.splice(k,0,A.splice(i,1)[0])})}
  if(tr.dataset.k==='meet'&&b.hasAttribute('data-rd')){const n=S.books.filter(x=>x.room===id).length;
    const v=await ask('회의실 삭제',`<p><b>${esc(eul(r.name))}</b> 삭제합니다.${n?` 이 회의실의 예약 ${n}건도 함께 지워집니다.`:''} 되돌리기로 복구할 수 있습니다.</p>`,[{t:'취소',v:null},{t:'삭제',v:1,d:1}]);
    if(v){if(editRoom===id)editRoom=null;commit(()=>{S.books=S.books.filter(x=>x.room!==id);S.meets=S.meets.filter(x=>x.id!==id)},`${r.name} 삭제`)}return}
  if(b.hasAttribute('data-re')){editRoom=id;return renderRooms()}
  if(b.hasAttribute('data-rc')){editRoom=null;return renderRooms()}
  if(b.hasAttribute('data-rs'))return saveRoom();
  if(b.hasAttribute('data-rd')){const k=S.courses.filter(c=>c.room===id).length,km=S.courses.filter(c=>c.room!==id&&c.mvs.some(m=>m.room===id)).length;
    const v=await ask('강의장 삭제',`<p><b>${esc(eul(r.name))}</b> 삭제합니다.${k?` 이 강의장에 배정된 과정 ${k}개는 미배정으로 바뀝니다.`:''}${km?` 이 강의장으로 옮겨 오는 강의장 변경 ${km}개 과정의 변경 일정도 지워집니다.`:''} 되돌리기로 복구할 수 있습니다.</p>`,[{t:'취소',v:null},{t:'삭제',v:1,d:1}]);
    if(v){if(editRoom===id)editRoom=null;commit(()=>{S.courses.forEach(c=>{if(c.room===id)c.room='';c.mvs=c.mvs.filter(m=>m.room!==id)});S.rooms=S.rooms.filter(x=>x.id!==id)},`${r.name} 삭제`)}}
};
$('#rtb').onkeydown=e=>{if(!e.target.closest('tr.edit'))return;if(e.key==='Enter'){e.preventDefault();saveRoom()}else if(e.key==='Escape'){e.preventDefault();editRoom=null;renderRooms()}};
$('#hy').onchange=e=>{hy=e.target.value;renderSetup()};
$('#hAdd').onclick=()=>{const d=$('#hD').value,n=$('#hN').value.trim()||'휴일';if(!isDate(d))return toast('날짜를 고르세요');hy=d.slice(0,4);if(commit(()=>{S.holidays=S.holidays.filter(h=>h.d!==d);S.holidays.push({d,n})},`${dot(d)} ${n} 추가`))$('#hD').value=$('#hN').value=''};
$('#htb').onclick=e=>{const b=e.target.closest('[data-hdel]');if(!b)return;const h=S.holidays[+b.dataset.hdel];commit(()=>S.holidays.splice(+b.dataset.hdel,1),`${dot(h.d)} ${h.n} 삭제`)};
$('#hSeed').onclick=()=>{const have=new Set(S.holidays.map(h=>h.d)),add=HSEED.filter(h=>!have.has(h.d));if(!add.length)return toast('기본 공휴일이 모두 들어 있습니다');commit(()=>S.holidays.push(...add.map(h=>({...h}))),`공휴일 ${add.length}일을 다시 넣었습니다`)};
$('#dSave').onclick=()=>saveFile(`강의장관리_백업_${todayS}.json`,JSON.stringify(S,null,1));
$('#dCopy').onclick=()=>copyText(JSON.stringify(S),'백업 내용을');
$('#dFile').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(importText);e.target.value=''};
$('#dPasteGo').onclick=()=>importText($('#dPaste').value);
const clearEx=()=>{const k=S.courses.filter(c=>c.ex).length,kp=S.programs.filter(x=>x.ex).length;if(!k&&!kp)return toast('예시 과정이 없습니다');commit(()=>{S.courses=S.courses.filter(c=>!c.ex);S.programs=S.programs.filter(x=>!x.ex||S.courses.some(c=>c.pid===x.id))},`예시 과정 ${k}개를 지웠습니다`)};
$('#dEx').onclick=clearEx;
$('#note').onclick=async e=>{
  if(e.target.id==='nEx')return clearEx();
  const loc=readJSON(KEY),ln=loc&&Array.isArray(loc.courses)?linkPrograms(norm(loc)):null,mine=ln?ln.courses.filter(c=>!c.ex&&!S.courses.some(x=>x.id===c.id)):[];
  if(e.target.id==='nRetry'){lastPoll=0;return poll()}
  if(e.target.id==='nLocCopy')return copyText(JSON.stringify(loc),'예전 버전 데이터를');
  if(e.target.id==='nLocSave')return saveFile(`강의장관리_예전브라우저데이터_${todayS}.json`,JSON.stringify(loc,null,1));
  if(e.target.id==='nLocDel'){const n=loc&&Array.isArray(loc.courses)?loc.courses.filter(c=>c&&!c.ex).length:0;const v=await ask('브라우저 데이터 지우기',`<p>이 브라우저에 예전 버전이 저장해 둔 과정 ${n}개를 지웁니다. DB 내용은 바뀌지 않습니다.</p>`,[{t:'취소',v:null},{t:'지우기',v:1,d:1}]);if(v){drop(KEY);MODE.localLeft=0;renderNote();toast('예전 브라우저 데이터를 지웠습니다')}return}
  if(e.target.id==='nLocAdd'){
    const ids=new Set([...S.rooms.map(r=>r.id),...S.temps.map(t=>t.id)]);
    const v=await ask('DB에 추가',`<p>이 브라우저에만 있던 과정 ${mine.length}개를 DB에 새로 추가합니다. DB에 이미 있는 과정은 건드리지 않습니다.</p><ul>${mine.slice(0,8).map(c=>`<li>${esc(lab(c))}</li>`).join('')}${mine.length>8?'<li>…</li>':''}</ul><p class="muted">DB에 없는 강의장에 배정돼 있던 과정은 미배정으로 들어갑니다.</p>`,[{t:'취소',v:null},{t:'추가',v:1,p:1}]);
    const raw=new Map((loc.courses||[]).map(c=>[c&&c.id,c]));
    const ad=v?adopt(mine,ln.programs):null;
    if(v&&commit(()=>{S.programs.push(...ad.programs);for(const c of ad.courses){const rm=raw.get(c.id)?.room||'';S.courses.push({...c,room:c.mode==='online'||!ids.has(rm)?'':rm})}},`과정 ${mine.length}개를 DB에 추가했습니다`)){drop(KEY);MODE.localLeft=0;renderNote()}
  }
};
$('#dReset').onclick=async()=>{const v=await ask('전체 초기화',`<p>과정 정보 ${S.programs.length}개, 배정 ${S.courses.length}개와 강의장·임시 강의장·공휴일 설정을 처음 상태로 되돌립니다.${MODE.db?' NeonDB에 저장된 데이터라서 함께 쓰는 모든 사람에게 적용됩니다.':''} 되돌리기로 복구할 수 있지만, 필요하면 먼저 백업하세요.</p>`,[{t:'취소',v:null},{t:'초기화',v:1,d:1}]);if(v)commit(()=>{S=fresh(false)},'초기화했습니다')};
$('#toast').onclick=e=>{if(e.target.id==='tU'){$('#toast').hidden=true;undo()}if(e.target.id==='tR'){$('#toast').hidden=true;redo()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-undo],[data-redo]');if(!b||b.disabled)return;b.hasAttribute('data-undo')?undo():redo()});
// Ctrl+Z 되돌리기 · Ctrl+Y / Ctrl+Shift+Z 다시 실행 (입력 칸이나 창 안에서는 원래 동작)
addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey)||e.altKey)return;const k=e.key.toLowerCase();if(k!=='z'&&k!=='y')return;
  if(e.target.closest('input,textarea,select,[contenteditable]')||$('dialog[open]'))return;e.preventDefault();(k==='y'||e.shiftKey)?redo():undo()});
const dlg=$('#dlg');
dlg.addEventListener('input',e=>{if(e.target.id==='f-col'){E.color=okColor(e.target.value);paintSw();return}if(e.target.closest('.add'))return;readE();eErr('');updateRes()});
// 종료일 달력은 시작일부터: 시작일을 고르면 종료일의 최소값을 맞추고, 비었거나 앞서면 시작일로 채웁니다
dlg.addEventListener('input',e=>{const f=e.target.id;if(f!=='o-from'&&f!=='v-from'&&f!=='s-from')return;const t=$(f==='o-from'?'#o-to':f==='v-from'?'#v-to':'#s-to'),a=e.target.value;t.min=isDate(a)?a:(isDate(E.start)?E.start:'');if(isDate(a)&&(!t.value||t.value<a||t.dataset.auto!=null)){t.value=a;unauto([t.id])}});
// 빈 날짜 칸을 누르면 기준 날짜를 미리 넣어 달력이 그 달부터 열리게 합니다 (위 dateBounds 설명 참고)
dlg.addEventListener('pointerdown',preDate,true);
dlg.addEventListener('change',e=>{if(e.target.id==='s-file')staffCSV(e.target);else if(e.target.id==='c-file')schedCSV(e.target)});dlg.addEventListener('focusin',preDate);
dlg.addEventListener('input',e=>{if(e.target.dataset?.auto!=null)unauto([e.target.id])},true);
dlg.addEventListener('focusout',e=>{const el=e.target;if(el.id==='f-start'&&el.dataset.auto!=null&&el.value===el.dataset.auto){el.value='';unauto(['f-start'])}});
dlg.addEventListener('change',e=>{if(e.target.id==='f-pid'){applyProgram(e.target.value);readE();updateRes();return}if(e.target.id==='f-cohort'){readE();checkDup();return}if(e.target.name==='f-mode'){readE();paintMode();updateRes();return}if(e.target.id==='f-room'||e.target.id==='f-start'){readE();updateRes();return}if(e.target.id==='v-mode'||e.target.id==='v-end')paintVMode()});
dlg.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-close'))return dlg.close();
  if(b.id==='f-padd')return openProgram(null,pid=>{fillPid();$('#f-pid').value=pid;applyProgram(pid);readE();updateRes()});
  if(b.id==='f-pjed'&&E?.pid)return openProgram(E.pid,()=>{fillPid();$('#f-pid').value=E.pid;paintProgram()});
  if(b.dataset.col){E.color=b.dataset.col;return paintSw()}
  if(b.id==='o-add')return runAdd('o');
  if(b.id==='v-add')return runAdd('v');
  if(b.id==='o-cancel'||b.id==='v-cancel')return cancelEdit();
  if(b.id==='s-add')return staffAdd();
  if(b.id==='s-cancel'){SED=null;clearStaffRow();eErr('');return paintStaff()}
  if(b.dataset.se)return staffEdit(+b.dataset.se);
  if(b.dataset.sd)return staffDel(+b.dataset.sd);
  if(b.id==='s-newp')return openInst(null,'staff');
  if(b.id==='s-csv')return $('#s-file').click();
  if(b.id==='c-csv')return $('#c-file').click();
  if(b.id==='c-sample')return dlText('과정일정_예시.csv',SAMPLE_SCHED());
  if(b.id==='s-sample')return dlText('강사멘토배정_예시.csv',SAMPLE_STAFF());
  if(b.id==='e-uncut'){E.total=Math.round((+E.total+ +E.cut)*100)/100;E.cut=0;eErr('');return updateRes()}
  if(b.dataset.oe)return editOff(+b.dataset.oe);
  if(b.dataset.ve)return editOv(+b.dataset.ve);
  if(b.dataset.mve)return editMove(+b.dataset.mve);
  if(b.dataset.og){const g=OG[+b.dataset.og],ds=new Set(g.it.map(o=>o.d));dropEd(isEd('o',g));E.offs=E.offs.filter(o=>!ds.has(o.d));return updateRes()}
  if(b.dataset.vg){const g=VG[+b.dataset.vg],ds=new Set(g.it.map(o=>o.d));dropEd(isEd('v',g));E.ovs=E.ovs.filter(o=>!ds.has(o.d));return updateRes()}
  if(b.dataset.mvd!=null){const i=+b.dataset.mvd;dropEd(ED?.k==='m'&&ED.mv===E.mvs[i]);E.mvs.splice(i,1);return updateRes()}
  if(b.id==='e-dup'){readE();return openEditor(null,null,dupOf(E))}
  if(b.id==='e-del')delCourse(E.id).then(ok=>{if(ok)dlg.close()});
});
dlg.addEventListener('submit',e=>{e.preventDefault();saveE()});
dlg.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.closest('.add')){e.preventDefault();e.target.closest('.add').querySelector('button').click()}});
// 수정 중에 Esc를 누르면 창을 닫지 않고 수정만 취소합니다
dlg.addEventListener('cancel',e=>{if(ED){e.preventDefault();cancelEdit()}});
$('#sync').onclick=()=>{if(!MODE.db)return toast('예시 화면이라 아무것도 저장되지 않습니다');lastPoll=0;poll()};
boot();
}
