/* 집필 E (w5) — 공식 65~82 */
(function(){
var C = VZ.C, T = VZ.T, poly = VZ.poly, line = VZ.line, fmt = VZ.fmt, circle = VZ.circle;
function dot(P, x, y, col, r){ return circle(P.X(x), P.Y(y), r||4.5, col, "#fff", 1.4); }
function sg(v){ return v<0 ? "−"+(-v) : ""+v; }
function pn(v){ return v<0 ? "("+sg(v)+")" : ""+v; }
// 직선 ax+by+c=0 을 사각형 [x0,x1]x[y0,y1] 로 자른 두 끝점
function clipLine(a,b,c,x0,x1,y0,y1){
  var pts = [], y, x;
  if(b!==0){ [x0,x1].forEach(function(X){ y = -(a*X+c)/b; if(y>=y0-1e-9&&y<=y1+1e-9) pts.push([X,y]); }); }
  if(a!==0){ [y0,y1].forEach(function(Y){ x = -(b*Y+c)/a; if(x>=x0-1e-9&&x<=x1+1e-9) pts.push([x,Y]); }); }
  return pts.length>=2 ? [pts[0],pts[pts.length-1]] : null;
}
function binom(n,k){ var r=1,i; for(i=1;i<=k;i++) r = r*(n-k+i)/i; return Math.round(r); }

/* ---------- 065 세 수의 합의 곱셈공식 ---------- */
Lessons.add(65, {
  emoji:"🧱",
  why:"가로·세로가 모두 (a+b+c)인 정사각형 타일 바닥을 깔려고 해요. 타일을 a, b, c 크기로 나눠 붙이면 <b>조각이 몇 종류</b>나 나올까요?<br>이 조각들의 넓이를 더하면 (a+b+c)² 이 전개돼요.",
  formula:"(a+b+c)² = a²+b²+c² + 2ab + 2bc + 2ca",
  tip:"제곱 3개 + 곱 3개를 각각 2번! 정사각형 3조각 + 직사각형 6조각(쌍둥이 3쌍)",
  vizCap:"a, b, c 를 바꿔 보세요. 큰 정사각형이 9조각으로 나뉘고, 직사각형 조각은 항상 쌍둥이로 나와요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 260",
      sliders:[{id:"a",label:"a",min:1,max:5,val:2},{id:"b",label:"b",min:1,max:5,val:1},{id:"c",label:"c",min:1,max:5,val:3}],
      draw:function(v){
        var w=[v.a,v.b,v.c], S=v.a+v.b+v.c, u=220/S, ox=70, oy=20, L=["a","b","c"], g="", i, j, x, y;
        var fills=[[C.a2,C.d2,C.e2],[C.d2,C.b2,"rgba(100,116,139,.3)"],[C.e2,"rgba(100,116,139,.3)",C.c2]];
        y=oy;
        for(i=0;i<3;i++){
          x=ox;
          for(j=0;j<3;j++){
            g += VZ.rect(x,y,w[j]*u,w[i]*u,fills[i][j],"#fff",1.6);
            var lab = i===j ? L[i]+"²" : (Math.min(i,j)===0&&Math.max(i,j)===2 ? "ca" : L[Math.min(i,j)]+L[Math.max(i,j)]);
            g += T(x+w[j]*u/2, y+w[i]*u/2+4, lab, {size: Math.min(w[i],w[j])*u>=24?14:9});
            x += w[j]*u;
          }
          y += w[i]*u;
        }
        x=ox; for(j=0;j<3;j++){ g += T(x+w[j]*u/2, oy-6, L[j]+"="+w[j],{size:11}); x+=w[j]*u; }
        g += T(ox+110, oy+228, "한 변 a+b+c = "+S,{size:12});
        var sq = v.a*v.a+v.b*v.b+v.c*v.c, cr = 2*(v.a*v.b+v.b*v.c+v.c*v.a);
        var ro = "(a+b+c)² = "+S+"² = <b>"+(S*S)+"</b><br>a²+b²+c² = "+sq+" , 2ab+2bc+2ca = "+cr+"<br>"+sq+" + "+cr+" = <b>"+(sq+cr)+"</b> ✔ 똑같아요!";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"한 변이 a+b+c인 큰 정사각형을 가로·세로 모두 a, b, c 길이로 나누면 조각은 몇 개일까요?",opts:["9개","6개","3개"],ans:0,why:"가로 3칸 × 세로 3칸 = 9조각이에요."},
    {q:"9조각 중 정사각형 모양은 a², b², c² 세 개예요. 나머지 6개 직사각형은 ab, bc, ca 가 각각 몇 개씩일까요?",opts:["각각 2개씩(쌍둥이)","각각 1개씩","ab 만 6개"],ans:0,why:"대각선 반대편에 같은 크기의 조각이 하나씩 더 있어요. 그래서 ab 가 2개, bc 가 2개, ca 가 2개!"},
    {q:"9조각의 넓이를 모두 더하면 (a+b+c)² 은 어떻게 전개될까요?",opts:["a²+b²+c²+2ab+2bc+2ca","a²+b²+c²+ab+bc+ca","a²+b²+c²"],ans:0,why:"정사각형 3개(a²+b²+c²)에 쌍둥이 직사각형(2ab+2bc+2ca)을 더해요."},
    {q:"c = 0 이라고 하면 이 공식은 어떤 식이 될까요?",opts:["(a+b)² = a²+2ab+b²","(a+b)² = a²+b²","(a+b)² = a²+ab+b²"],ans:0,why:"c 가 0 이면 c 가 들어간 항이 모두 사라져서 우리가 아는 (a+b)² 공식이 돼요."}
  ],
  example:{q:"a+b+c = 6 이고 a²+b²+c² = 14 일 때, ab+bc+ca 의 값은?",steps:["(a+b+c)² = a²+b²+c² + 2(ab+bc+ca) 를 써요.","좌변: 6² = 36, 우변의 a²+b²+c² 는 14","36 = 14 + 2(ab+bc+ca) → 2(ab+bc+ca) = 22","답: ab+bc+ca = 11"],ans:11,calc:function(){return (6*6-14)/2;}},
  quiz:[
    {q:"a=3, b=4, c=5 일 때, (a+b+c)² 전개식에서 교차항 2ab+2bc+2ca 의 값은?",ans:94,calc:function(){var a=3,b=4,c=5;return 2*a*b+2*b*c+2*c*a;},hint:"ab=12, bc=20, ca=15 를 먼저 구하고 더한 뒤 2배!",sol:"2(12+20+15) = 94"},
    {q:"a+b+c = 9 이고 a²+b²+c² = 29 일 때, ab+bc+ca 의 값은?",ans:26,calc:function(){return (9*9-29)/2;},hint:"81 = 29 + 2(ab+bc+ca)",sol:"(81−29)÷2 = 26"},
    {q:"a+b+c = 10 이고 ab+bc+ca = 31 일 때, a²+b²+c² 의 값은?",ans:38,calc:function(){return 10*10-2*31;},hint:"함정! 교차항은 2배가 붙어 있어서 2×31 을 빼야 해요.",sol:"100−2×31 = 38"}
  ]
});

/* ---------- 066 세제곱 곱셈공식 ---------- */
Lessons.add(66, {
  emoji:"🧊",
  why:"한 모서리가 (a+b)인 큰 정육면체 두부를 칼로 한 번씩 썰어 8조각으로 나누면, 조각의 부피를 더한 값이 곧 (a+b)³ 이에요.<br>조각은 모두 어떤 모양일까요?",
  formula:"(a+b)³ = a³+3a²b+3ab²+b³ ,  (a−b)³ = a³−3a²b+3ab²−b³<br>(a+b)(a²−ab+b²) = a³+b³ ,  (a−b)(a²+ab+b²) = a³−b³",
  tip:"계수는 1·3·3·1. 빼기(−)는 b 에 −를 붙여 → 부호가 +−+− 로 번갈아요.",
  vizCap:"a, b 를 바꿔 보세요. 정육면체의 겉면에 보이는 조각 색깔로 a³, a²b, ab², b³ 을 구분해요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 260",
      sliders:[{id:"a",label:"a",min:1,max:5,val:3},{id:"b",label:"b",min:1,max:5,val:2}],
      draw:function(v){
        var a=v.a,b=v.b,Tt=a+b,s=230/(1.45*Tt),ox=65,oy=237;
        var P=function(x,y,z){ return [ox+s*(x+0.45*y), oy-s*(z+0.35*y)]; };
        var seg=[[0,a],[a,Tt]], fl=[C.a2,C.b2,C.c2,C.e2], st=[C.a,C.b,C.c,C.e], g="", i, j, k;
        for(i=0;i<2;i++) for(j=0;j<2;j++){
          k=i+j; g += poly([P(seg[i][0],0,seg[j][0]),P(seg[i][1],0,seg[j][0]),P(seg[i][1],0,seg[j][1]),P(seg[i][0],0,seg[j][1])],fl[k],"#fff",{w:1.6});
          k=i+j+1; g += poly([P(seg[i][0],seg[j][0],Tt),P(seg[i][1],seg[j][0],Tt),P(seg[i][1],seg[j][1],Tt),P(seg[i][0],seg[j][1],Tt)],fl[k],"#fff",{w:1.6});
          g += poly([P(Tt,seg[i][0],seg[j][0]),P(Tt,seg[i][1],seg[j][0]),P(Tt,seg[i][1],seg[j][1]),P(Tt,seg[i][0],seg[j][1])],fl[k],"#fff",{w:1.6});
        }
        g += poly([P(0,0,0),P(Tt,0,0),P(Tt,0,Tt),P(0,0,Tt)],"none",C.ink,{w:1.6})+poly([P(0,0,Tt),P(Tt,0,Tt),P(Tt,Tt,Tt),P(0,Tt,Tt)],"none",C.ink,{w:1.6})+poly([P(Tt,0,0),P(Tt,Tt,0),P(Tt,Tt,Tt),P(Tt,0,Tt)],"none",C.ink,{w:1.6});
        var p3=a*a*a, p2=3*a*a*b, p1=3*a*b*b, p0=b*b*b;
        var ro = "<span style='color:#0f766e'>■ a³ = "+p3+"</span> · <span style='color:#b45309'>■ 3a²b = "+p2+"</span> · <span style='color:#1d4ed8'>■ 3ab² = "+p1+"</span> · <span style='color:#b91c1c'>■ b³ = "+p0+"</span><br>합 = "+(p3+p2+p1+p0)+" = ("+a+"+"+b+")³ = <b>"+Math.pow(Tt,3)+"</b> ✔";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"한 모서리가 a+b 인 정육면체를 가로·세로·높이 모두 a, b 로 나누면 조각은 몇 개일까요?",opts:["8개","6개","4개"],ans:0,why:"2 × 2 × 2 = 8조각이에요."},
    {q:"8조각 중 a×a×b 모양(a²b)은 몇 개일까요? (힌트: b 가 들어가는 방향을 고르는 방법은 가로·세로·높이 3가지)",opts:["3개","1개","6개"],ans:0,why:"b 가 되는 방향을 하나 고르는 방법이 3가지라서 a²b 는 3개예요. 같은 이유로 ab² 도 3개!"},
    {q:"a³ 1개, a²b 3개, ab² 3개, b³ 1개를 모두 더하면?",opts:["a³+3a²b+3ab²+b³","a³+a²b+ab²+b³","a³+b³"],ans:0,why:"계수 1, 3, 3, 1 이 그대로 곱셈공식이 돼요."},
    {q:"위 공식에서 b 대신 −b 를 넣으면 (a−b)³ 은?",opts:["a³−3a²b+3ab²−b³","a³−3a²b−3ab²−b³","a³−b³"],ans:0,why:"b 가 홀수 번 곱해진 항(b, b³)만 −가 붙어요. 그래서 + − + − 순서!"}
  ],
  example:{q:"a+b = 4, ab = 3 일 때 a³+b³ 의 값은? (힌트: a³+b³ = (a+b)³ − 3ab(a+b))",steps:["(a+b)³ = a³+3a²b+3ab²+b³ = a³+b³ + 3ab(a+b)","그래서 a³+b³ = (a+b)³ − 3ab(a+b)","(a+b)³ = 64, 3ab(a+b) = 3×3×4 = 36","답: 64 − 36 = 28 (a=1, b=3 으로 확인: 1+27 = 28 ✔)"],ans:28,calc:function(){var s=4,p=3;return s*s*s-3*p*s;}},
  quiz:[
    {q:"a=2, b=1 일 때, (a+b)³ 전개식의 3a²b 항의 값은?",ans:12,calc:function(){var a=2,b=1;return 3*a*a*b;},hint:"a² = 4, 3×4×1 은?",sol:"3×4×1 = 12"},
    {q:"a+b = 5, ab = 6 일 때, a³+b³ 의 값은?",ans:35,calc:function(){var s=5,p=6;return s*s*s-3*p*s;},hint:"a³+b³ = (a+b)³ − 3ab(a+b)",sol:"125 − 3×6×5 = 125 − 90 = 35"},
    {q:"a−b = 2, ab = 15 일 때, a³−b³ 의 값은? (힌트: (a−b)³ = a³−b³ − 3ab(a−b))",ans:98,calc:function(){var d=2,p=15;return d*d*d+3*p*d;},hint:"함정! 부호가 반대예요: a³−b³ = (a−b)³ + 3ab(a−b).",sol:"8 + 3×15×2 = 8 + 90 = 98"}
  ]
});

