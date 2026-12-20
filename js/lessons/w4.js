/* 집필 D (w4) — 공식 50~64 */
(function(){
var C = VZ.C, T = VZ.T, poly = VZ.poly, line = VZ.line, fmt = VZ.fmt;
var S3 = Math.sqrt(3), S2 = Math.sqrt(2), S5 = Math.sqrt(5), S6 = Math.sqrt(6);
function r2(x){ return Math.round(x*100)/100; }

/* 정사각뿔 공용 좌표: 밑면은 마름모(대각선이 가로)로 비스듬히 그림 */
function pyr(a,h,s,cx,cy){
  var D=a/S2*s, v=D*0.4;
  return {L:[cx-D,cy],R:[cx+D,cy],F:[cx,cy+v],B:[cx,cy-v],P:[cx,cy-h*s],O:[cx,cy],D:D};
}
function pyrSvg(q){
  var g = poly([q.L,q.F,q.R,q.B],"rgba(148,163,184,.25)","#94a3b8");
  g += line(q.P[0],q.P[1],q.B[0],q.B[1],"#94a3b8",1.4,"4 4") + line(q.L[0],q.L[1],q.B[0],q.B[1],"#94a3b8",1.4,"4 4") + line(q.B[0],q.B[1],q.R[0],q.R[1],"#94a3b8",1.4,"4 4");
  g += poly([q.P,q.L,q.F],C.a2,C.a) + poly([q.P,q.F,q.R],C.c2,C.c);
  return g;
}
/* 정사면체 공용 좌표 */
function tet(a,s,cx,cy){
  var h=S6/3*a, Fl=[cx-a*s/2,cy+14], Fr=[cx+a*s/2,cy+14], Bk=[cx+a*s*0.12,cy-a*s*0.3];
  var G=[(Fl[0]+Fr[0]+Bk[0])/3,(Fl[1]+Fr[1]+Bk[1])/3];
  return {Fl:Fl,Fr:Fr,Bk:Bk,G:G,P:[G[0],G[1]-h*s],h:h};
}
function tetSvg(q){
  var g = poly([q.Fl,q.Fr,q.Bk],"rgba(148,163,184,.25)","#94a3b8");
  g += line(q.P[0],q.P[1],q.Bk[0],q.Bk[1],"#94a3b8",1.4,"4 4");
  g += poly([q.P,q.Fl,q.Fr],C.a2,C.a) + poly([q.P,q.Fr,q.Bk],C.c2,C.c);
  g += line(q.P[0],q.P[1],q.G[0],q.G[1],C.e,2,"5 4");
  return g;
}

/* ---------- 050 정삼각형의 넓이 ---------- */
Lessons.add(50, {
  emoji:"🔺",
  why:"한 변이 10cm인 정삼각형 모양 샌드위치가 있어요. 밑변과 높이를 재야 넓이를 알 텐데, 높이는 따로 잴 수가 없네요.<br>변의 길이 <b>하나만</b>으로 넓이를 구할 수 있을까요?",
  formula:"정삼각형의 넓이 = (√3/4) × a²  (a는 한 변)",
  tip:"높이는 (√3/2)a, 넓이는 그 절반을 한 번 더 → √3/4",
  vizCap:"'가르기'를 밀면 정삼각형이 높이를 따라 반으로 갈라져요. 한 변 a도 바꿔 보세요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240", play:"t", playMs:3000,
      sliders:[{id:"a",label:"한 변 a",min:2,max:10,val:6,unit:"cm"},{id:"t",label:"가르기",min:0,max:100,val:0,unit:"%"}],
      draw:function(v){
        var a=v.a,t=v.t,s=20,h=S3/2*a,cx=180,yb=215,d=t*0.25;
        var A=[cx-a*s/2,yb],B=[cx+a*s/2,yb],P=[cx,yb-h*s],M=[cx,yb];
        var g = poly([[A[0]-d,A[1]],[M[0]-d,M[1]],[P[0]-d,P[1]]],C.a2,C.a) + poly([[M[0]+d,M[1]],[B[0]+d,B[1]],[P[0]+d,P[1]]],C.b2,C.b);
        g += line(P[0]-d,P[1],P[0]-d,yb,C.e,2,"5 4");
        g += T(cx,yb+18,"a = "+a) + T(cx+14-d,(P[1]+yb)/2,"h",{fill:C.e}) + T(cx-a*s/4-d,yb-6,"a/2",{size:11});
        var ro="직각삼각형: h² + (a/2)² = a² → h = √(a²−a²/4) = (√3/2)a = <b>"+fmt(h)+"cm</b><br>넓이 = ½ × "+a+" × "+fmt(h)+" = (√3/4)×"+(a*a)+" = <b>"+fmt(S3/4*a*a)+"cm²</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"정삼각형을 높이로 자르면 어떤 삼각형 2개가 될까요?",opts:["합동인 직각삼각형","정삼각형","이등변삼각형 2개 + 사각형"],ans:0,why:"높이는 밑변을 반으로 나눠요. 빗변 a, 밑변 a/2인 직각삼각형 2개가 돼요."},
    {q:"그 직각삼각형에 피타고라스를 쓰면 h²은?",opts:["a² − (a/2)² = 3a²/4","a² + (a/2)² = 5a²/4","a² − a = 0"],ans:0,why:"빗변이 a, 밑변이 a/2이므로 h² = a² − a²/4 = 3a²/4."},
    {q:"그러면 높이 h는?",opts:["(√3/2)a","(3/4)a","√3 a"],ans:0,why:"h = √(3a²/4) = (√3/2)a. 약 0.866a 예요."},
    {q:"넓이 = ½ × 밑변 × 높이 = ½ × a × (√3/2)a = ?",opts:["(√3/4)a²","(√3/2)a²","(1/4)a²"],ans:0,why:"½ × √3/2 = √3/4 → (√3/4)a². 정삼각형 넓이 공식 완성!"}
  ],
  example:{q:"한 변이 6cm인 정삼각형의 넓이는? (소수 둘째 자리까지 반올림, cm²)",steps:["공식: (√3/4) × a²","a = 6 이므로 a² = 36","(√3/4) × 36 = 9√3","√3 ≈ 1.7320508 이므로 9√3 ≈ 15.588 → 답: 15.59cm²"],ans:15.59,calc:function(){return r2(S3/4*6*6);}},
  quiz:[
    {q:"한 변이 4cm인 정삼각형의 넓이는? (소수 둘째 자리까지 반올림, cm²)",ans:6.93,calc:function(){return r2(S3/4*4*4);},hint:"a² = 16 이니까 (√3/4)×16 = 4√3.",sol:"4√3 ≈ 6.93"},
    {q:"한 변이 10cm인 정삼각형의 넓이는? (소수 둘째 자리까지 반올림, cm²)",ans:43.3,calc:function(){return r2(S3/4*10*10);},hint:"(√3/4) × 100 = 25√3.",sol:"25√3 ≈ 43.3"},
    {q:"넓이가 16√3 cm²인 정삼각형의 한 변의 길이는? (cm)",ans:8,calc:function(){return Math.sqrt(16*S3/(S3/4));},hint:"거꾸로! (√3/4)a² = 16√3 → a² = 64.",sol:"a² = 64 → a = 8"}
  ]
});

/* ---------- 051 이등변삼각형의 넓이 ---------- */
Lessons.add(51, {
  emoji:"⛺",
  why:"텐트 지붕 단면이 이등변삼각형이에요. 밑변과 비스듬한 두 변은 쟀는데 높이를 못 쟀어요.<br>높이 없이도 <b>세 변만으로</b> 넓이를 구할 수 있을까요?",
  formula:"이등변삼각형(밑변 a, 같은 두 변 b)의 넓이 = ½ × a × √(b² − a²/4)",
  tip:"높이 = √(b² − (a/2)²) 를 먼저! 그다음은 평소처럼 ½ × 밑변 × 높이",
  vizCap:"밑변 a와 같은 변 b를 바꿔 보세요. 높이가 밑변을 반으로 나누는 모습을 보세요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240",
      sliders:[{id:"a",label:"밑변 a",min:2,max:10,val:6,unit:"cm"},{id:"b",label:"같은 변 b",min:6,max:12,val:8,unit:"cm"}],
      draw:function(v){
        var a=v.a,b=v.b,s=16,h=Math.sqrt(b*b-a*a/4),cx=180,yb=222;
        var A=[cx-a*s/2,yb],B=[cx+a*s/2,yb],P=[cx,yb-h*s];
        var g = poly([A,B,P],C.a2,C.a) + line(P[0],P[1],cx,yb,C.e,2,"5 4");
        g += T(cx,yb+14,"밑변 a = "+a,{size:11}) + T(cx+14,(P[1]+yb)/2,"h",{fill:C.e}) + T((A[0]+P[0])/2-14,(A[1]+P[1])/2,"b="+b,{size:11}) + T((B[0]+P[0])/2+16,(B[1]+P[1])/2,"b="+b,{size:11});
        var ro="높이 h = √("+b+"² − "+fmt(a/2)+"²) = √"+fmt(b*b-a*a/4)+" = <b>"+fmt(h)+"</b><br>넓이 = ½ × "+a+" × "+fmt(h)+" = <b>"+fmt(a*h/2)+"cm²</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"이등변삼각형의 꼭대기에서 밑변에 높이를 그으면 밑변은 어떻게 나뉠까요?",opts:["정확히 반(a/2씩)","1 : 2","나뉘지 않는다"],ans:0,why:"이등변삼각형은 좌우 대칭이라서 높이가 밑변의 가운데를 지나요."},
    {q:"생긴 직각삼각형의 빗변과 밑변은 각각 얼마일까요?",opts:["빗변 b, 밑변 a/2","빗변 a, 밑변 b","빗변 b, 밑변 a"],ans:0,why:"같은 변 b가 빗변, 반으로 나뉜 밑변 a/2가 한 변이에요."},
    {q:"피타고라스로 높이 h를 구하면?",opts:["h = √(b² − a²/4)","h = √(b² + a²/4)","h = b − a/2"],ans:0,why:"h² + (a/2)² = b² → h² = b² − a²/4."},
    {q:"넓이 = ½ × 밑변 × 높이 에 대입하면?",opts:["½ × a × √(b² − a²/4)","½ × b × √(b² − a²/4)","a × √(b² − a²/4)"],ans:0,why:"밑변은 a, 높이는 √(b²−a²/4) 이므로 ½·a·√(b²−a²/4)."}
  ],
  example:{q:"밑변이 8cm, 같은 두 변이 5cm인 이등변삼각형의 넓이는? (cm²)",steps:["밑변의 절반: 8 ÷ 2 = 4","높이: √(5² − 4²) = √(25−16) = √9 = 3","넓이 = ½ × 8 × 3","답: 12cm²"],ans:12,calc:function(){return 0.5*8*Math.sqrt(5*5-4*4);}},
  quiz:[
    {q:"밑변 10cm, 같은 두 변이 13cm인 이등변삼각형의 넓이는? (cm²)",ans:60,calc:function(){return 0.5*10*Math.sqrt(13*13-5*5);},hint:"밑변의 절반 5, 높이 = √(169−25).",sol:"h = 12 → ½×10×12 = 60"},
    {q:"밑변 12cm, 같은 두 변이 10cm인 이등변삼각형의 넓이는? (cm²)",ans:48,calc:function(){return 0.5*12*Math.sqrt(10*10-6*6);},hint:"밑변의 절반은 6. 높이 = √(100−36).",sol:"h = 8 → ½×12×8 = 48"},
    {q:"같은 두 변이 17cm, 밑변이 30cm인 이등변삼각형의 넓이는? (cm²)",ans:120,calc:function(){return 0.5*30*Math.sqrt(17*17-15*15);},hint:"함정! 밑변 30이 아니라 그 절반 15를 써야 해요. 17² − 15² = ?",sol:"h = √(289−225) = 8 → ½×30×8 = 120"}
  ]
});

/* ---------- 052 직사각형의 대각선 ---------- */
Lessons.add(52, {
  emoji:"📺",
  why:"가로 24cm, 세로 7cm인 TV 화면이 있어요. TV 크기는 '대각선 길이(인치)'로 부르죠.<br>대각선은 어떻게 구할까요?",
  formula:"직사각형의 대각선 = √(가로² + 세로²)",
  tip:"대각선 = 직각삼각형의 빗변! 피타고라스 그대로예요.",
  vizCap:"가로와 세로를 바꿔 보세요. 대각선이 만드는 직각삼각형을 찾아보세요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240",
      sliders:[{id:"a",label:"가로 a",min:2,max:10,val:6,unit:"cm"},{id:"b",label:"세로 b",min:2,max:8,val:8,unit:"cm"}],
      draw:function(v){
        var a=v.a,b=v.b,s=20,x0=(360-a*s)/2-10,y0=(240-b*s)/2-4,d=Math.hypot(a,b);
        var g = VZ.rect(x0,y0,a*s,b*s,"rgba(148,163,184,.18)",C.ink,1.6) + poly([[x0,y0+b*s],[x0+a*s,y0+b*s],[x0+a*s,y0]],C.a2,C.a) + line(x0,y0+b*s,x0+a*s,y0,C.e,2.4);
        g += T(x0+a*s/2,y0+b*s+16,"가로 "+a,{size:11}) + T(x0+a*s+8,y0+b*s/2,"세로 "+b,{size:11,anchor:"start"}) + T(x0+a*s/2-14,y0+b*s/2-6,"d",{fill:C.e});
        var isInt=Math.abs(d-Math.round(d))<1e-9;
        var ro="d² = "+a+"² + "+b+"² = "+(a*a)+" + "+(b*b)+" = "+(a*a+b*b)+" → d = <b>"+fmt(d)+"</b>"+(isInt?"<br>🎉 딱 떨어지는 대각선!":"");
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"직사각형에 대각선 하나를 그으면 어떤 삼각형 2개로 나뉠까요?",opts:["합동인 직각삼각형","정삼각형","둔각삼각형"],ans:0,why:"직사각형의 네 각이 모두 직각이라 대각선이 직각삼각형 2개를 만들어요."},
    {q:"그 직각삼각형에서 대각선은 어떤 변일까요?",opts:["빗변","높이","밑변"],ans:0,why:"직각의 맞은편에 있는 가장 긴 변, 빗변이에요."},
    {q:"피타고라스: 가로 a, 세로 b, 대각선 d 이면?",opts:["d² = a² + b²","d = a + b","d² = a² − b²"],ans:0,why:"두 변의 제곱의 합이 빗변의 제곱이에요."},
    {q:"그래서 대각선 d는?",opts:["√(a² + b²)","a + b","a² + b²"],ans:0,why:"양변에 제곱근을 씌우면 d = √(a²+b²). 두 변의 합 a+b보다는 항상 짧아요."}
  ],
  example:{q:"가로 9cm, 세로 12cm인 직사각형의 대각선은? (cm)",steps:["공식: d = √(가로² + 세로²)","9² + 12² = 81 + 144 = 225","√225 = 15","답: 15cm"],ans:15,calc:function(){return Math.sqrt(9*9+12*12);}},
  quiz:[
    {q:"가로 8cm, 세로 15cm인 직사각형의 대각선은? (cm)",ans:17,calc:function(){return Math.sqrt(8*8+15*15);},hint:"64 + 225 = ?",sol:"64+225 = 289 → 17"},
    {q:"가로 24cm, 세로 7cm인 TV 화면의 대각선은? (cm)",ans:25,calc:function(){return Math.sqrt(24*24+7*7);},hint:"576 + 49 = ?",sol:"576+49 = 625 → 25"},
    {q:"대각선이 26cm, 가로가 10cm인 직사각형의 세로는? (cm)",ans:24,calc:function(){return Math.sqrt(26*26-10*10);},hint:"거꾸로! d² − a² = b².",sol:"676−100 = 576 → 24"}
  ]
});

/* ---------- 053 사각형의 넓이 (두 대각선) ---------- */
Lessons.add(53, {
  emoji:"🪁",
  why:"연처럼 생긴 사각형이에요. 변도 높이도 알 수 없지만 <b>대각선 두 개의 길이와 그 사이 각</b>은 쟀어요.<br>이것만으로 넓이를 구할 수 있을까요?",
  formula:"사각형의 넓이 = ½ × p × q × sin θ  (p, q: 두 대각선, θ: 사잇각)",
  tip:"두 대각선이 수직(90°)이면 sin 90° = 1 → ½pq (마름모와 같아요)",
  vizCap:"대각선 p, q와 사잇각 θ를 바꿔 보세요. θ가 90°에 가까울수록 넓이가 커져요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240", play:"th", playMs:3500,
      sliders:[{id:"p",label:"대각선 p",min:4,max:10,val:8,unit:"cm"},{id:"q",label:"대각선 q",min:4,max:10,val:6,unit:"cm"},{id:"th",label:"사잇각 θ",min:30,max:150,val:60,step:15,unit:"°"}],
      draw:function(v){
        var p=v.p,q=v.q,th=v.th*Math.PI/180,s=16,O=[180,125];
        var P1=[O[0]-0.4*p*s,O[1]],P2=[O[0]+0.6*p*s,O[1]],u=[Math.cos(th),-Math.sin(th)];
        var Q1=[O[0]+0.5*q*s*u[0],O[1]+0.5*q*s*u[1]],Q2=[O[0]-0.5*q*s*u[0],O[1]-0.5*q*s*u[1]];
        var g = poly([P1,Q1,P2,Q2],C.b2,C.b) + line(P1[0],P1[1],P2[0],P2[1],C.a,2.2) + line(Q1[0],Q1[1],Q2[0],Q2[1],C.c,2.2);
        var ax=O[0]+26,ay=O[1],bx=O[0]+26*Math.cos(th),by=O[1]-26*Math.sin(th);
        g += VZ.path("M"+ax+" "+ay+" A26 26 0 0 0 "+bx+" "+by,"none",C.e,2) + T(O[0]+40*Math.cos(th/2)+4,O[1]-40*Math.sin(th/2)+4,"θ",{fill:C.e});
        g += T(P1[0]-4,P1[1]+16,"p",{fill:C.a}) + T(Q1[0]+10,Q1[1]-6,"q",{fill:C.c});
        var sn=Math.sin(th),area=0.5*p*q*sn;
        var ro="θ = "+v.th+"° → sin θ = "+fmt(sn)+"<br>넓이 = ½ × "+p+" × "+q+" × "+fmt(sn)+" = <b>"+fmt(area)+"cm²</b>"+(v.th===90?"<br>수직이면 sin 90° = 1 → ½×p×q":"");
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"두 대각선이 만나면 사각형은 삼각형 몇 개로 나뉠까요?",opts:["4개","2개","3개"],ans:0,why:"교점을 꼭짓점으로 하는 삼각형 4개가 생겨요."},
    {q:"교점에서 두 변이 x, y이고 사잇각이 θ인 삼각형의 넓이는?",opts:["½ × x × y × sin θ","x × y × sin θ","½ × x × y"],ans:0,why:"두 변과 그 사잇각을 알 때의 삼각형 넓이 공식이에요."},
    {q:"맞은편 삼각형의 사잇각은 θ, 옆 삼각형은 180°−θ 예요. sin(180°−θ)는 sin θ 와?",opts:["같다","다르다 (부호가 반대)","1이 된다"],ans:0,why:"예: sin 30° = sin 150° = 0.5. 그래서 4개 모두 sin θ 를 써도 돼요."},
    {q:"네 삼각형을 모두 더하면 ½ sin θ × (x₁+x₂)(y₁+y₂) 가 돼요. (x₁+x₂)(y₁+y₂)는?",opts:["p × q (두 대각선의 곱)","p + q","p² + q²"],ans:0,why:"x₁+x₂ = p, y₁+y₂ = q 이므로 넓이 = ½ × p × q × sin θ."}
  ],
  example:{q:"두 대각선이 12cm, 9cm이고 사잇각이 30°인 사각형의 넓이는? (cm²)",steps:["공식: ½ × p × q × sin θ","sin 30° = 1/2","½ × 12 × 9 = 54","54 × ½ = 27 → 답: 27cm²"],ans:27,calc:function(){return r2(0.5*12*9*Math.sin(30*Math.PI/180));}},
  quiz:[
    {q:"두 대각선이 10cm, 8cm이고 사잇각이 30°인 사각형의 넓이는? (cm²)",ans:20,calc:function(){return r2(0.5*10*8*Math.sin(30*Math.PI/180));},hint:"sin 30° = 0.5. ½ × 10 × 8 = 40, 거기에 0.5를 곱해요.",sol:"40 × 0.5 = 20"},
    {q:"두 대각선이 16cm, 5cm이고 서로 수직인 사각형의 넓이는? (cm²)",ans:40,calc:function(){return r2(0.5*16*5*Math.sin(90*Math.PI/180));},hint:"수직이면 θ = 90°, sin 90° = 1.",sol:"½ × 16 × 5 × 1 = 40"},
    {q:"두 대각선이 14cm, 10cm이고 사잇각이 150°인 사각형의 넓이는? (cm²)",ans:35,calc:function(){return r2(0.5*14*10*Math.sin(150*Math.PI/180));},hint:"함정! sin 150° = sin 30° = 0.5 예요.",sol:"½ × 14 × 10 × 0.5 = 35"}
  ]
});

