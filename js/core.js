/* 앱 코어: 내비게이션 셸 · 학습맵 · 복습 · 미션 · 프로필 · 공식 카드 · 라우터 */
(function(){
"use strict";
var L = Lessons.data, app = document.getElementById("app"), $ = UI.$;
var $$ = function(s, el){ return Array.prototype.slice.call((el||document).querySelectorAll(s)); };
var pad = function(n){ return String(n).padStart(3,"0"); };
var txt = function(s){ return String(s).replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(); };
function shuffle(a){ a = a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)), t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function S(){ return Store.s; }
function ch(){ return S().settings.char; }

/* ===== 내비게이션 ===== */
var NAV = [["learn","#/","학습하기","book"],["review","#/review","복습하기","refresh"],["quests","#/quests","미션","target"],["me","#/me","프로필","user"]];
function questReady(){ return Store.QUESTS.filter(function(q){ var s = Store.questState(q); return s.done && !s.claimed; }).length; }
function badgeFor(id){ var c = id==="review" ? Object.keys(S().wrong).length : (id==="quests" ? questReady() : 0); return c ? '<span class="badge dot">'+(c>9?"9+":c)+'</span>' : ""; }
function curTab(r){ return r==="cards" ? "review" : r; }

function chrome(route){
  var on = curTab(route), lv = Store.level(), st = Store.streak(), cur = Store.currentStage(), u = cur ? unitOf(cur) : null, today = Store.todayXp();
  var topbar = $("#topbar"), side = $("#side"), rail = $("#rail"), tb = $("#tabbar");
  topbar.innerHTML = '<div style="min-width:0"><div class="cap" style="line-height:1.2">'+(u?u.zone+" 과정":"수학 공식")+'</div><b style="display:block;font-size:15px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+(u?u.name:"모든 공식 정복!")+'</b></div><span class="top-sp"></span>'+
    '<button class="chip flame '+(st?"":"off")+'" id="c-st" aria-label="연속 학습 '+st+'일">'+UI.icon("flame",26)+st+'</button>'+
    '<button class="chip gem" id="c-gm" aria-label="보석 '+S().gems+'개">'+UI.icon("gem",24)+S().gems+'</button>'+
    '<button class="chip xp" id="c-xp" aria-label="오늘 XP">'+UI.icon("bolt",24)+Math.min(today,CFG.dailyGoalXp)+'<span class="cap">/'+CFG.dailyGoalXp+'</span></button>'+
    '<button class="lvring" id="c-lv" style="--p:'+lv.pct.toFixed(0)+'" aria-label="레벨 '+lv.lv+'"><i>'+lv.lv+'</i></button>';
  tb.innerHTML = NAV.map(function(n){ return '<a class="tab '+(on===n[0]?"on":"")+'" href="'+n[1]+'">'+UI.icon(n[3],28)+'<span>'+n[2]+'</span>'+badgeFor(n[0])+'</a>'; }).join("");
  side.innerHTML = '<div class="side-logo">'+UI.char({state:"idle",size:48,id:ch(),cls:"m-breathe"})+'<span>눈으로 보는<br>중등 수학 100</span></div>'+
    NAV.map(function(n){ return '<a class="sn '+(on===n[0]?"on":"")+'" href="'+n[1]+'">'+UI.icon(n[3],28)+'<span>'+n[2]+'</span>'+badgeFor(n[0])+'</a>'; }).join("")+
    '<div class="side-char">'+UI.char({state:"idle",size:130,id:ch()})+'</div>';
  var qs = Store.QUESTS.slice(0,3).map(function(q){ var s = Store.questState(q); return '<div style="margin:8px 0"><div style="display:flex;justify-content:space-between;font-size:14px"><span>'+q.text+'</span><b>'+s.v+'/'+q.goal+'</b></div><div class="bar thin '+(s.done?"":"blue")+'"><i style="width:'+(s.v/q.goal*100)+'%"></i></div></div>'; }).join("");
  rail.innerHTML = '<div class="card rail-card"><div class="row"><span class="lvring" style="--p:'+lv.pct.toFixed(0)+'"><i>'+lv.lv+'</i></span><div><b>'+lv.title+'</b><div class="cap">다음 레벨까지 '+(lv.need-lv.into)+' XP</div></div></div><div class="bar thin" style="margin-top:10px"><i style="width:'+lv.pct+'%"></i></div></div>'+
    '<div class="card rail-card"><h4>오늘의 목표</h4><div class="row" style="justify-content:space-between"><b>'+Math.min(today,CFG.dailyGoalXp)+' / '+CFG.dailyGoalXp+' XP</b><span class="chip flame" style="min-height:0;padding:0">'+UI.icon("flame",22)+st+'일</span></div><div class="bar thin gold" style="margin-top:8px"><i style="width:'+Math.min(100,today/CFG.dailyGoalXp*100)+'%"></i></div></div>'+
    '<div class="card rail-card"><h4>일일 미션</h4>'+qs+'<a class="btn sm block ghost" href="#/quests" style="margin-top:12px">미션 전체 보기</a></div>';
  $("#c-st").onclick = streakSheet; $("#c-gm").onclick = gemSheet; $("#c-xp").onclick = goalSheet; $("#c-lv").onclick = levelSheet;
}
function weekRow(){
  var d = new Date(), dow = (d.getDay()+6)%7, out = "", names = ["월","화","수","목","금","토","일"];
  for(var i=0;i<7;i++){ var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()-dow+i), k = Store.dstr(x), has = S().days.indexOf(k)>=0;
    out += '<div class="wd '+(has?"on":"")+' '+(i===dow?"today":"")+'">'+names[i]+'<i>'+(has?UI.icon("check",20):"")+'</i></div>'; }
  return '<div class="weekrow">'+out+'</div>';
}
function streakSheet(){
  var st = Store.streak();
  UI.sheet({title:st ? "연속 학습 "+st+"일째!" : "오늘 시작해 볼까요?", html:'<div class="say">'+UI.char({state:st?"cheering":"welcome",size:84,id:ch()})+UI.bubble(st ? "어제보다 더 잘하고 있어요! 내일도 이어가 볼까요?" : "문제 하나만 풀어도 연속 학습이 시작돼요.")+'</div>'+weekRow()+'<div class="kv"><div><b>'+st+'일</b><small>현재 연속</small></div><div><b>'+Store.bestStreak()+'일</b><small>최고 기록</small></div></div>'});
}
function gemSheet(){ UI.sheet({title:"보석 "+S().gems+"개", html:'<p class="lead">스테이지를 정복하거나 미션·보물상자를 열면 보석을 모아요.</p><div class="kv"><div><b>+'+CFG.gems.stage+'</b><small>스테이지 정복</small></div><div><b>+'+CFG.gems.chest+'</b><small>보물상자</small></div><div><b>+'+CFG.gems.quest+'</b><small>일일 미션</small></div><div><b>+'+CFG.gems.unit+'</b><small>단원 마스터</small></div></div>'}); }
function goalSheet(){
  var t = Store.todayXp(), p = Math.min(100,t/CFG.dailyGoalXp*100);
  UI.sheet({title:"오늘의 학습 목표", html:'<p class="lead">오늘 <b>'+CFG.dailyGoalXp+' XP</b>를 모으면 목표 달성! 보너스 XP와 보석을 받아요.</p><div class="bar gold"><i style="width:'+p+'%"></i></div><p class="cap" style="margin-top:8px">'+t+' / '+CFG.dailyGoalXp+' XP</p>'});
}
function levelSheet(){
  var lv = Store.level();
  UI.sheet({title:"레벨 "+lv.lv+" · "+lv.title, html:'<div class="say">'+UI.char({state:"cheering",size:84,id:ch()})+UI.bubble("조금만 더 하면 레벨업이에요!")+'</div><div class="bar" style="margin-top:16px"><i style="width:'+lv.pct+'%"></i></div><p class="cap" style="margin-top:8px">'+lv.into+' / '+lv.need+' XP · 누적 '+S().xp+' XP</p>'});
}

