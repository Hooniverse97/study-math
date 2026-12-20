/* 브라우저 전수 테스트(v3 게임형 UI): index.html 에서
 *   fetch('/tools/e2e.browser.js').then(r=>r.text()).then(t=>(0,eval)(t))
 * 모든 공식을 처음부터 끝까지 실제 화면 조작으로 진행하며 검사합니다.
 *  (1) 시각화 극단값 NaN·글자 이탈  (2) 유도: 오답→다시 풀기→정답  (3) 예제 단계  (4) 퀴즈: 오답→정답, 힌트 5단계, 별 3개
 *  (5) 완료 화면·XP 증가·오답노트 저장  (6) 홈 100개 스테이지·복습·카드·미션·프로필
 * 시작 전에 저장 데이터를 비우고, 끝나면 다시 비웁니다. 결과: window.__e2e = {tested, problems} */
(async function(){
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const L = Lessons.data, errs = [], problems = [], M = window.__math100;
  const onErr = e => errs.push(String(e.message || e));
  window.addEventListener("error", onErr);
  M.Store.reset(); localStorage.removeItem("math100v2");
  const nums = Object.keys(L).map(Number).sort((a,b)=>a-b);
  const P = (n, m) => problems.push("#" + String(n).padStart(3,"0") + " " + m);
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const act = () => $("#act");
  async function clickAct(){ const b = act(); if(!b || b.disabled) return false; b.click(); await sleep(8); return true; }
  const oob = () => {
    const s = $("#vz svg"); if(!s) return [];
    const vb = s.viewBox.baseVal, bad = [];
    s.querySelectorAll("text").forEach(t => {
      const b = t.getBBox(), tr = t.transform.baseVal, m = tr.numberOfItems ? tr.consolidate().matrix : null;
      const pts = [[b.x,b.y],[b.x+b.width,b.y+b.height]].map(p => m ? [m.a*p[0]+m.c*p[1]+m.e, m.b*p[0]+m.d*p[1]+m.f] : p);
      const x0 = Math.min(pts[0][0],pts[1][0]), x1 = Math.max(pts[0][0],pts[1][0]), y0 = Math.min(pts[0][1],pts[1][1]), y1 = Math.max(pts[0][1],pts[1][1]);
      if(x0 < -1 || y0 < -1 || x1 > vb.width+1 || y1 > vb.height+1) bad.push((t.textContent||"").slice(0,12));
    });
    return bad;
  };
  async function typeAns(v){ const i = $("#ans"); i.value = String(v); i.dispatchEvent(new Event("input")); await sleep(2); }

  for(const n of nums){
    const D = L[n]; errs.length = 0;
    location.hash = "#/f/" + n; await sleep(30);
    if(!document.body.classList.contains("in-lesson") || !act()){ P(n,"수업 화면이 열리지 않음"); continue; }
    const xp0 = M.Store.s.xp;
    // why → viz
    await clickAct();
    const svg = $("#vz svg");
    if(!svg || svg.children.length === 0) P(n,"시각화 SVG 비어 있음");
    const sliders = $$("#vz input[type=range]");
    for(const pos of ["min","max","mid","init"]){
      sliders.forEach(s => { s.value = pos==="min" ? s.min : pos==="max" ? s.max : pos==="mid" ? (+s.min + +s.max)/2 : s.defaultValue; s.dispatchEvent(new Event("input")); });
      if(/NaN|undefined|Infinity/.test($("#vz").innerHTML)){ P(n,"시각화 "+pos+" 에서 NaN/undefined"); break; }
      const bad = oob(); if(bad.length) P(n,"시각화 "+pos+" 에서 글자가 그림 밖으로 나감: "+bad.slice(0,3).join(" / "));
    }
    const play = $("#vz .play"); if(play){ play.click(); await sleep(40); play.click(); }
    await clickAct();
    // derive
    for(let k=0;k<D.derive.length;k++){
      const d = D.derive[k], opts = $$(".opt");
      const right = opts.find(b => +b.dataset.i === d.ans), wrong = opts.find(b => +b.dataset.i !== d.ans);
      if(!right){ P(n,"derive["+k+"] 정답 버튼 없음"); break; }
      if(act() && !act().disabled) P(n,"derive["+k+"] 선택 전에 확인 버튼이 켜져 있음");
      wrong.click(); await clickAct();
      if(!wrong.classList.contains("bad") || $("#actbar").className!=="bad") P(n,"derive["+k+"] 오답 패널/표시 이상");
      await clickAct();                                  // 다시 풀기
      right.click(); await clickAct();
      if(!right.classList.contains("good") || $("#actbar").className!=="good") P(n,"derive["+k+"] 정답 패널/표시 이상");
      await clickAct();
    }
    // formula → example
    if(!$(".formula.pop")) P(n,"공식 완성 화면 이상");
    await clickAct();
    for(let k=0;k<12 && /풀이 한 단계/.test(act().textContent);k++) await clickAct();
    if($$("#stp .step").length !== D.example.steps.length) P(n,"예제 단계 수 불일치");
    await clickAct();
    // quiz
    for(let i=0;i<3;i++){
      const q = D.quiz[i];
      if(!$("#ans")){ P(n,"퀴즈 "+(i+1)+" 화면이 안 열림"); break; }
      if(!act().disabled) P(n,"퀴즈 "+(i+1)+" 빈 입력인데 확인 버튼이 켜져 있음");
      if(i===0){                                         // 힌트 5단계
        $("#hint").click(); await sleep(10);
        for(let s=0;s<6 && $(".sheet");s++){ const hn = $("#hn"); if(!hn) break; hn.click(); await sleep(2); }
        const last = $$(".hint-st").filter(x => !x.classList.contains("lock")).length;
        if(last !== 5) P(n,"힌트 5단계가 모두 열리지 않음("+last+")");
        const bg = $(".ov-bg"); if(bg) bg.click(); await sleep(260);
      }
      await typeAns(i===0 ? "99999.5" : "abc");
      await clickAct();
      if($("#actbar").className!=="bad") P(n,"퀴즈 "+(i+1)+" 오답 처리 이상");
      if(i===1){ /* '숫자가 아님' 안내 후 다시 입력 */ }
      await clickAct();                                  // 다시 풀기/다시 입력
      const key = n+"-"+i;
      if(i===0 && !M.Store.s.wrong[key]) P(n,"오답노트에 저장되지 않음");
      await typeAns(String(q.calc())); await clickAct();
      if($("#actbar").className!=="good") P(n,"퀴즈 "+(i+1)+" 정답 처리 이상 (입력 "+q.calc()+")");
      await clickAct();
    }
    await sleep(30);
    const st = M.Store.stars(n);
    if(st !== 3) P(n,"별 3개가 아님: "+st);
    if(!$(".done-h") || !$(".stars3")) P(n,"완료 화면이 안 나옴");
    if(M.Store.s.xp <= xp0) P(n,"XP가 늘지 않음");
    if(Object.keys(M.Store.s.wrong).some(k => k.startsWith(n+"-"))) P(n,"정답 후에도 오답노트에 남음");
    if(errs.length) P(n,"콘솔 오류: "+errs.slice(0,2).join(" | "));
  }
  location.hash = "#/"; await sleep(40);
  // 홈·부가 화면
  const nodes = $$(".sb[data-n]").length; if(nodes !== 100) problems.push("홈 스테이지 수 "+nodes);
  if($$(".sb.mastered, .sb.completed").length < 100) problems.push("완료 스테이지 표시 수 이상");
  location.hash = "#/review"; await sleep(50); if(!$(".seg")) problems.push("복습 화면 오류");
  location.hash = "#/cards"; await sleep(50); if(!$("#flip")) problems.push("공식 카드 화면 오류");
  location.hash = "#/quests"; await sleep(50); if(!$(".ach")) problems.push("미션 화면 오류");
  location.hash = "#/me"; await sleep(50); if(!$(".kv")) problems.push("프로필 화면 오류");
  location.hash = "#/"; await sleep(40);
  const sum = {xp:M.Store.s.xp, level:M.Store.level().lv, done:M.Store.doneStages().length, gems:M.Store.s.gems, ach:Object.keys(M.Store.s.ach).length};
  window.removeEventListener("error", onErr);
  M.Store.reset(); localStorage.removeItem("math100v2");
  window.__e2e = {tested: nums.length, problems, sum};
  return window.__e2e;
})()