/* ---------- 054 정오각형의 대각선 ---------- */
Lessons.add(54, {
  emoji:"⭐",
  why:"정오각형의 꼭짓점을 하나씩 건너 이으면 별 모양(오각별)이 나와요. 이 선들이 바로 <b>대각선</b>이에요.<br>한 변의 길이를 알면 대각선 길이는 얼마일까요? 비밀은 <b>황금비</b>예요.",
  formula:"정오각형의 대각선 = 한 변 a × (1+√5)/2 ≈ 1.618a",
  tip:"대각선 : 한 변 = 황금비 1.618 : 1",
  vizCap:"'대각선 수'를 올려 별을 완성해 보세요. 빨간 선 하나가 대각선이에요. 한 변 a도 바꿔 보세요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240", play:"k", playMs:3500,
      sliders:[{id:"a",label:"한 변 a",min:2,max:8,val:5,unit:"cm"},{id:"k",label:"대각선 수",min:1,max:5,val:1,unit:"개"}],
      draw:function(v){
        var a=v.a,k=v.k,s=13,R=a/(2*Math.sin(Math.PI/5)),cx=180,cy=128,pts=[],i;
        for(i=0;i<5;i++){ var ang=(-90+72*i)*Math.PI/180; pts.push([cx+R*s*Math.cos(ang),cy+R*s*Math.sin(ang)]); }
        var diag=[[0,2],[2,4],[4,1],[1,3],[3,0]];
        var g = poly(pts,"rgba(20,184,166,.15)",C.a,{w:2});
        for(i=0;i<k;i++){ var d=diag[i]; g += line(pts[d[0]][0],pts[d[0]][1],pts[d[1]][0],pts[d[1]][1],i===0?C.e:C.b,i===0?2.6:1.8); }
        g += T((pts[0][0]+pts[1][0])/2+16,(pts[0][1]+pts[1][1])/2-4,"a",{fill:C.a});
        var dl=a*(1+S5)/2;
        var ro="대각선 = a × (1+√5)/2 = "+a+" × 1.618 = <b>"+fmt(dl)+"cm</b>  (한 변의 약 1.62배)<br>"+(k===5?"🎉 대각선 5개 완성! 오각별이에요.":"지금 그린 대각선: "+k+"개 / 정오각형의 대각선은 모두 5개");
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"정오각형의 한 내각의 크기는? (180° × (5−2) ÷ 5)",opts:["108°","120°","72°"],ans:0,why:"내각의 합 540°를 5로 나누면 108°."},
    {q:"한 꼭짓점에서 대각선 2개를 그으면 108°가 똑같이 3등분돼요. 한 조각은?",opts:["36°","54°","27°"],ans:0,why:"108° ÷ 3 = 36°. 그래서 오각별의 끝 각도도 36°예요."},
    {q:"36°-72°-72° 삼각형은 '황금삼각형'이에요. 긴 변 : 짧은 변의 비는?",opts:["황금비 (1+√5)/2 : 1","1 : 2","√2 : 1"],ans:0,why:"대각선(긴 변) : 정오각형의 한 변(짧은 변) = 1.618 : 1 이에요."},
    {q:"그러면 한 변이 a인 정오각형의 대각선은?",opts:["a × (1+√5)/2","a × √5","a × 2"],ans:0,why:"황금비 (1+√5)/2 ≈ 1.618 를 곱해요. 대각선은 한 변보다 약 1.6배 길어요."}
  ],
  example:{q:"한 변이 6cm인 정오각형의 대각선은? (소수 둘째 자리까지 반올림, cm)",steps:["공식: a × (1+√5)/2","√5 ≈ 2.2360680 이므로 (1+√5)/2 ≈ 1.618034","6 × 1.618034 ≈ 9.7082","답: 9.71cm"],ans:9.71,calc:function(){return r2(6*(1+S5)/2);}},
  quiz:[
    {q:"한 변이 10cm인 정오각형의 대각선은? (소수 둘째 자리까지 반올림, cm)",ans:16.18,calc:function(){return r2(10*(1+S5)/2);},hint:"10 × 1.618034 …",sol:"10 × 1.618 ≈ 16.18"},
    {q:"한 변이 15cm인 정오각형의 대각선은? (소수 둘째 자리까지 반올림, cm)",ans:24.27,calc:function(){return r2(15*(1+S5)/2);},hint:"15 × 1.618034 …",sol:"15 × 1.618 ≈ 24.27"},
    {q:"한 변이 4cm인 정오각형의 대각선 5개의 길이를 모두 더하면? (소수 둘째 자리까지 반올림, cm)",ans:32.36,calc:function(){return r2(5*4*(1+S5)/2);},hint:"함정! 대각선 1개는 4 × 1.618, 그런 대각선이 5개예요.",sol:"5 × 4 × 1.618 ≈ 32.36"}
  ]
});