/* ===== 학습맵 ===== */
var DX = [0,34,58,34,0,-34,-58,-34];
function coach(){
  var s = S(), days = s.days.slice().sort(), last = days[days.length-1], now = Store.today();
  var gap = last ? Math.round((new Date(now)-new Date(last))/86400000) : null, wrong = Object.keys(s.wrong).length;
  if(!last) return {state:"welcome", text:"처음 만났네요! 같이 한 공식씩 정복해 봐요."};
  if(gap>=3) return {state:"welcome", text:"다시 만나서 반가워요! 천천히 다시 시작해 봐요."};
  if(Store.todayXp()>=CFG.dailyGoalXp) return {state:"cheering", text:"오늘의 목표를 달성했어요!"};
  if(wrong && last!==now) return {state:"hint", text:"어제 틀린 문제를 오늘 해결해 볼까요?"};
  if(last===now) return {state:"cheering", text:"딱 한 문제만 더 풀어볼까요?"};
  return {state:"idle", text:"오늘도 한 걸음 성장해 볼까요?"};
}
var SIDE = ["main","girl","dog"];
function renderHome(){
  var cur = Store.currentStage(), co = coach(), s = S();
  var h = '<div class="page"><div class="today">'+UI.char({state:co.state,size:92,id:ch()})+'<div class="tx"><small>'+(cur?(Store.stars(cur)>0?"이어서 학습하기":"오늘의 추천 공식"):"모든 공식을 정복했어요")+'</small><b>'+(cur?pad(cur)+" "+NAMES[cur-1]:"공식 카드로 복습해 볼까요?")+'</b><div class="cap" style="margin:2px 0 8px">'+co.text+'</div>'+
    (cur?'<a class="btn sm" href="#/f/'+cur+'">'+(Store.stars(cur)>0?"이어하기":"시작하기")+'</a>':'<a class="btn sm" href="#/cards">공식 카드</a>')+'</div></div>';
  h += '<div class="search" style="margin-top:16px"><input id="q" type="search" placeholder="공식 이름이나 번호로 찾기 (예: 원, 삼각, 042)" aria-label="공식 찾기"></div>';
  UNITS.forEach(function(u, ui){
    var up = Store.unitProgress(u), items = [], i = 0, n;
    for(n=u.from;n<=u.to;n++){
      if(!L[n]) continue;
      items.push({t:"s", n:n});
      i++;
      if(i%CFG.chestEvery===0 && n<u.to) items.push({t:"c", key:u.id+"-"+n, from:n-CFG.chestEvery+1, to:n});
    }
    items.push({t:"b", u:u});
    var nodes = items.map(function(it, k){
      var dx = DX[k%DX.length], st = "", style = '--dx:'+dx+'px;--uc:'+u.c+';--ud:'+u.d+';--i:'+Math.min(k,12);
      if(it.t==="s"){
        var n = it.n, state = Store.stageState(n), stars = Store.stars(n), D = L[n], isCur = state==="current";
        var inner = state==="locked" ? UI.icon("lock",30) : (state==="completed"||state==="mastered") ? UI.icon("check",40) : state==="review" ? UI.icon("refresh",34) : isCur ? UI.icon("play",38) : '<span class="no">'+pad(n).replace(/^0+/,"")+'</span>';
        var starsH = (state==="completed"||state==="mastered"||state==="review") ? '<span class="stars">'+[1,2,3].map(function(j){ return UI.icon(j<=stars?"star":"starOff",14); }).join("")+'</span>' : "";
        var kick = isCur ? '<div class="sidekick'+(k%2?" l":"")+'">'+UI.char({state:"cheering",size:64,id:SIDE[(ui+(k>>1))%SIDE.length]})+'</div>' : "";
        var go = isCur ? '<a class="go" href="#/f/'+n+'">'+(stars>0?"이어하기":"시작하기")+'</a>' : "";
        return '<div class="node '+(isCur?"cur":"")+'" style="'+style+'" data-s="'+pad(n)+" "+NAMES[n-1]+'"><div class="sbw">'+go+'<button class="sb '+state+'" data-n="'+n+'" style="'+(state==="progress"?"--sp:"+(stars/3*100)+";":"")+'" aria-label="'+pad(n)+' '+NAMES[n-1]+' ('+stateLabel(state)+')">'+inner+(state==="mastered"?'<span class="crown">'+UI.icon("crown",30)+'</span>':"")+starsH+'</button>'+kick+'</div><div class="nm">'+NAMES[n-1]+'</div></div>';
      }
      if(it.t==="c"){
        var ready = true, f; for(f=it.from;f<=it.to;f++) if(Store.stars(f)<3) ready = false;
        var opened = !!s.chests[it.key], cls = opened ? "opened" : ready ? "ready" : "locked";
        return '<div class="node" style="'+style+'" data-s=""><button class="chest '+cls+'" data-ck="'+it.key+'" aria-label="보물상자">'+UI.icon(opened?"chestOpen":"chest",44)+'</button></div>';
      }
      var uc = Store.unitComplete(u), mastered = s.unitDone[u.id] && s.unitDone[u.id].master;
      return '<div class="node" style="'+style+'" data-s=""><div class="sbw"><button class="sb boss '+(mastered?"mastered":uc?"available":"locked")+'" data-u="'+u.id+'" aria-label="단원 종합 평가">'+UI.icon(mastered?"crown":uc?"trophy":"lock",mastered?42:38)+'</button></div><div class="nm">'+(mastered?"단원 마스터!":"단원 종합 평가")+'</div></div>';
    }).join("");
    h += '<section class="unit" style="--uc:'+u.c+';--ud:'+u.d+'" data-unit="'+u.id+'"><div class="unit-h">'+UI.char({state:"idle",size:56,id:SIDE[ui%SIDE.length],cls:"m-breathe"})+'<div class="tx"><small>'+u.zone+' · UNIT '+String(u.id).padStart(2,"0")+'</small><b>'+u.name+'</b><div class="bar thin"><i style="width:'+up.pct+'%"></i></div></div><span class="ct">'+up.done+'/'+up.total+'</span></div><div class="path">'+nodes+'</div></section>';
  });
  h += '</div>';
  app.innerHTML = h;
  $$(".sb[data-n]").forEach(function(b){ b.onclick = function(){ UI.fx("tap",10); stageSheet(+b.dataset.n); }; });
  $$(".chest").forEach(function(b){ b.onclick = function(){ chestTap(b); }; });
  $$(".sb[data-u]").forEach(function(b){ b.onclick = function(){ bossTap(+b.dataset.u); }; });
  var q = $("#q");
  q.addEventListener("input", function(){
    var k = q.value.trim().toLowerCase();
    $$(".node").forEach(function(c){ c.style.display = (k && (!c.dataset.s || c.dataset.s.toLowerCase().indexOf(k)<0)) ? "none" : ""; });
    $$(".unit").forEach(function(u){ u.style.display = (k && !$$(".node",u).some(function(c){ return c.style.display!=="none"; })) ? "none" : ""; });
  });
  var c = $(".node.cur .sb"); window.scrollTo(0,0);
  if(c) setTimeout(function(){ var r = c.getBoundingClientRect(); if(r.top > innerHeight*0.75) window.scrollTo({top:Math.max(0, r.top+scrollY-innerHeight*0.42), behavior:"smooth"}); }, 120);
}
function stateLabel(s){ return {locked:"잠김",available:"도전 가능",current:"현재 학습",progress:"학습 중",completed:"학습 완료",review:"복습 필요",mastered:"완전 학습"}[s]; }
function stageSheet(n){
  var state = Store.stageState(n), D = L[n], stars = Store.stars(n), u = unitOf(n);
  var btn, note = "";
  if(state==="locked"){
    note = '<p class="lead">아직 앞 단계가 남아 있어요. 이미 아는 공식이면 건너뛰고 바로 도전해도 괜찮아요.</p>'; btn = '<button class="btn block blue" id="go">건너뛰고 도전하기</button>';
  } else if(state==="completed"||state==="mastered"){ btn = '<button class="btn block" id="go">다시 보기</button>'; note = '<div class="formula" style="font-size:20px">'+D.formula+'</div>'; }
  else if(state==="review"){ btn = '<button class="btn block" id="go" style="--bc:var(--flame);--bd:var(--flame-d)">복습하기</button>'; note = '<p class="lead">틀렸던 문제가 남아 있어요. 오답노트에서 다시 풀어 볼까요?</p>'; }
  else btn = '<button class="btn block" id="go">'+(stars>0?"이어하기":"시작하기")+'</button>';
  UI.sheet({title:pad(n)+" "+NAMES[n-1], html:'<div class="row" style="margin-bottom:8px"><span class="badge">'+u.zone+' · '+u.name+'</span><span class="badge">'+stateLabel(state)+'</span><span style="margin-left:auto">'+[1,2,3].map(function(j){ return UI.icon(j<=stars?"star":"starOff",22); }).join("")+'</span></div>'+note+'<div style="margin-top:16px">'+btn+'</div>',
    mount:function(r,close){ $("#go",r).onclick = function(){ close(); if(state==="locked") S().unlock[n] = 1, Store.save(); location.hash = state==="review" ? "#/review" : "#/f/"+n; }; }});
}
function chestTap(b){
  var key = b.dataset.ck, s = S();
  if(s.chests[key]) return UI.toast("이미 열어 본 보물상자예요.");
  if(!b.classList.contains("ready")) return UI.toast("앞의 공식 5개를 모두 정복하면 열려요.");
  s.chests[key] = 1; Store.addGems(CFG.gems.chest); Store.save(); UI.fx("chest",[20,40,20]); UI.confetti(90, undefined, innerHeight*0.5);
  b.className = "chest opened"; b.innerHTML = UI.icon("chestOpen",44);
  UI.sheet({title:"보물상자를 열었어요!", html:'<div class="done-h" style="padding:0">'+UI.char({state:"reward",size:110,id:ch()})+'<div class="rw" style="grid-template-columns:1fr"><div class="xp"><b>+'+CFG.gems.chest+'</b><small>보석</small></div></div></div><button class="btn block" id="ok">좋아요!</button>', mount:function(r,close){ $("#ok",r).onclick = function(){ close(); renderChromeOnly(); }; }});
}
function bossTap(id){
  var u = UNITS.filter(function(x){ return x.id===id; })[0], uc = Store.unitComplete(u), m = S().unitDone[id] && S().unitDone[id].master;
  if(!uc) return UI.toast("이 단원의 공식을 모두 정복하면 도전할 수 있어요.");
  UI.sheet({title:u.name+" 종합 평가", html:'<div class="say" style="margin-bottom:16px">'+UI.char({state:"cheering",size:84,id:ch()})+UI.bubble(m?"이미 마스터했어요! 다시 풀어 실력을 확인해 볼까요?":"이 단원에서 문제를 골라 풀어요. 60% 이상 처음에 맞히면 통과예요.")+'</div><button class="btn block purple" id="go">'+(m?"다시 도전":"도전하기")+'</button>',
    mount:function(r,close){ $("#go",r).onclick = function(){ close(); Session.challenge(u); }; }});
}
function renderChromeOnly(){ chrome(curRoute); }

