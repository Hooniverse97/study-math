/* 학습 세션 엔진: 수업·복습·단원평가 공통. 한 화면에 한 문제, 하단 고정 행동 버튼, 정오답 패널, 5단계 힌트, 숫자 키패드. */
var Session = (function(){
  var L = Lessons.data, $ = UI.$;
  var pad = function(n){ return String(n).padStart(3,"0"); };
  var txt = function(s){ return String(s).replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(); };
  function shuffle(a){ a = a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)), t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  var OKS = ["완벽해요!","정확하게 이해했어요!","좋은 접근이에요!","개념을 제대로 이해했네요!"];
  var NOS = ["거의 다 왔어요!","문제의 조건을 한 번 더 살펴볼까요?","괜찮아요. 다시 도전해 봐요!"];
  var cur = null;                                    // 지금 열려 있는 세션

  function buildLesson(n){
    var D = L[n], sc = [{t:"why"},{t:"viz"}];
    D.derive.forEach(function(d,k){ sc.push({t:"derive", k:k}); });
    sc.push({t:"formula"}, {t:"example"});
    D.quiz.forEach(function(q,i){ sc.push({t:"quiz", n:n, i:i}); });
    return sc;
  }
  function start(o){                                   // o: {kind, n, title, screens, unit}
    stop();
    var S = Store.s;
    var ss = cur = {o:o, kind:o.kind, n:o.n||null, sc:o.screens, idx:0, combo:0, best:0, t0:Date.now(), xp:0, gems:0, tries:0, rights:0, items:0, first:0, wrongKeys:[], perms:{}, shown:0, lv0:Store.level().lv, cleanAll:true, bonus5:false,
      stars0: o.n ? Store.stars(o.n) : 0, st:{}};
    document.body.classList.add("in-lesson");
    ss.key = function(e){ onKey(e); }; document.addEventListener("keydown", ss.key);
    render();
  }
  function stop(){
    if(!cur) return;
    document.removeEventListener("keydown", cur.key); commitTime(); cur = null;
    document.body.classList.remove("in-lesson"); var a = $("#actbar"); if(a) a.remove();
  }
  function commitTime(){
    if(!cur || cur.timed) return; cur.timed = true;
    var sec = Math.min(3600, Math.round((Date.now()-cur.t0)/1000)); Store.s.stats.sec += sec; Store.hist().sec = (Store.hist().sec||0) + sec; Store.save();
  }
  function onKey(e){
    if(!cur) return; var t = e.target && e.target.tagName;
    if(e.key==="Enter"){ var b = $("#act"); if(b && !b.disabled && t!=="BUTTON"){ e.preventDefault(); b.click(); } }
    else if(/^[1-4]$/.test(e.key) && t!=="INPUT"){ var os = document.querySelectorAll(".opt:not(:disabled)"); if(os[+e.key-1]) os[+e.key-1].click(); }
  }

  /* ---------- 공통 틀 ---------- */
  function shell(body){
    var ss = cur, pct = ss.done ? 100 : ss.idx/ss.sc.length*100;
    document.getElementById("app").innerHTML =
      '<div class="page" style="animation:none"><div class="lh"><button class="x" id="quit" aria-label="학습 종료">'+UI.icon("x",26)+'</button>'+
      '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(pct)+'"><i id="pb" style="width:'+pct+'%"></i></div>'+
      '<div class="cb '+(ss.combo>=2?"":"off")+'" title="연속 정답">'+UI.icon("flame",24)+'<span id="cbn">'+ss.combo+'</span></div></div>'+
      '<div class="lbody" id="lb">'+body+'</div></div>';
    $("#quit").onclick = leaveSheet;
    var ab = $("#actbar"); if(!ab){ ab = document.createElement("div"); ab.id = "actbar"; document.body.appendChild(ab); }
    ab.className = ""; ab.innerHTML = '<div id="fb" aria-live="polite"></div><div class="in" id="acts"></div>';
    window.scrollTo(0,0);
  }
  function acts(list){      // [{id,label,cls,disabled,on}]
    var el = $("#acts"); el.innerHTML = "";
    list.forEach(function(a){ var b = document.createElement("button"); b.className = "btn "+(a.cls||""); b.id = a.id||"act"; b.type = "button"; b.disabled = !!a.disabled; b.innerHTML = a.label; b.onclick = a.on; el.appendChild(b); });
  }
  function leaveSheet(){
    UI.sheet({title:"그만 할까요?", html:'<div class="say" style="margin-bottom:16px">'+UI.char({state:"thinking",size:72})+UI.bubble("지금까지 푼 문제는 저장돼 있어요. 다음에 이어서 해요!")+'</div><button class="btn block" id="st">계속 학습하기</button><button class="btn block ghost" id="lv" style="margin-top:12px">나가기</button>',
      mount:function(r,close){ $("#st",r).onclick = close; $("#lv",r).onclick = function(){ close(); var u = cur && cur.o.back; stop(); location.hash = u || "#/"; }; }});
  }

  /* ---------- 정오답 패널 ---------- */
  function fb(good, title, text, extra){
    var ab = $("#actbar"); ab.className = good ? "good" : "bad";
    $("#fb").innerHTML = '<div class="fbic">'+UI.icon(good?"check":"x",26)+'</div><div class="ft"><h4>'+title+'</h4><p>'+(text||"")+'</p>'+(extra||"")+'</div>';
    UI.fx(good?"correct":"wrong", good?[12,40,12]:[40]);
  }
  function clearFb(){ var ab = $("#actbar"); if(ab){ ab.className = ""; $("#fb").innerHTML = ""; } }
  function comboHit(){
    var ss = cur; ss.combo++; if(ss.combo>ss.best) ss.best = ss.combo;
    var S = Store.s; if(ss.combo>S.stats.bestCombo) S.stats.bestCombo = ss.combo; Store.qmax("combo", ss.combo);
    var el = $("#cbn"); if(el){ el.textContent = ss.combo; el.parentNode.classList.toggle("off", ss.combo<2); }
    var msg = null;
    if([3,5,10,20].indexOf(ss.combo)>=0) msg = ss.combo+"문제 연속 정답이에요!";
    if(ss.combo===5 && !ss.bonus5){ ss.bonus5 = true; gain(CFG.xp.combo5); msg += " +"+CFG.xp.combo5+" XP"; }
    if(msg){ UI.sound("combo"); UI.toast(UI.icon("flame",20)+msg, "good"); UI.confetti(ss.combo>=10?90:40, undefined, 180); }
  }
  function comboBreak(){ cur.combo = 0; var el = $("#cbn"); if(el){ el.textContent = 0; el.parentNode.classList.add("off"); } }
  function gain(n, anchor){
    if(!n) return; var r = Store.addXP(n); cur.xp += n; UI.xpPop("+"+n+" XP", anchor); UI.sound("xp");
    var pb = $("#pb"); if(pb) pb.parentNode.classList.add("pulse");
    return r;
  }

  /* ---------- 화면 ---------- */
  function render(){
    var ss = cur, sc = ss.sc[ss.idx];
    if(!sc){ return finish(); }
    var n = sc.n || ss.n, D = L[n];
    ({why:sWhy, viz:sViz, derive:sDerive, formula:sFormula, example:sExample, quiz:sQuiz})[sc.t](sc, n, D);
  }
  function next(){ cur.idx++; render(); }
  function sWhy(sc,n,D){
    var u = unitOf(n);
    shell('<span class="kicker">'+u.zone+' · '+u.name+' · '+pad(n)+'</span><h2>'+NAMES[n-1]+'</h2>'+
      '<div class="say" style="margin:16px 0">'+UI.char({state:"thinking",size:104,id:Store.s.settings.char})+UI.bubble(D.why)+'</div>'+
      '<p class="cap">외우기 전에, 먼저 눈으로 확인해 봐요.</p>');
    acts([{label:"시작하기", on:next}]);
  }
  function sViz(sc,n,D){
    shell('<span class="kicker">눈으로 보기</span><h2>움직여 보며 확인해요</h2><p class="vzcap lead">'+D.vizCap+'</p><div id="vz"></div>');
    try{ D.viz($("#vz")); }catch(e){ $("#vz").innerHTML = '<div class="msg warn">그림을 불러오지 못했어요.</div>'; console.error(e); }
    acts([{label:"계속하기", on:next}]);
  }
  function sDerive(sc,n,D){
    var ss = cur, d = D.derive[sc.k], pk = n+"-"+sc.k, sel = null, dead = {};
    if(!ss.perms[pk]) ss.perms[pk] = shuffle(d.opts.map(function(_,i){ return i; }));
    var p = ss.perms[pk], tries = 0;
    shell('<span class="kicker">공식 만들기 · '+(sc.k+1)+' / '+D.derive.length+'</span><div class="qtext">'+d.q+'</div><div id="opts">'+
      p.map(function(oi,vi){ return '<button class="opt" data-i="'+oi+'"><span class="k">'+(vi+1)+'</span><span>'+d.opts[oi]+'</span></button>'; }).join("")+'</div>');
    function paintAct(){ acts([{label:"확인하기", disabled:sel===null, on:check}]); }
    document.querySelectorAll(".opt").forEach(function(b){
      b.onclick = function(){ if(b.disabled) return; sel = +b.dataset.i; UI.fx("tap",8);
        document.querySelectorAll(".opt").forEach(function(x){ x.classList.toggle("sel", x===b); }); paintAct(); };
    });
    function check(){
      var b = document.querySelector('.opt[data-i="'+sel+'"]'); tries++; Store.s.stats.tries++; ss.tries++;
      if(sel === d.ans){
        Store.s.stats.rights++; ss.rights++; b.classList.remove("sel"); b.classList.add("good");
        document.querySelectorAll(".opt").forEach(function(x){ x.disabled = true; });
        if(tries===1){ comboHit(); } else { }
        var ek = "d-"+n+"-"+sc.k;
        if(!Store.s.earned[ek]){ Store.s.earned[ek] = 1; gain(CFG.xp.derive, b); }
        fb(true, tries===1 ? OKS[(sc.k+n)%OKS.length] : "다시 도전해서 해냈어요!", d.why);
        acts([{label:"계속하기", on:next}]);
      } else {
        comboBreak(); ss.cleanAll = false; b.classList.remove("sel"); b.classList.add("bad"); b.disabled = true; sel = null;
        fb(false, NOS[(tries+n)%NOS.length], "다른 선택지를 골라 다시 풀어 봐요.");
        acts([{label:"다시 풀기", cls:"red", on:function(){ clearFb(); paintAct(); }}]);
      }
      Store.save();
    }
    paintAct();
  }
  function sFormula(sc,n,D){
    shell('<div class="done-h" style="padding-top:0">'+UI.char({state:"correct",size:92,id:Store.s.settings.char})+'<h2 style="margin-top:8px">공식 완성!</h2></div><div class="formula pop">'+D.formula+'</div>'+(D.tip?'<div class="tip">'+UI.icon("bulb",20)+'<span>'+D.tip+'</span></div>':'')+'<p class="cap" style="margin-top:16px">이 공식을 예제에 써 볼까요?</p>');
    UI.sound("xp"); acts([{label:"예제 풀어 보기", on:next}]);
  }
  function sExample(sc,n,D){
    var ex = D.example, ss = cur;
    shell('<span class="kicker">따라 풀기</span><div class="qtext">'+ex.q+'</div><div id="stp"></div><div class="formula" style="font-size:19px;padding:10px">'+D.formula+'</div>');
    function paint(){
      $("#stp").innerHTML = ex.steps.slice(0,ss.shown).map(function(s,i){ return '<div class="step"><b>'+(i+1)+'단계</b> '+s+'</div>'; }).join("");
      var all = ss.shown >= ex.steps.length;
      acts([{label: all ? "계속하기" : "풀이 한 단계 보기 ("+ss.shown+"/"+ex.steps.length+")", on:function(){ if(all){ ss.shown = 0; next(); } else { ss.shown++; UI.fx("tap",8); paint(); } }}]);
    }
    ss.shown = 0; paint();
  }

  /* 5단계 힌트 */
  function hintSheet(sc, n, q, st){
    var D = L[n];
    var steps = [["확인할 조건","문제에서 주어진 숫자와 구하는 값을 먼저 찾아 적어 봐요."],["활용할 개념","이 문제는 「"+NAMES[n-1]+"」 공식으로 풀어요."],["풀이 방향",q.hint],["핵심 수식",D.formula],["전체 해설",q.sol]];
    function body(){
      return steps.map(function(s,i){ var open = i<st.hint;
        return '<div class="hint-st '+(open?"":"lock")+'"><span class="n">'+(i+1)+'</span><div><b>'+s[0]+'</b>'+(open?s[1]:'아직 잠겨 있어요')+'</div></div>'; }).join("");
    }
    UI.sheet({title:"힌트", html:'<div id="hs">'+body()+'</div><button class="btn block" id="hn" style="margin-top:16px"></button>',
      mount:function(r,close){
        var hn = $("#hn",r);
        function lab(){ hn.textContent = st.hint>=5 ? "닫기" : "다음 힌트 보기 ("+(st.hint+1)+"/5)"; }
        lab();
        hn.onclick = function(){ if(st.hint>=5){ close(); return; } st.hint++; st.used = true; $("#hs",r).innerHTML = body(); lab(); UI.fx("tap",8); };
        if(st.hint===0){ st.hint = 1; st.used = true; $("#hs",r).innerHTML = body(); lab(); }
      }});
  }

  function sQuiz(sc,n,D){
    var ss = cur, i = sc.i, q = D.quiz[i], key = n+"-"+i, S = Store.s;
    var qdArr = S.qdone[n] || [false,false,false];
    var fresh = ss.kind==="challenge" ? false : !qdArr[i];
    if(ss.kind==="review") fresh = false;
    var st = ss.st[key] || (ss.st[key] = {hint:0, used:false, tries:0, done:false});
    var label = ss.kind==="lesson" ? "도전! "+(i+1)+" / 3" : (ss.kind==="challenge" ? "단원 평가 "+(ss.idx+1)+" / "+ss.sc.length : "복습 "+(ss.idx+1)+" / "+ss.sc.length);
    var meta = ss.kind==="lesson" ? "" : '<div class="cap" style="margin-bottom:6px">'+pad(n)+' '+NAMES[n-1]+'</div>';
    shell('<span class="kicker">'+label+'</span>'+meta+'<div class="qtext">'+q.q+'</div>'+
      (ss.kind==="lesson" && !fresh ? '<div class="msg warn" style="margin-top:0">이미 푼 문제예요. 연습 모드라서 XP는 없어요.</div>' : '')+
      '<input class="ans" id="ans" type="text" inputmode="none" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="정답" aria-label="정답 입력">'+
      '<div class="ansview" id="av"> </div><div class="keypad" id="kp"></div>');
    var inp = $("#ans"), av = $("#av"), kp = $("#kp");
    [["7","7"],["8","8"],["9","9"],["⌫","back"],["4","4"],["5","5"],["6","6"],["−","-"],["1","1"],["2","2"],["3","3"],["/","/"],["0","0"],[".","."],["지우기","clear"]].forEach(function(k,idx){
      var b = document.createElement("button"); b.type = "button"; b.className = "key"+(/back|clear/.test(k[1])?" fn":""); b.dataset.k = k[1];
      if(k[1]==="clear") b.style.gridColumn = "span 2";
      b.innerHTML = k[1]==="back" ? UI.icon("backspace",24) : k[0]; b.setAttribute("aria-label", k[0]);
      b.onclick = function(){ if(inp.disabled) return; UI.fx("tap",6);
        if(k[1]==="back") inp.value = inp.value.slice(0,-1); else if(k[1]==="clear") inp.value = ""; else inp.value += k[1];
        sync(); inp.focus({preventScroll:true}); };
      kp.appendChild(b);
    });
    function sync(){ av.innerHTML = inp.value ? UI.mathHtml(inp.value) : "&nbsp;"; var a = $("#act"); if(a && !st.done) a.disabled = !inp.value.trim(); if(!st.done) clearBad(); }
    function clearBad(){ inp.classList.remove("bad"); }
    inp.addEventListener("input", sync);
    function paintAct(){
      acts([{id:"hint", label:UI.icon("bulb",22)+"<span>힌트</span>", cls:"hintbtn", on:function(){ UI.fx("tap",8); hintSheet(sc,n,q,st); }},
            {label:"확인하기", disabled:!inp.value.trim(), on:check}]);
    }
    function mkChips(cur_){
      return '<div class="marks"><span>내 이해도</span>'+["O","T","X"].map(function(m){ return '<button type="button" data-m="'+m+'" class="'+(m===cur_?"on":"")+'" aria-label="'+({O:"혼자 해결",T:"힌트 참고",X:"해결 못함"})[m]+'">'+(m==="T"?"△":m)+'</button>'; }).join("")+'</div>';
    }
    function check(){
      var v = Store.parseNum(inp.value);
      if(isNaN(v)){ fb(false,"숫자로 입력해 주세요","예: 12, 0.6, 3/5"); acts([{label:"다시 입력", cls:"red", on:function(){ clearFb(); paintAct(); inp.focus(); }}]); return; }
      st.tries++; S.stats.tries++; ss.tries++;
      if(Store.isRight(v, q.ans)){
        S.stats.rights++; ss.rights++; inp.disabled = true; inp.classList.add("good"); st.done = true; ss.items++;
        var first = st.tries===1 && !st.used, mark = first ? "O" : "T";
        var wasWrong = !!S.wrong[key];
        if(st.tries===1) { ss.first++; comboHit(); }
        if(st.tries>1 || st.used) ss.cleanAll = false;
        var earned = 0;
        if(ss.kind==="lesson" && fresh){
          qdArr = (S.qdone[n]||[false,false,false]).slice(); qdArr[i] = true; S.qdone[n] = qdArr;
          earned = st.tries===1 ? CFG.xp.correct + (st.used?0:CFG.xp.noHint) : CFG.xp.retry;
          S.stats.correct++; Store.hist().solved++; Store.qc("solved",1); Store.touchToday();
        } else if(ss.kind==="review"){
          if(wasWrong){ earned = CFG.xp.retry; S.stats.redeemed++; Store.qc("redeem",1); S.stats.correct++; Store.hist().solved++; Store.qc("solved",1); Store.touchToday(); }
        } else if(ss.kind==="challenge"){ Store.hist().solved++; Store.qc("solved",1); Store.touchToday(); }
        if(wasWrong && ss.kind!=="review"){ S.stats.redeemed++; Store.qc("redeem",1); }
        delete S.wrong[key]; S.marks[key] = mark; Store.hist().correct = (Store.hist().correct||0) + (st.tries===1?1:0);
        if(ss.kind==="challenge" && st.tries>1) ss.cleanAll = false;
        if(earned) gain(earned, $("#act"));
        Store.save();
        var head = (ss.combo>=3 && st.tries===1) ? "벌써 "+ss.combo+"문제 연속 정답이에요!" : (st.tries>1 ? "다시 도전해서 해냈어요!" : OKS[(i+n)%OKS.length]);
        fb(true, head, q.sol + (earned?' <b>+'+earned+' XP</b>':''), mkChips(mark));
        document.querySelectorAll(".marks button").forEach(function(b){ b.onclick = function(){ S.marks[key] = b.dataset.m; Store.save(); document.querySelectorAll(".marks button").forEach(function(x){ x.classList.toggle("on", x===b); }); UI.fx("tap",6); }; });
        acts([{label:"계속하기", on:next}]);
      } else {
        comboBreak(); ss.cleanAll = false; inp.classList.add("bad");
        S.wrong[key] = {t:Date.now(), c:((S.wrong[key]||{}).c||0)+1, sid:"s"}; if(ss.wrongKeys.indexOf(key)<0) ss.wrongKeys.push(key);
        if(!S.marks[key] || S.marks[key]==="O") S.marks[key] = "X";
        Store.save();
        fb(false, NOS[(st.tries+n)%NOS.length], "오답노트에 저장했어요. 힌트를 보거나 다시 풀어 봐요.");
        acts([{id:"hint", label:UI.icon("bulb",22)+"<span>힌트</span>", cls:"hintbtn", on:function(){ hintSheet(sc,n,q,st); }},
              {label:"다시 풀기", cls:"red", on:function(){ clearFb(); inp.value = ""; sync(); inp.classList.remove("bad"); paintAct(); inp.focus({preventScroll:true}); }}]);
      }
    }
    paintAct(); setTimeout(function(){ if(innerWidth>=1000) inp.focus({preventScroll:true}); }, 60);
  }

  /* ---------- 마무리 ---------- */
  function finish(){
    var ss = cur, S = Store.s, n = ss.n, extra = {};
    ss.done = true; commitTime();
    var passed = true;
    if(ss.kind==="lesson"){
      var cleared = Store.stars(n)===3;
      if(cleared){
        var first = !S.earned["stage-"+n];
        if(first){ S.earned["stage-"+n] = 1; gain(CFG.xp.stage); Store.addGems(CFG.gems.stage); ss.gems += CFG.gems.stage; Store.qc("stage",1); Store.hist().stages++; }
        S.lastDone[n] = Date.now();
        if(ss.cleanAll && !Store.hasWrong(n) && first) S.clean[n] = 1;
        extra.first = first;
      }
    } else if(ss.kind==="challenge"){
      var need = Math.ceil(ss.sc.length*0.6); passed = ss.first >= need; extra.need = need;
      var u = ss.o.unit;
      if(passed && !(S.unitDone[u.id] && S.unitDone[u.id].master)){
        S.unitDone[u.id] = {master:true, t:Date.now()}; gain(CFG.xp.unit); Store.addGems(CFG.gems.unit); ss.gems += CFG.gems.unit; extra.master = true;
      }
    }
    var goal = Store.checkDailyGoal(); extra.goal = goal;
    var ach = Store.checkAch(); Store.save();
    var lvUp = Store.level().lv > ss.lv0;
    complete(ss, extra, passed, lvUp, ach);
  }
  function complete(ss, extra, passed, lvUp, ach){
    var S = Store.s, n = ss.n, isL = ss.kind==="lesson", acc = ss.tries ? Math.round(ss.rights/ss.tries*100) : 100;
    var sec = Math.max(1, Math.round((Date.now()-ss.t0)/1000)), tm = sec>=60 ? Math.floor(sec/60)+"분 "+(sec%60)+"초" : sec+"초";
    var ok = isL ? Store.stars(n)===3 : passed;
    var state = lvUp ? "levelup" : (ok ? "celebrate" : "thinking");
    var title = ss.kind==="challenge" ? (passed ? "단원 마스터!" : "조금만 더!") : (ss.kind==="review" ? "복습 완료!" : "스테이지 완료!");
    var sub = ss.kind==="challenge" ? (passed ? "단원 평가를 통과했어요. 정말 대단해요!" : "처음 시도에 맞힌 문제가 "+ss.first+"개예요. "+extra.need+"개 이상이면 통과예요. 다시 도전하면 충분히 풀 수 있어요.")
      : (isL ? "「"+NAMES[n-1]+"」 정복 성공!" : "틀렸던 문제를 "+ss.items+"개 다시 풀었어요.");
    var nx = null; if(isL){ for(var k=n+1;k<=100;k++){ if(L[k] && Store.stars(k)<3){ nx = k; break; } } }
    var stars = isL ? '<div class="stars3">'+[1,2,3].map(function(j){ return UI.icon(j<=Store.stars(n)?"star":"starOff",44); }).join("")+'</div>' : '';
    var weak = ss.wrongKeys.length ? '<div class="card" style="margin-top:8px"><b>다시 보면 좋은 문제 '+ss.wrongKeys.length+'개</b><div class="cap">틀렸던 문제는 오답노트에 모여 있어요.</div></div>' : '<div class="card" style="margin-top:8px"><b>이번에는 취약한 개념이 없었어요</b><div class="cap">틀린 문제 없이 마무리했어요.</div></div>';
    var achH = ach.length ? '<div class="card" style="margin-top:8px;display:flex;gap:12px;align-items:center"><span class="ach" style="display:block"><span class="hex" style="margin:0;display:grid">'+UI.icon(ach[0].icon,30)+'</span></span><div><b>새 배지: '+ach[0].name+'</b><div class="cap">'+ach[0].desc+'</div></div></div>' : '';
    var goalH = extra.goal ? '<div class="card" style="margin-top:8px"><b>오늘의 목표를 달성했어요!</b><div class="cap">보너스 +'+CFG.xp.daily+' XP, 보석 +'+CFG.gems.daily+'</div></div>' : '';
    var lvH = lvUp ? '<div class="card" style="margin-top:8px;background:var(--reward-l);border-color:#F3DE8A"><b>레벨 '+Store.level().lv+' · '+Store.level().title+'</b><div class="cap">조금씩 성장하고 있어요!</div></div>' : '';
    document.getElementById("app").innerHTML =
      '<div class="page" style="animation:none"><div class="lbody" style="padding-bottom:190px"><div class="done-h">'+UI.char({state:state,size:150,id:S.settings.char})+'<h1>'+title+'</h1><p class="lead cap" style="margin-top:4px">'+sub+'</p>'+stars+'</div>'+
      '<div class="rw"><div class="xp"><b id="cxp">0</b><small>획득 XP</small></div><div class="acc"><b id="cac">0</b><small>정답률</small></div><div class="tm"><b>'+tm+'</b><small>학습 시간</small></div>'+
      '<div><b id="cit">0</b><small>푼 문제</small></div><div><b id="ccb">0</b><small>최고 연속 정답</small></div><div><b id="cgm">0</b><small>획득 보석</small></div></div>'+
      '<div class="card" style="display:flex;align-items:center;gap:12px">'+UI.icon("flame",32)+'<div><b>연속 학습 '+Store.streak()+'일</b><div class="cap">내일도 이어가 볼까요?</div></div></div>'+
      (isL ? '<div class="card" style="margin-top:8px"><b>개념 숙련도 · 별 '+ss.stars0+' → '+Store.stars(n)+' / 3</b><div class="bar thin gold" style="margin-top:8px"><i style="width:'+(Store.stars(n)/3*100)+'%"></i></div></div>' : '')+
      weak+goalH+lvH+achH+'</div></div>';
    var ab = $("#actbar"); if(!ab){ ab = document.createElement("div"); ab.id = "actbar"; document.body.appendChild(ab); }
    ab.className = ""; ab.innerHTML = '<div id="fb"></div><div class="in" id="acts" style="flex-direction:column;align-items:stretch"></div>';
    var list = [];
    if(isL && nx) list.push({id:"nx", label:"다음 스테이지", on:function(){ stop(); location.hash = "#/f/"+nx; }});
    else if(ss.kind==="challenge" && !passed) list.push({id:"nx", label:"다시 도전하기", on:function(){ Session.challenge(ss.o.unit); }});
    else list.push({id:"nx", label:"학습맵으로", on:function(){ stop(); location.hash = "#/"; }});
    if(ss.wrongKeys.length) list.push({id:"rv", label:"틀린 문제 복습하기", cls:"ghost", on:function(){ Session.review(ss.wrongKeys.slice()); }});
    if(list[0].label!=="학습맵으로") list.push({id:"mp", label:"학습맵으로 돌아가기", cls:"ghost", on:function(){ stop(); location.hash = "#/"; }});
    acts(list); window.scrollTo(0,0);
    UI.countUp($("#cxp"), ss.xp, 900); UI.countUp($("#cac"), acc, 900, "%"); UI.countUp($("#cit"), ss.items, 700); UI.countUp($("#ccb"), ss.best, 700); UI.countUp($("#cgm"), ss.gems, 700);
    if(ok){ UI.fx(lvUp?"levelup":"complete",[30,60,30]); UI.confetti(lvUp?220:160); } else UI.sound("tap");
  }

  /* ---------- 진입점 ---------- */
  function lesson(n){ start({kind:"lesson", n:n, screens:buildLesson(n), back:"#/"}); }
  function review(keys){
    var S = Store.s, items = keys && keys.length ? keys : Object.keys(S.wrong);
    var rank = {X:0,T:1,O:2};
    items = items.filter(function(k){ var p = k.split("-"); return L[+p[0]]; }).sort(function(a,b){ return (rank[S.marks[a]||"X"])-(rank[S.marks[b]||"X"]) || ((S.wrong[a]||{}).t||0)-((S.wrong[b]||{}).t||0); }).slice(0,8);
    if(!items.length) return;
    start({kind:"review", screens:items.map(function(k){ var p = k.split("-"); return {t:"quiz", n:+p[0], i:+p[1]}; }), back:"#/review"});
  }
  function challenge(u){
    var ns = []; for(var n=u.from;n<=u.to;n++) if(L[n]) ns.push(n);
    ns = shuffle(ns).slice(0,6);
    start({kind:"challenge", unit:u, screens:ns.map(function(n){ return {t:"quiz", n:n, i:Math.floor(Math.random()*3)}; }), back:"#/"});
  }
  return {lesson:lesson, review:review, challenge:challenge, stop:stop, get cur(){ return cur; }};
})();