/* ---------- 055 정육각형의 넓이 ---------- */
Lessons.add(55, {
  emoji:"🍯",
  why:"벌집은 정육각형 방으로 가득 차 있어요. 한 방의 한 변이 3mm라면 넓이는 얼마일까요?<br>정육각형을 <b>정삼각형 조각</b>으로 나누면 간단해져요!",
  formula:"정육각형의 넓이 = (3√3/2) × a²  (a는 한 변)",
  tip:"정삼각형 6개 = 6 × (√3/4)a² = (3√3/2)a²",
  vizCap:"'삼각형 수'를 올려 보세요. 정육각형이 합동인 정삼각형 6개로 채워져요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240", play:"k", playMs:3500,
      sliders:[{id:"a",label:"한 변 a",min:2,max:8,val:5,unit:"cm"},{id:"k",label:"삼각형 수",min:0,max:6,val:1,unit:"개"}],
      draw:function(v){
        var a=v.a,k=v.k,s=14,cx=180,cy=122,pts=[],i;
        for(i=0;i<6;i++){ var ang=(60*i)*Math.PI/180; pts.push([cx+a*s*Math.cos(ang),cy-a*s*Math.sin(ang)]); }
        var g = poly(pts,"none",C.ink,{w:2});
        var cols=[C.a2,C.b2,C.c2,C.d2,C.e2,C.a2];
        for(i=0;i<6;i++){ g += poly([[cx,cy],pts[i],pts[(i+1)%6]],i<k?cols[i]:"rgba(255,255,255,.01)",C.ink,{w:1.2}); }
        g += T((pts[0][0]+pts[5][0])/2+14,(pts[0][1]+pts[5][1])/2+4,"a",{fill:C.a});
        var one=S3/4*a*a;
        var ro="정삼각형 1개 = (√3/4)×"+(a*a)+" = "+fmt(one)+"cm² → "+k+"개 = "+fmt(one*k)+"cm²<br>6개 전체(정육각형) = (3√3/2)×"+(a*a)+" = <b>"+fmt(one*6)+"cm²</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"정육각형의 중심에서 6개의 꼭짓점을 이으면 삼각형이 몇 개 생길까요?",opts:["6개","4개","8개"],ans:0,why:"변이 6개이니 삼각형도 6개예요."},
    {q:"중심각은 360° ÷ 6 = 60°. 두 변(중심~꼭짓점)의 길이가 같으니 이 삼각형은 어떤 삼각형일까요?",opts:["정삼각형","직각삼각형","둔각삼각형"],ans:0,why:"꼭지각 60°인 이등변삼각형은 나머지 두 각도 60° → 정삼각형! 변의 길이는 모두 a."},
    {q:"정삼각형 하나의 넓이는?",opts:["(√3/4)a²","(√3/2)a²","a²"],ans:0,why:"정삼각형 넓이 공식이에요."},
    {q:"6개를 모으면? 6 × (√3/4)a² = ?",opts:["(3√3/2)a²","(3√3/4)a²","6√3 a²"],ans:0,why:"6 × √3/4 = 6√3/4 = 3√3/2. 정육각형의 넓이 공식 완성!"}
  ],
  example:{q:"한 변이 10cm인 정육각형의 넓이는? (소수 둘째 자리까지 반올림, cm²)",steps:["공식: (3√3/2) × a²","a² = 100 이므로 (3√3/2) × 100 = 150√3","√3 ≈ 1.7320508","150 × 1.7320508 ≈ 259.81 → 답: 259.81cm²"],ans:259.81,calc:function(){return r2(3*S3/2*100);}},
  quiz:[
    {q:"한 변이 2cm인 정육각형의 넓이는? (소수 둘째 자리까지 반올림, cm²)",ans:10.39,calc:function(){return r2(3*S3/2*4);},hint:"(3√3/2) × 4 = 6√3.",sol:"6√3 ≈ 10.39"},
    {q:"한 변이 4cm인 정육각형의 넓이는? (소수 둘째 자리까지 반올림, cm²)",ans:41.57,calc:function(){return r2(3*S3/2*16);},hint:"(3√3/2) × 16 = 24√3.",sol:"24√3 ≈ 41.57"},
    {q:"둘레가 36cm인 정육각형의 넓이는? (소수 둘째 자리까지 반올림, cm²)",ans:93.53,calc:function(){return r2(3*S3/2*Math.pow(36/6,2));},hint:"함정! 둘레 ÷ 6 이 한 변 a 예요. a = 6.",sol:"a = 6 → (3√3/2)×36 = 54√3 ≈ 93.53"}
  ]
});

