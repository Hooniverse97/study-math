/* 시각화 라이브러리 VZ — 집필 에이전트는 이것만 쓰면 슬라이더형 인터랙션을 쉽게 만들 수 있습니다.
 *
 * VZ.make(el, {
 *   vb: "0 0 360 240",                       // SVG viewBox
 *   sliders: [{id:"b", label:"밑변", min:2, max:10, val:6, unit:"cm", step:1, show:(v)=>"표시문자열(선택)"}],
 *   play: "t",                               // (선택) 이 슬라이더를 ▶ 버튼으로 자동 재생
 *   draw: (v) => ({ g: "<svg 내부 요소 문자열>", ro: "<결과 설명 HTML>" })   // v = {슬라이더id: 숫자값}
 * });
 * 그리기 도우미: VZ.T 글자 / VZ.poly 다각형 / VZ.line 선 / VZ.circle 원 / VZ.rect 사각형 / VZ.path 경로 / VZ.plane 좌표평면 / VZ.fmt 반올림
 * 색 팔레트: VZ.C.{ink,a,b,c,d,e}  (a 청록, b 주황, c 파랑, d 보라, e 빨강)
 */
var VZ = (function(){
  var C = {ink:"#1e293b", a:"#14b8a6", b:"#f59e0b", c:"#3b82f6", d:"#8b5cf6", e:"#ef4444", soft:"#e2e8f0",
           a2:"rgba(20,184,166,.35)", b2:"rgba(245,158,11,.38)", c2:"rgba(59,130,246,.32)", d2:"rgba(139,92,246,.30)", e2:"rgba(239,68,68,.28)"};
  var FONT = "Pretendard,'Noto Sans KR','Malgun Gothic',sans-serif";
  function fmt(x, d){ var m = Math.pow(10, d==null?2:d); return String(Math.round(x*m)/m); }
  function n1(x){ return (+x).toFixed(1); }
  function T(x, y, s, o){
    o = o || {};
    var size = o.size||13, fill = o.fill||C.ink, weight = o.weight||700, anchor = o.anchor||"middle";
    var rot = o.rot ? ' transform="rotate('+o.rot+' '+n1(x)+' '+n1(y)+')"' : "";
    return '<text x="'+n1(x)+'" y="'+n1(y)+'" font-size="'+size+'" fill="'+fill+'" font-weight="'+weight+'" text-anchor="'+anchor+'" font-family="'+FONT+'"'+rot+'>'+s+'</text>';
  }
  function poly(pts, fill, stroke, o){
    o = o||{};
    return '<polygon points="'+pts.map(function(p){return n1(p[0])+","+n1(p[1]);}).join(" ")+'" fill="'+(fill||"none")+'" stroke="'+(stroke||C.ink)+'" stroke-width="'+(o.w||1.6)+'" stroke-linejoin="round"'+(o.extra?" "+o.extra:"")+'/>';
  }
  function line(x1, y1, x2, y2, stroke, w, dash){
    return '<line x1="'+n1(x1)+'" y1="'+n1(y1)+'" x2="'+n1(x2)+'" y2="'+n1(y2)+'" stroke="'+(stroke||C.ink)+'" stroke-width="'+(w||2)+'" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':"")+'/>';
  }
  function circle(cx, cy, r, fill, stroke, w){
    return '<circle cx="'+n1(cx)+'" cy="'+n1(cy)+'" r="'+n1(r)+'" fill="'+(fill||"none")+'" stroke="'+(stroke||C.ink)+'" stroke-width="'+(w||1.6)+'"/>';
  }
  function rect(x, y, w, h, fill, stroke, sw){
    return '<rect x="'+n1(x)+'" y="'+n1(y)+'" width="'+n1(w)+'" height="'+n1(h)+'" fill="'+(fill||"none")+'" stroke="'+(stroke||C.ink)+'" stroke-width="'+(sw||1.4)+'" rx="2"/>';
  }
  function path(d, fill, stroke, w, dash){
    return '<path d="'+d+'" fill="'+(fill||"none")+'" stroke="'+(stroke||C.ink)+'" stroke-width="'+(w||2)+'" stroke-linejoin="round" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':"")+'/>';
  }
  /* 좌표평면: var P = VZ.plane({x:[-5,5], y:[-5,5], w:360, h:300}); P.X(수학x), P.Y(수학y) → 화면 좌표, P.axes() → 격자·축 SVG 문자열 */
  function plane(o){
    o = o||{};
    var xr = o.x||[-5,5], yr = o.y||[-5,5], w = o.w||360, h = o.h||300, pad = o.pad==null?24:o.pad;
    var sx = (w-2*pad)/(xr[1]-xr[0]), sy = (h-2*pad)/(yr[1]-yr[0]);
    var X = function(v){ return pad+(v-xr[0])*sx; }, Y = function(v){ return h-pad-(v-yr[0])*sy; };
    var stepx = o.stepx||1, stepy = o.stepy||1;
    function axes(){
      var s = "", i;
      if(o.grid!==false){
        for(i=Math.ceil(xr[0]/stepx)*stepx; i<=xr[1]+1e-9; i+=stepx) s += line(X(i),Y(yr[0]),X(i),Y(yr[1]),"#e2e8f0",1);
        for(i=Math.ceil(yr[0]/stepy)*stepy; i<=yr[1]+1e-9; i+=stepy) s += line(X(xr[0]),Y(i),X(xr[1]),Y(i),"#e2e8f0",1);
      }
      if(yr[0]<=0 && yr[1]>=0) s += line(X(xr[0]),Y(0),X(xr[1]),Y(0),"#64748b",1.6);
      if(xr[0]<=0 && xr[1]>=0) s += line(X(0),Y(yr[0]),X(0),Y(yr[1]),"#64748b",1.6);
      if(o.ticks!==false){
        for(i=Math.ceil(xr[0]/stepx)*stepx; i<=xr[1]+1e-9; i+=stepx){ if(Math.abs(i)>1e-9) s += T(X(i), Y(Math.max(yr[0],Math.min(0,yr[1])))+13, fmt(i), {size:10, fill:"#64748b", weight:500}); }
        for(i=Math.ceil(yr[0]/stepy)*stepy; i<=yr[1]+1e-9; i+=stepy){ if(Math.abs(i)>1e-9) s += T(X(Math.max(xr[0],Math.min(0,xr[1])))-6, Y(i)+4, fmt(i), {size:10, fill:"#64748b", weight:500, anchor:"end"}); }
      }
      return s;
    }
    return {X:X, Y:Y, axes:axes, sx:sx, sy:sy, w:w, h:h};
  }

  var uid = 0;
  function make(el, cfg){
    var id = "vz"+(++uid), html = '<div class="vz-wrap"><svg class="viz" viewBox="'+(cfg.vb||"0 0 360 240")+'" role="img"></svg>';
    html += '<div class="vz-ctrls">';
    (cfg.sliders||[]).forEach(function(s){
      html += '<label class="sl"><span>'+s.label+'</span><input type="range" data-id="'+s.id+'" min="'+s.min+'" max="'+s.max+'" step="'+(s.step||1)+'" value="'+s.val+'"><b data-out="'+s.id+'"></b></label>';
    });
    if(cfg.play) html += '<button type="button" class="btn ghost play">▶ 자동 재생</button>';
    html += '</div><div class="readout"></div></div>';
    el.innerHTML = html;
    var svg = el.querySelector("svg"), ro = el.querySelector(".readout");
    var byId = {}; (cfg.sliders||[]).forEach(function(s){ byId[s.id] = s; });
    function vals(){
      var v = {}; el.querySelectorAll("input[type=range]").forEach(function(i){ v[i.dataset.id] = +i.value; }); return v;
    }
    function upd(){
      var v = vals(), k;
      for(k in v){
        var out = el.querySelector('[data-out="'+k+'"]'), s = byId[k];
        out.textContent = s.show ? s.show(v[k]) : (v[k] + (s.unit||""));
      }
      var r = cfg.draw(v) || {};
      svg.innerHTML = r.g || "";
      var prev = ro.innerHTML;
      ro.innerHTML = r.ro || "";
      if(prev !== ro.innerHTML){ ro.classList.remove("flash"); void ro.offsetWidth; ro.classList.add("flash"); }
    }
    el.querySelectorAll("input[type=range]").forEach(function(i){ i.addEventListener("input", upd); });
    if(cfg.play){
      var btn = el.querySelector(".play"), timer = null;
      btn.addEventListener("click", function(){
        if(timer){ cancelAnimationFrame(timer); timer = null; btn.textContent = "▶ 자동 재생"; return; }
        var inp = el.querySelector('input[data-id="'+cfg.play+'"]'), s = byId[cfg.play];
        var min = +inp.min, max = +inp.max, t0 = null, dur = cfg.playMs || 3500;
        inp.value = min; btn.textContent = "⏸ 멈추기";
        (function step(ts){
          if(t0 == null) t0 = ts;
          var p = Math.min(1, (ts-t0)/dur), e = p<.5 ? 2*p*p : 1-Math.pow(-2*p+2,2)/2;
          inp.value = min + (max-min)*e; upd();
          if(p < 1) timer = requestAnimationFrame(step); else { timer = null; btn.textContent = "↺ 다시 재생"; }
        })(performance.now());
      });
    }
    upd();
  }
  return {C:C, fmt:fmt, T:T, poly:poly, line:line, circle:circle, rect:rect, path:path, plane:plane, make:make};
})();
