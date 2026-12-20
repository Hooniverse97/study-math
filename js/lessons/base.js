/* 견본 레슨 5개 (002, 017, 032, 039, 043). 새 레슨은 이 형식을 그대로 따릅니다.
 *
 * Lessons.add(번호, {
 *   emoji, why(HTML: 생활 속 질문 2~3문장), formula(HTML: 공식 한 줄), tip(선택: 외우기 팁 한 줄),
 *   vizCap(시각화 안내 문장), viz(el){ VZ.make(el, {...}); },
 *   derive: [{q, opts:[2~4개], ans:정답 인덱스, why:정답 설명}]  // 3~4단계. 화면에서 선택지는 무작위로 섞입니다.
 *   example: {q, steps:[3~5단계 문자열], ans:숫자(선택), calc:()=>숫자(선택)},
 *   quiz: [{q, ans:숫자, calc:()=>정답을 처음부터 계산하는 식, hint, sol}]  // 정확히 3문제
 * });
 * - quiz.calc 는 검증 하네스가 ans 와 대조합니다. 소수는 소수 둘째 자리까지 떨어지는 문제만 내세요.
 * - 단위·반올림 규칙(π=3.14 등)은 문제 문장에 반드시 적습니다.
 */
(function(){
var C = VZ.C, T = VZ.T, poly = VZ.poly, line = VZ.line, fmt = VZ.fmt;

/* ---------- 002 삼각형의 넓이 ---------- */
Lessons.add(2, {
  emoji:"🍕",
  why:"피자 한 조각처럼 생긴 삼각형 땅이 있어요. 잔디를 깔려면 넓이를 알아야 해요.<br>자로 잰 건 <b>밑변</b>과 <b>높이</b>뿐인데, 넓이를 어떻게 알아낼 수 있을까요?",
  formula:"삼각형의 넓이 = 밑변 × 높이 ÷ 2",
  tip:"삼각형 두 개 = 평행사변형 한 개. 그래서 절반(÷2)!",
  vizCap:"'붙이기'를 오른쪽 끝까지 밀거나 ▶ 버튼을 눌러 보세요. 똑같은 삼각형이 돌아와 붙어요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 220", play:"t", playMs:3000,
      sliders:[{id:"b",label:"밑변 b",min:2,max:10,val:6,unit:"cm"},{id:"h",label:"높이 h",min:2,max:8,val:4,unit:"cm"},{id:"t",label:"붙이기",min:0,max:100,val:0,unit:"%"}],
      draw:function(v){
        var b=v.b,h=v.h,t=v.t,s=20,x0=30,yb=190,a=b*0.35;
        var A=[x0,yb],Cc=[x0+b*s,yb],P=[x0+a*s,yb-h*s],M=[(P[0]+Cc[0])/2,(P[1]+Cc[1])/2];
        var g = poly([A,Cc,P],C.b2,C.b,{extra:'transform="rotate('+(t*1.8)+' '+M[0]+' '+M[1]+')"'});
        g += poly([A,Cc,P],C.a2,C.a);
        g += line(P[0],P[1],P[0],yb,C.e,2,"5 4") + T(P[0]+14,(P[1]+yb)/2,"h",{fill:C.e}) + T((A[0]+Cc[0])/2,yb+18,"밑변 b");
        var ro = t>=99
          ? "🎉 삼각형 2개가 <b>평행사변형</b>이 됐어요! 평행사변형 = "+b+"×"+h+" = <b>"+(b*h)+"</b> → 삼각형은 그 <b>절반 = "+(b*h/2)+"cm²</b>"
          : "삼각형 넓이 = "+b+"×"+h+"÷2 = <b>"+(b*h/2)+"cm²</b><br>👉 '붙이기'를 오른쪽 끝까지 밀어 보세요.";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"똑같은 삼각형 2개를 돌려서 붙이면 어떤 도형이 될까요?",opts:["평행사변형","원","오각형"],ans:0,why:"한 변의 가운데를 중심으로 180° 돌려 붙이면 평행사변형이에요."},
    {q:"평행사변형의 넓이는?",opts:["밑변 × 높이","밑변 + 높이","밑변 × 높이 ÷ 2"],ans:0,why:"평행사변형은 직사각형처럼 '밑변 × 높이'예요."},
    {q:"삼각형은 그 평행사변형의 몇 분의 몇일까요?",opts:["2분의 1","3분의 1","4분의 1"],ans:0,why:"삼각형 2개가 평행사변형이니까 삼각형 1개는 절반! 그래서 ÷ 2 가 붙어요."}
  ],
  example:{q:"밑변 8cm, 높이 5cm인 삼각형의 넓이는? (cm²)",steps:["밑변 × 높이를 먼저 곱해요: 8 × 5 = 40","삼각형은 절반이니까 2로 나눠요: 40 ÷ 2 = 20","답: 20cm²  (넓이 단위는 cm²!)"],ans:20,calc:function(){return 8*5/2;}},
  quiz:[
    {q:"밑변 10cm, 높이 6cm인 삼각형의 넓이는? (cm²)",ans:30,calc:function(){return 10*6/2;},hint:"10 × 6 을 먼저 하고 2로 나눠요.",sol:"10×6÷2 = 30"},
    {q:"밑변 7cm, 높이 8cm인 삼각형의 넓이는? (cm²)",ans:28,calc:function(){return 7*8/2;},hint:"7 × 8 = 56, 그다음은?",sol:"7×8÷2 = 28"},
    {q:"넓이가 24cm², 밑변이 8cm인 삼각형의 높이는? (cm)",ans:6,calc:function(){return 24*2/8;},hint:"거꾸로! 24 × 2 = 48 이 '밑변 × 높이'예요. 48 ÷ 8 은?",sol:"24×2÷8 = 6"}
  ]
});

/* ---------- 017 원의 넓이 ---------- */
Lessons.add(17, {
  emoji:"🥧",
  why:"반지름이 5cm인 피자의 넓이가 궁금해요. 원은 둥글어서 '가로 × 세로'를 쓸 수 없어 보이는데…<br>원을 <b>잘게 잘라 다시 붙이면</b> 어떨까요?",
  formula:"원의 넓이 = π × r × r = πr²",
  tip:"원을 잘라 펴면 가로 πr, 세로 r 직사각형!",
  vizCap:"조각 수 슬라이더를 오른쪽으로 밀어 조각을 점점 늘려 보세요.",
  viz:function(el){
    var ns=[4,6,8,12,16,24,32,64];
    VZ.make(el, {vb:"0 0 360 200",
      sliders:[{id:"i",label:"조각 수",min:0,max:7,val:0,show:function(i){return ns[i]+"개";}},{id:"r",label:"반지름 r",min:1,max:10,val:5,unit:"cm"}],
      draw:function(v){
        var n=ns[v.i],r=v.r,th=2*Math.PI/n,R=48,d=R*Math.sin(th/2),hh=R*Math.cos(th/2),Y=150,total=(n+1)*d,sx=(360-total)/2+d,g="";
        for(var k=0;k<n;k++){
          var cx=sx+k*d,up=k%2===0,col=up?C.a:C.b;
          g += up
            ? '<path d="M'+cx+' '+Y+' L'+(cx-d)+' '+(Y-hh)+' A'+R+' '+R+' 0 0 1 '+(cx+d)+' '+(Y-hh)+' Z" fill="'+col+'" stroke="#fff" stroke-width="1"/>'
            : '<path d="M'+cx+' '+(Y-hh)+' L'+(cx-d)+' '+Y+' A'+R+' '+R+' 0 0 0 '+(cx+d)+' '+Y+' Z" fill="'+col+'" stroke="#fff" stroke-width="1"/>';
        }
        if(n>=16){ var w=Math.PI*R; g += '<rect x="'+((360-w)/2)+'" y="'+(Y-R)+'" width="'+w+'" height="'+R+'" fill="none" stroke="#1e293b" stroke-dasharray="5 4"/>'+T(180,Y+22,"가로 ≈ πr (원둘레의 절반)")+T((360-w)/2-8,Y-R/2,"r",{anchor:"end"}); }
        g += T(180,22,"원을 "+n+"조각으로 잘라 번갈아 붙이기");
        var ro=(n>=16?"거의 직사각형! ":"조각을 더 늘려 보세요. ")+"가로 πr ≈ "+fmt(3.14*r)+"cm, 세로 r = "+r+"cm<br>넓이 = πr × r = πr² = 3.14×"+(r*r)+" = <b>"+fmt(3.14*r*r)+"cm²</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"원을 아주 잘게 잘라 위아래로 번갈아 붙이면 어떤 도형에 가까워질까요?",opts:["직사각형","삼각형","별 모양"],ans:0,why:"조각이 많아질수록 울퉁불퉁한 가장자리가 반듯해져서 직사각형이 돼요."},
    {q:"그 직사각형의 가로는 원둘레(2πr)의 몇 분의 몇일까요?",opts:["절반 → πr","전부 → 2πr","4분의 1 → πr/2"],ans:0,why:"위쪽 조각과 아래쪽 조각이 원둘레를 반반 나눠 가져요. 가로 = 2πr ÷ 2 = πr."},
    {q:"직사각형의 세로는 원의 무엇과 같을까요?",opts:["반지름 r","지름 2r","원둘레"],ans:0,why:"조각의 길이가 곧 반지름이니까 세로 = r."},
    {q:"그러면 넓이 = 가로 × 세로 = πr × r = ?",opts:["πr²","2πr","πr"],ans:0,why:"r이 두 번 곱해져서 πr²! 이게 원의 넓이 공식이에요."}
  ],
  example:{q:"반지름 5cm인 원의 넓이는? (π = 3.14, cm²)",steps:["공식: πr² = 3.14 × r × r","r = 5 이므로 r × r = 25","3.14 × 25 = 78.5","답: 78.5cm²"],ans:78.5,calc:function(){return 3.14*5*5;}},
  quiz:[
    {q:"반지름 10cm인 원의 넓이는? (π=3.14, cm²)",ans:314,calc:function(){return 3.14*10*10;},hint:"10 × 10 = 100 에 3.14를 곱해요.",sol:"3.14×100 = 314"},
    {q:"반지름 4cm인 원의 넓이는? (π=3.14, cm²)",ans:50.24,calc:function(){return 3.14*4*4;},hint:"4 × 4 = 16, 3.14 × 16 은?",sol:"3.14×16 = 50.24"},
    {q:"지름이 12cm인 원의 넓이는? (π=3.14, cm²)",ans:113.04,calc:function(){return 3.14*(12/2)*(12/2);},hint:"함정! 지름의 절반이 반지름이에요. r = 6.",sol:"r=6 → 3.14×36 = 113.04"}
  ]
});

/* ---------- 032 피타고라스의 정리 ---------- */
Lessons.add(32, {
  emoji:"🪜",
  why:"길이 10m 사다리를 벽에 기대 놓았어요. 벽에서 6m 떨어졌다면 사다리는 얼마나 높이 닿을까요?<br>줄자 없이 <b>계산만으로</b> 알 수 있어요!",
  formula:"직각삼각형에서 a² + b² = c² (c는 빗변)",
  tip:"파랑 정사각형 + 초록 정사각형 = 빨강 정사각형",
  vizCap:"각 변 위에 정사각형을 세웠어요. 파랑과 초록 넓이를 더하면 빨강과 같아요. a, b를 바꿔 보세요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 300",
      sliders:[{id:"a",label:"변 a",min:2,max:9,val:3},{id:"b",label:"변 b",min:2,max:9,val:4}],
      draw:function(v){
        var a=v.a,b=v.b,c=Math.hypot(a,b),minx=-b,maxx=a+b,miny=-a,maxy=a+b,W=maxx-minx,H=maxy-miny;
        var s=Math.min(330/W,270/H),ox=(360-W*s)/2,oy=(300-H*s)/2;
        var X=function(x){return ox+(x-minx)*s;},Y=function(y){return oy+(maxy-y)*s;},P=function(p){return p.map(function(q){return [X(q[0]),Y(q[1])];});};
        var g = poly(P([[0,0],[a,0],[a,-a],[0,-a]]),C.c2,C.c) + poly(P([[0,0],[0,b],[-b,b],[-b,0]]),C.a2,C.a) + poly(P([[a,0],[0,b],[b,a+b],[a+b,a]]),C.e2,C.e) + poly(P([[0,0],[a,0],[0,b]]),"#fde68a",C.ink);
        g += T(X(a/2),Y(-a/2),"a²="+(a*a)) + T(X(-b/2),Y(b/2),"b²="+(b*b)) + T(X((a+b)/2),Y((a+b)/2),"c²="+(a*a+b*b));
        var isInt=Math.abs(c-Math.round(c))<1e-9;
        var ro=a+"² + "+b+"² = "+(a*a)+" + "+(b*b)+" = <b>"+(a*a+b*b)+"</b> = c² → c = √"+(a*a+b*b)+(isInt?" = ":" ≈ ")+"<b>"+fmt(c)+"</b>"+(isInt?"<br>🎉 c가 딱 떨어지는 자연수! (피타고라스 수)":"<br>파랑+초록 넓이 = 빨강 넓이. 어떤 a, b로 바꿔도 항상 성립해요.");
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"직각삼각형에서 '빗변'은 어느 변일까요?",opts:["직각의 맞은편, 가장 긴 변","직각 옆의 짧은 변","아무 변이나"],ans:0,why:"빗변 c는 직각 반대쪽에 있는 가장 긴 변이에요."},
    {q:"한 변의 길이가 a인 정사각형의 넓이는?",opts:["a²","2a","a+a"],ans:0,why:"가로 × 세로 = a × a = a²."},
    {q:"그림에서 파랑(a²) + 초록(b²) 넓이는 빨강(c²) 넓이와 어떨까요?",opts:["정확히 같다","빨강이 더 크다","초록이 더 크다"],ans:0,why:"그래서 a² + b² = c². 이것이 피타고라스의 정리예요!"}
  ],
  example:{q:"직각을 낀 두 변이 3, 4일 때 빗변 c는?",steps:["공식: a² + b² = c²","3² + 4² = 9 + 16 = 25","c² = 25 이므로 c = 5 (5×5=25)","답: 5"],ans:5,calc:function(){return Math.sqrt(3*3+4*4);}},
  quiz:[
    {q:"직각을 낀 두 변이 6, 8이면 빗변은?",ans:10,calc:function(){return Math.sqrt(6*6+8*8);},hint:"36 + 64 = c². 몇 × 몇 = 100 일까요?",sol:"36+64=100 → c=10"},
    {q:"빗변이 13, 한 변이 5이면 나머지 한 변은?",ans:12,calc:function(){return Math.sqrt(13*13-5*5);},hint:"c² - a² = b². 169 - 25 는?",sol:"169-25=144 → 12"},
    {q:"길이 10m 사다리의 아래가 벽에서 6m 떨어져 있어요. 벽에 닿는 높이는? (m)",ans:8,calc:function(){return Math.sqrt(10*10-6*6);},hint:"사다리가 빗변(10), 땅 거리가 한 변(6)이에요.",sol:"100-36=64 → 8m"}
  ]
});

/* ---------- 039 이차다항식의 인수분해 ---------- */
Lessons.add(39, {
  emoji:"🧱",
  why:"x² + 5x + 6 같은 식을 '곱셈 꼴'로 바꾸는 걸 <b>인수분해</b>라고 해요.<br>어렵게 들리지만, <b>타일을 직사각형으로 맞추는 퍼즐</b>이에요!",
  formula:"x² + (p+q)x + pq = (x+p)(x+q)",
  tip:"합이 p+q, 곱이 pq인 두 수를 찾으면 끝!",
  vizCap:"파랑 x² 한 장, 초록 x 막대, 주황 1칸. 슬라이더를 움직이면 타일 수가 바뀌어요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 280",
      sliders:[{id:"p",label:"가로 +p",min:1,max:5,val:3},{id:"q",label:"세로 +q",min:1,max:5,val:2}],
      draw:function(v){
        var p=v.p,q=v.q,u=20,X=100,W=X+p*u,H=X+q*u,ox=(360-W)/2+10,oy=(280-H)/2+12,i,j;
        var g=VZ.rect(ox,oy,X,X,"#93c5fd")+T(ox+X/2,oy+X/2+5,"x²",{size:20});
        for(i=0;i<p;i++) g+=VZ.rect(ox+X+i*u,oy,u,X,"#86efac")+T(ox+X+i*u+u/2,oy+X/2+4,"x",{size:12});
        for(j=0;j<q;j++) g+=VZ.rect(ox,oy+X+j*u,X,u,"#86efac")+T(ox+X/2,oy+X+j*u+u/2+4,"x",{size:12});
        for(i=0;i<p;i++) for(j=0;j<q;j++) g+=VZ.rect(ox+X+i*u,oy+X+j*u,u,u,"#fdba74");
        g+=T(ox+W/2,oy-4,"가로: x + "+p)+T(ox-8,oy+H/2,"세로: x + "+q,{anchor:"middle",rot:-90});
        var ro="타일: 파랑 x² <b>1개</b>, 초록 x <b>"+(p+q)+"개</b>("+p+"+"+q+"), 주황 1 <b>"+(p*q)+"개</b>("+p+"×"+q+")<br>x² + "+(p+q)+"x + "+(p*q)+" = <b>(x+"+p+")(x+"+q+")</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"가로 x+3, 세로 x+2인 직사각형. 파랑 x² 타일은 몇 장일까요?",opts:["1장","2장","3장"],ans:0,why:"x 곱하기 x 가 한 번 나와서 x²는 1장이에요."},
    {q:"같은 직사각형에서 초록 x 막대는 몇 개일까요? (가로 쪽 3개 + 세로 쪽 2개)",opts:["5개","6개","1개"],ans:0,why:"3 + 2 = 5개. 그래서 x 앞의 수는 p + q 예요."},
    {q:"주황 1칸은 몇 개일까요? (3 × 2)",opts:["6개","5개","1개"],ans:0,why:"3 × 2 = 6칸. 상수항은 p × q 예요."},
    {q:"x² + 5x + 6 을 인수분해하려면 합이 5, 곱이 6인 두 수가 필요해요. 어떤 두 수일까요?",opts:["2와 3","1과 6","2와 4"],ans:0,why:"2+3=5, 2×3=6. 그래서 x² + 5x + 6 = (x+2)(x+3)!"}
  ],
  example:{q:"x² + 6x + 8 = (x+2)(x+□) 에서 □는?",steps:["곱이 8인 두 수: (1,8) (2,4)","그중 합이 6인 것은 2와 4","그래서 (x+2)(x+4) 이고 □ = 4","검산: (x+2)(x+4) = x²+4x+2x+8 = x²+6x+8 ✓"],ans:4,calc:function(){return 8/2;}},
  quiz:[
    {q:"x² + 8x + 15 = (x+3)(x+□)  □는?",ans:5,calc:function(){return 15/3;},hint:"3 × □ = 15 이어야 해요.",sol:"3×5=15, 3+5=8 ✓"},
    {q:"x² + 7x + 12 = (x+3)(x+□)  □는?",ans:4,calc:function(){return 12/3;},hint:"곱이 12, 합이 7. 3과 어떤 수일까요?",sol:"3×4=12, 3+4=7 ✓"},
    {q:"x² + 11x + 30 = (x+5)(x+□)  □는?",ans:6,calc:function(){return 30/5;},hint:"5 × □ = 30, 5 + □ = 11.",sol:"5×6=30, 5+6=11 ✓"}
  ]
});

/* ---------- 043 삼각비 ---------- */
Lessons.add(43, {
  emoji:"⛰️",
  why:"산 경사가 30°라고 해요. 100m 올라가면 높이는 얼마나 달라질까요?<br>삼각형이 크든 작든 <b>각도가 같으면 변의 비율도 같다</b>는 걸 이용해요.",
  formula:"sin A = 높이 ÷ 빗변 · cos A = 밑변 ÷ 빗변 · tan A = 높이 ÷ 밑변",
  tip:"S는 세로(높이)/빗변, C는 가로(밑변)/빗변, T는 높이/밑변",
  vizCap:"각도(A)와 빗변 길이를 바꿔 보세요. 비의 값이 언제 변하고 언제 안 변하는지 관찰해요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 230", play:"th", playMs:4000,
      sliders:[{id:"th",label:"각도 A",min:5,max:85,val:35,unit:"°"},{id:"L",label:"빗변 길이",min:5,max:15,val:10,unit:"cm"}],
      draw:function(v){
        var th=v.th,L=v.L,rad=th*Math.PI/180,s=13,adj=L*Math.cos(rad),opp=L*Math.sin(rad),A=[40,205],B=[40+adj*s,205],Cc=[40+adj*s,205-opp*s];
        var g=poly([A,B,Cc],C.a2,C.a)+VZ.path("M"+(B[0]-12)+" "+B[1]+" v-12 h12","none",C.ink,1.5)+VZ.path("M"+(A[0]+30)+" "+A[1]+" A30 30 0 0 0 "+(A[0]+30*Math.cos(rad))+" "+(A[1]-30*Math.sin(rad)),"none",C.e,2);
        g+=T(A[0]+42,A[1]-6,"A",{fill:C.e})+T((A[0]+Cc[0])/2-10,(A[1]+Cc[1])/2-8,"빗변",{fill:"#b45309"})+T(B[0]+22,(B[1]+Cc[1])/2,"높이",{fill:C.c})+T((A[0]+B[0])/2,B[1]+16,"밑변",{fill:"#15803d"});
        var ro="높이 "+fmt(opp)+"cm, 밑변 "+fmt(adj)+"cm<br>sin A = 높이/빗변 = <b>"+(opp/L).toFixed(3)+"</b> · cos A = 밑변/빗변 = <b>"+(adj/L).toFixed(3)+"</b> · tan A = 높이/밑변 = <b>"+(opp/adj).toFixed(3)+"</b><br>👉 '빗변 길이'만 바꿔 보세요. 삼각형이 커져도 비는 그대로!";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"각 A를 기준으로 '높이'는 어느 변일까요?",opts:["각 A의 맞은편 변","각 A에 붙어 있는 짧은 변","가장 긴 변"],ans:0,why:"높이는 각 A와 마주 보는 변이에요. (붙어 있는 변은 밑변)"},
    {q:"각도가 같고 크기만 다른 직각삼각형들은 서로 어떤 관계일까요?",opts:["닮음","합동","관계없음"],ans:0,why:"모양이 같고 크기만 다르니 닮음! 닮음이면 대응하는 변의 비가 같아요."},
    {q:"그래서 '높이 ÷ 빗변'은 삼각형이 커져도?",opts:["그대로","커진다","작아진다"],ans:0,why:"각도가 정하면 비도 정해져요. 이 비에 이름을 붙인 게 sin(사인)이에요."},
    {q:"밑변 ÷ 빗변 은 무엇이라고 부를까요?",opts:["cos (코사인)","sin (사인)","tan (탄젠트)"],ans:0,why:"높이÷빗변=sin, 밑변÷빗변=cos, 높이÷밑변=tan."}
  ],
  example:{q:"밑변 4, 높이 3, 빗변 5인 직각삼각형에서 sin A의 값은? (소수)",steps:["sin A = 높이/빗변","= 3/5","= 0.6","(참고) cos A = 4/5 = 0.8, tan A = 3/4 = 0.75"],ans:0.6,calc:function(){return 3/5;}},
  quiz:[
    {q:"높이 6, 빗변 10일 때 sin A의 값은? (소수)",ans:0.6,calc:function(){return 6/10;},hint:"sin = 높이 ÷ 빗변 = 6 ÷ 10",sol:"6/10 = 0.6"},
    {q:"밑변 8, 빗변 10일 때 cos A의 값은? (소수)",ans:0.8,calc:function(){return 8/10;},hint:"cos = 밑변 ÷ 빗변 = 8 ÷ 10",sol:"8/10 = 0.8"},
    {q:"높이 12, 밑변 5일 때 tan A의 값은? (소수)",ans:2.4,calc:function(){return 12/5;},hint:"tan = 높이 ÷ 밑변 = 12 ÷ 5",sol:"12/5 = 2.4"}
  ]
});
})();