/* ---------- 056 정사각뿔의 높이 ---------- */
Lessons.add(56, {
  emoji:"🔺",
  why:"이집트 피라미드를 본뜬 정사각뿔 모형이에요. 밑면 한 변과 옆으로 비스듬한 모서리(옆모서리)는 쟀는데, 꼭대기의 <b>높이</b>는 속이 막혀 잴 수가 없어요.<br>계산으로 알 수 있을까요?",
  formula:"정사각뿔의 높이 h = √(l² − a²/2)  (a: 밑면 한 변, l: 옆모서리)",
  tip:"밑면의 중심에서 꼭짓점까지 거리 = 대각선의 절반 = a/√2. 그다음은 피타고라스!",
  vizCap:"밑면 한 변 a와 높이 h를 바꿔 보세요. 빨간 높이, 밑면 중심~꼭짓점, 옆모서리가 직각삼각형을 이뤄요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240",
      sliders:[{id:"a",label:"밑면 한 변 a",min:2,max:10,val:6,unit:"cm"},{id:"h",label:"높이 h",min:2,max:8,val:4,unit:"cm"}],
      draw:function(v){
        var a=v.a,h=v.h,q=pyr(a,h,13,180,185);
        var g = pyrSvg(q) + line(q.O[0],q.O[1],q.R[0],q.R[1],C.b,2.4) + line(q.P[0],q.P[1],q.O[0],q.O[1],C.e,2.4,"5 4") + line(q.P[0],q.P[1],q.R[0],q.R[1],C.d,2.4);
        g += T(q.O[0]-10,(q.P[1]+q.O[1])/2,"h",{fill:C.e}) + T((q.P[0]+q.R[0])/2+14,(q.P[1]+q.R[1])/2-2,"l",{fill:C.d}) + T((q.O[0]+q.R[0])/2,q.O[1]+16,"a/√2",{fill:C.b,size:11});
        var l=Math.sqrt(h*h+a*a/2);
        var ro="밑면 중심~꼭짓점 = a/√2 → (a/√2)² = a²/2 = "+fmt(a*a/2)+"<br>옆모서리 l = √("+h+"² + "+fmt(a*a/2)+") = "+fmt(l)+" → 거꾸로 h = √(l² − a²/2) = √("+fmt(l*l)+" − "+fmt(a*a/2)+") = <b>"+fmt(Math.sqrt(l*l-a*a/2))+"</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"정사각뿔의 꼭짓점에서 밑면에 수선을 내리면 그 발은 밑면의 어디일까요?",opts:["정사각형의 중심(두 대각선의 교점)","한 변의 중점","한 꼭짓점"],ans:0,why:"정사각뿔은 대칭이라 수선의 발이 밑면의 정중앙이에요."},
    {q:"한 변이 a인 정사각형의 대각선은?",opts:["√2 a","2a","a²"],ans:0,why:"직각이등변삼각형이라 대각선 = √(a²+a²) = √2·a."},
    {q:"밑면의 중심에서 한 꼭짓점까지의 거리는? (대각선의 절반)",opts:["a/√2  (제곱하면 a²/2)","√2 a","a/2"],ans:0,why:"√2a ÷ 2 = a/√2. 제곱하면 a²/2 예요."},
    {q:"높이 h, 밑면 중심~꼭짓점 a/√2, 옆모서리 l 이 직각삼각형을 이루면 h는?",opts:["h = √(l² − a²/2)","h = √(l² + a²/2)","h = l − a/√2"],ans:0,why:"빗변이 옆모서리 l 이니까 h² = l² − (a/√2)² = l² − a²/2."}
  ],
  example:{q:"밑면 한 변이 12cm, 옆모서리가 9cm인 정사각뿔의 높이는? (cm)",steps:["밑면 중심~꼭짓점의 제곱 = a²/2 = 144/2 = 72","옆모서리의 제곱 l² = 81","h² = 81 − 72 = 9","h = 3 → 답: 3cm"],ans:3,calc:function(){return Math.sqrt(9*9-12*12/2);}},
  quiz:[
    {q:"밑면 한 변이 8cm, 옆모서리가 9cm인 정사각뿔의 높이는? (cm)",ans:7,calc:function(){return Math.sqrt(9*9-8*8/2);},hint:"a²/2 = 64/2 = 32.",sol:"81 − 32 = 49 → 7"},
    {q:"밑면 한 변이 16cm, 옆모서리가 12cm인 정사각뿔의 높이는? (cm)",ans:4,calc:function(){return Math.sqrt(12*12-16*16/2);},hint:"a²/2 = 256/2 = 128.",sol:"144 − 128 = 16 → 4"},
    {q:"밑면 한 변이 10cm인 정사각뿔의 옆면(이등변삼각형)의 높이가 13cm일 때, 정사각뿔의 높이는? (cm)",ans:12,calc:function(){return Math.sqrt(13*13-5*5);},hint:"함정! 이번엔 옆모서리가 아니라 '옆면의 높이'예요. 밑면 한 변의 절반(5)과 직각삼각형을 만들어요.",sol:"169 − 25 = 144 → 12"}
  ]
});

