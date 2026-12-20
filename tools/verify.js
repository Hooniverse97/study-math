// 수학 검증 하네스:  node tools/verify.js [--range=1-17] [--json]
//  - data.js / viz.js / js/lessons/*.js 를 DOM 없이 로드해 모든 레슨을 검사합니다.
//  - 오류(ERR)가 하나라도 있으면 종료 코드 1.
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const args = process.argv.slice(2);
const rg = (args.find(a=>a.startsWith("--range="))||"").replace("--range=","");
const [lo, hi] = rg ? rg.split("-").map(Number) : [1, 100];
const asJson = args.includes("--json");

const ctx = vm.createContext({console, Math, performance:{now:()=>Date.now()}, requestAnimationFrame:()=>0, cancelAnimationFrame:()=>{}});
function load(f){ vm.runInContext(fs.readFileSync(f,"utf8"), ctx, {filename:f}); }
load(path.join(root,"js/data.js")); load(path.join(root,"js/viz.js"));
const ldir = path.join(root,"js/lessons");
const files = fs.readdirSync(ldir).filter(f=>f.endsWith(".js")).sort();
const loadErr = [];
files.forEach(f=>{ try{ load(path.join(ldir,f)); }catch(e){ loadErr.push(f+": "+e.message); } });

const errs = [], warns = [];
const E = (n,m)=>errs.push((n?("#"+String(n).padStart(3,"0")+" "):"")+m);
const W = (n,m)=>warns.push((n?("#"+String(n).padStart(3,"0")+" "):"")+m);
loadErr.forEach(m=>E(0,"파일 로드 실패 → "+m));

const NAMES = vm.runInContext("NAMES", ctx), L = vm.runInContext("Lessons.data", ctx), VZ = vm.runInContext("VZ", ctx);
if(NAMES.length !== 100) E(0,"NAMES 길이가 100이 아님: "+NAMES.length);
const isStr = s => typeof s === "string" && s.trim().length > 0;
const BAD = /undefined|NaN|TODO|FIXME|lorem|\[object|null/i;
const dec2 = x => Math.abs(x*100 - Math.round(x*100)) < 1e-6;

// 시각화 캡처: VZ.make 를 가로채 draw 를 여러 슬라이더 조합으로 실행
function checkViz(n, lesson){
  let cfg = null;
  const origMake = VZ.make;
  VZ.make = (el, c) => { cfg = c; };
  try{ lesson.viz({}); }catch(e){ E(n,"viz() 실행 오류: "+e.message); VZ.make = origMake; return; }
  VZ.make = origMake;
  if(!cfg){ E(n,"viz 가 VZ.make 를 호출하지 않음"); return; }
  if(typeof cfg.draw !== "function"){ E(n,"VZ.make cfg.draw 가 함수가 아님"); return; }
  const sl = cfg.sliders || [];
  const vb = (cfg.vb||"0 0 360 240").split(/\s+/).map(Number), VW = vb[2], VH = vb[3];
  sl.forEach(s=>{ if(!(s.min<s.max)) E(n,"슬라이더 "+s.id+" min<max 아님"); if(s.val<s.min||s.val>s.max) E(n,"슬라이더 "+s.id+" 초기값이 범위 밖"); });
  // 조합: 각 슬라이더의 min, val, max, mid 의 곱집합(최대 400개로 제한)
  const choices = sl.map(s=>{ const st = s.step||1, mid = Math.round(((s.min+s.max)/2)/st)*st; return [...new Set([s.min, s.val, mid, s.max])]; });
  let combos = [{}];
  choices.forEach((ch,i)=>{ const nx = []; combos.forEach(c=>ch.forEach(v=>{ nx.push(Object.assign({}, c, {[sl[i].id]: v})); })); combos = nx; });
  if(combos.length > 400) combos = combos.filter((_,i)=>i % Math.ceil(combos.length/400) === 0);
  if(!sl.length) combos = [{}];
  let flagged = 0;
  combos.forEach(v=>{
    let r;
    try{ r = cfg.draw(v); }catch(e){ if(flagged++<3) E(n,"draw("+JSON.stringify(v)+") 오류: "+e.message); return; }
    if(!r || !isStr(r.g)) { if(flagged++<3) E(n,"draw("+JSON.stringify(v)+") 가 g(SVG 문자열)를 반환하지 않음"); return; }
    const all = r.g + " " + (r.ro||"");
    if(/NaN|undefined|Infinity/.test(all)){ if(flagged++<3) E(n,"viz 출력에 NaN/undefined/Infinity: "+JSON.stringify(v)); return; }
    // 화면 이탈(대략): x/cx/x1/x2 와 points
    const xs = [], ys = [];
    r.g.replace(/\b(?:x|cx|x1|x2)="(-?[\d.]+)"/g,(m,a)=>xs.push(+a));
    r.g.replace(/\b(?:y|cy|y1|y2)="(-?[\d.]+)"/g,(m,a)=>ys.push(+a));
    r.g.replace(/points="([^"]+)"/g,(m,p)=>p.trim().split(/\s+/).forEach(q=>{ const [a,b]=q.split(",").map(Number); xs.push(a); ys.push(b); }));
    const out = xs.some(x=>x<-8||x>VW+8) || ys.some(y=>y<-8||y>VH+8);
    if(out && flagged++<2) W(n,"viz 요소가 viewBox("+VW+"x"+VH+") 밖으로 나감: "+JSON.stringify(v));
  });
}