/* ===== 복습 ===== */
function segTabs(on){ return '<div class="seg"><a class="'+(on==="note"?"on":"")+'" href="#/review">오답노트</a><a class="'+(on==="cards"?"on":"")+'" href="#/cards">공식 카드</a></div>'; }
function masteryBars(){
  return UNITS.map(function(u){ var p = Store.unitProgress(u); return '<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;font-size:14px"><span><b>'+u.name+'</b> <span class="cap">'+u.zone+'</span></span><b>'+Math.round(p.pct)+'%</b></div><div class="bar thin" style="--x:0"><i style="width:'+p.pct+'%;background:'+u.c+'"></i></div></div>'; }).join("");
}
function renderReview(){
  var s = S(), keys = Object.keys(s.wrong).filter(function(k){ var p = k.split("-"); return L[+p[0]]; }), cnt = {O:0,T:0,X:0};
  Object.keys(s.marks).forEach(function(k){ cnt[s.marks[k]] = (cnt[s.marks[k]]||0)+1; });
  var rank = {X:0,T:1,O:2};
  keys.sort(function(a,b){ return (rank[s.marks[a]||"X"])-(rank[s.marks[b]||"X"]) || (s.wrong[b].t-s.wrong[a].t); });
  var due = Store.doneStages().filter(function(n){ var t = s.lastDone[n]; return t && (Date.now()-t)/86400000 >= CFG.reviewAfterDays; }).sort(function(a,b){ return s.lastDone[a]-s.lastDone[b]; }).slice(0,4);
  var h = '<div class="page">'+segTabs("note");
  h += '<div class="kv" style="grid-template-columns:repeat(3,1fr)"><div><b><span class="mk X">X</span> '+(cnt.X||0)+'</b><small>해결 못함</small></div><div><b><span class="mk T">△</span> '+(cnt.T||0)+'</b><small>힌트 참고</small></div><div><b><span class="mk O">O</span> '+(cnt.O||0)+'</b><small>혼자 해결</small></div></div>';
  if(!keys.length){
    h += '<div class="empty">'+UI.char({state:"sleeping",size:120,id:ch()})+'<b>오답이 없어요!</b><p class="cap">문제를 풀다 틀리면 여기에 모여요. 다시 풀어서 극복해 봐요.</p></div>';
  } else {
    h += '<div class="sec-t"><h2 class="h-sec">다시 풀어 볼 문제 '+keys.length+'개</h2></div><button class="btn block" id="rv-all">'+UI.icon("refresh",22)+' 틀린 문제 복습 시작</button><div style="margin-top:16px">';
    keys.forEach(function(k){
      var p = k.split("-"), n = +p[0], i = +p[1], q = L[n].quiz[i], m = s.marks[k] || "X";
      h += '<div class="li"><span class="mk '+m+'">'+(m==="T"?"△":m)+'</span><div class="tx"><b>'+pad(n)+' '+NAMES[n-1]+'</b><div class="cap">'+txt(q.q).slice(0,44)+'… · '+s.wrong[k].c+'번 틀림</div></div><button class="btn sm ghost" data-k="'+k+'">다시 풀기</button></div>';
    });
    h += '</div>';
  }
  if(due.length){
    h += '<div class="sec-t"><h2 class="h-sec">복습 추천</h2></div><p class="cap">정복한 지 '+CFG.reviewAfterDays+'일이 지났어요. 한 번 더 보면 오래 기억돼요.</p>';
    due.forEach(function(n){ h += '<a class="li" href="#/f/'+n+'"><span class="ico">'+UI.icon("book",24)+'</span><div class="tx"><b>'+pad(n)+' '+NAMES[n-1]+'</b><div class="cap">'+Math.floor((Date.now()-s.lastDone[n])/86400000)+'일 전에 정복</div></div>'+UI.icon("back",20,"")+'</a>'; });
  }
  h += '<div class="sec-t"><h2 class="h-sec">단원별 숙련도</h2></div><div class="card">'+masteryBars()+'</div></div>';
  app.innerHTML = h; window.scrollTo(0,0);
  var all = $("#rv-all"); if(all) all.onclick = function(){ Session.review(); };
  $$("[data-k]").forEach(function(b){ b.onclick = function(){ Session.review([b.dataset.k]); }; });
}