/* ---------- 057 정사각뿔의 겉넓이 ---------- */
Lessons.add(57, {
  emoji:"🎁",
  why:"정사각뿔 모양 선물 상자를 포장지로 빈틈없이 싸려고 해요. 포장지는 얼마나 필요할까요?<br>상자를 <b>펼쳐서(전개도)</b> 넓이를 모두 더하면 돼요.",
  formula:"정사각뿔의 겉넓이 = a² + 2 × a × m  (a: 밑면 한 변, m: 옆면의 높이)",
  tip:"밑면 1개(a²) + 합동인 이등변삼각형 4개(각 ½·a·m) = a² + 2am",
  vizCap:"'색칠 수'를 올려 전개도에서 옆면 삼각형 4개를 하나씩 채워 보세요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 300", play:"k", playMs:3500,
      sliders:[{id:"a",label:"밑면 한 변 a",min:2,max:10,val:6,unit:"cm"},{id:"m",label:"옆면의 높이 m",min:6,max:12,val:8,unit:"cm"},{id:"k",label:"색칠 수",min:0,max:4,val:1,unit:"개"}],
      draw:function(v){
        var a=v.a,m=v.m,k=v.k,s=Math.min(14,280/(a+2*m)),cx=180,cy=150,w=a*s,mm=m*s;
        var g = VZ.rect(cx-w/2,cy-w/2,w,w,"rgba(148,163,184,.3)",C.ink,1.4);
        var tri=[
          [[cx-w/2,cy-w/2],[cx+w/2,cy-w/2],[cx,cy-w/2-mm]],
          [[cx+w/2,cy-w/2],[cx+w/2,cy+w/2],[cx+w/2+mm,cy]],
          [[cx+w/2,cy+w/2],[cx-w/2,cy+w/2],[cx,cy+w/2+mm]],
          [[cx-w/2,cy+w/2],[cx-w/2,cy-w/2],[cx-w/2-mm,cy]]
        ],cols=[C.a2,C.b2,C.c2,C.d2],i;
        for(i=0;i<4;i++) g += poly(tri[i],i<k?cols[i]:"rgba(255,255,255,.01)",C.ink,{w:1.4});
        g += T(cx,cy+4,"a² = "+(a*a),{size:11}) + T(cx+6,cy-w/2-mm/2,"m",{fill:C.e,anchor:"start"}) + line(cx,cy-w/2,cx,cy-w/2-mm,C.e,1.6,"4 3");
        var tot=a*a+2*a*m;
        var ro="밑면 a² = "+(a*a)+" / 옆면 1개 = ½×"+a+"×"+m+" = "+fmt(a*m/2)+" → "+k+"개 = "+fmt(a*m/2*k)+"<br>옆면 4개 = 2×"+a+"×"+m+" = "+(2*a*m)+" → 겉넓이 = "+(a*a)+" + "+(2*a*m)+" = <b>"+tot+"cm²</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"정사각뿔의 전개도는 어떤 도형들로 이뤄질까요?",opts:["정사각형 1개 + 이등변삼각형 4개","정사각형 1개 + 정삼각형 4개","정사각형 5개"],ans:0,why:"밑면은 정사각형, 옆면 4개는 합동인 이등변삼각형이에요."},
    {q:"밑면의 넓이는?",opts:["a²","2a","a × m"],ans:0,why:"한 변이 a인 정사각형이니까 a²."},
    {q:"옆면 이등변삼각형 하나(밑변 a, 높이 m)의 넓이는?",opts:["½ × a × m","a × m","½ × a²"],ans:0,why:"삼각형은 밑변 × 높이 ÷ 2. 여기서 높이는 '옆면의 높이' m."},
    {q:"옆면 4개를 더하면 4 × ½am = ?  그리고 겉넓이는?",opts:["2am  →  a² + 2am","4am  →  a² + 4am","am  →  a² + am"],ans:0,why:"4 × ½ = 2 이므로 옆넓이는 2am. 겉넓이 = a² + 2am."}
  ],
  example:{q:"밑면 한 변이 10cm, 옆면의 높이가 13cm인 정사각뿔의 겉넓이는? (cm²)",steps:["밑넓이: 10² = 100","옆면 1개: ½ × 10 × 13 = 65","옆면 4개: 65 × 4 = 260","겉넓이 = 100 + 260 → 답: 360cm²"],ans:360,calc:function(){return 10*10+4*(0.5*10*13);}},
  quiz:[
    {q:"밑면 한 변이 6cm, 옆면의 높이가 5cm인 정사각뿔의 겉넓이는? (cm²)",ans:96,calc:function(){return 6*6+2*6*5;},hint:"a² = 36, 2am = 2×6×5.",sol:"36 + 60 = 96"},
    {q:"밑면 한 변이 8cm, 옆면의 높이가 5cm인 정사각뿔의 겉넓이는? (cm²)",ans:144,calc:function(){return 8*8+2*8*5;},hint:"a² = 64, 2am = 2×8×5 = 80.",sol:"64 + 80 = 144"},
    {q:"밑면 한 변이 16cm, 높이(꼭짓점~밑면 중심)가 15cm인 정사각뿔의 겉넓이는? (cm²)",ans:800,calc:function(){var m=Math.sqrt(15*15+8*8);return 16*16+2*16*m;},hint:"함정! 15는 옆면의 높이가 아니에요. 옆면의 높이 m = √(15² + 8²) 를 먼저 구해요.",sol:"m = 17 → 256 + 2×16×17 = 256 + 544 = 800"}
  ]
});

/* ---------- 058 정사각뿔의 부피 ---------- */
Lessons.add(58, {
  emoji:"🧊",
  why:"같은 밑면, 같은 높이인 네모 상자와 피라미드 모양 통에 모래를 채운다면, 피라미드에는 상자의 몇 분의 몇이 들어갈까요?<br>답은 신기하게도 <b>딱 ⅓</b>이에요.",
  formula:"정사각뿔의 부피 = ⅓ × 밑넓이 × 높이 = ⅓ × a² × h",
  tip:"뿔의 부피 = 같은 밑면·높이인 기둥의 ⅓",
  vizCap:"점선 상자는 같은 밑면·높이의 사각기둥이에요. a와 h를 바꿔도 뿔은 항상 ⅓!",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240",
      sliders:[{id:"a",label:"밑면 한 변 a",min:2,max:8,val:6,unit:"cm"},{id:"h",label:"높이 h",min:2,max:8,val:6,unit:"cm"}],
      draw:function(v){
        var a=v.a,h=v.h,q=pyr(a,h,13,180,190);
        var up=[q.L[0],q.L[1]-h*13],ur=[q.R[0],q.R[1]-h*13],uf=[q.F[0],q.F[1]-h*13],ub=[q.B[0],q.B[1]-h*13];
        var g = poly([up,uf,ur,ub],"none","#94a3b8",{w:1.2,extra:'stroke-dasharray="4 4"'});
        g += line(q.L[0],q.L[1],up[0],up[1],"#94a3b8",1.2,"4 4") + line(q.R[0],q.R[1],ur[0],ur[1],"#94a3b8",1.2,"4 4") + line(q.F[0],q.F[1],uf[0],uf[1],"#94a3b8",1.2,"4 4");
        g += pyrSvg(q) + T(q.F[0]+8,(q.F[1]+q.P[1])/2,"h",{fill:C.e,anchor:"start"});
        var box=a*a*h;
        var ro="같은 밑면·높이의 기둥 = "+a+"² × "+h+" = "+box+"cm³<br>정사각뿔 = ⅓ × "+(a*a)+" × "+h+" = <b>"+fmt(box/3)+"cm³</b> (기둥의 ⅓)";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"한 변이 a인 정육면체의 중심에서 6개의 면으로 나눠 가르면, 합동인 정사각뿔이 몇 개 생길까요?",opts:["6개","4개","8개"],ans:0,why:"면이 6개이니 밑면이 각 면인 뿔이 6개 생겨요. 서로 모양이 같아요."},
    {q:"각 뿔의 밑면은 한 변 a인 정사각형이고, 높이는 정육면체 한 변의 절반이에요. 뿔의 높이는?",opts:["a/2","a","2a"],ans:0,why:"중심에서 면까지의 거리는 한 변 a의 절반."},
    {q:"정육면체의 부피 a³ 를 6개로 똑같이 나누면 뿔 하나의 부피는?",opts:["a³/6","a³/3","a³/2"],ans:0,why:"a³ ÷ 6. 그런데 a³/6 = ⅓ × a² × (a/2) 이에요!"},
    {q:"그래서 정사각뿔의 부피를 일반적으로 쓰면?",opts:["⅓ × 밑넓이 × 높이","½ × 밑넓이 × 높이","밑넓이 × 높이"],ans:0,why:"⅓ × a² × h. 기둥(a²h)의 ⅓ 이라서 ⅓이 붙어요."}
  ],
  example:{q:"밑면 한 변이 12cm, 높이가 5cm인 정사각뿔의 부피는? (cm³)",steps:["밑넓이: 12 × 12 = 144","기둥이라면: 144 × 5 = 720","뿔은 그 ⅓: 720 ÷ 3","답: 240cm³"],ans:240,calc:function(){return 12*12*5/3;}},
  quiz:[
    {q:"밑면 한 변이 6cm, 높이가 4cm인 정사각뿔의 부피는? (cm³)",ans:48,calc:function(){return 6*6*4/3;},hint:"36 × 4 ÷ 3.",sol:"144 ÷ 3 = 48"},
    {q:"밑면 한 변이 10cm, 높이가 9cm인 정사각뿔의 부피는? (cm³)",ans:300,calc:function(){return 10*10*9/3;},hint:"100 × 9 ÷ 3.",sol:"900 ÷ 3 = 300"},
    {q:"밑면 한 변이 8cm, 옆면의 높이가 5cm인 정사각뿔의 부피는? (cm³)",ans:64,calc:function(){var h=Math.sqrt(5*5-4*4);return 8*8*h/3;},hint:"함정! 높이 h 를 먼저: 옆면의 높이 5, 밑면 한 변의 절반 4 로 직각삼각형.",sol:"h = √(25−16) = 3 → 64×3÷3 = 64"}
  ]
});