/* ---------- 067 네제곱 공식 ---------- */
Lessons.add(67, {
  emoji:"🔺",
  why:"(a+b)⁴ 을 일일이 곱해서 전개하려면 팔이 아파요. 그런데 <b>숫자 삼각형</b> 하나만 있으면 계수를 한 번에 알 수 있어요!<br>파스칼의 삼각형이 비밀 열쇠예요.",
  formula:"(a+b)⁴ = a⁴ + 4a³b + 6a²b² + 4ab³ + b⁴",
  tip:"계수는 1·4·6·4·1 (파스칼 삼각형의 다섯째 줄). a 는 4→0제곱, b 는 0→4제곱!",
  vizCap:"n 을 바꾸면 그 줄이 강조돼요. 윗줄의 이웃한 두 수를 더하면 아랫줄 수가 나와요. a, b 값을 넣어 전개가 맞는지도 확인해 보세요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 260",
      sliders:[{id:"n",label:"n제곱",min:1,max:6,val:4},{id:"a",label:"a",min:1,max:4,val:1},{id:"b",label:"b",min:1,max:4,val:2}],
      draw:function(v){
        var n=v.n,g="",r,k,x,y,val;
        for(r=0;r<=6;r++){
          y=28+r*34;
          g += T(22,y+4,"n="+r,{size:10,fill:"#64748b",anchor:"start",weight:500});
          for(k=0;k<=r;k++){
            x=190+(k-r/2)*46; val=binom(r,k);
            g += circle(x,y,14, r===n?C.a2:"#f8fafc", r===n?C.a:"#cbd5e1", r===n?2:1.2)+T(x,y+4,val,{size:12,fill:r===n?C.ink:"#64748b"});
          }
        }
        var terms=[],sum=0,t;
        function pw(s,e){ return e===0?"":(e===1?s:s+"<sup>"+e+"</sup>"); }
        for(k=0;k<=n;k++){
          var co=binom(n,k); t=co*Math.pow(v.a,n-k)*Math.pow(v.b,k); sum+=t;
          terms.push((co===1?"":co)+pw("a",n-k)+pw("b",k));
        }
        var ro = "(a+b)<sup>"+n+"</sup> = "+terms.join(" + ")+"<br>a="+v.a+", b="+v.b+" → 전개식의 합 = "+sum+" , ("+(v.a+v.b)+")<sup>"+n+"</sup> = <b>"+Math.pow(v.a+v.b,n)+"</b> ✔";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"(a+b)³ 의 계수는 1, 3, 3, 1 이에요. 파스칼 삼각형은 이웃한 두 수를 더해 아랫줄을 만들어요. 그 다음 줄은?",opts:["1 4 6 4 1","1 4 4 4 1","1 6 6 6 1"],ans:0,why:"1, 1+3=4, 3+3=6, 3+1=4, 1 → 1 4 6 4 1"},
    {q:"(a+b)⁴ 의 첫 항은 a⁴ 예요. 그 다음 항에서 a 와 b 의 지수는 어떻게 변할까요?",opts:["a 는 하나 줄고 b 는 하나 늘어요 (a³b)","a 와 b 모두 줄어요","a 는 그대로, b 만 늘어요"],ans:0,why:"a 의 지수는 4→3→2→1→0, b 의 지수는 0→1→2→3→4 로 바뀌어요."},
    {q:"각 항에서 a 의 지수와 b 의 지수를 더하면 항상 얼마일까요?",opts:["4","2","항마다 달라요"],ans:0,why:"a³b 는 3+1, a²b² 은 2+2 … 항상 4예요. (n제곱이면 n)"},
    {q:"이제 계수와 지수를 합치면 (a+b)⁴ 은?",opts:["a⁴+4a³b+6a²b²+4ab³+b⁴","a⁴+4a³b+4a²b²+4ab³+b⁴","a⁴+6a³b+4a²b²+6ab³+b⁴"],ans:0,why:"계수 1 4 6 4 1 에 지수 규칙을 입히면 끝!"}
  ],
  example:{q:"(a+b)⁴ 에 a=1, b=2 를 넣은 전개식 1+8+24+32+16 의 합, 즉 (1+2)⁴ 의 값은?",steps:["항별로 계산해요: a⁴=1, 4a³b = 4×1×2 = 8","6a²b² = 6×1×4 = 24, 4ab³ = 4×1×8 = 32, b⁴ = 16","모두 더하면 1+8+24+32+16 = 81","3⁴ = 81 과 같아요. 답: 81"],ans:81,calc:function(){var a=1,b=2;return Math.pow(a,4)+4*a*a*a*b+6*a*a*b*b+4*a*b*b*b+Math.pow(b,4);}},
  quiz:[
    {q:"(a+b)⁴ 을 전개했을 때, a²b² 항의 계수는?",ans:6,calc:function(){return binom(4,2);},hint:"파스칼 삼각형 1 4 6 4 1 의 한가운데!",sol:"가운데 계수 = 6"},
    {q:"(a+b)⁴ 을 전개했을 때, 모든 항의 계수를 다 더한 값은?",ans:16,calc:function(){var s=0,k;for(k=0;k<=4;k++)s+=binom(4,k);return s;},hint:"1+4+6+4+1 을 더해요. (a=b=1 을 넣은 것과 같아요: 2⁴)",sol:"1+4+6+4+1 = 16"},
    {q:"(2x+1)⁴ 을 전개했을 때, x² 항의 계수는?",ans:24,calc:function(){return binom(4,2)*2*2;},hint:"함정! a=2x 이니까 a²b² 에서 (2x)² = 4x² 이 나와요. 계수 6 에 4 를 곱해요.",sol:"6×(2x)²×1² = 6×4 = 24"}
  ]
});

/* ---------- 068 세제곱식 인수분해 공식 ---------- */
Lessons.add(68, {
  emoji:"🔨",
  why:"a³+b³ 이나 a³−b³ 처럼 세제곱 두 개가 붙어 있는 식은 어떻게 쪼갤 수 있을까요?<br>곱셈공식을 <b>거꾸로</b> 읽으면 두 덩어리의 곱이 돼요. 아래에서는 그 곱을 직사각형 넓이로 볼 거예요.",
  formula:"a³+b³ = (a+b)(a²−ab+b²)<br>a³−b³ = (a−b)(a²+ab+b²)",
  tip:"앞 괄호는 부호 그대로, 뒤 괄호의 가운데 항은 반대 부호, 마지막 b²은 늘 +",
  vizCap:"a, b 와 부호를 바꿔 보세요. 가로 × 세로 직사각형의 넓이가 a³±b³ 과 같아요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 250",
      sliders:[{id:"a",label:"a",min:4,max:9,val:5},{id:"b",label:"b",min:1,max:3,val:2},{id:"s",label:"부호",min:0,max:1,val:0,show:function(x){return x===0?"a³−b³":"a³+b³";}}],
      draw:function(v){
        var a=v.a,b=v.b,minus=v.s===0,w=minus?a-b:a+b,hh=minus?a*a+a*b+b*b:a*a-a*b+b*b,total=minus?a*a*a-b*b*b:a*a*a+b*b*b;
        var sx=22,sy=1.3,x0=50,y0=34,g="";
        if(minus){
          g += VZ.rect(x0,y0,w*sx,a*a*sy,C.a2,C.a,1.6)+VZ.rect(x0,y0+a*a*sy,w*sx,a*b*sy,C.b2,C.b,1.6)+VZ.rect(x0,y0+(a*a+a*b)*sy,w*sx,b*b*sy,C.c2,C.c,1.6);
          g += T(x0+w*sx/2,y0+a*a*sy/2+4,"a² = "+(a*a))+T(x0+w*sx/2,y0+(a*a+a*b/2)*sy+4,"ab = "+(a*b),{size:11})+T(x0+w*sx/2,y0+(a*a+a*b+b*b/2)*sy+4,"b² = "+(b*b),{size:11});
        } else {
          g += VZ.rect(x0,y0,w*sx,(a*a-a*b)*sy,C.a2,C.a,1.6)+VZ.rect(x0,y0+(a*a-a*b)*sy,w*sx,b*b*sy,C.c2,C.c,1.6);
          g += T(x0+w*sx/2,y0+(a*a-a*b)*sy/2+4,"a²−ab = "+(a*a-a*b))+T(x0+w*sx/2,y0+(a*a-a*b+b*b/2)*sy+4,"b² = "+(b*b),{size:11});
        }
        g += line(x0,y0-8,x0+w*sx,y0-8,C.e,2)+T(x0+w*sx/2,y0-13,minus?"가로 a−b = "+w:"가로 a+b = "+w,{size:12,fill:C.e});
        g += T(x0+w*sx/2,y0+hh*sy+20,"세로 "+(minus?"a²+ab+b²":"a²−ab+b²")+" = "+hh,{size:12,fill:C.d});
        var ro = (minus?"a³−b³ = "+a+"³−"+b+"³ = "+(a*a*a)+"−"+(b*b*b):"a³+b³ = "+a+"³+"+b+"³ = "+(a*a*a)+"+"+(b*b*b))+" = <b>"+total+"</b><br>("+(minus?"a−b":"a+b")+")("+(minus?"a²+ab+b²":"a²−ab+b²")+") = "+w+" × "+hh+" = <b>"+(w*hh)+"</b> ✔";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"(a−b)(a²+ab+b²) 를 분배하면 a³+a²b+ab² − a²b − ab² − b³ 이 돼요. 가운데 항들은 어떻게 될까요?",opts:["서로 지워져서 a³−b³ 만 남아요","모두 더해져서 커져요","a²b 만 남아요"],ans:0,why:"+a²b 와 −a²b, +ab² 와 −ab² 가 짝으로 사라져요."},
    {q:"그러면 a³−b³ 을 인수분해하면?",opts:["(a−b)(a²+ab+b²)","(a−b)(a²−ab+b²)","(a−b)³"],ans:0,why:"곱셈을 거꾸로 읽은 거예요."},
    {q:"이 식에서 b 자리에 −b 를 넣으면 a³−(−b)³ = a³+b³ 이 돼요. 이때 (a−(−b))(a²+a(−b)+b²) 은?",opts:["(a+b)(a²−ab+b²)","(a+b)(a²+ab+b²)","(a−b)(a²−ab+b²)"],ans:0,why:"a−(−b) = a+b, a·(−b) = −ab 로 바뀌어요."},
    {q:"합(+)의 인수분해 a³+b³ = (a+b)(a²−ab+b²) 에서, 두 번째 괄호의 가운데 항 부호는?",opts:["−ab (앞 괄호와 반대)","+ab (앞 괄호와 같음)","항이 없어요"],ans:0,why:"앞은 부호 그대로, 가운데는 반대 부호! 이렇게 기억하면 헷갈리지 않아요."}
  ],
  example:{q:"x=3 일 때, x³−8 = (x−2)(x²+2x+4) 의 값은?",steps:["8 = 2³ 이니까 a = x, b = 2 로 보면 돼요.","공식: a³−b³ = (a−b)(a²+ab+b²)","x=3 을 넣으면 (3−2) × (9+6+4) = 1 × 19","답: 19 (3³−8 = 27−8 = 19 로도 확인 ✔)"],ans:19,calc:function(){var x=3;return (x-2)*(x*x+2*x+4);}},
  quiz:[
    {q:"(a−b)(a²+ab+b²) 에서 a=4, b=1 일 때의 값은?",ans:63,calc:function(){var a=4,b=1;return (a-b)*(a*a+a*b+b*b);},hint:"괄호 두 개를 따로 계산해서 곱해요. (4−1)과 (16+4+1)",sol:"3 × 21 = 63"},
    {q:"a³+b³ = (a+b)(a²−ab+b²) 를 이용해 10³+5³ 을 계산하면?",ans:1125,calc:function(){var a=10,b=5;return (a+b)*(a*a-a*b+b*b);},hint:"(10+5) 와 (100−50+25) 를 곱해요.",sol:"15 × 75 = 1125"},
    {q:"a³+b³ = 35, a+b = 5 일 때, a²−ab+b² 의 값은?",ans:7,calc:function(){return 35/5;},hint:"a³+b³ = (a+b)(a²−ab+b²) 이니까 나눗셈으로 구해요.",sol:"35 ÷ 5 = 7"}
  ]
});