/* ===== 공식 카드 ===== */
var cardOrder = null, cardIdx = 0;
function renderCards(){
  var avail = Object.keys(L).map(Number).sort(function(a,b){ return a-b; });
  if(!cardOrder || cardOrder.length!==avail.length) cardOrder = avail.slice();
  app.innerHTML = '<div class="page">'+segTabs("cards")+'<div id="cardbox"></div></div>'; window.scrollTo(0,0);
  function draw(){
    var n = cardOrder[cardIdx], D = L[n], u = unitOf(n);
    $("#cardbox").innerHTML = '<div class="fcwrap"><div class="flip" id="flip" role="button" tabindex="0" aria-label="카드 뒤집기"><div class="face f">'+UI.char({state:"idle",size:84,id:SIDE[u.id%SIDE.length]})+'<div class="cap" style="margin-top:8px">'+pad(n)+' · '+u.zone+'</div><div class="t">'+NAMES[n-1]+'</div><small class="cap">탭해서 공식 확인</small></div><div class="face b"><div class="fm">'+D.formula+'</div>'+(D.tip?'<div class="tip" style="margin-top:10px">'+UI.icon("bulb",20)+'<span>'+D.tip+'</span></div>':'')+'</div></div></div><p class="cap" style="text-align:center">'+(cardIdx+1)+' / '+cardOrder.length+'</p><div class="grid2"><button class="btn ghost" id="cp">이전</button><button class="btn" id="cn">다음</button></div><div class="grid2" style="margin-top:12px"><button class="btn ghost sm" id="cs">섞기</button><a class="btn ghost sm" href="#/f/'+n+'">이 공식 공부하기</a></div>';
    function flip(){ $("#flip").classList.toggle("back"); UI.fx("tap",8); }
    $("#flip").onclick = flip; $("#flip").onkeydown = function(e){ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); flip(); } };
    $("#cp").onclick = function(){ cardIdx = (cardIdx-1+cardOrder.length)%cardOrder.length; draw(); };
    $("#cn").onclick = function(){ cardIdx = (cardIdx+1)%cardOrder.length; draw(); };
    $("#cs").onclick = function(){ cardOrder = shuffle(cardOrder); cardIdx = 0; draw(); };
  }
  draw();
}