/* ---------- 059 정사면체의 높이 ---------- */
Lessons.add(59, {
  emoji:"🔻",
  why:"모든 면이 정삼각형인 '정사면체' 모양 텐트가 있어요. 한 변의 길이는 알지만 꼭대기까지의 높이는요?<br>밑면의 <b>중심</b>을 찾으면 피타고라스로 풀려요.",
  formula:"정사면체의 높이 h = (√6/3) × a  (a는 한 모서리)",
  tip:"√6/3 ≈ 0.816 → 높이는 한 변의 약 82%",
  vizCap:"한 모서리 a를 바꿔 보세요. 빨간 점선이 높이예요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240",
      sliders:[{id:"a",label:"한 모서리 a",min:2,max:10,val:6,unit:"cm"}],
      draw:function(v){
        var a=v.a,q=tet(a,14,180,200);
        var g = tetSvg(q) + T(q.G[0]+10,(q.P[1]+q.G[1])/2,"h",{fill:C.e,anchor:"start"});
        var R=a/S3,h=S6/3*a;
        var ro="밑면 중심~꼭짓점 = a/√3 = "+fmt(R)+" → h² = a² − a²/3 = "+fmt(a*a*2/3)+"<br>h = (√6/3)×"+a+" = <b>"+fmt(h)+"cm</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"정사면체의 꼭짓점에서 밑면(정삼각형)에 수선을 내리면, 그 발은 정삼각형의 어디일까요?",opts:["중심(무게중심)","한 변의 중점","한 꼭짓점"],ans:0,why:"세 변이 모두 같아서 꼭짓점은 밑면의 정중앙 위에 있어요."},
    {q:"한 변 a인 정삼각형의 중심에서 꼭짓점까지 거리는? (높이 (√3/2)a 의 ⅔)",opts:["a/√3 = (√3/3)a","(√3/2)a","a/2"],ans:0,why:"중심은 높이를 2 : 1 로 나눠요. (√3/2)a × ⅔ = (√3/3)a."},
    {q:"모서리 a(빗변), 밑면 중심~꼭짓점 a/√3 인 직각삼각형에서 h²은?",opts:["a² − a²/3 = 2a²/3","a² + a²/3 = 4a²/3","a² − a/3"],ans:0,why:"h² = a² − (a/√3)² = 2a²/3."},
    {q:"h = √(2a²/3) = ?",opts:["(√6/3)a","(√3/2)a","(√2/2)a"],ans:0,why:"√(2/3) = √6/3 (분모의 유리화). 약 0.816a 예요."}
  ],
  example:{q:"한 모서리가 3cm인 정사면체의 높이는? (소수 둘째 자리까지 반올림, cm)",steps:["공식: (√6/3) × a","a = 3 이므로 (√6/3) × 3 = √6","√6 ≈ 2.4494897","답: 2.45cm"],ans:2.45,calc:function(){return r2(S6/3*3);}},
  quiz:[
    {q:"한 모서리가 6cm인 정사면체의 높이는? (소수 둘째 자리까지 반올림, cm)",ans:4.9,calc:function(){return r2(S6/3*6);},hint:"(√6/3) × 6 = 2√6.",sol:"2√6 ≈ 4.9"},
    {q:"한 모서리가 9cm인 정사면체의 높이는? (소수 둘째 자리까지 반올림, cm)",ans:7.35,calc:function(){return r2(S6/3*9);},hint:"(√6/3) × 9 = 3√6.",sol:"3√6 ≈ 7.35"},
    {q:"높이가 4√6 cm인 정사면체의 한 모서리는? (cm)",ans:12,calc:function(){return 4*S6/(S6/3);},hint:"거꾸로! h = (√6/3)a → a = h × 3/√6.",sol:"a = 4√6 × 3 ÷ √6 = 12"}
  ]
});

/* ---------- 060 정사면체의 겉넓이 ---------- */
Lessons.add(60, {
  emoji:"🎲",
  why:"정사면체 주사위(D4)를 종이로 만들려면 종이가 얼마나 필요할까요?<br>정사면체는 <b>합동인 정삼각형 4개</b>로 이뤄져 있어요.",
  formula:"정사면체의 겉넓이 = √3 × a²  (a는 한 모서리)",
  tip:"4 × (√3/4)a² = √3a²  (4와 ¼이 만나 사라져요!)",
  vizCap:"'색칠 수'를 올려 전개도의 정삼각형 4개를 채워 보세요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240", play:"k", playMs:3500,
      sliders:[{id:"a",label:"한 모서리 a",min:2,max:10,val:6,unit:"cm"},{id:"k",label:"색칠 수",min:0,max:4,val:1,unit:"개"}],
      draw:function(v){
        var a=v.a,k=v.k,s=Math.min(16,115/a),w=a*s,hh=S3/2*w,x0=180-w,yb=215;
        var A=[x0,yb],B=[x0+w,yb],Cc=[x0+2*w,yb],T1=[x0+w/2,yb-hh],T2=[x0+1.5*w,yb-hh],T3=[x0+w,yb-2*hh];
        var tri=[[A,B,T1],[B,Cc,T2],[T1,T2,B],[T1,T2,T3]],cols=[C.a2,C.b2,C.c2,C.d2],i,g="";
        for(i=0;i<4;i++) g += poly(tri[i],i<k?cols[i]:"rgba(255,255,255,.01)",C.ink,{w:1.5});
        g += T(180,yb+16,"한 모서리 a = "+a,{size:11});
        var one=S3/4*a*a;
        var ro="정삼각형 1개 = (√3/4)×"+(a*a)+" = "+fmt(one)+"cm² → "+k+"개 = "+fmt(one*k)+"cm²<br>4개 전체 = √3 × "+(a*a)+" = <b>"+fmt(S3*a*a)+"cm²</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"정사면체의 면은 몇 개이고 어떤 도형일까요?",opts:["정삼각형 4개","정삼각형 6개","정사각형 4개"],ans:0,why:"정사면체 = 정삼각형 4개로 둘러싸인 입체예요."},
    {q:"한 면(한 변 a인 정삼각형)의 넓이는?",opts:["(√3/4)a²","(√3/2)a²","a²/2"],ans:0,why:"정삼각형의 넓이 공식이에요."},
    {q:"겉넓이 = 4 × (√3/4)a² = ?",opts:["√3 a²","(√3/4)a²","4√3 a²"],ans:0,why:"4와 1/4이 서로 약분돼요. 겉넓이는 √3a²."}
  ],
  example:{q:"한 모서리가 4cm인 정사면체의 겉넓이는? (소수 둘째 자리까지 반올림, cm²)",steps:["공식: √3 × a²","a² = 16 이므로 16√3","√3 ≈ 1.7320508","16 × 1.7320508 ≈ 27.71 → 답: 27.71cm²"],ans:27.71,calc:function(){return r2(S3*16);}},
  quiz:[
    {q:"한 모서리가 2cm인 정사면체의 겉넓이는? (소수 둘째 자리까지 반올림, cm²)",ans:6.93,calc:function(){return r2(S3*4);},hint:"√3 × 4 = 4√3.",sol:"4√3 ≈ 6.93"},
    {q:"한 모서리가 5cm인 정사면체의 겉넓이는? (소수 둘째 자리까지 반올림, cm²)",ans:43.3,calc:function(){return r2(S3*25);},hint:"√3 × 25.",sol:"25√3 ≈ 43.3"},
    {q:"한 면의 넓이가 9√3 cm²인 정사면체의 겉넓이는? (소수 둘째 자리까지 반올림, cm²)",ans:62.35,calc:function(){return r2(4*9*S3);},hint:"함정! 이미 한 면의 넓이를 알아요. 면이 4개이니까 4배만 하면 돼요.",sol:"4 × 9√3 = 36√3 ≈ 62.35"}
  ]
});

