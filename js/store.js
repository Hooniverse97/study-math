/* 저장소·XP·레벨·스트릭·퀘스트·업적. 화면 코드는 여기만 통해 상태를 바꿉니다. */
var Store = (function(){
  var KEY = "math100v3", S;
  function pad2(x){ return String(x).padStart(2,"0"); }
  function dstr(d){ return d.getFullYear()+"-"+pad2(d.getMonth()+1)+"-"+pad2(d.getDate()); }
  function today(){ return dstr(new Date()); }
  function fresh(){
    return {v:3, xp:0, gems:0, days:[], qdone:{}, clean:{}, wrong:{}, marks:{}, earned:{}, lastDone:{}, chests:{}, unitDone:{}, unlock:{},
            quest:{date:"", c:{}, claimed:{}}, ach:{}, hist:{}, stats:{solved:0, correct:0, sec:0, bestCombo:0, redeemed:0},
            settings:{sound:true, haptic:true, motion:true, char:"main"}};
  }
  function load(){
    S = fresh();
    try{
      var r = JSON.parse(localStorage.getItem(KEY)||"null");
      if(r){ S = Object.assign(S, r); S.settings = Object.assign(fresh().settings, r.settings||{}); S.stats = Object.assign(fresh().stats, r.stats||{}); }
      else{                                              // v2(이전 버전) 데이터 이전
        var o = JSON.parse(localStorage.getItem("math100v2")||"null");
        if(o){
          S.xp = o.xp||0; S.days = o.days||[]; S.qdone = o.qdone||{};
          Object.keys(o.wrong||{}).forEach(function(k){ S.wrong[k] = {t:Date.now(), c:1, sid:"old"}; });
        }
      }
    }catch(e){}
    // 오래된 형식 보정
    Object.keys(S.wrong).forEach(function(k){ if(typeof S.wrong[k] !== "object") S.wrong[k] = {t:Date.now(), c:1, sid:"old"}; });
  }
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
  load();

  /* ----- 날짜·스트릭 ----- */
  function touchToday(){ var t = today(); if(S.days.indexOf(t)<0){ S.days.push(t); save(); } }
  function streak(){
    var n = 0, d = new Date();
    for(;;){
      var k = dstr(d);
      if(S.days.indexOf(k)>=0){ n++; d.setDate(d.getDate()-1); }
      else if(n===0 && k===today()){ d.setDate(d.getDate()-1); }
      else break;
    }
    return n;
  }
  function bestStreak(){
    var a = S.days.slice().sort(), best = 0, run = 0, prev = null;
    a.forEach(function(s){
      var p = s.split("-"), d = new Date(+p[0], +p[1]-1, +p[2]);
      if(prev && Math.round((d-prev)/86400000)===1) run++; else run = 1;
      prev = d; if(run>best) best = run;
    });
    return best;
  }
  function hist(date){ date = date||today(); return S.hist[date] || (S.hist[date] = {xp:0, solved:0, correct:0, sec:0, stages:0}); }

  /* ----- 진행도 ----- */
  function stars(n){ var q = S.qdone[n]; return q ? q.filter(Boolean).length : 0; }
  function hasWrong(n){ return Object.keys(S.wrong).some(function(k){ return +k.split("-")[0]===n; }); }
  function doneStages(){ return Object.keys(Lessons.data).map(Number).filter(function(n){ return stars(n)===3; }); }
  function currentStage(){ for(var n=1;n<=100;n++){ if(Lessons.data[n] && stars(n)<3) return n; } return null; }
  function stageState(n){
    var st = stars(n);
    if(st===3) return hasWrong(n) ? "review" : (S.clean[n] ? "mastered" : "completed");
    if(n===currentStage()) return "current";
    if(st>0) return "progress";
    var cur = currentStage() || 101;
    return (n<=cur+CFG.unlockAhead || S.unlock[n]) ? "available" : "locked";
  }
  function unitProgress(u){
    var tot = u.to-u.from+1, sum = 0, done = 0;
    for(var n=u.from;n<=u.to;n++){ sum += stars(n)/3; if(stars(n)===3) done++; }
    return {pct: sum/tot*100, done:done, total:tot};
  }
  function unitComplete(u){ for(var n=u.from;n<=u.to;n++) if(stars(n)<3) return false; return true; }

  /* ----- XP·레벨·젬 ----- */
  function level(){
    var lv = 1, rest = S.xp;
    while(rest >= CFG.levelXp(lv)){ rest -= CFG.levelXp(lv); lv++; }
    var need = CFG.levelXp(lv);
    return {lv:lv, into:rest, need:need, pct:rest/need*100, title:CFG.titles[Math.min(lv-1, CFG.titles.length-1)]};
  }
  function addXP(n){
    if(!n) return {gained:0, up:false};
    var before = level().lv; S.xp += n; hist().xp += n; qc("xp", n); save();
    var after = level().lv;
    return {gained:n, up:after>before, lv:after};
  }
  function addGems(n){ S.gems += n; save(); }

  /* ----- 퀘스트 ----- */
  var QUESTS = [
    {id:"solved", icon:"target", text:"수학 문제 6개 풀기",          goal:6},
    {id:"xp",     icon:"bolt",   text:"50 XP 획득하기",             goal:50},
    {id:"redeem", icon:"refresh",text:"틀렸던 문제 1개 다시 맞히기",  goal:1},
    {id:"stage",  icon:"book",   text:"새로운 공식 1개 정복하기",     goal:1},
    {id:"combo",  icon:"flame",  text:"5문제 연속 정답 달성하기",     goal:5, max:true}
  ];
  function questRoll(){ var t = today(); if(S.quest.date !== t){ S.quest = {date:t, c:{}, claimed:{}}; } }
  function qc(id, n){ questRoll(); S.quest.c[id] = (S.quest.c[id]||0) + n; }
  function qmax(id, v){ questRoll(); S.quest.c[id] = Math.max(S.quest.c[id]||0, v); }
  function questState(q){ questRoll(); var v = Math.min(q.goal, S.quest.c[q.id]||0); return {v:v, done:v>=q.goal, claimed:!!S.quest.claimed[q.id]}; }
  function claimQuest(id){
    var q = QUESTS.filter(function(x){ return x.id===id; })[0], st = questState(q);
    if(!st.done || st.claimed) return false;
    S.quest.claimed[id] = 1; S.gems += CFG.gems.quest; save(); return true;
  }

  /* ----- 일일 목표 ----- */
  function todayXp(){ return (S.hist[today()]||{}).xp||0; }
  function checkDailyGoal(){
    var t = today();
    if(todayXp() >= CFG.dailyGoalXp && !S.earned["daily-"+t]){
      S.earned["daily-"+t] = 1; S.xp += CFG.xp.daily; hist().xp += CFG.xp.daily; S.gems += CFG.gems.daily; save(); return true;
    }
    return false;
  }

  /* ----- 업적 ----- */
  function mastered(){ return UNITS.filter(function(u){ return S.unitDone[u.id] && S.unitDone[u.id].master; }).length; }
  var ACH = [
    {id:"first",  name:"첫걸음",       desc:"공식 1개 정복",           icon:"star",   ok:function(){ return doneStages().length>=1; }},
    {id:"ten",    name:"수학 탐험가",   desc:"공식 10개 정복",          icon:"book",   ok:function(){ return doneStages().length>=10; }},
    {id:"week",   name:"일주일의 기적", desc:"7일 연속 학습",           icon:"flame",  ok:function(){ return bestStreak()>=7; }},
    {id:"steady", name:"꾸준함의 달인", desc:"총 30일 학습",            icon:"calendar",ok:function(){ return S.days.length>=30; }},
    {id:"solver", name:"100문제 해결사",desc:"문제 100개 정답",         icon:"target", ok:function(){ return S.stats.correct>=100; }},
    {id:"redeem", name:"오답 극복왕",   desc:"틀린 문제 10개 극복",     icon:"refresh",ok:function(){ return S.stats.redeemed>=10; }},
    {id:"combo",  name:"콤보 대장",     desc:"20문제 연속 정답",        icon:"bolt",   ok:function(){ return S.stats.bestCombo>=20; }},
    {id:"master", name:"단원 마스터",   desc:"단원 도전 합격",          icon:"crown",  ok:function(){ return mastered()>=1; }},
    {id:"all",    name:"공식 대왕",     desc:"공식 100개 정복",         icon:"trophy", ok:function(){ return doneStages().length>=100; }}
  ];
  function checkAch(){
    var got = [];
    ACH.forEach(function(a){ if(!S.ach[a.id] && a.ok()){ S.ach[a.id] = Date.now(); got.push(a); } });
    if(got.length) save();
    return got;
  }

  /* ----- 정답 판정 ----- */
  function parseNum(s){
    s = String(s).trim().replace(/[−–—]/g,"-").replace(/,/g,"");
    var m = s.match(/^(-?\d+(?:\.\d+)?|-?\.\d+)(?:\/(\d+(?:\.\d+)?))?$/);
    if(!m) return NaN;
    if(m[2]){ var d = +m[2]; if(d===0) return NaN; return (+m[1])/d; }
    return +m[1];
  }
  function isRight(v, ans){ return Number.isInteger(ans) ? Math.abs(v-ans)<1e-9 : Math.abs(v-ans)<0.0051; }

  function reset(){ S = fresh(); save(); }
  return {
    get s(){ return S; }, save:save, today:today, dstr:dstr, touchToday:touchToday, streak:streak, bestStreak:bestStreak, hist:hist,
    stars:stars, hasWrong:hasWrong, doneStages:doneStages, currentStage:currentStage, stageState:stageState,
    unitProgress:unitProgress, unitComplete:unitComplete, level:level, addXP:addXP, addGems:addGems,
    QUESTS:QUESTS, qc:qc, qmax:qmax, questState:questState, claimQuest:claimQuest, todayXp:todayXp, checkDailyGoal:checkDailyGoal,
    ACH:ACH, checkAch:checkAch, mastered:mastered, parseNum:parseNum, isRight:isRight, reset:reset
  };
})();