/* ===== 미션 ===== */
function weekKey(){ var d = new Date(), dow = (d.getDay()+6)%7, m = new Date(d.getFullYear(), d.getMonth(), d.getDate()-dow); return Store.dstr(m); }
function weekDays(){ var d = new Date(), dow = (d.getDay()+6)%7, c = 0; for(var i=0;i<=dow;i++){ if(S().days.indexOf(Store.dstr(new Date(d.getFullYear(), d.getMonth(), d.getDate()-dow+i)))>=0) c++; } return c; }
function renderQuests(){
  var s = S(), t = Store.todayXp(), p = Math.min(100,t/CFG.dailyGoalXp*100), wk = weekDays(), wkey = "week-"+weekKey(), wdone = wk>=5, wclaim = !!s.earned[wkey];
  var h = '<div class="page"><div class="card" style="background:var(--reward-l);border-color:#F3DE8A"><div class="row" style="gap:16px">'+UI.char({state:t>=CFG.dailyGoalXp?"cheering":"idle",size:80,id:ch()})+'<div style="flex:1"><b style="font-size:19px">오늘의 학습 목표</b><div class="cap">'+(t>=CFG.dailyGoalXp?"오늘의 목표를 달성했어요!":"조금만 더 하면 목표 달성이에요!")+'</div><div class="bar gold" style="margin-top:10px"><i style="width:'+p+'%"></i></div><b style="font-size:14px">'+Math.min(t,CFG.dailyGoalXp)+' / '+CFG.dailyGoalXp+' XP</b></div></div></div>';
  h += '<div class="sec-t"><h2 class="h-sec">일일 미션</h2><span class="cap">매일 새로 시작해요</span></div>';
  Store.QUESTS.forEach(function(q){
    var st = Store.questState(q);
    h += '<div class="li '+(st.claimed?"done":"")+'"><span class="ico" style="color:'+(st.done?"var(--primary-d)":"var(--sub)")+'">'+UI.icon(q.icon,26)+'</span><div class="tx"><b>'+q.text+'</b><div class="bar thin '+(st.done?"":"blue")+'" style="margin:6px 0 2px"><i style="width:'+(st.v/q.goal*100)+'%"></i></div><div class="cap">'+st.v+' / '+q.goal+'</div></div>'+
      (st.claimed ? '<span class="badge">'+UI.icon("check",16)+' 받음</span>' : st.done ? '<button class="btn sm reward" data-q="'+q.id+'">'+UI.icon("gem",18)+' +'+CFG.gems.quest+'</button>' : '<span class="badge">'+UI.icon("gem",16)+' +'+CFG.gems.quest+'</span>')+'</div>';
  });
  h += '<div class="sec-t"><h2 class="h-sec">주간 도전</h2></div><div class="li '+(wclaim?"done":"")+'"><span class="ico">'+UI.icon("calendar",26)+'</span><div class="tx"><b>이번 주 5일 학습하기</b><div class="bar thin orange" style="margin:6px 0 2px"><i style="width:'+Math.min(100,wk/5*100)+'%"></i></div><div class="cap">'+wk+' / 5일</div></div>'+(wclaim?'<span class="badge">받음</span>':wdone?'<button class="btn sm reward" data-w="1">'+UI.icon("gem",18)+' +30</button>':'<span class="badge">'+UI.icon("gem",16)+' +30</span>')+'</div>';
  h += '<div class="sec-t"><h2 class="h-sec">배지 모음</h2><span class="cap">'+Object.keys(s.ach).length+' / '+Store.ACH.length+'</span></div><div class="ach">'+Store.ACH.map(function(a){ var got = !!s.ach[a.id]; return '<div class="'+(got?"":"lock")+'"><span class="hex">'+UI.icon(a.icon,30)+'</span><b>'+a.name+'</b><small>'+a.desc+'</small></div>'; }).join("")+'</div>';
  h += '<p class="cap" style="margin-top:24px;text-align:center">리그와 랭킹은 함께 공부하는 친구가 생기면 열려요.</p></div>';
  app.innerHTML = h; window.scrollTo(0,0);
  $$("[data-q]").forEach(function(b){ b.onclick = function(e){ if(Store.claimQuest(b.dataset.q)){ UI.fx("chest",[20,40]); UI.confetti(50, e.clientX, e.clientY); UI.toast(UI.icon("gem",20)+"보석 +"+CFG.gems.quest, "good"); renderQuests(); chrome("quests"); } }; });
  $$("[data-w]").forEach(function(b){ b.onclick = function(e){ s.earned[wkey] = 1; Store.addGems(30); UI.fx("chest",[20,40]); UI.confetti(60, e.clientX, e.clientY); UI.toast(UI.icon("gem",20)+"보석 +30","good"); renderQuests(); chrome("quests"); }; });
}