/* ---------- 061 정사면체의 부피 ---------- */
Lessons.add(61, {
  emoji:"🏔️",
  why:"정사면체 모양 얼음 조각의 부피를 알고 싶어요. 변의 길이 하나만 알아요.<br>뿔의 부피 공식에 <b>앞에서 구한 밑넓이와 높이</b>를 넣으면 끝!",
  formula:"정사면체의 부피 = (√2/12) × a³  (a는 한 모서리)",
  tip:"⅓ × (√3/4)a² × (√6/3)a = √18/36 · a³ = (√2/12)a³",
  vizCap:"한 모서리 a를 바꿔 보세요. 두 가지 계산이 같은 값이 나와요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240",
      sliders:[{id:"a",label:"한 모서리 a",min:2,max:10,val:6,unit:"cm"}],
      draw:function(v){
        var a=v.a,q=tet(a,14,180,200);
        var g = tetSvg(q) + T(q.G[0]+10,(q.P[1]+q.G[1])/2,"h",{fill:C.e,anchor:"start"});
        var base=S3/4*a*a,h=S6/3*a;
        var ro="밑넓이 (√3/4)a² = "+fmt(base)+", 높이 (√6/3)a = "+fmt(h)+"<br>⅓ × "+fmt(base)+" × "+fmt(h)+" ≈ "+fmt(base*h/3)+" / 공식 (√2/12)×"+(a*a*a)+" = <b>"+fmt(S2/12*a*a*a)+"cm³</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"정사면체도 뿔이에요. 뿔의 부피 공식은?",opts:["⅓ × 밑넓이 × 높이","½ × 밑넓이 × 높이","밑넓이 × 높이"],ans:0,why:"모든 뿔은 같은 밑면·높이인 기둥의 ⅓ 이에요."},
    {q:"밑면(한 변 a인 정삼각형)의 넓이와 정사면체의 높이는?",opts:["(√3/4)a² 와 (√6/3)a","(√3/2)a 와 (√3/2)a","a² 와 a"],ans:0,why:"앞서 배운 정삼각형 넓이와 정사면체 높이를 그대로 써요."},
    {q:"⅓ × (√3/4) × (√6/3) = ?  (√3 × √6 = √18)",opts:["√18/36","√18/12","√9/36"],ans:0,why:"분모는 3×4×3 = 36, 분자는 √3×√6 = √18."},
    {q:"√18 = 3√2 이므로 √18/36 = ?",opts:["√2/12","√2/36","3√2/12"],ans:0,why:"3√2/36 = √2/12. 그래서 부피 = (√2/12)a³."}
  ],
  example:{q:"한 모서리가 3cm인 정사면체의 부피는? (소수 둘째 자리까지 반올림, cm³)",steps:["공식: (√2/12) × a³","a³ = 27 이므로 27√2/12 = 9√2/4","√2 ≈ 1.4142136","27 × 1.4142136 ÷ 12 ≈ 3.18 → 답: 3.18cm³"],ans:3.18,calc:function(){return r2(S2/12*27);}},
  quiz:[
    {q:"한 모서리가 4cm인 정사면체의 부피는? (소수 둘째 자리까지 반올림, cm³)",ans:7.54,calc:function(){return r2(S2/12*64);},hint:"a³ = 64. 64√2/12 = 16√2/3.",sol:"16√2/3 ≈ 7.54"},
    {q:"한 모서리가 12cm인 정사면체의 부피는? (√2 = 1.41421, 소수 둘째 자리까지 반올림, cm³)",ans:203.65,calc:function(){return r2(S2/12*1728);},hint:"a³ = 1728. 1728 ÷ 12 = 144.",sol:"144√2 = 144×1.41421 ≈ 203.65"},
    {q:"부피가 18√2 cm³인 정사면체의 한 모서리는? (cm)",ans:6,calc:function(){return Math.cbrt(18*S2/(S2/12));},hint:"거꾸로! (√2/12)a³ = 18√2 → a³ = 216.",sol:"a³ = 216 → a = 6"}
  ]
});

/* ---------- 062 원뿔의 겉넓이 ---------- */
Lessons.add(62, {
  emoji:"🍦",
  why:"아이스크림 콘(원뿔) 겉면에 초콜릿을 입히려고 해요. 콘을 펼치면 어떤 모양일까요?<br>펼친 모양에서 <b>부채꼴</b>의 넓이를 쉽게 구하는 방법이 있어요.",
  formula:"원뿔의 겉넓이 = πr² + πrl  (r: 밑면 반지름, l: 모선의 길이)",
  tip:"밑면 πr² + 옆면 πrl (옆면 = ½ × 모선 × 밑면 둘레)",
  vizCap:"반지름 r과 모선 l을 바꿔 보세요. 부채꼴의 호가 밑면의 둘레와 같은 길이예요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240",
      sliders:[{id:"r",label:"밑면 반지름 r",min:2,max:6,val:3,unit:"cm"},{id:"l",label:"모선 l",min:7,max:12,val:9,unit:"cm"}],
      draw:function(v){
        var r=v.r,l=v.l,s=9,cx=120,cy=125,R=l*s,th=360*r/l,half=th/2*Math.PI/180;
        var sx=cx+R*Math.cos(-half),sy=cy+R*Math.sin(-half),ex=cx+R*Math.cos(half),ey=cy+R*Math.sin(half);
        var g = VZ.path("M"+cx+" "+cy+" L"+sx+" "+sy+" A"+R+" "+R+" 0 "+(th>180?1:0)+" 1 "+ex+" "+ey+" Z",C.b2,C.b,2);
        g += VZ.circle(300,125,r*s,C.a2,C.a,2) + line(300,125,300+r*s,125,C.e,2) + T(300+r*s/2,118,"r",{fill:C.e}) + line(cx,cy,cx+R,cy,C.e,1.6,"4 3") + T(cx+R/2,cy-6,"l",{fill:C.e});
        g += T(300,125+r*s+18,"밑면 πr²",{size:11}) + T(cx-8,18,"부채꼴의 중심각 = 360°×r/l = "+fmt(th)+"°",{size:11,anchor:"start"});
        var ro="밑면 = 3.14×"+(r*r)+" = "+fmt(3.14*r*r)+" / 옆면 = 3.14×"+r+"×"+l+" = "+fmt(3.14*r*l)+"<br>겉넓이 = <b>"+fmt(3.14*r*r+3.14*r*l)+"cm²</b> (π=3.14)";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"원뿔을 펼친 전개도는 어떤 두 도형일까요?",opts:["원 1개 + 부채꼴 1개","원 2개","원 1개 + 삼각형 1개"],ans:0,why:"밑면은 원, 옆면은 부채꼴로 펼쳐져요."},
    {q:"부채꼴의 호의 길이는 밑면 원의 무엇과 같을까요?",opts:["둘레 2πr","반지름 r","넓이 πr²"],ans:0,why:"옆면의 호가 밑면 둘레를 감싸서 길이가 같아요."},
    {q:"부채꼴(반지름 l, 호의 길이 2πr)의 넓이 = ½ × l × (호의 길이) = ?",opts:["πrl","2πrl","πr²"],ans:0,why:"½ × l × 2πr = πrl. 옆넓이는 πrl."},
    {q:"밑넓이 πr² 와 옆넓이 πrl 을 더한 겉넓이는?",opts:["πr² + πrl","πr² + 2πrl","πrl"],ans:0,why:"겉넓이 = 밑넓이 + 옆넓이 = πr² + πrl = πr(r+l)."}
  ],
  example:{q:"밑면 반지름 4cm, 모선 6cm인 원뿔의 겉넓이는? (π=3.14, cm²)",steps:["밑넓이: π × 4² = 3.14 × 16 = 50.24","옆넓이: π × 4 × 6 = 3.14 × 24 = 75.36","더하기: 50.24 + 75.36","답: 125.6cm²"],ans:125.6,calc:function(){return r2(3.14*16+3.14*24);}},
  quiz:[
    {q:"밑면 반지름 3cm, 모선 5cm인 원뿔의 겉넓이는? (π=3.14, cm²)",ans:75.36,calc:function(){return r2(3.14*3*3+3.14*3*5);},hint:"πr² = 3.14×9, πrl = 3.14×15.",sol:"28.26 + 47.1 = 75.36"},
    {q:"밑면 반지름 5cm, 모선 13cm인 원뿔의 겉넓이는? (π=3.14, cm²)",ans:282.6,calc:function(){return r2(3.14*5*5+3.14*5*13);},hint:"πr(r+l) = 3.14 × 5 × 18.",sol:"78.5 + 204.1 = 282.6"},
    {q:"밑면 반지름 6cm, 높이 8cm인 원뿔의 겉넓이는? (π=3.14, cm²)",ans:301.44,calc:function(){var l=Math.sqrt(6*6+8*8);return r2(3.14*6*6+3.14*6*l);},hint:"함정! 높이 8은 모선이 아니에요. 모선 l = √(6² + 8²) 를 먼저 구해요.",sol:"l = 10 → 113.04 + 188.4 = 301.44"}
  ]
});