/* ---------- 069 두 점 사이의 거리 공식 ---------- */
Lessons.add(69, {
  emoji:"📍",
  why:"좌표평면 위에 두 친구의 집이 점으로 찍혀 있어요. 자를 대지 않고 <b>두 집 사이의 직선거리</b>를 알 수 있을까요?<br>가로·세로로 얼마나 떨어졌는지 알면 피타고라스로 풀려요!",
  formula:"A(x₁, y₁), B(x₂, y₂) 이면<br>AB = √{ (x₂−x₁)² + (y₂−y₁)² }",
  tip:"가로 차이² + 세로 차이² 에 루트. 피타고라스 그 자체!",
  vizCap:"B 점의 위치를 움직여 보세요. A(1, 1) 에서 가로·세로로 간 길이가 직각삼각형의 두 변이 돼요.",
  viz:function(el){
    var P = VZ.plane({x:[-5,7], y:[-3,7], w:360, h:260});
    VZ.make(el, {vb:"0 0 360 260",
      sliders:[{id:"x",label:"B의 x좌표",min:-4,max:6,val:5},{id:"y",label:"B의 y좌표",min:-2,max:6,val:5}],
      draw:function(v){
        var ax=1,ay=1,bx=v.x,by=v.y,dx=bx-ax,dy=by-ay,d=Math.sqrt(dx*dx+dy*dy),g=P.axes();
        g += poly([[P.X(ax),P.Y(ay)],[P.X(bx),P.Y(ay)],[P.X(bx),P.Y(by)]],C.a2,"none",{w:0});
        g += line(P.X(ax),P.Y(ay),P.X(bx),P.Y(ay),C.c,2.4,"6 4")+line(P.X(bx),P.Y(ay),P.X(bx),P.Y(by),C.b,2.4,"6 4")+line(P.X(ax),P.Y(ay),P.X(bx),P.Y(by),C.e,3);
        g += T((P.X(ax)+P.X(bx))/2,P.Y(ay)+(dy>=0?16:-8),"가로 "+Math.abs(dx),{size:11,fill:C.c})+T(P.X(bx)+(dx>=0?8:-8),(P.Y(ay)+P.Y(by))/2+4,"세로 "+Math.abs(dy),{size:11,fill:C.b,anchor:dx>=0?"start":"end"});
        g += dot(P,ax,ay,C.a)+dot(P,bx,by,C.e)+T(P.X(ax)-12,P.Y(ay)+16,"A(1, 1)",{size:11})+T(P.X(bx),P.Y(by)-10,"B("+bx+", "+by+")",{size:11});
        var ro = "AB² = "+pn(dx)+"² + "+pn(dy)+"² = "+(dx*dx)+" + "+(dy*dy)+" = "+(dx*dx+dy*dy)+"<br>AB = √"+(dx*dx+dy*dy)+" ≈ <b>"+fmt(d)+"</b>";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"A(x₁, y₁) 에서 B(x₂, y₂) 까지 가로(좌우)로 떨어진 길이는?",opts:["|x₂ − x₁|","x₁ + x₂","|y₂ − y₁|"],ans:0,why:"x좌표끼리의 차이가 좌우 거리, y좌표끼리의 차이가 상하 거리예요."},
    {q:"가로 길이와 세로 길이를 두 변으로 하는 직각삼각형을 그리면 AB 는 어느 변일까요?",opts:["빗변","밑변","높이"],ans:0,why:"AB 는 직각의 맞은편에 있는 가장 긴 변, 즉 빗변이에요."},
    {q:"피타고라스의 정리를 쓰면 AB² 은?",opts:["(x₂−x₁)² + (y₂−y₁)²","(x₂−x₁) + (y₂−y₁)","(x₂−x₁)² × (y₂−y₁)²"],ans:0,why:"직각을 낀 두 변의 제곱의 합이 빗변의 제곱이에요."},
    {q:"양변에 루트를 씌우면 거리 AB 는? (제곱하면 부호가 사라지니 x₁−x₂ 로 써도 같아요)",opts:["√{(x₂−x₁)² + (y₂−y₁)²}","(x₂−x₁)² + (y₂−y₁)²","√(x₂−x₁) + √(y₂−y₁)"],ans:0,why:"루트는 전체에 씌워야 해요! 각각에 씌우면 틀려요."}
  ],
  example:{q:"원점 O(0, 0) 에서 점 B(5, 12) 까지의 거리는?",steps:["가로 차이 = 5 − 0 = 5, 세로 차이 = 12 − 0 = 12","제곱의 합: 5² + 12² = 25 + 144 = 169","루트를 씌워요: √169 = 13","답: 13"],ans:13,calc:function(){return Math.sqrt(5*5+12*12);}},
  quiz:[
    {q:"두 점 A(1, 2) 와 B(4, 6) 사이의 거리는?",ans:5,calc:function(){return Math.sqrt(Math.pow(4-1,2)+Math.pow(6-2,2));},hint:"가로 차이 3, 세로 차이 4 → 3-4-5!",sol:"√(9+16) = √25 = 5"},
    {q:"두 점 A(−2, 3) 와 B(4, −5) 사이의 거리는?",ans:10,calc:function(){return Math.sqrt(Math.pow(4-(-2),2)+Math.pow(-5-3,2));},hint:"음수 조심! 4−(−2) = 6, (−5)−3 = −8 (제곱하면 64).",sol:"√(36+64) = √100 = 10"},
    {q:"A(2, 1), B(a, 5) 이고 AB = 5, a > 2 일 때, a 의 값은?",ans:5,calc:function(){var dy=5-1,D=5;return 2+Math.sqrt(D*D-dy*dy);},hint:"세로 차이는 4. (a−2)² + 4² = 25 에서 (a−2)² = 9, a > 2 이니까 a−2 = 3.",sol:"(a−2)²=25−16=9 → a−2=3 → a=5"}
  ]
});

/* ---------- 070 내분점 공식 ---------- */
Lessons.add(70, {
  emoji:"🍰",
  why:"A 마을에서 B 마을까지 길을 <b>m : n</b> 비율이 되는 곳에 쉼터(P)를 짓고 싶어요. 쉼터의 좌표는 어떻게 구할까요?<br>길을 (m+n)칸으로 나눠서 A 에서 m칸 가면 돼요.",
  formula:"점 P 가 선분 AB 를 m : n 으로 내분 (AP : PB = m : n)<br>P ( (mx₂+nx₁)/(m+n) , (my₂+ny₁)/(m+n) )",
  tip:"엇갈려 곱하기! x₂ 에는 m(AP 쪽 비), x₁ 에는 n(PB 쪽 비)",
  vizCap:"m, n 을 바꿔 보세요. 선분 AB 를 (m+n) 칸으로 나눈 눈금 중, A 에서 m 번째 눈금이 P 예요. (A(−3,−2), B(5,4))",
  viz:function(el){
    var P = VZ.plane({x:[-5,7], y:[-4,6], w:360, h:260});
    VZ.make(el, {vb:"0 0 360 260",
      sliders:[{id:"m",label:"m (A쪽)",min:1,max:5,val:1},{id:"n",label:"n (B쪽)",min:1,max:5,val:2}],
      draw:function(v){
        var x1=-3,y1=-2,x2=5,y2=4,m=v.m,n=v.n,k,g=P.axes();
        g += line(P.X(x1),P.Y(y1),P.X(x2),P.Y(y2),C.ink,3);
        for(k=1;k<m+n;k++){ g += circle(P.X(x1+(x2-x1)*k/(m+n)),P.Y(y1+(y2-y1)*k/(m+n)),3,"#fff",C.ink,1.4); }
        var px=(m*x2+n*x1)/(m+n), py=(m*y2+n*y1)/(m+n);
        g += dot(P,x1,y1,C.a,5)+dot(P,x2,y2,C.c,5)+dot(P,px,py,C.e,6.5);
        g += T(P.X(x1)-4,P.Y(y1)+18,"A(−3, −2)",{size:11})+T(P.X(x2),P.Y(y2)-10,"B(5, 4)",{size:11})+T(P.X(px)-10,P.Y(py)-12,"P",{size:14,fill:C.e});
        var ro = "AP : PB = "+m+" : "+n+"  (전체 "+(m+n)+"칸 중 A에서 "+m+"칸)<br>x = ("+m+"×5 + "+n+"×(−3))/"+(m+n)+" = <b>"+fmt(px)+"</b> , y = ("+m+"×4 + "+n+"×(−2))/"+(m+n)+" = <b>"+fmt(py)+"</b>";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"선분 AB 를 m : n 으로 내분하는 점 P. AB 를 (m+n)칸으로 똑같이 나누면, P 는 A 에서 몇 칸 떨어져 있을까요?",opts:["m칸","n칸","m+n칸"],ans:0,why:"AP : PB = m : n 이니까 AP 는 m칸, PB 는 n칸이에요."},
    {q:"그러면 P 는 A 에서 B 로 가는 길 전체의 몇 분의 몇 지점일까요?",opts:["m/(m+n)","n/(m+n)","m/n"],ans:0,why:"전체 (m+n)칸 중에서 m칸 간 곳이에요."},
    {q:"x좌표는 x₁ 에서 시작해 (x₂−x₁) 만큼의 m/(m+n) 을 가요. x = x₁ + m(x₂−x₁)/(m+n) 을 정리하면?",opts:["(mx₂ + nx₁)/(m+n)","(mx₁ + nx₂)/(m+n)","(x₁+x₂)/(m+n)"],ans:0,why:"x₁(m+n) + m(x₂−x₁) = nx₁ + mx₂ 라서 분자가 mx₂+nx₁ 이 돼요."},
    {q:"m = n = 1 이면 이 공식은 무엇이 될까요?",opts:["중점 ((x₁+x₂)/2, (y₁+y₂)/2)","점 B 자체","점 A 자체"],ans:0,why:"1 : 1 로 나누면 정확히 가운데! 평균을 낸 중점 공식이에요."}
  ],
  example:{q:"A(−2, 3), B(6, 7) 일 때 선분 AB 를 1 : 3 으로 내분하는 점 P 의 (x좌표 + y좌표) 는?",steps:["m = 1, n = 3 이에요. (AP : PB = 1 : 3)","x = (1×6 + 3×(−2))/(1+3) = 0/4 = 0","y = (1×7 + 3×3)/(1+3) = 16/4 = 4","P(0, 4) → x좌표 + y좌표 = 4"],ans:4,calc:function(){var m=1,n=3;return (m*6+n*(-2))/(m+n)+(m*7+n*3)/(m+n);}},
  quiz:[
    {q:"A(2, 1), B(8, 10) 일 때 선분 AB 를 1 : 2 로 내분하는 점 P 의 x좌표는?",ans:4,calc:function(){var m=1,n=2;return (m*8+n*2)/(m+n);},hint:"m=1 은 B 쪽(x₂=8), n=2 는 A 쪽(x₁=2) 에 곱해요.",sol:"(1×8 + 2×2)/3 = 12/3 = 4"},
    {q:"A(−3, 4), B(7, −6) 일 때 선분 AB 를 3 : 2 로 내분하는 점 P 의 y좌표는?",ans:-2,calc:function(){var m=3,n=2;return (m*(-6)+n*4)/(m+n);},hint:"y = (3×y₂ + 2×y₁)/5 에 y₁=4, y₂=−6 을 넣어요.",sol:"(3×(−6) + 2×4)/5 = (−18+8)/5 = -2"},
    {q:"A(−4, 1), B(6, 11) 일 때 점 P 가 선분 AB 를 AP : PB = 2 : 3 으로 내분해요. P 의 y좌표는?",ans:5,calc:function(){var m=2,n=3;return (m*11+n*1)/(m+n);},hint:"함정! AP : PB = 2 : 3 이니까 m=2 (B쪽 좌표에 곱), n=3 (A쪽 좌표에 곱)이에요.",sol:"(2×11 + 3×1)/5 = 25/5 = 5"}
  ]
});

/* ---------- 071 외분점 공식 ---------- */
Lessons.add(71, {
  emoji:"🔭",
  why:"내분은 선분 <b>안쪽</b>을 나누지만, 외분은 선분의 <b>연장선(바깥)</b>에서 비율을 맞추는 점이에요.<br>AP : PB = m : n 인데 P 가 선분 밖에 있다면 좌표는 어떻게 될까요?",
  formula:"점 P 가 선분 AB 를 m : n 으로 외분 (AP : PB = m : n, m ≠ n)<br>P ( (mx₂−nx₁)/(m−n) , (my₂−ny₁)/(m−n) )",
  tip:"내분 공식에서 n 의 부호만 −로 바꾸면 외분! (m>n 이면 B 바깥, m<n 이면 A 바깥)",
  vizCap:"m, n 을 바꿔 보세요. m>n 이면 P 가 B 쪽 바깥, m<n 이면 A 쪽 바깥에 생겨요. m=n 이면? (A(−2,−1), B(0,1))",
  viz:function(el){
    var P = VZ.plane({x:[-7,5], y:[-6,6], w:360, h:300});
    VZ.make(el, {vb:"0 0 360 300",
      sliders:[{id:"m",label:"m",min:1,max:3,val:2},{id:"n",label:"n",min:1,max:3,val:1}],
      draw:function(v){
        var x1=-2,y1=-1,x2=0,y2=1,m=v.m,n=v.n,g=P.axes();
        // 직선 AB: y = x + 1  (A(−2,−1), B(0,1))
        g += line(P.X(-5),P.Y(-4),P.X(5),P.Y(6),"#cbd5e1",2,"6 4");
        g += line(P.X(x1),P.Y(y1),P.X(x2),P.Y(y2),C.ink,3.5);
        g += dot(P,x1,y1,C.a,5)+dot(P,x2,y2,C.c,5)+T(P.X(x1)-8,P.Y(y1)+18,"A(−2, −1)",{size:11})+T(P.X(x2)+30,P.Y(y2)+14,"B(0, 1)",{size:11});
        var ro;
        if(m===n){
          ro = "m = n 이면 분모 m−n = 0 이라서 <b>외분점이 없어요</b>. (평행한 두 직선처럼 영영 만나지 않아요) 👉 m 과 n 을 다르게!";
        } else {
          var px=(m*x2-n*x1)/(m-n), py=(m*y2-n*y1)/(m-n);
          g += line(P.X(m>n?x2:x1),P.Y(m>n?y2:y1),P.X(px),P.Y(py),C.e,3)+dot(P,px,py,C.e,6.5)+T(P.X(px)+10,P.Y(py)-8,"P",{size:14,fill:C.e,anchor:"start"});
          ro = "AP : PB = "+m+" : "+n+" → P 는 "+(m>n?"B":"A")+" 쪽 바깥<br>x = ("+m+"×0 − "+n+"×(−2))/("+m+"−"+n+") = <b>"+fmt(px)+"</b> , y = ("+m+"×1 − "+n+"×(−1))/("+m+"−"+n+") = <b>"+fmt(py)+"</b>";
        }
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"AP : PB = 3 : 2 인 외분점 P 에서 AP 가 PB 보다 길어요. P 는 어디에 있을까요?",opts:["B 의 바깥(B쪽 연장선)","A 의 바깥","선분 AB 안쪽"],ans:0,why:"A 에서 더 먼 곳이 P 니까 B 를 지나쳐 연장선 위에 있어요."},
    {q:"내분점 공식 (mx₂+nx₁)/(m+n) 에서 n 을 −n 으로 바꾸면(외분은 방향이 반대라서) 어떤 식이 될까요?",opts:["(mx₂ − nx₁)/(m − n)","(mx₂ + nx₁)/(m − n)","(mx₂ − nx₁)/(m + n)"],ans:0,why:"n 이 들어간 곳을 모두 −n 으로! 분자의 nx₁ 도, 분모의 n 도 부호가 바뀌어요."},
    {q:"m = n 이면 외분점은?",opts:["존재하지 않아요 (분모가 0)","선분의 중점","점 A"],ans:0,why:"m−n = 0 이라 계산이 안 돼요. 길이가 같다면 바깥에서 만날 수가 없어요."},
    {q:"m < n 이면 외분점 P 는 어디에 생길까요? (AP < PB 이므로)",opts:["A 의 바깥(A쪽 연장선)","B 의 바깥","선분 AB 의 중점"],ans:0,why:"P 가 A 에 더 가까워야 해서, A 를 넘어선 반대편 연장선 위에 있어요."}
  ],
  example:{q:"A(0, 1), B(2, 5) 일 때 선분 AB 를 3 : 2 로 외분하는 점 P 의 (x좌표 + y좌표) 는?",steps:["m = 3, n = 2 (m > n 이므로 P 는 B 의 바깥쪽)","x = (3×2 − 2×0)/(3−2) = 6/1 = 6","y = (3×5 − 2×1)/(3−2) = 13/1 = 13","P(6, 13) → x좌표 + y좌표 = 19"],ans:19,calc:function(){var m=3,n=2;return (m*2-n*0)/(m-n)+(m*5-n*1)/(m-n);}},
  quiz:[
    {q:"A(1, 2), B(4, 5) 일 때 선분 AB 를 2 : 1 로 외분하는 점 P 의 x좌표는?",ans:7,calc:function(){var m=2,n=1;return (m*4-n*1)/(m-n);},hint:"(2×4 − 1×1)/(2−1)",sol:"(8−1)/1 = 7"},
    {q:"A(−1, 3), B(5, −3) 일 때 선분 AB 를 3 : 1 로 외분하는 점 P 의 y좌표는?",ans:-6,calc:function(){var m=3,n=1;return (m*(-3)-n*3)/(m-n);},hint:"y = (3×y₂ − 1×y₁)/(3−1), y₂ = −3, y₁ = 3",sol:"(−9−3)/2 = -6"},
    {q:"A(2, 0), B(6, 4) 일 때 선분 AB 를 1 : 3 으로 외분하는 점 P 의 y좌표는?",ans:-2,calc:function(){var m=1,n=3;return (m*4-n*0)/(m-n);},hint:"함정! m<n 이면 분모 m−n 이 음수예요. (1×4 − 3×0)/(1−3)",sol:"4/(−2) = -2"}
  ]
});

/* ---------- 072 무게 중심 공식 ---------- */
Lessons.add(72, {
  emoji:"⚖️",
  why:"삼각형 모양의 종이를 손가락 끝 한 점에 올려 수평으로 세우려면 <b>어느 점</b>을 받쳐야 할까요?<br>그 점이 바로 무게중심이고, 꼭짓점 좌표만 알면 쉽게 구할 수 있어요.",
  formula:"A(x₁,y₁), B(x₂,y₂), C(x₃,y₃) 일 때<br>무게중심 G ( (x₁+x₂+x₃)/3 , (y₁+y₂+y₃)/3 )",
  tip:"세 꼭짓점 좌표의 평균! x끼리 더해 3으로, y끼리 더해 3으로.",
  vizCap:"점 C 를 움직여 보세요. 세 중선(꼭짓점과 마주 변의 중점을 잇는 선)이 한 점 G 에서 만나요. (A(−3,−2), B(4,−1))",
  viz:function(el){
    var P = VZ.plane({x:[-5,7], y:[-4,8], w:360, h:300});
    VZ.make(el, {vb:"0 0 360 300",
      sliders:[{id:"x",label:"C의 x좌표",min:-3,max:5,val:1},{id:"y",label:"C의 y좌표",min:2,max:7,val:6}],
      draw:function(v){
        var A=[-3,-2],B=[4,-1],Cc=[v.x,v.y],g=P.axes();
        var Mb=[(B[0]+Cc[0])/2,(B[1]+Cc[1])/2],Mc=[(A[0]+Cc[0])/2,(A[1]+Cc[1])/2],Ma=[(A[0]+B[0])/2,(A[1]+B[1])/2];
        var G=[(A[0]+B[0]+Cc[0])/3,(A[1]+B[1]+Cc[1])/3];
        g += poly([[P.X(A[0]),P.Y(A[1])],[P.X(B[0]),P.Y(B[1])],[P.X(Cc[0]),P.Y(Cc[1])]],"rgba(20,184,166,.15)",C.a,{w:2.4});
        g += line(P.X(A[0]),P.Y(A[1]),P.X(Mb[0]),P.Y(Mb[1]),C.b,1.8,"5 4")+line(P.X(B[0]),P.Y(B[1]),P.X(Mc[0]),P.Y(Mc[1]),C.b,1.8,"5 4")+line(P.X(Cc[0]),P.Y(Cc[1]),P.X(Ma[0]),P.Y(Ma[1]),C.b,1.8,"5 4");
        g += dot(P,A[0],A[1],C.ink,4)+dot(P,B[0],B[1],C.ink,4)+dot(P,Cc[0],Cc[1],C.ink,4)+dot(P,G[0],G[1],C.e,6.5);
        g += T(P.X(A[0])-6,P.Y(A[1])+16,"A",{size:13})+T(P.X(B[0])+10,P.Y(B[1])+14,"B",{size:13})+T(P.X(Cc[0]),P.Y(Cc[1])-10,"C",{size:13})+T(P.X(G[0])+12,P.Y(G[1])-8,"G",{size:14,fill:C.e});
        var ro = "x = (−3 + 4 + "+pn(Cc[0])+")/3 = <b>"+fmt(G[0])+"</b> , y = (−2 + (−1) + "+pn(Cc[1])+")/3 = <b>"+fmt(G[1])+"</b><br>G 는 각 중선을 꼭짓점에서부터 <b>2 : 1</b> 로 나눠요.";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"'중선'이란 어떤 선분일까요?",opts:["꼭짓점과 마주 보는 변의 중점을 잇는 선분","꼭짓점에서 마주 변에 내린 수선","각을 이등분하는 선분"],ans:0,why:"세 개의 중선은 한 점에서 만나는데, 그 점이 무게중심이에요."},
    {q:"B(x₂,y₂), C(x₃,y₃) 이면 변 BC 의 중점 M 의 x좌표는?",opts:["(x₂+x₃)/2","(x₂+x₃)/3","x₂ − x₃"],ans:0,why:"두 점의 평균이 중점이에요."},
    {q:"무게중심 G 는 중선 AM 을 꼭짓점 A 쪽에서부터 2 : 1 로 내분해요. 내분점 공식을 쓰면 G 의 x좌표는?",opts:["(2·(x₂+x₃)/2 + 1·x₁)/3","(1·(x₂+x₃)/2 + 2·x₁)/3","(x₁ + (x₂+x₃)/2)/2"],ans:0,why:"AG : GM = 2 : 1 이라 M 쪽에 2, A 쪽에 1 을 곱해요."},
    {q:"계산하면 G 의 x좌표는 얼마일까요?",opts:["(x₁+x₂+x₃)/3","(x₁+x₂+x₃)/2","(x₁+x₂+x₃)"],ans:0,why:"(x₂+x₃ + x₁)/3 이 돼요. 세 좌표의 평균! y좌표도 마찬가지예요."}
  ],
  example:{q:"A(1, 2), B(5, 4), C(3, 9) 일 때, 무게중심 G 의 (x좌표 + y좌표) 는?",steps:["x좌표: (1 + 5 + 3)/3 = 9/3 = 3","y좌표: (2 + 4 + 9)/3 = 15/3 = 5","G(3, 5)","x좌표 + y좌표 = 3 + 5 = 8"],ans:8,calc:function(){return (1+5+3)/3+(2+4+9)/3;}},
  quiz:[
    {q:"A(2, 3), B(4, 9), C(9, 6) 일 때, 무게중심 G 의 x좌표는?",ans:5,calc:function(){return (2+4+9)/3;},hint:"x좌표 세 개를 더해서 3으로 나눠요.",sol:"(2+4+9)/3 = 15/3 = 5"},
    {q:"삼각형 ABC 의 무게중심이 G(3, 2) 이고 A(1, 1), B(5, 0) 일 때, C 의 (x좌표 + y좌표) 는?",ans:8,calc:function(){var Cx=3*3-1-5,Cy=3*2-1-0;return Cx+Cy;},hint:"거꾸로! 3 = (1+5+x)/3 에서 x 를, 2 = (1+0+y)/3 에서 y 를 구해요.",sol:"x=9−6=3, y=6−1=5 → 3+5 = 8"},
    {q:"삼각형 ABC 의 중선 AM 의 길이가 12 이고 G 가 무게중심일 때, 선분 AG 의 길이는?",ans:8,calc:function(){return 12*2/3;},hint:"함정! 무게중심은 중선을 꼭짓점에서부터 2 : 1 로 나눠요. AG 는 전체의 2/3.",sol:"12 × 2/3 = 8"}
  ]
});

/* ---------- 073 점과 직선 사이의 거리 공식 ---------- */
Lessons.add(73, {
  emoji:"🏃",
  why:"곧게 뻗은 도로(직선)와 떨어져 있는 우리 집(점). 도로까지 <b>가장 짧게</b> 가려면 얼마나 걸어야 할까요?<br>도로에 수직으로 걸어가는 길이가 가장 짧아요. 그 길이를 한 번에 구하는 공식이 있어요.",
  formula:"점 P(x₀, y₀) 와 직선 ax + by + c = 0 사이의 거리<br>d = |ax₀ + by₀ + c| / √(a² + b²)",
  tip:"점의 좌표를 직선 식에 대입 → 절댓값 → 루트(a²+b²) 로 나누기",
  vizCap:"직선은 3x + 4y + c = 0 이에요. 점 P 와 c 를 바꿔 보세요. 수직으로 내린 선분 PH 의 길이가 거리예요.",
  viz:function(el){
    var P = VZ.plane({x:[-2,8], y:[-2,8], w:300, h:300});
    VZ.make(el, {vb:"0 0 300 300",
      sliders:[{id:"x",label:"P의 x",min:0,max:6,val:4},{id:"y",label:"P의 y",min:0,max:6,val:5},{id:"c",label:"c",min:-30,max:-6,val:-12,step:2}],
      draw:function(v){
        var a=3,b=4,c=v.c,x0=v.x,y0=v.y,g=P.axes();
        var cl=clipLine(a,b,c,-2,8,-2,8);
        if(cl) g += line(P.X(cl[0][0]),P.Y(cl[0][1]),P.X(cl[1][0]),P.Y(cl[1][1]),C.c,3);
        var f=a*x0+b*y0+c, t=f/(a*a+b*b), hx=x0-t*a, hy=y0-t*b, d=Math.abs(f)/5;
        g += line(P.X(x0),P.Y(y0),P.X(hx),P.Y(hy),C.e,3)+dot(P,hx,hy,C.c,4)+dot(P,x0,y0,C.e,6);
        g += T(P.X(x0)+10,P.Y(y0)-8,"P("+x0+", "+y0+")",{size:11,anchor:"start"})+T(P.X(hx)+8,P.Y(hy)+16,"H",{size:12,fill:C.c,anchor:"start"});
        var eq = "3x + 4y "+(c<0?"− "+(-c):"+ "+c)+" = 0";
        var ro = "직선: "+eq+"<br>|3×"+x0+" + 4×"+y0+" "+(c<0?"− "+(-c):"+ "+c)+"| / √(3²+4²) = "+Math.abs(f)+"/5 = <b>"+fmt(d)+"</b>";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"점 P 에서 직선까지의 '거리'는 어떤 선분의 길이일까요?",opts:["P 에서 직선에 수직으로 내린 선분","P 에서 직선 위 아무 점까지의 선분","P 에서 원점까지의 선분"],ans:0,why:"수선의 발까지의 거리가 가장 짧아서, 그걸 거리라고 불러요."},
    {q:"직선 ax+by+c = 0 위의 점은 대입하면 0 이 돼요. 직선에서 멀어질수록 ax₀+by₀+c 의 절댓값은 어떻게 될까요?",opts:["커져요 (거리에 비례)","작아져요","항상 같아요"],ans:0,why:"직선에서 멀수록 대입한 값이 커져요. 그래서 이 값에 거리의 정보가 담겨 있어요."},
    {q:"직선에 수직으로 1만큼 움직이면 ax+by+c 의 값은 √(a²+b²) 만큼 변해요. 그러면 값이 |ax₀+by₀+c| 일 때 거리 d 는?",opts:["|ax₀+by₀+c| ÷ √(a²+b²)","|ax₀+by₀+c| × √(a²+b²)","|ax₀+by₀+c|"],ans:0,why:"거리 × √(a²+b²) = 대입한 값이므로, 거꾸로 √(a²+b²) 로 나누면 거리!"},
    {q:"원점 (0, 0) 에서 직선 ax+by+c = 0 까지의 거리는 위 공식에서 어떻게 될까요?",opts:["|c| / √(a²+b²)","c / (a+b)","|a+b+c|"],ans:0,why:"x₀=y₀=0 이니 분자가 |c| 만 남아요."}
  ],
  example:{q:"점 (2, 3) 에서 직선 3x + 4y − 3 = 0 까지의 거리는?",steps:["a=3, b=4, c=−3, (x₀, y₀) = (2, 3)","분자: |3×2 + 4×3 − 3| = |6+12−3| = 15","분모: √(3²+4²) = √25 = 5","거리 = 15 ÷ 5 = 3"],ans:3,calc:function(){return Math.abs(3*2+4*3-3)/Math.sqrt(9+16);}},
  quiz:[
    {q:"원점에서 직선 5x + 12y − 26 = 0 까지의 거리는?",ans:2,calc:function(){return Math.abs(5*0+12*0-26)/Math.sqrt(25+144);},hint:"분자는 |−26|, 분모는 √(25+144) = 13.",sol:"26/13 = 2"},
    {q:"점 (−1, 2) 에서 직선 4x + 3y + 23 = 0 까지의 거리는?",ans:5,calc:function(){return Math.abs(4*(-1)+3*2+23)/Math.sqrt(16+9);},hint:"4×(−1) + 3×2 + 23 = 25 예요. 분모는 5.",sol:"|−4+6+23|/5 = 25/5 = 5"},
    {q:"평행한 두 직선 3x+4y−5 = 0 과 3x+4y+15 = 0 사이의 거리는? (힌트: 첫 직선 위의 점 (3, −1) 을 골라 보세요)",ans:4,calc:function(){var x0=3,y0=-1;return Math.abs(3*x0+4*y0+15)/5;},hint:"함정! 평행선 사이 거리 = 한 직선 위의 점에서 다른 직선까지의 거리. (3,−1) 은 첫 직선 위의 점이에요(9−4−5=0).",sol:"|9−4+15|/5 = 20/5 = 4"}
  ]
});

/* ---------- 074 중선 정리 ---------- */
Lessons.add(74, {
  emoji:"📏",
  why:"삼각형의 꼭짓점에서 마주 보는 변의 한가운데로 줄을 당기면(중선), 그 줄의 길이는 세 변의 길이와 어떤 관계일까요?<br>변의 길이만 알아도 중선의 길이를 계산할 수 있어요!",
  formula:"△ABC 에서 M 이 BC 의 중점일 때<br>AB² + AC² = 2( AM² + BM² )",
  tip:"두 변의 제곱의 합 = 2 × (중선² + 밑변 절반²)",
  vizCap:"꼭짓점 A 를 움직여 보세요. B(−3, 0), C(3, 0) 이고 M 은 BC 의 중점이에요. 양쪽 값이 항상 같아요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 230",
      sliders:[{id:"x",label:"A의 x",min:-5,max:5,val:1},{id:"y",label:"A의 높이",min:1,max:6,val:4}],
      draw:function(v){
        var s=28,ox=180,oy=200,X=function(t){return ox+t*s;},Y=function(t){return oy-t*s;};
        var ax=v.x,ay=v.y,ab=(ax+3)*(ax+3)+ay*ay,ac=(ax-3)*(ax-3)+ay*ay,am=ax*ax+ay*ay,bm=9;
        var g = poly([[X(-3),Y(0)],[X(3),Y(0)],[X(ax),Y(ay)]],"rgba(20,184,166,.15)",C.a,{w:2.4});
        g += line(X(ax),Y(ay),X(0),Y(0),C.e,3,"6 4")+circle(X(0),Y(0),4.5,C.e,"#fff",1.4)+circle(X(-3),Y(0),4,C.ink,"#fff",1.2)+circle(X(3),Y(0),4,C.ink,"#fff",1.2)+circle(X(ax),Y(ay),4.5,C.ink,"#fff",1.2);
        g += T(X(-3)-10,Y(0)+16,"B",{size:13})+T(X(3)+10,Y(0)+16,"C",{size:13})+T(X(0),Y(0)+16,"M",{size:13,fill:C.e})+T(X(ax),Y(ay)-10,"A",{size:13})+T(X(ax)/2+X(0)/2+14,(Y(ay)+Y(0))/2,"AM",{size:11,fill:C.e});
        var ro = "AB² + AC² = "+ab+" + "+ac+" = <b>"+(ab+ac)+"</b><br>2(AM² + BM²) = 2×("+am+" + "+bm+") = <b>"+(2*(am+bm))+"</b> ✔";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"M 이 BC 의 중점이라면 BM 과 MC 의 길이는?",opts:["같아요","BM 이 더 길어요","정할 수 없어요"],ans:0,why:"중점은 선분을 반으로 나누는 점이에요. BM = MC = BC/2."},
    {q:"좌표로 풀어 봐요. B(−p, 0), C(p, 0), M(0, 0), A(x, y) 이면 AB² + AC² = (x+p)²+y² + (x−p)²+y² 이에요. 정리하면?",opts:["2x² + 2y² + 2p²","2x² + 2y²","x² + y² + p²"],ans:0,why:"(x+p)²+(x−p)² = 2x²+2p² (가운데 ±2xp 가 서로 지워져요). 거기에 y² 두 개!"},
    {q:"AM² = x² + y², BM² = p² 이에요. 그렇다면 2(AM² + BM²) 는?",opts:["2x² + 2y² + 2p²","x² + y² + p²","2x² + 2y²"],ans:0,why:"2(x²+y²+p²) = 2x²+2y²+2p². 위 결과와 똑같아요!"},
    {q:"두 결과가 같으니 어떤 공식이 되나요?",opts:["AB² + AC² = 2(AM² + BM²)","AB + AC = 2(AM + BM)","AB² − AC² = 2(AM² − BM²)"],ans:0,why:"이것이 중선 정리예요. 제곱을 잊지 마세요!"}
  ],
  example:{q:"△ABC 에서 M 은 BC 의 중점이고 AM = 6, BC = 8 이에요. AB² + AC² 의 값은?",steps:["공식: AB² + AC² = 2(AM² + BM²)","BM 은 BC 의 절반이니까 BM = 4","AM² = 36, BM² = 16","2 × (36 + 16) = 104. 답: 104"],ans:104,calc:function(){return 2*(6*6+Math.pow(8/2,2));}},
  quiz:[
    {q:"△ABC 에서 M 은 BC 의 중점, AM = 4, BC = 6 이에요. AB² + AC² 의 값은?",ans:50,calc:function(){return 2*(4*4+Math.pow(6/2,2));},hint:"BM = 3 이에요. 2(16 + 9).",sol:"2×(16+9) = 50"},
    {q:"△ABC 에서 AB = 6, AC = 8, BC = 10 이고 M 은 BC 의 중점이에요. 중선 AM 의 길이는?",ans:5,calc:function(){return Math.sqrt((6*6+8*8)/2-Math.pow(10/2,2));},hint:"36+64 = 2(AM²+25) 에서 AM² 을 구해요.",sol:"100 = 2(AM²+25) → AM² = 25 → AM = 5"},
    {q:"△ABC 에서 AB = 7, AC = 9, BC = 8 이고 M 은 BC 의 중점이에요. 중선 AM 의 길이는?",ans:7,calc:function(){return Math.sqrt((7*7+9*9)/2-Math.pow(8/2,2));},hint:"함정! BM 은 BC 전체(8)가 아니라 절반(4)이에요.",sol:"49+81 = 2(AM²+16) → AM² = 49 → AM = 7"}
  ]
});

/* ---------- 075 스튜어트 정리 ---------- */
Lessons.add(75, {
  emoji:"🧵",
  why:"삼각형 ABC 의 변 BC 위에 아무 점 D 를 잡고 A 와 D 를 줄로 이었어요. 세 변의 길이와 D 의 위치를 알면 <b>줄 AD 의 길이</b>를 계산할 수 있을까요?<br>중선 정리를 더 크게 만든 것이 스튜어트 정리예요.",
  formula:"D 가 변 BC 위의 점, BD = m, DC = n (BC = a = m+n)<br>AB = c, AC = b, AD = d 일 때<br>b²m + c²n = a( d² + mn )",
  tip:"엇갈려 곱하기: AC²(b²) 에는 BD(m), AB²(c²) 에는 DC(n). m=n 이면 중선 정리!",
  vizCap:"점 D 의 위치(m)와 꼭짓점 A 를 움직여 보세요. B(−5, 0), C(5, 0) 이라서 a = 10 이에요. 두 값이 항상 같아요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240",
      sliders:[{id:"m",label:"m = BD",min:0,max:10,val:4},{id:"x",label:"A의 x",min:-4,max:4,val:1},{id:"y",label:"A의 높이",min:2,max:6,val:4}],
      draw:function(v){
        var s=30,ox=180,oy=204,X=function(t){return ox+t*s;},Y=function(t){return oy-t*s;};
        var m=v.m,n=10-m,dx=-5+m,ax=v.x,ay=v.y;
        var c2=(ax+5)*(ax+5)+ay*ay, b2=(ax-5)*(ax-5)+ay*ay, d2=(ax-dx)*(ax-dx)+ay*ay;
        var g = poly([[X(-5),Y(0)],[X(5),Y(0)],[X(ax),Y(ay)]],"rgba(20,184,166,.15)",C.a,{w:2.4});
        g += line(X(ax),Y(ay),X(dx),Y(0),C.e,3,"6 4")+circle(X(dx),Y(0),5,C.e,"#fff",1.4)+circle(X(-5),Y(0),4,C.ink,"#fff",1.2)+circle(X(5),Y(0),4,C.ink,"#fff",1.2)+circle(X(ax),Y(ay),4.5,C.ink,"#fff",1.2);
        g += T(X(-5)-8,Y(0)+16,"B",{size:13})+T(X(5)+8,Y(0)+16,"C",{size:13})+T(X(dx),Y(0)+16,"D",{size:13,fill:C.e})+T(X(ax),Y(ay)-10,"A",{size:13});
        g += T(X(-5)+(X(dx)-X(-5))/2,Y(0)+32,"m = "+m,{size:11,fill:C.c})+T(X(dx)+(X(5)-X(dx))/2,Y(0)+32,"n = "+n,{size:11,fill:C.b});
        var l=b2*m+c2*n, r=10*(d2+m*n);
        var ro = "b²m + c²n = "+b2+"×"+m+" + "+c2+"×"+n+" = <b>"+l+"</b><br>a(d² + mn) = 10×("+d2+" + "+(m*n)+") = <b>"+r+"</b> ✔<br><span style='color:#64748b'>(c=AB, b=AC, d=AD 이고 b², c², d² 는 피타고라스로 계산한 값이에요)</span>";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"스튜어트 정리에서 BD = m, DC = n 이에요. a = BC 는 m, n 으로 어떻게 쓸까요?",opts:["a = m + n","a = m − n","a = m × n"],ans:0,why:"D 가 BC 위에 있으니 BD 와 DC 를 이어 붙이면 BC 전체!"},
    {q:"D 가 BC 의 중점이면 m = n = a/2 예요. 이때 b²m + c²n = a(d²+mn) 을 정리하면 b²+c² = 2d² + a²/2 가 돼요. 이건 어떤 정리와 같을까요?",opts:["중선 정리 (d = 중선, a/2 = BM)","피타고라스 정리","헤론의 공식"],ans:0,why:"AB²+AC² = 2(AM²+BM²) 에서 BM = a/2 를 쓰면 똑같아요. 중선 정리가 스튜어트의 특수한 경우!"},
    {q:"D 가 B 와 겹치면 m = 0, n = a, d = c(=AB) 예요. 공식 b²·0 + c²·a = a(c² + 0) 은 성립할까요?",opts:["성립해요 (양쪽 다 ac²)","성립하지 않아요","정할 수 없어요"],ans:0,why:"양변이 모두 a·c² 이라 같아요. 좋은 점검 방법이에요!"},
    {q:"AB² 에는 어느 선분의 길이가 곱해질까요? (엇갈려 곱하기)",opts:["DC (= n)","BD (= m)","AD (= d)"],ans:0,why:"c²(=AB²) 에는 n(=DC), b²(=AC²) 에는 m(=BD)! 가까운 변이 아니라 반대편 조각이에요."}
  ],
  example:{q:"△ABC 에서 D 는 BC 위의 점이에요. BC = 14, AB = 15, AC = 13, BD = 9, DC = 5 일 때 AD 의 길이는?",steps:["문자 대응: a = 14, c = AB = 15, b = AC = 13, m = BD = 9, n = DC = 5","b²m + c²n = 169×9 + 225×5 = 1521 + 1125 = 2646","a(d² + mn) = 14(d² + 45) = 2646 → d² + 45 = 189","d² = 144 이므로 AD = 12"],ans:12,calc:function(){var a=14,b=13,c=15,m=9,n=5;return Math.sqrt((b*b*m+c*c*n)/a-m*n);}},
  quiz:[
    {q:"△ABC 에서 D 는 BC 위의 점이에요. BC = 9, BD = 5, DC = 4, AB = 12, AC = 15 일 때 AD 의 길이는?",ans:13,calc:function(){var a=9,m=5,n=4,c=12,b=15;return Math.sqrt((b*b*m+c*c*n)/a-m*n);},hint:"b²m + c²n = 225×5 + 144×4 = 1701, 이게 9(d²+20) 이에요.",sol:"1701 = 9(d²+20) → d² = 169 → AD = 13"},
    {q:"△ABC 에서 D 는 BC 위의 점이에요. BC = 21, BD = 14, DC = 7, AB = 13, AC = 20 일 때 AD 의 길이는?",ans:15,calc:function(){var a=21,m=14,n=7,c=13,b=20;return Math.sqrt((b*b*m+c*c*n)/a-m*n);},hint:"엇갈려 곱하기: AC²×BD + AB²×DC = 400×14 + 169×7.",sol:"6783 = 21(d²+98) → d² = 225 → AD = 15"},
    {q:"△ABC 에서 D 는 BC 위의 점이에요. BC = 14, BD = 9, DC = 5, AB = 15, AD = 12 일 때 AC 의 길이는?",ans:13,calc:function(){var a=14,m=9,n=5,c=15,d=12;return Math.sqrt((a*(d*d+m*n)-c*c*n)/m);},hint:"거꾸로! b²×9 + 225×5 = 14×(144+45) 에서 b² 을 구해요.",sol:"9b² = 2646−1125 = 1521 → b² = 169 → AC = 13"}
  ]
});

/* ---------- 076 사선 공식 ---------- */
Lessons.add(76, {
  emoji:"👟",
  why:"세 꼭짓점의 좌표만 알고 있는 삼각형 땅의 넓이를, 밑변과 높이 없이 구할 수 있을까요?<br>구두끈 묶듯 좌표를 <b>엇갈려 곱하면</b> 넓이가 나오는 신기한 공식이 있어요.",
  formula:"A(x₁,y₁), B(x₂,y₂), C(x₃,y₃) 이면<br>S = ½ | x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂) |<br>= ½ | (x₁y₂+x₂y₃+x₃y₁) − (y₁x₂+y₂x₃+y₃x₁) |",
  tip:"A→B→C→A 순서로 쓰고, 아래로(↘) 곱해 더한 값 − 위로(↗) 곱해 더한 값. 절반에 절댓값!",
  vizCap:"점 C 를 움직여 보세요. A(1, 1), B(7, 2) 는 고정이에요. 세 점이 한 직선 위에 놓이면 넓이가 0 이 돼요.",
  viz:function(el){
    var P = VZ.plane({x:[0,8], y:[0,8], w:360, h:260});
    VZ.make(el, {vb:"0 0 360 260",
      sliders:[{id:"x",label:"C의 x",min:0,max:8,val:3},{id:"y",label:"C의 y",min:0,max:8,val:6}],
      draw:function(v){
        var x1=1,y1=1,x2=7,y2=2,x3=v.x,y3=v.y,g=P.axes();
        var down=x1*y2+x2*y3+x3*y1, up=y1*x2+y2*x3+y3*x1, S=Math.abs(down-up)/2;
        g += poly([[P.X(x1),P.Y(y1)],[P.X(x2),P.Y(y2)],[P.X(x3),P.Y(y3)]],"rgba(245,158,11,.30)",C.b,{w:2.4});
        g += dot(P,x1,y1,C.ink,4.5)+dot(P,x2,y2,C.ink,4.5)+dot(P,x3,y3,C.e,5.5);
        g += T(P.X(x1)-10,P.Y(y1)+16,"A(1, 1)",{size:11})+T(P.X(x2)+4,P.Y(y2)+16,"B(7, 2)",{size:11})+T(P.X(x3),P.Y(y3)-10,"C("+x3+", "+y3+")",{size:11});
        var ro = "↘ 곱의 합 = x₁y₂+x₂y₃+x₃y₁ = "+down+"<br>↗ 곱의 합 = y₁x₂+y₂x₃+y₃x₁ = "+up+"<br>S = ½|"+down+" − "+up+"| = <b>"+fmt(S)+"</b>"+(S===0?" (일직선이라 삼각형이 안 돼요)":"");
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"원점 O(0,0), A(x₁,y₁), B(x₂,y₂) 로 만든 삼각형 OAB 의 넓이는? (예: A(2,0), B(0,3) 이면 넓이 3)",opts:["½|x₁y₂ − x₂y₁|","½(x₁y₁ + x₂y₂)","½|x₁x₂ − y₁y₂|"],ans:0,why:"A(2,0), B(0,3) 을 넣으면 ½|2×3 − 0×0| = 3 으로 맞아요. 엇갈려 곱해서 빼요!"},
    {q:"삼각형 ABC 는 원점 O 를 이용해 OAB, OBC, OCA 의 (방향까지 따진) 넓이를 더해서 만들 수 있어요. 이 세 값을 더하면 안쪽 항이 무엇이 될까요?",opts:["(x₁y₂−x₂y₁)+(x₂y₃−x₃y₂)+(x₃y₁−x₁y₃)","x₁y₂+x₂y₃+x₃y₁ 만","x₁+x₂+x₃"],ans:0,why:"세 삼각형의 엇갈림 곱을 순서대로 더해요. 이 식을 정리하면 신발끈 모양이 돼요."},
    {q:"위 식을 (x₁y₂+x₂y₃+x₃y₁) − (y₁x₂+y₂x₃+y₃x₁) 로 묶을 수 있어요. 앞의 묶음은 어떤 방향으로 곱한 것일까요?",opts:["A→B→C→A 순서로 아래로(↘) 곱한 것","위로(↗) 곱한 것","같은 점끼리 곱한 것"],ans:0,why:"x₁y₂, x₂y₃, x₃y₁ 은 (앞 점의 x) × (다음 점의 y) 라서 ↘ 방향이에요."},
    {q:"마지막에 절댓값을 씌우는 이유는?",opts:["점을 도는 방향에 따라 부호가 바뀔 수 있어서","넓이는 항상 정수라서","식이 틀릴 수 있어서"],ans:0,why:"반시계로 읽으면 +, 시계로 읽으면 −가 나와요. 넓이는 양수니까 절댓값을 취하고 절반(½)을 해요."}
  ],
  example:{q:"A(1, 1), B(5, 2), C(3, 6) 으로 이루어진 삼각형의 넓이는?",steps:["↘ 곱의 합: 1×2 + 5×6 + 3×1 = 2+30+3 = 35","↗ 곱의 합: 1×5 + 2×3 + 6×1 = 5+6+6 = 17","차이: 35 − 17 = 18","넓이 = ½ × 18 = 9"],ans:9,calc:function(){var x1=1,y1=1,x2=5,y2=2,x3=3,y3=6;return Math.abs(x1*y2+x2*y3+x3*y1-(y1*x2+y2*x3+y3*x1))/2;}},
  quiz:[
    {q:"A(0, 0), B(6, 0), C(2, 5) 로 이루어진 삼각형의 넓이는?",ans:15,calc:function(){var x1=0,y1=0,x2=6,y2=0,x3=2,y3=5;return Math.abs(x1*(y2-y3)+x2*(y3-y1)+x3*(y1-y2))/2;},hint:"밑변 6, 높이 5 로 풀면 6×5÷2 와 같아요. 공식으로도 확인해 보세요.",sol:"½|0×(0−5)+6×(5−0)+2×(0−0)| = ½×30 = 15"},
    {q:"A(1, 2), B(4, 6), C(7, 3) 으로 이루어진 삼각형의 넓이는?",ans:10.5,calc:function(){var x1=1,y1=2,x2=4,y2=6,x3=7,y3=3;return Math.abs(x1*(y2-y3)+x2*(y3-y1)+x3*(y1-y2))/2;},hint:"1×(6−3) + 4×(3−2) + 7×(2−6) 을 계산해요.",sol:"½|3+4−28| = ½×21 = 10.5"},
    {q:"A(1, 5), B(5, 3), C(2, −1) (시계 방향 순서) 으로 이루어진 삼각형의 넓이는?",ans:11,calc:function(){var x1=1,y1=5,x2=5,y2=3,x3=2,y3=-1;return Math.abs(x1*(y2-y3)+x2*(y3-y1)+x3*(y1-y2))/2;},hint:"함정! 계산 결과가 음수(−)로 나와도 절댓값을 씌워서 양수로!",sol:"1×4 + 5×(−6) + 2×2 = −22 → ½×|−22| = 11"}
  ]
});

/* ---------- 077 원의 방정식 공식 ---------- */
Lessons.add(77, {
  emoji:"⭕",
  why:"컴퍼스 바늘을 한 점에 꽂고 일정한 길이만큼 벌려 돌리면 원이 그려져요. 이 원 위의 점들이 모두 만족하는 <b>식</b>을 만들 수 있을까요?<br>'중심에서 거리가 항상 같다'를 식으로 쓰면 돼요.",
  formula:"중심이 (a, b), 반지름이 r 인 원<br>(x − a)² + (y − b)² = r²",
  tip:"부호는 반대로 읽기! (x−2) 는 중심 x좌표 +2, (y+3) 은 중심 y좌표 −3. 오른쪽은 r² (r 이 아니에요!)",
  vizCap:"중심(a, b)과 반지름 r 을 바꿔 보세요. 원 위의 점에서 중심까지 가로·세로로 간 길이가 피타고라스를 만족해요.",
  viz:function(el){
    var P = VZ.plane({x:[-7,7], y:[-7,7], w:300, h:300});
    function tx(v,s){ return v===0 ? s+"²" : "("+s+(v>0?" − "+v:" + "+(-v))+")²"; }
    VZ.make(el, {vb:"0 0 300 300",
      sliders:[{id:"a",label:"중심 a",min:-3,max:3,val:2},{id:"b",label:"중심 b",min:-3,max:3,val:1},{id:"r",label:"반지름 r",min:1,max:4,val:3}],
      draw:function(v){
        var a=v.a,b=v.b,r=v.r,g=P.axes(),th=40*Math.PI/180,px=a+r*Math.cos(th),py=b+r*Math.sin(th);
        g += circle(P.X(a),P.Y(b),r*P.sx,"rgba(59,130,246,.12)",C.c,3);
        g += line(P.X(a),P.Y(b),P.X(px),P.Y(py),C.e,2.4)+line(P.X(a),P.Y(b),P.X(px),P.Y(b),C.a,2,"5 4")+line(P.X(px),P.Y(b),P.X(px),P.Y(py),C.b,2,"5 4");
        g += dot(P,a,b,C.ink,4.5)+dot(P,px,py,C.e,5)+T(P.X(a)-10,P.Y(b)+16,"("+a+", "+b+")",{size:11});
        var ro = "중심 ("+a+", "+b+"), 반지름 "+r+"<br><b>"+tx(a,"x")+" + "+tx(b,"y")+" = "+(r*r)+"</b> &nbsp;(r² = "+r+"² = "+(r*r)+")";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"원이란 무엇일까요?",opts:["한 점(중심)에서 거리가 일정한 점들의 모임","모서리가 없는 도형 아무거나","지름이 같은 점들의 모임"],ans:0,why:"그 일정한 거리가 반지름 r 이에요."},
    {q:"중심 (a, b) 와 원 위의 점 (x, y) 사이의 거리는 두 점 사이의 거리 공식으로?",opts:["√{(x−a)² + (y−b)²}","√{(x+a)² + (y+b)²}","(x−a) + (y−b)"],ans:0,why:"가로 차이 x−a, 세로 차이 y−b 를 피타고라스로 합쳐요."},
    {q:"이 거리가 항상 r 이니까 양변을 제곱하면?",opts:["(x−a)² + (y−b)² = r²","(x−a)² + (y−b)² = r","(x−a) + (y−b) = r²"],ans:0,why:"루트를 없애려고 제곱했어요. 오른쪽은 r² !"},
    {q:"중심이 원점 (0, 0) 이면 식은 어떻게 쓸까요?",opts:["x² + y² = r²","(x−1)² + (y−1)² = r²","x + y = r"],ans:0,why:"a = b = 0 을 넣으면 괄호 안이 x, y 만 남아요."}
  ],
  example:{q:"중심이 (3, −2) 이고 점 (6, 2) 를 지나는 원의 반지름은?",steps:["반지름은 중심에서 원 위의 한 점까지의 거리예요.","가로 차이 6−3 = 3, 세로 차이 2−(−2) = 4","r² = 3² + 4² = 25 이므로 r = 5","(원의 식: (x−3)² + (y+2)² = 25). 답: 5"],ans:5,calc:function(){return Math.sqrt(Math.pow(6-3,2)+Math.pow(2-(-2),2));}},
  quiz:[
    {q:"중심이 원점이고 반지름이 7 인 원의 방정식 x² + y² = k 에서 k 의 값은?",ans:49,calc:function(){return 7*7;},hint:"오른쪽은 r² 이에요.",sol:"k = 7² = 49"},
    {q:"중심이 (−2, 1) 이고 점 (4, 9) 를 지나는 원의 반지름은?",ans:10,calc:function(){return Math.sqrt(Math.pow(4-(-2),2)+Math.pow(9-1,2));},hint:"가로 차이 6, 세로 차이 8 → 6-8-10",sol:"√(36+64) = 10"},
    {q:"원 (x+1)² + (y−4)² = 16 에서 중심의 x좌표, 중심의 y좌표, 반지름 세 수의 합은?",ans:7,calc:function(){var a=-1,b=4,r=Math.sqrt(16);return a+b+r;},hint:"함정! (x+1) 은 중심 x좌표가 −1, 오른쪽 16 은 r² 이니까 r = 4.",sol:"−1 + 4 + 4 = 7"}
  ]
});

/* ---------- 078 합집합의 원소의 개수 ---------- */
Lessons.add(78, {
  emoji:"🍦",
  why:"반 학생 중 피자를 좋아하는 친구 18명, 치킨을 좋아하는 친구 14명. 그럼 둘 중 하나라도 좋아하는 친구는 32명일까요?<br>둘 다 좋아하는 친구는 두 번이나 세어졌어요! 한 번 빼줘야 해요.",
  formula:"n(A ∪ B) = n(A) + n(B) − n(A ∩ B)",
  tip:"더하면 겹친 부분이 두 번 세어지니까, 겹친 만큼(교집합) 한 번 빼기!",
  vizCap:"n(A), n(B), 겹치는 개수를 바꿔 보세요. 겹친 부분은 두 번 세어졌다가 한 번 빠져요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240",
      sliders:[{id:"a",label:"n(A)",min:10,max:30,val:18},{id:"b",label:"n(B)",min:10,max:30,val:14},{id:"i",label:"n(A∩B)",min:0,max:10,val:5}],
      draw:function(v){
        var a=v.a,b=v.b,i=v.i,u=a+b-i;
        var g = '<circle cx="130" cy="125" r="78" fill="rgba(20,184,166,.28)" stroke="'+C.a+'" stroke-width="2.4"/><circle cx="230" cy="125" r="78" fill="rgba(245,158,11,.30)" stroke="'+C.b+'" stroke-width="2.4"/>';
        g += T(88,125,a-i,{size:22})+T(180,125,i,{size:22,fill:C.e})+T(272,125,b-i,{size:22});
        g += T(88,160,"A만",{size:11,fill:"#64748b",weight:500})+T(180,160,"공통",{size:11,fill:"#64748b",weight:500})+T(272,160,"B만",{size:11,fill:"#64748b",weight:500});
        g += T(100,38,"A",{size:16,fill:C.a})+T(260,38,"B",{size:16,fill:C.b})+T(180,228,"A ∪ B 전체 = "+u+"개",{size:14});
        var ro = "n(A) + n(B) = "+a+" + "+b+" = "+(a+b)+" (공통 "+i+"개가 두 번!)<br>n(A∪B) = "+(a+b)+" − "+i+" = <b>"+u+"</b> &nbsp;( = "+(a-i)+" + "+i+" + "+(b-i)+" )";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"A 에 속한 원소 수와 B 에 속한 원소 수를 그냥 더하면, A 와 B 에 모두 속한 원소는 몇 번 세어질까요?",opts:["2번","1번","0번"],ans:0,why:"A 를 셀 때 한 번, B 를 셀 때 또 한 번 세어져요."},
    {q:"합집합 A∪B 에서는 그 원소를 몇 번 세야 할까요?",opts:["딱 1번","2번","세지 않아요"],ans:0,why:"합집합은 '하나라도 속한' 원소를 한 번씩만 세는 거예요."},
    {q:"그래서 덧셈 결과에서 무엇을 빼줘야 할까요?",opts:["공통 원소의 개수 n(A∩B)","B 의 개수","A 의 개수"],ans:0,why:"두 번 센 것 중 한 번을 빼서 딱 한 번만 남겨요."},
    {q:"그렇다면 공식은?",opts:["n(A∪B) = n(A) + n(B) − n(A∩B)","n(A∪B) = n(A) + n(B) + n(A∩B)","n(A∪B) = n(A) − n(B)"],ans:0,why:"겹친 만큼 빼는 것! 포함-배제의 원리의 가장 쉬운 모양이에요."}
  ],
  example:{q:"1부터 20까지의 자연수 중 2의 배수 또는 3의 배수의 개수는?",steps:["A = 2의 배수 → n(A) = 10, B = 3의 배수 → n(B) = 6","둘 다 해당하는 수는 6의 배수: 6, 12, 18 → n(A∩B) = 3","n(A∪B) = 10 + 6 − 3","답: 13"],ans:13,calc:function(){var A=Math.floor(20/2),B=Math.floor(20/3),AB=Math.floor(20/6);return A+B-AB;}},
  quiz:[
    {q:"n(A) = 12, n(B) = 9, n(A∩B) = 4 일 때, n(A∪B) 는?",ans:17,calc:function(){return 12+9-4;},hint:"12 + 9 에서 겹친 4 를 한 번 빼요.",sol:"12+9−4 = 17"},
    {q:"어떤 반 학생 30명 중 수영 가능이 18명, 자전거 가능이 15명, 둘 다 못하는 학생이 3명이에요. 수영과 자전거를 모두 하는 학생은 몇 명일까요?",ans:6,calc:function(){var total=30,none=3,uni=total-none;return 18+15-uni;},hint:"둘 중 하나라도 하는 학생은 30−3 = 27명. 18+15−(둘다) = 27",sol:"18+15−27 = 6"},
    {q:"n(A∪B) = 25, n(A) = 15, n(B) = 18 일 때, A 에는 속하지만 B 에는 속하지 않는 원소의 개수는?",ans:7,calc:function(){var both=15+18-25;return 15-both;},hint:"함정! 먼저 공통 개수 15+18−25 = 8 을 구한 다음, A 에서 빼요.",sol:"공통 8 → 15−8 = 7"}
  ]
});

/* ---------- 079 드모르간의 법칙 ---------- */
Lessons.add(79, {
  emoji:"🔄",
  why:"'안경도 안 쓰고 모자도 안 쓴 사람'은 '안경을 쓰거나 모자를 쓴 사람'의 <b>반대</b>예요. 이걸 '안경 안 쓴 사람이면서 모자 안 쓴 사람'이라고 바꿔 말해도 같을까요?<br>집합에서 이 말바꾸기가 드모르간의 법칙이에요.",
  formula:"(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ<br>(A ∩ B)ᶜ = Aᶜ ∪ Bᶜ",
  tip:"ᶜ(여집합)가 괄호를 뚫고 들어가면 ∪ 와 ∩ 가 서로 바뀌어요!",
  vizCap:"'보기' 슬라이더를 0→5 로 움직여 보세요. 색칠된 곳이 같은 모양인 짝(0과 3, 4와 5)을 찾아보세요. (전체 U=40, A=18, B=14, 공통 6)",
  viz:function(el){
    var names=["(A∪B)ᶜ","Aᶜ","Bᶜ","Aᶜ ∩ Bᶜ","(A∩B)ᶜ","Aᶜ ∪ Bᶜ"];
    VZ.make(el, {vb:"0 0 360 250",
      sliders:[{id:"k",label:"보기",min:0,max:5,val:0,show:function(k){return names[k];}}],
      draw:function(v){
        var k=v.k,r=52,c1=140,c2=220,cy=130,h=Math.sqrt(r*r-40*40),m=180;
        var rect='M24 30 H336 V226 H24 Z',cA='M'+(c1-r)+' '+cy+' a'+r+' '+r+' 0 1 0 '+(2*r)+' 0 a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0 Z',cB='M'+(c2-r)+' '+cy+' a'+r+' '+r+' 0 1 0 '+(2*r)+' 0 a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0 Z';
        var lens='M'+m+' '+(cy-h)+' A'+r+' '+r+' 0 0 1 '+m+' '+(cy+h)+' A'+r+' '+r+' 0 0 1 '+m+' '+(cy-h)+' Z';
        var g='<rect x="24" y="30" width="312" height="196" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.6"/>';
        var hi="rgba(239,68,68,.35)", bl="rgba(59,130,246,.32)", og="rgba(245,158,11,.38)";
        function fillOut(col,A,B){ var d=rect; if(A) d+=' '+cA; if(B) d+=' '+cB; return '<path d="'+d+'" fill="'+col+'" fill-rule="evenodd"/>'; }
        if(k===0){ g += '<path d="'+rect+'" fill="'+hi+'"/><path d="'+cA+'" fill="#f8fafc"/><path d="'+cB+'" fill="#f8fafc"/>'; }
        if(k===1) g += fillOut(bl,true,false);
        if(k===2) g += fillOut(og,false,true);
        if(k===3) g += fillOut(bl,true,false)+fillOut(og,false,true);
        if(k===4) g += '<path d="'+rect+'" fill="'+hi+'"/><path d="'+lens+'" fill="#f8fafc"/>';
        if(k===5) g += fillOut(hi,true,false)+fillOut(hi,false,true);
        g += '<circle cx="'+c1+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+C.a+'" stroke-width="2.4"/><circle cx="'+c2+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+C.b+'" stroke-width="2.4"/>';
        g += T(34,48,"U",{size:14,anchor:"start"})+T(110,cy-6,"A",{size:16,fill:C.a})+T(250,cy-6,"B",{size:16,fill:C.b});
        var U=40,nA=18,nB=14,nAB=6,nUn=nA+nB-nAB,out=U-nUn,ro="";
        if(k===0) ro="(A∪B)ᶜ : A 에도 B 에도 속하지 않는 원소 = "+U+" − "+nUn+" = <b>"+out+"</b>";
        if(k===1) ro="Aᶜ : A 가 아닌 원소 = "+U+" − "+nA+" = <b>"+(U-nA)+"</b>";
        if(k===2) ro="Bᶜ : B 가 아닌 원소 = "+U+" − "+nB+" = <b>"+(U-nB)+"</b>";
        if(k===3) ro="Aᶜ ∩ Bᶜ : 파랑과 주황이 <b>겹친 곳</b> = 바깥 영역 = <b>"+out+"</b><br>👉 0번 (A∪B)ᶜ 와 같은 영역이에요!";
        if(k===4) ro="(A∩B)ᶜ : 공통 부분만 빼고 전부 = "+U+" − "+nAB+" = <b>"+(U-nAB)+"</b>";
        if(k===5) ro="Aᶜ ∪ Bᶜ : 파랑·주황 중 하나라도 = ("+(U-nA)+" + "+(U-nB)+") − "+out+" = <b>"+((U-nA)+(U-nB)-out)+"</b><br>👉 4번 (A∩B)ᶜ 와 같은 영역이에요!";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"(A∪B)ᶜ 에 속하는 원소는 어떤 원소일까요?",opts:["A 에도 B 에도 속하지 않는 원소","A 와 B 중 하나만 속하는 원소","A 에 속하지 않는 원소"],ans:0,why:"A∪B 는 '적어도 하나에 속함'이니까 그 반대는 '둘 다에 속하지 않음'이에요."},
    {q:"'A 에 속하지 않고, 동시에 B 에도 속하지 않는다'를 집합 기호로 쓰면?",opts:["Aᶜ ∩ Bᶜ","Aᶜ ∪ Bᶜ","A ∩ B"],ans:0,why:"'동시에(그리고)'는 교집합 ∩ 이에요. 그래서 (A∪B)ᶜ = Aᶜ ∩ Bᶜ."},
    {q:"이번엔 (A∩B)ᶜ 를 말로 풀어 봐요. '둘 다에 속하는 것은 아니다'는 어떤 뜻일까요?",opts:["A 에 속하지 않거나 B 에 속하지 않는다","A 에도 B 에도 속하지 않는다","A 에 속한다"],ans:0,why:"둘 중 적어도 한쪽에 속하지 않으면 돼요. '~거나'는 합집합 ∪ !"},
    {q:"정리하면 여집합(ᶜ)을 괄호 안으로 넣을 때 ∪ 와 ∩ 는 어떻게 될까요?",opts:["서로 바뀐다","그대로이다","둘 다 ∪ 가 된다"],ans:0,why:"∪ ↔ ∩ 서로 맞바꿔요. 이게 드모르간의 법칙!"}
  ],
  example:{q:"전체집합 U 의 원소가 30개, n(A) = 12, n(B) = 10, n(A∩B) = 4 일 때, n((A∪B)ᶜ) 는?",steps:["먼저 합집합을 구해요: n(A∪B) = 12 + 10 − 4 = 18","(A∪B)ᶜ 는 U 에서 A∪B 를 뺀 나머지","n((A∪B)ᶜ) = 30 − 18","답: 12  (= n(Aᶜ∩Bᶜ) 와 같아요)"],ans:12,calc:function(){return 30-(12+10-4);}},
  quiz:[
    {q:"전체집합 U 의 원소가 50개, n(A) = 20, n(B) = 25, n(A∩B) = 10 일 때, n((A∪B)ᶜ) 는?",ans:15,calc:function(){return 50-(20+25-10);},hint:"n(A∪B) = 20+25−10 = 35 를 U 에서 빼요.",sol:"50−35 = 15"},
    {q:"전체집합 U 의 원소가 40개, n((A∪B)ᶜ) = 7, n(A) = 20, n(B) = 18 일 때, n(A∩B) 는?",ans:5,calc:function(){var un=40-7;return 20+18-un;},hint:"n(A∪B) = 40−7 = 33 이고, 33 = 20+18−n(A∩B).",sol:"20+18−33 = 5"},
    {q:"전체집합 U 에서 n(Aᶜ) = 35, n(Bᶜ) = 40, n(Aᶜ∩Bᶜ) = 20 일 때, n(Aᶜ∪Bᶜ) 는?",ans:55,calc:function(){return 35+40-20;},hint:"Aᶜ 와 Bᶜ 도 집합이에요! n(P∪Q) = n(P)+n(Q)−n(P∩Q) 를 그대로 써요.",sol:"35+40−20 = 55"}
  ]
});

/* ---------- 080 집합의 분배 법칙 ---------- */
Lessons.add(80, {
  emoji:"🧮",
  why:"수학에서 a×(b+c) = a×b + a×c 는 분배법칙이에요. 집합에도 똑같이 '괄호 밖의 것을 안으로 나눠 주는' 법칙이 있어요.<br>A 와 만나는 (B 또는 C) 는 'A 와 B 가 만나는 곳 또는 A 와 C 가 만나는 곳'이에요!",
  formula:"A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)<br>A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)",
  tip:"∩ 가 ∪ 를 만나면 ∩ 를 나눠 주고, ∪ 가 ∩ 를 만나면 ∪ 를 나눠 줘요.",
  vizCap:"왼쪽 그림 A∩(B∪C) 와 오른쪽 그림 (A∩B)∪(A∩C) 의 색칠된 모양이 똑같아요. 아래 숫자도 함께 확인하세요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 200",
      sliders:[{id:"x",label:"A∩B∩C",min:0,max:5,val:2},{id:"p",label:"A∩B 만",min:1,max:5,val:3}],
      draw:function(v){
        var r=34,cy=98,g="",q=2,x=v.x,p=v.p;
        function ct(cx){ return [[cx,cy-18],[cx-21,cy+16],[cx+21,cy+16]]; }
        var L=ct(90), R=ct(270);
        g += '<defs><clipPath id="cpA"><circle cx="'+L[0][0]+'" cy="'+L[0][1]+'" r="'+r+'"/></clipPath><clipPath id="cpB"><circle cx="'+R[1][0]+'" cy="'+R[1][1]+'" r="'+r+'"/></clipPath><clipPath id="cpC"><circle cx="'+R[2][0]+'" cy="'+R[2][1]+'" r="'+r+'"/></clipPath></defs>';
        g += '<g clip-path="url(#cpA)"><circle cx="'+L[1][0]+'" cy="'+L[1][1]+'" r="'+r+'" fill="rgba(239,68,68,.40)"/><circle cx="'+L[2][0]+'" cy="'+L[2][1]+'" r="'+r+'" fill="rgba(239,68,68,.40)"/></g>';
        g += '<g clip-path="url(#cpB)"><circle cx="'+R[0][0]+'" cy="'+R[0][1]+'" r="'+r+'" fill="rgba(239,68,68,.40)"/></g><g clip-path="url(#cpC)"><circle cx="'+R[0][0]+'" cy="'+R[0][1]+'" r="'+r+'" fill="rgba(239,68,68,.40)"/></g>';
        var cols=[C.a,C.b,C.c], nm=["A","B","C"], i;
        [L,R].forEach(function(S){ for(i=0;i<3;i++) g += circle(S[i][0],S[i][1],r,"none",cols[i],2.2); });
        for(i=0;i<3;i++){ g += T(L[i][0]+(i===0?0:(i===1?-24:24)),L[i][1]+(i===0?-14:24),nm[i],{size:13,fill:cols[i]}); g += T(R[i][0]+(i===0?0:(i===1?-24:24)),R[i][1]+(i===0?-14:24),nm[i],{size:13,fill:cols[i]}); }
        g += T(90,26,"A ∩ (B ∪ C)",{size:13})+T(270,26,"(A∩B) ∪ (A∩C)",{size:13})+T(180,108,"=",{size:26,fill:C.e});
        var ab=p+x, ac=q+x, left=p+q+x, right=ab+ac-x;
        var ro = "A∩B 는 "+ab+"개, A∩C 는 "+ac+"개, 둘의 공통(A∩B∩C)은 "+x+"개<br>왼쪽: A 안에서 B 또는 C → "+p+" + "+q+" + "+x+" = <b>"+left+"</b><br>오른쪽: "+ab+" + "+ac+" − "+x+" = <b>"+right+"</b> ✔ 같아요!";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"A∩(B∪C) 의 원소는 어떤 조건을 만족할까요?",opts:["A 에 속하면서, B 또는 C 에도 속한다","A 에 속하거나, B 와 C 에 모두 속한다","B 와 C 에만 속한다"],ans:0,why:"'A 이면서 (B 또는 C)' 라는 뜻이에요."},
    {q:"'A 이면서 B 또는 C' 는 '(A 이면서 B) 또는 (A 이면서 C)' 와 같은 말일까요?",opts:["같아요","달라요","상황에 따라 달라요"],ans:0,why:"예를 들어 '남학생이면서 (야구부 또는 축구부)' = '(남학생이면서 야구부) 또는 (남학생이면서 축구부)'."},
    {q:"그러면 A∩(B∪C) 는 어떻게 쓸 수 있을까요?",opts:["(A∩B) ∪ (A∩C)","(A∪B) ∩ (A∪C)","(A∩B) ∩ (A∩C)"],ans:0,why:"∩ A 를 B 와 C 에 각각 나눠 주면 ∪ 로 이어져요."},
    {q:"원소 개수로는 n(A∩(B∪C)) = n(A∩B) + n(A∩C) − ? 가 돼요. 물음표에 들어갈 것은?",opts:["n(A∩B∩C)","n(B∩C)","n(A)"],ans:0,why:"(A∩B) 와 (A∩C) 가 겹치는 부분은 A∩B∩C 이니까 두 번 센 만큼 한 번 빼요."}
  ],
  example:{q:"n(A∩B) = 9, n(A∩C) = 6, n(A∩B∩C) = 4 일 때, n(A∩(B∪C)) 는?",steps:["분배법칙: A∩(B∪C) = (A∩B) ∪ (A∩C)","두 집합의 교집합은 (A∩B)∩(A∩C) = A∩B∩C","n = 9 + 6 − 4 (겹친 4개는 두 번 셌으니까 한 번 빼기)","답: 11"],ans:11,calc:function(){return 9+6-4;}},
  quiz:[
    {q:"A = {1,2,3,4,5,6}, B = {2,4,6,8}, C = {3,6,9} 일 때, n(A∩(B∪C)) 는?",ans:4,calc:function(){var A=[1,2,3,4,5,6],B=[2,4,6,8],C=[3,6,9];var u=[];B.concat(C).forEach(function(x){if(u.indexOf(x)<0)u.push(x);});return A.filter(function(x){return u.indexOf(x)>=0;}).length;},hint:"B∪C = {2,3,4,6,8,9} 에서 A 에도 들어 있는 것만 세어요.",sol:"A∩(B∪C) = {2,3,4,6} → 4개"},
    {q:"n(A∩B) = 7, n(A∩C) = 6, n(A∩B∩C) = 3 일 때, n(A∩(B∪C)) 는?",ans:10,calc:function(){return 7+6-3;},hint:"(A∩B) ∪ (A∩C) 의 개수예요. 겹친 3개는 한 번 빼요.",sol:"7+6−3 = 10"},
    {q:"A = {1,2,3,4,5}, B = {4,5,6,7}, C = {5,6,7,8} 일 때, 분배법칙 A∪(B∩C) = (A∪B)∩(A∪C) 를 이용해 n(A∪(B∩C)) 를 구하면?",ans:7,calc:function(){var A=[1,2,3,4,5],B=[4,5,6,7],C=[5,6,7,8];var AB=A.concat(B.filter(function(x){return A.indexOf(x)<0;})),AC=A.concat(C.filter(function(x){return A.indexOf(x)<0;}));return AB.filter(function(x){return AC.indexOf(x)>=0;}).length;},hint:"B∩C = {5,6,7}. A 와 합치면?",sol:"A∪{5,6,7} = {1,2,3,4,5,6,7} → 7개"}
  ]
});

/* ---------- 081 산술-기하평균 공식 ---------- */
Lessons.add(81, {
  emoji:"🎯",
  why:"끈 한 줄로 직사각형 울타리를 만들 때, 가로·세로를 어떻게 나누면 땅이 가장 넓을까요?<br>답은 <b>정사각형</b>! 이 사실이 '두 수의 평균은 곱의 제곱근보다 크거나 같다'는 부등식으로 숨어 있어요.",
  formula:"a > 0, b > 0 일 때<br>(a + b)/2 ≥ √(ab)  (등호는 a = b 일 때)",
  tip:"덧셈 평균(산술) ≥ 곱셈 평균(기하). 합이 일정하면 곱은 같을 때 최대, 곱이 일정하면 합은 같을 때 최소!",
  vizCap:"a, b 를 바꿔 보세요. 왼쪽 직사각형(a×b)과 같은 둘레의 정사각형(한 변 (a+b)/2)을 비교해요. 정사각형이 늘 크거나 같아요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 230",
      sliders:[{id:"a",label:"a",min:1,max:10,val:3},{id:"b",label:"b",min:1,max:10,val:9}],
      draw:function(v){
        var a=v.a,b=v.b,s=14,am=(a+b)/2,gm=Math.sqrt(a*b),y0=190,g="";
        g += VZ.rect(20,y0-b*s,a*s,b*s,C.a2,C.a,2)+T(20+a*s/2,y0+16,"가로 a="+a,{size:11})+T(20+a*s+8,y0-b*s/2+4,"세로 b="+b,{size:11,anchor:"start"});
        g += VZ.rect(195,y0-am*s,am*s,am*s,C.b2,C.b,2)+T(195+am*s/2,y0+16,"한 변 (a+b)/2 = "+fmt(am),{size:11});
        g += T(60,30,"직사각형 넓이 ab = "+(a*b),{size:12,fill:C.a,anchor:"start"})+T(205,30,"정사각형 넓이 = "+fmt(am*am),{size:12,fill:C.b,anchor:"start"});
        var ro = "산술평균 (a+b)/2 = <b>"+fmt(am)+"</b> , 기하평균 √(ab) = <b>"+fmt(gm)+"</b><br>"+(a===b?"a = b 이므로 둘이 <b>딱 같아요</b> (등호 성립!)":"산술평균이 더 커요 → (a+b)/2 ≥ √(ab) ✔");
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"둘레가 같은 직사각형들 중 넓이가 가장 큰 모양은?",opts:["정사각형","아주 길쭉한 직사각형","넓이는 모두 같다"],ans:0,why:"가로와 세로가 같을 때 넓이가 최대예요."},
    {q:"가로 a, 세로 b 인 직사각형과 둘레가 같은 정사각형의 한 변은 얼마일까요?",opts:["(a+b)/2","a+b","√(ab)"],ans:0,why:"둘레는 2(a+b) 로 같아야 하니 정사각형은 한 변이 (a+b)/2 예요."},
    {q:"정사각형이 직사각형보다 넓이가 크거나 같으니 부등식으로 쓰면?",opts:["ab ≤ ((a+b)/2)²","ab ≥ ((a+b)/2)²","ab = ((a+b)/2)²"],ans:0,why:"직사각형 넓이 ab 가 정사각형 넓이 ((a+b)/2)² 이하예요."},
    {q:"양변에 양수의 제곱근을 취하면 어떤 공식이 될까요?",opts:["√(ab) ≤ (a+b)/2","√(ab) ≥ (a+b)/2","√(ab) = a+b"],ans:0,why:"a, b 가 양수라 부등호 방향은 그대로! 산술평균 ≥ 기하평균. 등호는 a = b 일 때예요."}
  ],
  example:{q:"x > 0 일 때, x + 16/x 의 최솟값은?",steps:["x 와 16/x 는 모두 양수이고, 곱은 x × 16/x = 16 (일정!)","산술-기하: x + 16/x ≥ 2√(x × 16/x) = 2√16 = 8","등호는 x = 16/x, 즉 x = 4 일 때 성립해요.","답: 최솟값 8"],ans:8,calc:function(){return 2*Math.sqrt(16);}},
  quiz:[
    {q:"a = 4, b = 9 일 때, 산술평균 (a+b)/2 에서 기하평균 √(ab) 를 뺀 값은?",ans:0.5,calc:function(){return (4+9)/2-Math.sqrt(4*9);},hint:"6.5 와 √36 = 6 을 비교해요.",sol:"6.5 − 6 = 0.5"},
    {q:"a > 0, b > 0 이고 ab = 36 일 때, a + b 의 최솟값은?",ans:12,calc:function(){return 2*Math.sqrt(36);},hint:"a + b ≥ 2√(ab) 이에요.",sol:"2√36 = 12 (a=b=6 일 때)"},
    {q:"x > 0 일 때, 4x + 25/x 의 최솟값은?",ans:20,calc:function(){return 2*Math.sqrt(4*25);},hint:"함정! 4x 와 25/x 를 한 쌍으로 보면 곱이 4x × 25/x = 100 으로 일정해요.",sol:"4x + 25/x ≥ 2√100 = 20"}
  ]
});

/* ---------- 082 부분분수 공식 ---------- */
Lessons.add(82, {
  emoji:"🪜",
  why:"1/(1×2) + 1/(2×3) + 1/(3×4) + … 이런 긴 덧셈을 일일이 통분하면 끝이 없어요.<br>그런데 각 분수를 <b>두 조각의 뺄셈</b>으로 쪼개면 중간이 줄줄이 사라져서 순식간에 답이 나와요!",
  formula:"1/(AB) = 1/(B−A) × ( 1/A − 1/B )<br>특히 1/(n(n+1)) = 1/n − 1/(n+1)",
  tip:"앞뒤가 서로 지워지는 '망원경 합'! 분모의 두 수 차이로 앞에 나눠 주기.",
  vizCap:"항의 개수 N 을 늘려 보세요 (▶ 자동 재생). 길이 1 짜리 막대가 1/(1·2), 1/(2·3), … 로 잘리고, 남은 조각이 1/(N+1) 이에요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 200", play:"n", playMs:4000,
      sliders:[{id:"n",label:"항의 개수 N",min:1,max:12,val:4}],
      draw:function(v){
        var N=v.n,W=300,x0=30,y0=90,h=40,g="",k,x=x0,w;
        for(k=1;k<=N;k++){
          w=W/(k*(k+1));
          g += VZ.rect(x,y0,w,h,k%2?C.a2:C.b2,k%2?C.a:C.b,1.4);
          if(k<=3) g += T(x+w/2,y0-8,"1/"+(k*(k+1)),{size:11});
          x+=w;
        }
        w=W/(N+1);
        g += VZ.rect(x,y0,w,h,"#f1f5f9","#94a3b8",1.4)+T(x+w/2,y0+h+16,"남은 1/"+(N+1),{size:11,fill:"#64748b"});
        g += T(x0,y0+h+34,"0",{size:11,fill:"#64748b"})+T(x0+W,y0+h+34,"1",{size:11,fill:"#64748b"})+T(180,36,"길이 1 인 막대를 1/(1·2), 1/(2·3), … 순서로 잘라 가요",{size:12});
        var s=N/(N+1);
        var ro = "1/(1·2) + … + 1/("+N+"·"+(N+1)+") = (1 − 1/2) + (1/2 − 1/3) + … + (1/"+N+" − 1/"+(N+1)+")<br>가운데가 다 지워져서 1 − 1/"+(N+1)+" = <b>"+N+"/"+(N+1)+"</b> ≈ "+fmt(s);
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"1/2 − 1/3 을 통분해서 계산하면?",opts:["1/6","1/5","−1/1"],ans:0,why:"3/6 − 2/6 = 1/6. 그리고 6 = 2×3 이에요!"},
    {q:"일반적으로 1/n − 1/(n+1) 을 통분하면?",opts:["1/(n(n+1))","1/(n+1)","1/n²"],ans:0,why:"((n+1) − n)/(n(n+1)) = 1/(n(n+1)). 분자가 1 로 딱 떨어져요."},
    {q:"그러면 1/(1·2) + 1/(2·3) + 1/(3·4) = (1−1/2) + (1/2−1/3) + (1/3−1/4) 이에요. 가운데 항들은 어떻게 될까요?",opts:["서로 지워져서 1 − 1/4 만 남아요","모두 더해져서 커져요","그대로 남아요"],ans:0,why:"−1/2 와 +1/2, −1/3 과 +1/3 이 짝으로 사라져요. 합은 3/4!"},
    {q:"분모의 두 수 차이가 3 일 때, 예를 들어 1/(1·4) = (1/3)(1 − 1/4) 가 맞아요. 이렇게 일반화하면 1/(AB) 는?",opts:["1/(B−A) × (1/A − 1/B)","(1/A − 1/B)","1/(A+B) × (1/A − 1/B)"],ans:0,why:"1/A − 1/B = (B−A)/(AB) 이니까 양변을 (B−A) 로 나눠 주면 돼요."}
  ],
  example:{q:"1/(1×2) + 1/(2×3) + 1/(3×4) + 1/(4×5) 의 값은?",steps:["각 항을 쪼개요: 1/(k(k+1)) = 1/k − 1/(k+1)","(1−1/2) + (1/2−1/3) + (1/3−1/4) + (1/4−1/5)","가운데가 모두 지워지고 1 − 1/5 만 남아요.","답: 4/5 = 0.8"],ans:0.8,calc:function(){var s=0,k;for(k=1;k<=4;k++)s+=1/(k*(k+1));return Math.round(s*100)/100;}},
  quiz:[
    {q:"1/(1×2) + 1/(2×3) + … + 1/(19×20) 의 값은?",ans:0.95,calc:function(){var s=0,k;for(k=1;k<=19;k++)s+=1/(k*(k+1));return Math.round(s*100)/100;},hint:"1 − 1/20 이 돼요.",sol:"1 − 1/20 = 19/20 = 0.95"},
    {q:"1/(1×3) + 1/(3×5) + 1/(5×7) + … + 1/(23×25) 의 값은? (소수로)",ans:0.48,calc:function(){var s=0,k;for(k=1;k<=23;k+=2)s+=1/(k*(k+2));return Math.round(s*100)/100;},hint:"분모의 차이가 2 이니까 1/(AB) = ½(1/A − 1/B). 맨 앞 1 과 맨 뒤 1/25 만 남아요.",sol:"½(1 − 1/25) = ½ × 24/25 = 12/25 = 0.48"},
    {q:"1/(1×4) + 1/(4×7) + 1/(7×10) 의 값은? (소수로)",ans:0.3,calc:function(){var s=1/(1*4)+1/(4*7)+1/(7*10);return Math.round(s*100)/100;},hint:"함정! 분모의 차이가 3 이라서 각 항은 (1/3)(1/A − 1/B). 앞에 1/3 을 곱하는 걸 잊지 마세요.",sol:"(1/3)(1 − 1/10) = (1/3)(9/10) = 3/10 = 0.3"}
  ]
});

})();