/* ===== 프로필 ===== */
function renderMe(){
  var s = S(), lv = Store.level(), st = s.stats, acc = st.tries ? Math.round(st.rights/st.tries*100) : 0;
  var days = [], i; for(i=6;i>=0;i--){ var d = new Date(); d.setDate(d.getDate()-i); var k = Store.dstr(d); days.push({k:k, x:(s.hist[k]||{}).xp||0, lab:["일","월","화","수","목","금","토"][d.getDay()]}); }
  var mx = Math.max(20, Math.max.apply(null, days.map(function(d){ return d.x; })));
  var weak = {}; Object.keys(s.wrong).forEach(function(k){ var n = +k.split("-")[0]; if(L[n]) weak[n] = (weak[n]||0)+ (s.wrong[k].c||1); });
  var weakL = Object.keys(weak).sort(function(a,b){ return weak[b]-weak[a]; }).slice(0,3);
  var mins = Math.round(st.sec/60);
  var h = '<div class="page"><div class="done-h" style="padding-top:0">'+UI.char({state:"idle",size:130,id:ch()})+'<h1 style="font-size:26px">'+CHARACTERS[ch()].name+'와 함께하는 중</h1><div class="cap">레벨 '+lv.lv+' · '+lv.title+'</div><div class="bar" style="max-width:320px;margin:10px auto 2px"><i style="width:'+lv.pct+'%"></i></div><div class="cap">다음 레벨까지 '+(lv.need-lv.into)+' XP</div></div>';
  h += '<div class="sec-t"><h2 class="h-sec">함께 공부할 친구</h2></div><div class="cn-set">'+Object.keys(CHARACTERS).map(function(id){ return '<button class="card press cpick '+(id===ch()?"on":"")+'" data-c="'+id+'" aria-pressed="'+(id===ch())+'">'+UI.char({state:"idle",size:64,id:id,cls:"m-breathe"})+'<b>'+CHARACTERS[id].name+'</b></button>'; }).join("")+'</div>';
  h += '<div class="sec-t"><h2 class="h-sec">나의 학습 기록</h2></div><div class="kv"><div><b>'+Store.doneStages().length+' / '+Object.keys(L).length+'</b><small>정복한 공식</small></div><div><b>'+st.correct+'</b><small>푼 문제</small></div><div><b>'+acc+'%</b><small>정답률</small></div><div><b>'+(mins>=60?Math.floor(mins/60)+"시간 "+(mins%60)+"분":mins+"분")+'</b><small>총 학습 시간</small></div><div><b>'+Store.streak()+'일</b><small>연속 학습</small></div><div><b>'+s.xp+'</b><small>누적 XP</small></div></div>';
  h += '<div class="sec-t"><h2 class="h-sec">최근 7일 XP</h2></div><div class="card"><div class="wk">'+days.map(function(d){ return '<div class="'+(d.x?"":"z")+'"><span>'+(d.x||"")+'</span><i style="height:'+Math.max(6,d.x/mx*84)+'px"></i><span>'+d.lab+'</span></div>'; }).join("")+'</div></div>';
  h += '<div class="sec-t"><h2 class="h-sec">취약 개념</h2></div>'+(weakL.length ? weakL.map(function(n){ return '<a class="li" href="#/f/'+n+'"><span class="ico">'+UI.icon("refresh",24)+'</span><div class="tx"><b>'+pad(n)+' '+NAMES[n-1]+'</b><div class="cap">틀린 횟수 '+weak[n]+'번</div></div></a>'; }).join("") : '<div class="card cap">아직 틀린 문제가 없어요. 지금처럼만 해요!</div>');
  h += '<div class="sec-t"><h2 class="h-sec">단원별 숙련도</h2></div><div class="card">'+masteryBars()+'</div>';
  h += '<div class="sec-t"><h2 class="h-sec">설정</h2></div><div class="card" style="padding-top:0;padding-bottom:0">'+
    [["sound","효과음"],["haptic","진동"],["motion","애니메이션"]].map(function(x){ return '<div class="sw"><span>'+x[1]+'</span><button class="tg '+(s.settings[x[0]]?"on":"")+'" data-t="'+x[0]+'" role="switch" aria-checked="'+(!!s.settings[x[0]])+'" aria-label="'+x[1]+'"></button></div>'; }).join("")+'</div>';
  h += '<button class="btn block ghost" id="rst" style="margin-top:24px;--fg:var(--error-d)">학습 기록 초기화</button></div>';
  app.innerHTML = h; window.scrollTo(0,0);
  $$("[data-c]").forEach(function(b){ b.onclick = function(){ s.settings.char = b.dataset.c; Store.save(); UI.fx("tap",10); renderMe(); chrome("me"); }; });
  $$("[data-t]").forEach(function(b){ b.onclick = function(){ var k = b.dataset.t; s.settings[k] = !s.settings[k]; Store.save(); b.classList.toggle("on", s.settings[k]); b.setAttribute("aria-checked", s.settings[k]); applyMotion(); if(s.settings[k]) UI.fx("tap",15); }; });
  $("#rst").onclick = function(){
    UI.sheet({title:"학습 기록을 지울까요?", html:'<p class="lead">별, XP, 오답노트, 연속 기록이 모두 사라지고 되돌릴 수 없어요.</p><button class="btn block ghost" id="no">취소</button><button class="btn block red" id="yes" style="margin-top:12px">모두 지우기</button>',
      mount:function(r,close){ $("#no",r).onclick = close; $("#yes",r).onclick = function(){ Store.reset(); close(); route(); }; }});
  };
}
function applyMotion(){ document.body.classList.toggle("no-motion", !S().settings.motion); }

/* ===== 라우터 ===== */
var curRoute = "learn";
function route(){
  Session.stop();
  var h = location.hash, m = h.match(/^#\/f\/(\d+)$/);
  applyMotion(); Store.s.settings.char = CHARACTERS[ch()] ? ch() : "main";
  if(m && L[+m[1]]){ curRoute = "lesson"; Session.lesson(+m[1]); return; }
  if(h==="#/review"||h==="#/wrong"){ curRoute = "review"; chrome("review"); renderReview(); }
  else if(h==="#/cards"){ curRoute = "cards"; chrome("cards"); renderCards(); }
  else if(h==="#/quests"){ curRoute = "quests"; chrome("quests"); renderQuests(); }
  else if(h==="#/me"){ curRoute = "me"; chrome("me"); renderMe(); }
  else { curRoute = "learn"; chrome("learn"); renderHome(); }
}
addEventListener("hashchange", route);
document.addEventListener("pointerdown", function(e){ var c = e.target.closest && e.target.closest(".char"); if(c){ c.classList.remove("tap"); void c.offsetWidth; c.classList.add("tap"); UI.sound("tap"); } });
route();
window.__math100 = {Store:Store, Session:Session, route:route, level:Store.level};
})();