/* ---------- 063 직육면체의 대각선 ---------- */
Lessons.add(63, {
  emoji:"📦",
  why:"가로 3, 세로 4, 높이 12인 상자에 막대를 넣으려 해요. 상자 안에서 가장 긴 막대는 모서리에서 반대쪽 구석까지 비스듬히 놓은 막대예요.<br>그 길이는 얼마일까요? 피타고라스를 <b>두 번</b> 쓰면 돼요.",
  formula:"직육면체의 대각선 = √(a² + b² + c²)",
  tip:"직사각형의 대각선 √(a²+b²) 에 높이 c 를 한 번 더 피타고라스!",
  vizCap:"가로·세로·높이를 바꿔 보세요. 초록 선은 밑면의 대각선, 빨간 선은 직육면체의 대각선이에요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240",
      sliders:[{id:"a",label:"가로 a",min:2,max:8,val:3,unit:"cm"},{id:"b",label:"세로 b",min:2,max:8,val:4,unit:"cm"},{id:"c",label:"높이 c",min:2,max:8,val:6,unit:"cm"}],
      draw:function(v){
        var a=v.a,b=v.b,c=v.c,s=18,dx=0.45*b*s,dy=-0.3*b*s,x0=(360-(a*s+dx))/2,y0=215;
        var f0=[x0,y0],f1=[x0+a*s,y0],f2=[x0+a*s,y0-c*s],f3=[x0,y0-c*s];
        var sh=function(p){return [p[0]+dx,p[1]+dy];};
        var b0=sh(f0),b1=sh(f1),b2=sh(f2),b3=sh(f3);
        var g = poly([f3,f2,b2,b3],"rgba(148,163,184,.15)","#94a3b8") + poly([f1,f2,b2,b1],"rgba(59,130,246,.15)","#94a3b8");
        g += line(f0[0],f0[1],b0[0],b0[1],"#94a3b8",1.2,"4 4") + line(b0[0],b0[1],b1[0],b1[1],"#94a3b8",1.2,"4 4") + line(b0[0],b0[1],b3[0],b3[1],"#94a3b8",1.2,"4 4");
        g += poly([f0,f1,f2,f3],"rgba(20,184,166,.15)",C.ink);
        g += line(f0[0],f0[1],b1[0],b1[1],C.a,2.4) + line(f0[0],f0[1],b2[0],b2[1],C.e,2.6);
        g += T((f0[0]+f1[0])/2,y0+16,"a = "+a,{size:11}) + T(f0[0]-8,(f0[1]+f3[1])/2,"c = "+c,{size:11,anchor:"end"}) + T(f1[0]+dx/2+14,f1[1]+dy/2+14,"b = "+b,{size:11});
        var D=Math.sqrt(a*a+b*b+c*c),isInt=Math.abs(D-Math.round(D))<1e-9;
        var ro="밑면 대각선² = "+a+"² + "+b+"² = "+(a*a+b*b)+"<br>대각선² = "+(a*a+b*b)+" + "+c+"² = "+(a*a+b*b+c*c)+" → 대각선 = <b>"+fmt(D)+"</b>"+(isInt?" 🎉 딱 떨어져요!":"");
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"밑면(가로 a, 세로 b) 직사각형의 대각선 d의 제곱은?",opts:["a² + b²","a + b","a² − b²"],ans:0,why:"밑면에서 피타고라스: d² = a² + b²."},
    {q:"직육면체의 대각선은 밑면의 대각선 d, 높이 c, 그리고 자기 자신(D)이 직각삼각형을 이뤄요. D²는?",opts:["d² + c²","d + c","d² − c²"],ans:0,why:"두 번째 피타고라스: D² = d² + c²."},
    {q:"d² = a² + b² 를 대입하면 D² = ?",opts:["a² + b² + c²","(a + b + c)²","a² + b² − c²"],ans:0,why:"D² = (a²+b²) + c² = a²+b²+c²."},
    {q:"그래서 직육면체의 대각선 D는?",opts:["√(a² + b² + c²)","a + b + c","√(a + b + c)"],ans:0,why:"제곱근을 씌우면 D = √(a²+b²+c²). 정육면체는 √3·a 예요."}
  ],
  example:{q:"가로 2, 세로 3, 높이 6인 직육면체의 대각선은?",steps:["밑면 대각선의 제곱: 2² + 3² = 13","높이를 더하면: 13 + 6² = 13 + 36 = 49","D² = 49","D = 7 → 답: 7"],ans:7,calc:function(){return Math.sqrt(2*2+3*3+6*6);}},
  quiz:[
    {q:"가로 3, 세로 4, 높이 12인 직육면체의 대각선은?",ans:13,calc:function(){return Math.sqrt(3*3+4*4+12*12);},hint:"9 + 16 + 144 = ?",sol:"9+16+144 = 169 → 13"},
    {q:"한 모서리가 6cm인 정육면체의 대각선은? (소수 둘째 자리까지 반올림, cm)",ans:10.39,calc:function(){return r2(Math.sqrt(6*6*3));},hint:"세 모서리가 모두 6 → √(36×3) = 6√3.",sol:"√108 = 6√3 ≈ 10.39"},
    {q:"대각선이 9cm이고 가로 4cm, 세로 4cm인 직육면체의 높이는? (cm)",ans:7,calc:function(){return Math.sqrt(9*9-4*4-4*4);},hint:"거꾸로! c² = D² − a² − b².",sol:"81 − 16 − 16 = 49 → 7"}
  ]
});

/* ---------- 064 헤론의 공식 ---------- */
Lessons.add(64, {
  emoji:"📐",
  why:"세 변이 13, 14, 15cm인 삼각형 모양 땅이에요. 높이는 잴 수 없는데 넓이를 알고 싶어요.<br>고대 그리스의 헤론은 <b>세 변만으로</b> 넓이를 구하는 공식을 찾았어요.",
  formula:"S = √( s(s−a)(s−b)(s−c) )   (s = (a+b+c)/2 : 둘레의 절반)",
  tip:"먼저 s(둘레의 절반)! 그다음 s에서 각 변을 뺀 값들을 곱해요.",
  vizCap:"세 변 a, b, c를 바꿔 보세요. 헤론의 공식 값과 ½×밑변×높이 값이 늘 같아요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240",
      sliders:[{id:"a",label:"변 a",min:5,max:9,val:7,unit:"cm"},{id:"b",label:"변 b",min:5,max:9,val:8,unit:"cm"},{id:"c",label:"변 c (밑변)",min:5,max:9,val:9,unit:"cm"}],
      draw:function(v){
        var a=v.a,b=v.b,c=v.c,s=20,xc=(b*b+c*c-a*a)/(2*c),yc=Math.sqrt(Math.max(0,b*b-xc*xc));
        var minx=Math.min(0,xc),maxx=Math.max(c,xc),ox=(360-(maxx-minx)*s)/2-minx*s,yb=218;
        var A=[ox,yb],B=[ox+c*s,yb],Cc=[ox+xc*s,yb-yc*s];
        var g = poly([A,B,Cc],C.a2,C.a) + line(Cc[0],Cc[1],Cc[0],yb,C.e,1.6,"5 4");
        g += T((A[0]+B[0])/2,yb+16,"c = "+c,{size:11}) + T((A[0]+Cc[0])/2-14,(A[1]+Cc[1])/2,"b = "+b,{size:11}) + T((B[0]+Cc[0])/2+14,(B[1]+Cc[1])/2,"a = "+a,{size:11});
        var sp=(a+b+c)/2,prod=sp*(sp-a)*(sp-b)*(sp-c),S=Math.sqrt(prod);
        var ro="s = ("+a+"+"+b+"+"+c+")/2 = "+fmt(sp)+"<br>s(s−a)(s−b)(s−c) = "+fmt(sp)+"×"+fmt(sp-a)+"×"+fmt(sp-b)+"×"+fmt(sp-c)+" = "+fmt(prod)+"<br>S = √"+fmt(prod)+" = <b>"+fmt(S)+"cm²</b> (½×c×높이 = "+fmt(c*yc/2)+")";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"세 변이 3, 4, 5인 삼각형의 s = (a+b+c)/2 는?",opts:["6","12","4"],ans:0,why:"(3+4+5) ÷ 2 = 6. s는 둘레의 절반이에요(둘레 12가 아니에요)."},
    {q:"이때 s−a, s−b, s−c 는 각각 얼마일까요? (a=3, b=4, c=5)",opts:["3, 2, 1","6, 6, 6","9, 10, 11"],ans:0,why:"6−3 = 3, 6−4 = 2, 6−5 = 1."},
    {q:"s(s−a)(s−b)(s−c) = 6 × 3 × 2 × 1 = 36. 그 제곱근 √36 은 직각삼각형 3-4-5의 넓이 ½×3×4 와?",opts:["같다 (6)","다르다","2배다"],ans:0,why:"둘 다 6! 헤론의 공식이 진짜 넓이를 줘요."},
    {q:"그러면 세 변을 알 때 넓이 S는?",opts:["√( s(s−a)(s−b)(s−c) )","s × (s−a) × (s−b) × (s−c)","½ × a × b × c"],ans:0,why:"s를 먼저 구하고 √( s(s−a)(s−b)(s−c) ) 를 계산하면 어떤 삼각형이든 넓이가 나와요."}
  ],
  example:{q:"세 변이 3, 4, 5인 삼각형의 넓이는?",steps:["s = (3+4+5)/2 = 6","s−a = 3, s−b = 2, s−c = 1","6 × 3 × 2 × 1 = 36","S = √36 → 답: 6"],ans:6,calc:function(){var s=(3+4+5)/2;return Math.sqrt(s*(s-3)*(s-4)*(s-5));}},
  quiz:[
    {q:"세 변이 13cm, 14cm, 15cm인 삼각형의 넓이는? (cm²)",ans:84,calc:function(){var s=(13+14+15)/2;return Math.sqrt(s*(s-13)*(s-14)*(s-15));},hint:"s = 21. 21 × 8 × 7 × 6 = ?",sol:"21×8×7×6 = 7056 → √7056 = 84"},
    {q:"세 변이 7cm, 15cm, 20cm인 삼각형의 넓이는? (cm²)",ans:42,calc:function(){var s=(7+15+20)/2;return Math.sqrt(s*(s-7)*(s-15)*(s-20));},hint:"s = 21. 21 × 14 × 6 × 1 = ?",sol:"21×14×6×1 = 1764 → √1764 = 42"},
    {q:"세 변이 9cm, 10cm, 17cm인 삼각형의 넓이는? (cm²)",ans:36,calc:function(){var s=(9+10+17)/2;return Math.sqrt(s*(s-9)*(s-10)*(s-17));},hint:"함정! s는 둘레(36)가 아니라 그 절반이에요. s = 18.",sol:"s = 18 → 18×9×8×1 = 1296 → √1296 = 36"}
  ]
});

})();