Object.keys(L).map(Number).sort((a,b)=>a-b).forEach(n=>{
  if(n<1||n>100){ E(n,"번호 범위 오류"); return; }
  if(n<lo||n>hi) return;
  const x = L[n], nm = NAMES[n-1];
  ["emoji","why","formula","vizCap"].forEach(k=>{ if(!isStr(x[k])) E(n,"필드 누락/빈 값: "+k); else if(BAD.test(x[k])) E(n,k+" 에 금지 패턴(undefined/NaN/TODO 등)"); });
  if(!isStr(x.tip)) W(n,"tip(외우기 팁) 없음");
  if(typeof x.viz !== "function") E(n,"viz 가 함수가 아님"); else checkViz(n,x);
  // derive
  if(!Array.isArray(x.derive) || x.derive.length<3 || x.derive.length>4) E(n,"derive 는 3~4단계여야 함");
  else x.derive.forEach((d,i)=>{
    const t = "derive["+i+"] ";
    if(!isStr(d.q)) E(n,t+"q 누락"); if(!isStr(d.why)) E(n,t+"why 누락");
    if(!Array.isArray(d.opts)||d.opts.length<2||d.opts.length>4) E(n,t+"opts 는 2~4개");
    else{
      if(new Set(d.opts).size !== d.opts.length) E(n,t+"opts 중복");
      if(!Number.isInteger(d.ans)||d.ans<0||d.ans>=d.opts.length) E(n,t+"ans 인덱스 범위 오류");
      if(d.opts.some(o=>!isStr(o))) E(n,t+"opts 에 빈 값");
    }
    if(BAD.test((d.q||"")+(d.why||"")+(d.opts||[]).join(" "))) E(n,t+"금지 패턴");
  });
  // example
  const ex = x.example;
  if(!ex || !isStr(ex.q) || !Array.isArray(ex.steps) || ex.steps.length<3) E(n,"example 은 q 와 steps(3개 이상) 필요");
  else{
    if(ex.steps.some(s=>!isStr(s)||BAD.test(s))) E(n,"example.steps 에 빈 값/금지 패턴");
    if(ex.calc){ let c; try{ c = ex.calc(); }catch(e){ E(n,"example.calc 오류: "+e.message); }
      if(c!==undefined && !(Math.abs(c-ex.ans)<1e-6)) E(n,"예제 정답 불일치: calc="+c+" / ans="+ex.ans); }
    else W(n,"example.calc 없음(숫자 예제면 추가 권장)");
  }
  // quiz
  if(!Array.isArray(x.quiz)||x.quiz.length!==3) E(n,"quiz 는 정확히 3문제");
  else{
    const ans = [];
    x.quiz.forEach((q,i)=>{
      const t = "quiz["+i+"] ";
      if(!isStr(q.q)||!isStr(q.hint)||!isStr(q.sol)) E(n,t+"q/hint/sol 누락");
      if(BAD.test((q.q||"")+(q.hint||"")+(q.sol||""))) E(n,t+"금지 패턴");
      if(typeof q.ans!=="number"||!isFinite(q.ans)) { E(n,t+"ans 가 유한한 숫자가 아님"); return; }
      if(typeof q.calc!=="function") { E(n,t+"calc 함수 필수(정답을 처음부터 계산)"); return; }
      let c; try{ c = q.calc(); }catch(e){ E(n,t+"calc 오류: "+e.message); return; }
      if(!(Math.abs(c-q.ans)<1e-6)) E(n,t+"정답 불일치! calc="+c+" / ans="+q.ans+" → "+q.q);
      if(!dec2(q.ans)) E(n,t+"ans 는 소수 둘째 자리까지만 허용: "+q.ans);
      const s = VZ.fmt(q.ans);
      if(!String(q.sol).includes(s) && !String(q.sol).includes(String(q.ans))) W(n,t+"sol 에 정답("+s+")이 안 보임: "+q.sol);
      if(ex && ex.q && ex.q===q.q) W(n,t+"예제와 문제가 동일");
      ans.push(q.ans);
    });
    if(new Set(ans).size===1 && ans.length===3) W(n,"세 문제의 정답이 모두 같음");
  }
});

const covered = Object.keys(L).map(Number).filter(n=>n>=lo&&n<=hi).length;
const total = hi-lo+1;
const missing = []; for(let n=lo;n<=hi;n++) if(!L[n]) missing.push(n);
const res = {range:lo+"-"+hi, lessons:covered, expected:total, missing, errors:errs, warnings:warns};
if(asJson) console.log(JSON.stringify(res,null,1));
else{
  console.log("범위 "+res.range+" · 레슨 "+covered+"/"+total+(missing.length?" · 미작성: "+missing.join(","):""));
  errs.forEach(m=>console.log("ERR  "+m)); warns.forEach(m=>console.log("WARN "+m));
  console.log(errs.length?("✗ 오류 "+errs.length+"건 · 경고 "+warns.length+"건"):("✓ 오류 없음 · 경고 "+warns.length+"건"));
}
process.exit(errs.length?1:0);
