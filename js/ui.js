/* 공통 UI: 아이콘(SVG)·캐릭터·사운드·햅틱·컨페티·시트·토스트 */
var UI = (function(){
  var $ = function(s, el){ return (el||document).querySelector(s); };

  /* ---------- 아이콘 (둥글고 두꺼운 SVG, 같은 디자인 언어) ---------- */
  var P = {
    flame:'<path d="M12 2.5c.9 3.6 5.6 5.2 5.6 10.6A5.6 5.6 0 0 1 12 18.7a5.6 5.6 0 0 1-5.6-5.6c0-2 .9-3.4 2-4.5.2 1.5.9 2.4 1.8 2.8C10 8.3 10.3 5 12 2.5z" fill="#FF9600" stroke="#E07F00" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 11.6c1.6 1.4 2.6 2.4 2.6 3.9a2.6 2.6 0 0 1-5.2 0c0-1.2.8-2.2 2.6-3.9z" fill="#FFD84D"/>',
    star:'<path d="m12 2.8 2.8 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.1l-5.7 3 1.2-6.3L2.9 9.4l6.3-.8z" fill="#FFC800" stroke="#E5A800" stroke-width="1.6" stroke-linejoin="round"/>',
    starOff:'<path d="m12 2.8 2.8 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.1l-5.7 3 1.2-6.3L2.9 9.4l6.3-.8z" fill="#E5E5E5" stroke="#CFCFCF" stroke-width="1.6" stroke-linejoin="round"/>',
    gem:'<path d="M7.2 3.5h9.6l4.4 5.6L12 21 2.8 9.1z" fill="#1CB0F6" stroke="#1186BD" stroke-width="1.5" stroke-linejoin="round"/><path d="M2.8 9.1h18.4M9 9.1 12 21l3-11.9M7.2 3.5 9 9.1l3-5.6 3 5.6 1.8-5.6" fill="none" stroke="#B9E8FF" stroke-width="1.2" stroke-linejoin="round"/>',
    bolt:'<path d="M13.4 2 4.8 13.3h6l-1 8.7 8.7-11.6h-6z" fill="#FFC800" stroke="#E5A800" stroke-width="1.5" stroke-linejoin="round"/>',
    check:'<path d="m5 12.8 4.4 4.4L19 7.4" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>',
    x:'<path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>',
    lock:'<rect x="5" y="10.5" width="14" height="10" rx="3" fill="currentColor"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
    crown:'<path d="m3.5 8.5 4.4 4 4.1-7 4.1 7 4.4-4-1.6 10.2H5.1z" fill="#FFC800" stroke="#E5A800" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="4.6" r="1.4" fill="#FFC800"/>',
    trophy:'<path d="M7 3.5h10v5.2a5 5 0 0 1-10 0z" fill="#FFC800" stroke="#E5A800" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 5H3.8c0 3 1.3 4.8 3.4 5M17 5h3.2c0 3-1.3 4.8-3.4 5" fill="none" stroke="#E5A800" stroke-width="1.6" stroke-linecap="round"/><path d="M12 13.7v3.3m-3.4 3.5h6.8M9.5 17h5" fill="none" stroke="#E5A800" stroke-width="2" stroke-linecap="round"/>',
    chest:'<rect x="3" y="9" width="18" height="11" rx="2.6" fill="#B5703B" stroke="#8A5328" stroke-width="1.5"/><path d="M3 12.5V10a6 6 0 0 1 6-6h6a6 6 0 0 1 6 6v2.5z" fill="#D18A4F" stroke="#8A5328" stroke-width="1.5" stroke-linejoin="round"/><rect x="10" y="11" width="4" height="5.2" rx="1.2" fill="#FFC800" stroke="#E5A800" stroke-width="1.2"/>',
    chestOpen:'<rect x="3" y="11" width="18" height="9" rx="2.6" fill="#B5703B" stroke="#8A5328" stroke-width="1.5"/><path d="m4 11-1-4.5L9 3l3 4.4L15 3l6 3.5L20 11z" fill="#D18A4F" stroke="#8A5328" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="9" r="2.2" fill="#FFC800"/><circle cx="8" cy="7" r="1.2" fill="#FFC800"/><circle cx="16.4" cy="7.2" r="1.2" fill="#FFC800"/>',
    book:'<path d="M4.5 5.2c2.9-1.1 5.5-.8 7.5.8 2-1.6 4.6-1.9 7.5-.8v13.2c-2.9-1-5.5-.7-7.5.9-2-1.6-4.6-1.9-7.5-.9z" fill="currentColor"/><path d="M12 6v13" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>',
    refresh:'<path d="M19.5 12a7.5 7.5 0 1 1-2.6-5.7M19.7 3.8v4.6h-4.6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    target:'<circle cx="12" cy="12" r="8.4" fill="none" stroke="currentColor" stroke-width="2.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2.8"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',
    user:'<circle cx="12" cy="8.2" r="4.2" fill="currentColor"/><path d="M4 20.2c.6-4 3.8-6 8-6s7.4 2 8 6z" fill="currentColor"/>',
    cards:'<rect x="5.5" y="3.5" width="13" height="17" rx="3" fill="currentColor"/><path d="m12 8 1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z" fill="#fff" opacity=".85"/>',
    bulb:'<path d="M12 2.8a6.2 6.2 0 0 0-3.6 11.3c.7.6 1 1.3 1 2.1h5.2c0-.8.3-1.5 1-2.1A6.2 6.2 0 0 0 12 2.8z" fill="#FFC800" stroke="#E5A800" stroke-width="1.5" stroke-linejoin="round"/><path d="M9.6 19.2h4.8M10.4 21.4h3.2" stroke="#9A9A9A" stroke-width="2" stroke-linecap="round"/>',
    gear:'<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
    play:'<path d="M8 5.6v12.8a1 1 0 0 0 1.5.9l10.2-6.4a1 1 0 0 0 0-1.7L9.5 4.7A1 1 0 0 0 8 5.6z" fill="currentColor"/>',
    calendar:'<rect x="3.5" y="5" width="17" height="15.5" rx="3.4" fill="currentColor"/><path d="M8 3v4M16 3v4" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M3.5 10h17" stroke="#fff" stroke-width="1.8" opacity=".8"/>',
    back:'<path d="m14.5 5.5-6.5 6.5 6.5 6.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>',
    sound:'<path d="M4.5 9.8v4.4h3.2L12 18V6L7.7 9.8z" fill="currentColor"/><path d="M15.2 9a4.4 4.4 0 0 1 0 6m2.2-8.2a7.4 7.4 0 0 1 0 10.4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    backspace:'<path d="M9 5.5h10a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H9L3.4 12z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="m11.6 9.6 4.8 4.8m0-4.8-4.8 4.8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'
  };
  function icon(name, size, cls){
    size = size||24;
    return '<svg class="ic '+(cls||"")+'" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" aria-hidden="true">'+(P[name]||"")+'</svg>';
  }

  /* ---------- 캐릭터 컴포넌트 ---------- */
  function charSrc(state, id){
    var c = CHARACTERS[id || Store.s.settings.char] || CHARACTERS.main;
    var f = c.states[state] || c.states.idle;
    return f ? ASSET_ROOT + f : "";
  }
  function placeholder(){
    return '<svg class="ph" viewBox="0 0 100 100" aria-label="캐릭터 자리"><rect x="14" y="14" width="72" height="72" rx="26" fill="#F0F0F0" stroke="#D8D8D8" stroke-width="3" stroke-dasharray="6 6"/><text x="50" y="62" text-anchor="middle" font-size="34" font-weight="800" fill="#B8B8B8">?</text></svg>';
  }
  /* UI.char({state:"correct", size:96, id:"main", motion:true}) → HTML */
  function char(o){
    o = o||{}; var state = o.state||"idle", src = charSrc(state, o.id), m = CHAR_MOTION[state] || "float";
    var size = o.size||96;
    return '<div class="char m-'+m+' '+(o.cls||"")+'" data-state="'+state+'" style="--cs:'+size+'px">'+
      (src ? '<img src="'+src+'" alt="" draggable="false" onerror="UI.imgFail(this)">' : placeholder())+'</div>';
  }
  function imgFail(img){ var d = document.createElement("div"); d.innerHTML = placeholder(); img.replaceWith(d.firstChild); }
  function bubble(text, cls){ return '<div class="bubble '+(cls||"")+'">'+text+'</div>'; }
  function charSay(state, text, size, cls){ return '<div class="say '+(cls||"")+'">'+char({state:state, size:size||88})+bubble(text)+'</div>'; }

  /* ---------- 사운드 (직접 합성, 외부 에셋 없음) ---------- */
  var ctx = null;
  function ac(){ if(!ctx){ try{ ctx = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} } if(ctx && ctx.state==="suspended") ctx.resume(); return ctx; }
  function tone(f, t0, dur, type, vol){
    var c = ac(); if(!c) return;
    var o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0;
    o.type = type||"sine"; o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol||0.14, t+0.012); g.gain.exponentialRampToValueAtTime(0.0001, t+dur);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t+dur+0.02);
  }
  var SND = {
    tap:     function(){ tone(540,0,.05,"triangle",.07); },
    correct: function(){ tone(659,0,.12,"triangle",.15); tone(880,.1,.2,"triangle",.15); },
    wrong:   function(){ tone(220,0,.16,"sawtooth",.07); tone(165,.13,.24,"sawtooth",.07); },
    combo:   function(){ [659,784,988,1319].forEach(function(f,i){ tone(f,i*.07,.16,"triangle",.14); }); },
    xp:      function(){ tone(1175,0,.07,"sine",.09); tone(1568,.06,.1,"sine",.09); },
    complete:function(){ [523,659,784,1047].forEach(function(f,i){ tone(f,i*.12,.28,"triangle",.15); }); tone(1319,.5,.5,"triangle",.14); },
    levelup: function(){ [523,659,784,1047,1319,1568].forEach(function(f,i){ tone(f,i*.09,.3,"triangle",.15); }); },
    chest:   function(){ tone(330,0,.1,"square",.07); tone(440,.09,.1,"square",.07); tone(660,.18,.1,"square",.07); [880,1175,1568].forEach(function(f,i){ tone(f,.3+i*.08,.22,"triangle",.13); }); }
  };
  function sound(name){ if(!Store.s.settings.sound) return; try{ (SND[name]||SND.tap)(); }catch(e){} }
  function haptic(p){ if(!Store.s.settings.haptic) return; try{ if(navigator.vibrate) navigator.vibrate(p||12); }catch(e){} }
  function fx(snd, hap){ sound(snd); haptic(hap); }

  /* ---------- 컨페티 ---------- */
  var cv, cx, parts = [], raf = null;
  function fit(){ if(cv){ cv.width = innerWidth; cv.height = innerHeight; } }
  function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
  function confetti(n, ox, oy){
    if(!Store.s.settings.motion) return;
    if(!cv){ cv = document.getElementById("fx"); cx = cv.getContext("2d"); fit(); addEventListener("resize", fit); }
    var cols = ["#2FBF9B","#FFC800","#E5484D","#1CB0F6","#CE82FF","#FF9600"];
    for(var i=0;i<(n||120);i++) parts.push({x:(ox==null?innerWidth/2:ox)+(Math.random()-.5)*80, y:(oy==null?innerHeight*.4:oy), vx:(Math.random()-.5)*15, vy:-Math.random()*14-3, g:.4, s:6+Math.random()*7, c:pick(cols), r:Math.random()*6, vr:(Math.random()-.5)*.5, life:90+Math.random()*60});
    if(!raf) raf = requestAnimationFrame(tick);
  }
  function tick(){
    cx.clearRect(0,0,cv.width,cv.height);
    parts = parts.filter(function(p){ return p.life>0 && p.y<cv.height+20; });
    parts.forEach(function(p){ p.vy+=p.g; p.x+=p.vx; p.y+=p.vy; p.vx*=.99; p.r+=p.vr; p.life--; cx.save(); cx.translate(p.x,p.y); cx.rotate(p.r); cx.globalAlpha=Math.min(1,p.life/35); cx.fillStyle=p.c; cx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2); cx.restore(); });
    raf = parts.length ? requestAnimationFrame(tick) : null;
    if(!raf) cx.clearRect(0,0,cv.width,cv.height);
  }

  /* ---------- 숫자 카운트업 ---------- */
  function countUp(el, to, ms, suffix){
    if(!el) return; ms = ms||900; suffix = suffix||"";
    if(!Store.s.settings.motion){ el.textContent = to+suffix; return; }
    var t0 = null;
    (function step(ts){ if(t0==null) t0 = ts; var p = Math.min(1,(ts-t0)/ms), e = 1-Math.pow(1-p,3); el.textContent = Math.round(to*e)+suffix; if(p<1) requestAnimationFrame(step); })(performance.now());
  }

  /* ---------- 바텀시트 · 모달 · 토스트 ---------- */
  function sheet(o){
    var root = document.createElement("div"); root.className = "ov";
    root.innerHTML = '<div class="ov-bg"></div><div class="sheet'+(o.modal?" modal":"")+'" role="dialog" aria-modal="true">'+(o.modal?"":'<i class="grab"></i>')+(o.title?'<h3>'+o.title+'</h3>':"")+'<div class="sbody">'+(o.html||"")+'</div></div>';
    document.body.appendChild(root);
    function close(){ root.classList.add("out"); setTimeout(function(){ root.remove(); if(o.onClose) o.onClose(); }, 220); }
    $(".ov-bg", root).onclick = function(){ if(!o.sticky) close(); };
    document.addEventListener("keydown", esc);
    function esc(e){ if(e.key==="Escape" && !o.sticky){ document.removeEventListener("keydown", esc); close(); } }
    if(o.mount) o.mount(root, close);
    return {el:root, close:close};
  }
  function toast(html, kind){
    var t = document.createElement("div"); t.className = "toast "+(kind||"");
    t.innerHTML = html; document.body.appendChild(t);
    requestAnimationFrame(function(){ t.classList.add("in"); });
    setTimeout(function(){ t.classList.remove("in"); setTimeout(function(){ t.remove(); }, 300); }, 2400);
  }
  function xpPop(text, anchor){
    var el = document.createElement("div"); el.className = "xp-pop"; el.innerHTML = icon("bolt",18)+" "+text;
    var r = anchor ? anchor.getBoundingClientRect() : {left:innerWidth/2-30, top:innerHeight/2};
    el.style.left = (r.left + (r.width||0)/2) + "px"; el.style.top = r.top + "px";
    document.body.appendChild(el); setTimeout(function(){ el.remove(); }, 1100);
  }
  /* 수식(숫자·분수) 렌더: "3/5" → 분수 모양 */
  function mathHtml(s){
    s = String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/-/g,"−");
    return s.replace(/(−?[\d.]*)\/([\d.]*)/g, function(m,a,b){
      return '<span class="frac"><span>'+(a||"&nbsp;")+'</span><span>'+(b||"&nbsp;")+'</span></span>';
    });
  }
  return {icon:icon, char:char, charSay:charSay, bubble:bubble, imgFail:imgFail, sound:sound, haptic:haptic, fx:fx, confetti:confetti,
          countUp:countUp, sheet:sheet, toast:toast, xpPop:xpPop, mathHtml:mathHtml, $:$, pick:pick};
})();
