/* 집필 B (w2): 공식 18~31 */
(function(){
var C = VZ.C, T = VZ.T, poly = VZ.poly, line = VZ.line, fmt = VZ.fmt, circ = VZ.circle, rect = VZ.rect, path = VZ.path;
function sg(x){ return String(x).replace("-","−"); }
function dot(x,y,col){ return circ(x,y,4,col||C.e,"#fff",1.2); }
function r2(x){ return Math.round(x*100)/100; }
/* 쌓기나무(단위 정육면체) 그리기: nx(가로) × nd(깊이) × nz(높이), 한 칸 u px */
function blocks(nx,nd,nz,u,VW,VH){
  var dx=u*0.5, dy=u*0.4, W=nx*u+nd*dx, H=nz*u+nd*dy, ox=(VW-W)/2, yb=(VH+H)/2, g="", z, d, i, x, y;
  for(z=0;z<nz;z++) for(d=nd-1;d>=0;d--) for(i=0;i<nx;i++){
    x=ox+i*u+d*dx; y=yb-z*u-d*dy;
    g += poly([[x,y],[x+u,y],[x+u,y-u],[x,y-u]],"#bfdbfe","#3b82f6",{w:0.8});
    g += poly([[x,y-u],[x+u,y-u],[x+u+dx,y-u-dy],[x+dx,y-u-dy]],"#dbeafe","#3b82f6",{w:0.8});
    g += poly([[x+u,y],[x+u+dx,y-dy],[x+u+dx,y-u-dy],[x+u,y-u]],"#93c5fd","#3b82f6",{w:0.8});
  }
  return {g:g, ox:ox, yb:yb, W:W, H:H};
}

/* ---------- 018 오일러의 다면체 정리 ---------- */
var SH = [
  {n:"삼각뿔",F:4,V:[[180,40],[90,185],[270,185],[195,140]],E:[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],H:[]},
  {n:"정육면체",F:6,V:[[100,190],[200,190],[200,90],[100,90],[160,150],[260,150],[260,50],[160,50]],E:[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]],H:[4,7,8]},
  {n:"삼각기둥",F:5,V:[[90,190],[210,190],[150,115],[160,145],[280,145],[220,70]],E:[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],[0,3],[1,4],[2,5]],H:[3,5,6]},
  {n:"사각뿔",F:5,V:[[100,185],[230,185],[290,140],[160,140],[200,40]],E:[[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]],H:[2,3,7]},
  {n:"정팔면체",F:8,V:[[180,25],[180,210],[85,125],[275,125],[160,165],[200,85]],E:[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[4,3],[3,5],[5,2]],H:[]}
];
Lessons.add(18, {
  emoji:"💎",
  why:"주사위, 피라미드, 보석… 모양은 달라도 <b>꼭짓점·모서리·면</b>의 개수를 세어 보면 신기한 규칙이 숨어 있어요.<br>수학자 오일러가 발견한 이 규칙으로 모서리 수를 세지 않고도 알아낼 수 있어요!",
  formula:"볼록다면체에서 (꼭짓점 수) − (모서리 수) + (면의 수) = 2<br><b>V − E + F = 2</b>",
  tip:"V(꼭짓점) − E(모서리) + F(면) = 2. 어떤 볼록다면체든 항상 2!",
  vizCap:"도형을 바꿔 가며 꼭짓점(빨간 점)·모서리(선)·면의 수를 확인하고 V − E + F 를 계산해 보세요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240", sliders:[{id:"i",label:"도형",min:0,max:4,val:1,show:function(i){return SH[i].n;}}],
      draw:function(v){
        var s=SH[v.i], g="", k;
        for(k=0;k<s.E.length;k++){
          var p=s.V[s.E[k][0]], q=s.V[s.E[k][1]], hid=s.H.indexOf(k)>=0;
          g += line(p[0],p[1],q[0],q[1],hid?"#94a3b8":C.ink,2,hid?"5 4":null);
        }
        for(k=0;k<s.V.length;k++) g += dot(s.V[k][0],s.V[k][1]);
        var V=s.V.length, E=s.E.length, F=s.F;
        g += T(180,232,"꼭짓점 V="+V+"  ·  모서리 E="+E+"  ·  면 F="+F,{size:13});
        var ro="<b>"+s.n+"</b>: V − E + F = "+V+" − "+E+" + "+F+" = <b>"+(V-E+F)+"</b><br>👉 다른 도형으로 바꿔도 결과는 늘 2예요!";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"삼각뿔은 꼭짓점 4개, 모서리 6개, 면 4개예요. 꼭짓점 − 모서리 + 면 = ?",opts:["2","4","6"],ans:0,why:"4 − 6 + 4 = 2. 먼저 한 번 계산해 봐요."},
    {q:"정육면체는 꼭짓점 8개, 모서리 12개, 면 6개예요. 8 − 12 + 6 = ?",opts:["2","14","26"],ans:0,why:"8 − 12 + 6 = 2. 이번에도 2! (14는 8+6, 26은 모두 더한 값이에요.)"},
    {q:"삼각기둥은 꼭짓점 6개, 모서리 9개, 면 5개예요. 6 − 9 + 5 = ?",opts:["2","1","3"],ans:0,why:"6 − 9 + 5 = 2. 모양이 달라도 또 2가 나와요!"},
    {q:"그렇다면 볼록다면체의 (꼭짓점 수) − (모서리 수) + (면의 수)는 항상 얼마일까요?",opts:["2","도형마다 다르다","면의 수와 같다"],ans:0,why:"V − E + F = 2. 이것이 오일러의 다면체 정리예요. 이 식으로 모서리 수 E = V + F − 2 도 구할 수 있어요."}
  ],
  example:{q:"육각기둥은 꼭짓점이 12개, 면이 8개예요. 모서리는 몇 개일까요?",steps:["오일러 공식: V − E + F = 2","V = 12, F = 8 을 넣어요: 12 − E + 8 = 2","20 − E = 2 이므로 E = 18","답: 18개 (위·아래 육각형 모서리 6+6 과 옆 모서리 6 을 더해도 18!)"],ans:18,calc:function(){return 12+8-2;}},
  quiz:[
    {q:"꼭짓점이 8개, 면이 6개인 볼록다면체(정육면체)의 모서리는 몇 개일까요?",ans:12,calc:function(){return 8+6-2;},hint:"V − E + F = 2 에서 E = V + F − 2 예요.",sol:"8 − E + 6 = 2 → E = 12"},
    {q:"오각뿔은 꼭짓점이 6개, 면이 6개예요. 모서리는 몇 개일까요?",ans:10,calc:function(){return 6+6-2;},hint:"E = V + F − 2 에 6과 6을 넣어요.",sol:"6 − E + 6 = 2 → E = 10"},
    {q:"어떤 볼록다면체의 꼭짓점이 12개, 모서리가 30개예요. 면은 몇 개일까요?",ans:20,calc:function(){return 2-12+30;},hint:"V − E + F = 2 → F = 2 − V + E. 부호를 조심하세요!",sol:"12 − 30 + F = 2 → F = 20"}
  ]
});

/* ---------- 019 정육면체의 겉넓이 ---------- */
Lessons.add(19, {
  emoji:"🎁",
  why:"한 모서리가 a인 정육면체 선물 상자를 포장지로 딱 맞게 싸려고 해요. 포장지가 얼마나 필요할까요?<br>상자를 <b>펼쳐 보면</b> 답이 한눈에 보여요!",
  formula:"정육면체의 겉넓이 = 6 × (한 면의 넓이) = 6a²",
  tip:"정사각형 6장을 이어 붙인 전개도! 한 면 × 6",
  vizCap:"'칠한 면'을 0에서 6까지 밀거나 ▶ 를 눌러 면을 하나씩 채워 보세요. 한 모서리 a 도 바꿔 보세요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240", play:"n", playMs:3500,
      sliders:[{id:"a",label:"한 모서리 a",min:1,max:8,val:4,unit:"cm"},{id:"n",label:"칠한 면",min:0,max:6,val:0,show:function(n){return n+"개";}}],
      draw:function(v){
        var a=v.a,n=v.n,s=10+a*5,ox=(360-4*s)/2,oy=(240-3*s)/2,cells=[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]],g="",i;
        for(i=0;i<6;i++){
          var c=cells[i], x=ox+c[0]*s, y=oy+c[1]*s;
          g += rect(x,y,s,s,i<n?C.b2:"#f1f5f9",C.ink,1.6);
          if(i<n) g += T(x+s/2,y+s/2+4,s>=30?("a²="+a*a):"a²",{size:11});
        }
        var ro = n===0 ? "정육면체를 펼치면 똑같은 정사각형이 <b>6장</b>! 한 면의 넓이 a² = "+a+"×"+a+" = <b>"+(a*a)+"cm²</b><br>👉 '칠한 면'을 늘려 보세요."
          : n<6 ? n+"장 칠함 → "+n+" × "+(a*a)+" = <b>"+(n*a*a)+"cm²</b>"
          : "6장 모두 칠함 → 겉넓이 = 6 × a² = 6 × "+(a*a)+" = <b>"+(6*a*a)+"cm²</b> 🎉";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"정육면체의 면은 모두 몇 개일까요?",opts:["6개","4개","8개"],ans:0,why:"위·아래, 앞·뒤, 왼쪽·오른쪽 → 6개. (8개는 꼭짓점의 수예요.)"},
    {q:"정육면체의 각 면은 어떤 도형일까요?",opts:["크기가 같은 정사각형","직사각형","삼각형"],ans:0,why:"6개의 면이 모두 합동인 정사각형이에요."},
    {q:"한 모서리가 a 일 때, 한 면의 넓이는?",opts:["a²","2a","4a"],ans:0,why:"정사각형의 넓이는 한 변 × 한 변 = a × a = a²."},
    {q:"그러면 6개 면의 넓이를 모두 더한 겉넓이는?",opts:["6a²","a²","6a"],ans:0,why:"a² 가 6장이니까 6 × a² = 6a². 이것이 정육면체의 겉넓이예요!"}
  ],
  example:{q:"한 모서리가 3cm인 정육면체의 겉넓이는? (cm²)",steps:["한 면의 넓이: 3 × 3 = 9","면이 6개이니까 6 을 곱해요: 9 × 6 = 54","답: 54cm²"],ans:54,calc:function(){return 6*3*3;}},
  quiz:[
    {q:"한 모서리가 5cm인 정육면체의 겉넓이는? (cm²)",ans:150,calc:function(){return 6*5*5;},hint:"한 면은 5×5 = 25, 면이 6개예요.",sol:"6×25 = 150"},
    {q:"한 모서리가 9cm인 정육면체의 겉넓이는? (cm²)",ans:486,calc:function(){return 6*9*9;},hint:"9×9 = 81 에 6을 곱해요.",sol:"6×81 = 486"},
    {q:"겉넓이가 96cm²인 정육면체의 한 모서리의 길이는? (cm)",ans:4,calc:function(){return Math.sqrt(96/6);},hint:"거꾸로! 먼저 96 ÷ 6 으로 한 면의 넓이를 구하고, 제곱해서 그 수가 되는 수를 찾아요.",sol:"96÷6 = 16 = a² → a = 4"}
  ]
});

/* ---------- 020 정육면체의 부피 ---------- */
Lessons.add(20, {
  emoji:"🧊",
  why:"한 모서리가 3cm인 얼음 조각을 1cm 크기 작은 얼음 알갱이로 나누면 몇 개가 나올까요?<br>알갱이를 <b>한 층씩 쌓아</b> 보면 부피 공식이 저절로 보여요.",
  formula:"정육면체의 부피 = 한 모서리 × 한 모서리 × 한 모서리 = a³",
  tip:"밑면 한 층(a×a)을 a층 쌓기 → a × a × a",
  vizCap:"한 모서리 a 를 정하고 '쌓은 층'을 늘려 보세요. 한 층에 a×a 개씩, a층이 되면 정육면체 완성!",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240", play:"L", playMs:3500,
      sliders:[{id:"a",label:"한 모서리 a",min:1,max:5,val:3,unit:"칸"},{id:"L",label:"쌓은 층",min:1,max:5,val:1,unit:"층"}],
      draw:function(v){
        var a=v.a, k=Math.min(v.L,a), u=Math.min(32,200/(a+0.4*a)), b=blocks(a,a,k,u,360,240);
        var one=a*a, ro="한 층 = "+a+" × "+a+" = <b>"+one+"개</b>, 쌓은 층 = "+k+"층 → "+one+" × "+k+" = <b>"+(one*k)+"개</b>";
        if(k===a) ro += "<br>🎉 정육면체 완성! "+a+" × "+a+" × "+a+" = a³ = <b>"+(a*a*a)+"</b>";
        else ro += "<br>👉 '쌓은 층'을 "+a+"까지 늘려 보세요.";
        return {g:b.g+T(180,228,"쌓은 층 "+k+" / "+a+"층",{size:12}), ro:ro};
      }});
  },
  derive:[
    {q:"한 모서리가 a 인 정육면체의 맨 아래 한 층에는 작은 정육면체가 몇 개 깔릴까요?",opts:["a × a 개","a 개","a + a 개"],ans:0,why:"가로 a줄, 세로 a줄이니까 a × a = a² 개예요."},
    {q:"이 한 층을 몇 층 쌓아야 높이가 a 가 될까요?",opts:["a층","2층","a²층"],ans:0,why:"높이도 모서리와 같은 a 이므로 a층을 쌓아요."},
    {q:"전체 작은 정육면체의 수, 즉 부피는?",opts:["a × a × a = a³","a × 3","a × a"],ans:0,why:"한 층(a²개) × a층 = a³. 한 모서리를 세 번 곱하는 것이 정육면체의 부피예요!"}
  ],
  example:{q:"한 모서리가 3cm인 정육면체의 부피는? (cm³)",steps:["한 층에 3 × 3 = 9 개","3층을 쌓으니 9 × 3 = 27","즉 3 × 3 × 3 = 27","답: 27cm³ (부피 단위는 cm³!)"],ans:27,calc:function(){return 3*3*3;}},
  quiz:[
    {q:"한 모서리가 4cm인 정육면체의 부피는? (cm³)",ans:64,calc:function(){return 4*4*4;},hint:"4를 세 번 곱해요. 4×4 = 16, 그다음은?",sol:"4×4×4 = 64"},
    {q:"부피가 125cm³인 정육면체의 한 모서리의 길이는? (cm)",ans:5,calc:function(){return Math.round(Math.cbrt(125));},hint:"세 번 곱해서 125가 되는 수는? 5×5 = 25, 25×5 = ?",sol:"5×5×5 = 125 → 5"},
    {q:"정육면체의 한 모서리를 2배로 늘리면 부피는 몇 배가 될까요? (배)",ans:8,calc:function(){return Math.pow(2,3);},hint:"함정! 2배가 아니에요. (2a)×(2a)×(2a) 를 계산해 보세요.",sol:"(2a)³ = 8a³ → 8배"}
  ]
});

/* ---------- 021 직육면체의 겉넓이 ---------- */
Lessons.add(21, {
  emoji:"📦",
  why:"택배 상자를 포장지로 감싸려면 상자의 겉면 전체 넓이를 알아야 해요.<br>직육면체는 면이 6개인데, <b>마주 보는 면끼리 크기가 똑같아서</b> 세 쌍만 구하면 돼요!",
  formula:"직육면체의 겉넓이 = 2 × (ab + bh + ha)<br>(가로 a, 세로 b, 높이 h)",
  tip:"세 쌍(밑면·앞뒤·옆면)의 넓이를 더해서 2배!",
  vizCap:"전개도에서 같은 색 두 장은 크기가 같아요. a, b, h 를 바꿔 보며 세 쌍의 넓이를 확인해요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240",
      sliders:[{id:"a",label:"가로 a",min:1,max:8,val:4},{id:"b",label:"세로 b",min:1,max:8,val:3},{id:"h",label:"높이 h",min:1,max:8,val:2}],
      draw:function(v){
        var a=v.a,b=v.b,h=v.h,s=Math.min(330/(2*a+2*h),215/(b+2*h)),W=(2*a+2*h)*s,H=(b+2*h)*s,ox=(360-W)/2,oy=(240-H)/2,g="";
        function R(gx,gy,gw,gh,col,txt){
          var x=ox+gx*s,y=oy+gy*s,w=gw*s,hh=gh*s, r=rect(x,y,w,hh,col,C.ink,1.4);
          if(w>=20&&hh>=14) r += T(x+w/2,y+hh/2+4,txt,{size:11});
          return r;
        }
        g += R(h,h,a,b,C.c2,a*b) + R(2*h+a,h,a,b,C.c2,a*b);
        g += R(h,h+b,a,h,C.a2,a*h) + R(h,0,a,h,C.a2,a*h);
        g += R(0,h,h,b,C.b2,b*h) + R(h+a,h,h,b,C.b2,b*h);
        var S=2*(a*b+b*h+h*a);
        var ro="🟦 위·아래: "+a+"×"+b+" = "+(a*b)+" (2장) · 🟩 앞·뒤: "+a+"×"+h+" = "+(a*h)+" (2장) · 🟧 양옆: "+b+"×"+h+" = "+(b*h)+" (2장)<br>겉넓이 = 2 × ("+(a*b)+" + "+(b*h)+" + "+(a*h)+") = 2 × "+(a*b+b*h+h*a)+" = <b>"+S+"</b>";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"직육면체의 6개 면 중 크기가 똑같은 면은 몇 쌍일까요?",opts:["3쌍","2쌍","6쌍"],ans:0,why:"위·아래, 앞·뒤, 왼쪽·오른쪽. 마주 보는 면끼리 합동이라 3쌍이에요."},
    {q:"가로 a, 세로 b, 높이 h 인 직육면체에서 위·아래 면 한 장의 넓이는?",opts:["a × b","a × h","b × h"],ans:0,why:"위·아래 면은 가로 × 세로 = ab 예요."},
    {q:"앞·뒤 면 한 장은 a × h, 양옆 면 한 장은 b × h 예요. 세 쌍의 면 한 장씩의 넓이를 더하면?",opts:["ab + ah + bh","abh","a + b + h"],ans:0,why:"세 가지 면 한 장씩의 넓이 합은 ab + bh + ha 예요."},
    {q:"각 면이 2장씩이니까 전체 겉넓이는?",opts:["2(ab + bh + ha)","ab + bh + ha","abh"],ans:0,why:"세 쌍 모두 2장씩이므로 (ab+bh+ha)의 2배. 이것이 직육면체의 겉넓이예요!"}
  ],
  example:{q:"가로 5cm, 세로 3cm, 높이 2cm인 직육면체의 겉넓이는? (cm²)",steps:["세 쌍의 넓이: 5×3 = 15, 3×2 = 6, 2×5 = 10","한 장씩 더하면 15 + 6 + 10 = 31","2배 하면 2 × 31 = 62","답: 62cm²"],ans:62,calc:function(){return 2*(5*3+3*2+2*5);}},
  quiz:[
    {q:"가로 3cm, 세로 4cm, 높이 5cm인 직육면체의 겉넓이는? (cm²)",ans:94,calc:function(){return 2*(3*4+4*5+5*3);},hint:"3×4, 4×5, 5×3 을 구해서 더한 뒤 2배!",sol:"2×(12+20+15) = 94"},
    {q:"가로 2cm, 세로 5cm, 높이 6cm인 직육면체의 겉넓이는? (cm²)",ans:104,calc:function(){return 2*(2*5+5*6+6*2);},hint:"2×5, 5×6, 6×2 를 더한 뒤 2배!",sol:"2×(10+30+12) = 104"},
    {q:"뚜껑이 없는 상자예요. 가로 6cm, 세로 4cm, 높이 3cm일 때 상자 겉면의 넓이는? (cm²)",ans:84,calc:function(){return 2*(6*4+4*3+3*6)-6*4;},hint:"함정! 뚜껑(위쪽 면 6×4)은 빼요. 전체 겉넓이에서 한 면(24)을 빼면 돼요.",sol:"2×(24+12+18) − 24 = 108 − 24 = 84"}
  ]
});

/* ---------- 022 직육면체의 부피 ---------- */
Lessons.add(22, {
  emoji:"🧱",
  why:"가로·세로·높이가 다른 수조에 물이 얼마나 들어갈까요?<br>1cm 크기 쌓기나무로 수조를 가득 채운다고 상상하면, 필요한 쌓기나무의 개수가 곧 <b>부피</b>예요.",
  formula:"직육면체의 부피 = 가로 × 세로 × 높이 = abh",
  tip:"밑면(가로×세로)에 높이를 곱하면 끝!",
  vizCap:"가로·세로·높이를 바꿔 보세요. 밑면 한 층의 개수에 층 수(높이)를 곱한 값이 전체 개수예요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240",
      sliders:[{id:"a",label:"가로 a",min:1,max:6,val:4,unit:"칸"},{id:"b",label:"세로 b",min:1,max:6,val:3,unit:"칸"},{id:"h",label:"높이 h",min:1,max:6,val:2,unit:"칸"}],
      draw:function(v){
        var a=v.a,b=v.b,h=v.h,u=Math.min(36,300/(a+0.5*b),190/(h+0.4*b)), bl=blocks(a,b,h,u,360,240);
        var ro="한 층: "+a+" × "+b+" = <b>"+(a*b)+"개</b> → "+h+"층 쌓으면 "+(a*b)+" × "+h+" = <b>"+(a*b*h)+"개</b><br>부피 = "+a+" × "+b+" × "+h+" = <b>"+(a*b*h)+"</b>";
        return {g:bl.g, ro:ro};
      }});
  },
  derive:[
    {q:"가로 4칸, 세로 3칸인 바닥(밑면)에 쌓기나무를 가득 깔면 한 층에 몇 개일까요?",opts:["12개","7개","3개"],ans:0,why:"4 × 3 = 12개. (7개는 더한 값이에요.) 한 층의 개수 = 밑면의 넓이!"},
    {q:"이 한 층을 높이 2칸만큼, 즉 2층 쌓으면 모두 몇 개일까요?",opts:["24개","14개","12개"],ans:0,why:"12개짜리 층이 2개니까 12 × 2 = 24개."},
    {q:"그러면 가로 a, 세로 b, 높이 h 인 직육면체의 쌓기나무 수, 즉 부피는?",opts:["a × b × h","a + b + h","a × b"],ans:0,why:"(밑면의 개수 ab) × (층 수 h) = abh. 이것이 직육면체의 부피예요!"}
  ],
  example:{q:"가로 7cm, 세로 3cm, 높이 2cm인 직육면체의 부피는? (cm³)",steps:["밑면의 넓이: 7 × 3 = 21","높이를 곱해요: 21 × 2 = 42","답: 42cm³"],ans:42,calc:function(){return 7*3*2;}},
  quiz:[
    {q:"가로 6cm, 세로 4cm, 높이 5cm인 직육면체의 부피는? (cm³)",ans:120,calc:function(){return 6*4*5;},hint:"6 × 4 = 24 를 먼저, 그다음 × 5.",sol:"6×4×5 = 120"},
    {q:"밑면의 넓이가 24cm², 높이가 7cm인 직육면체의 부피는? (cm³)",ans:168,calc:function(){return 24*7;},hint:"밑면의 넓이는 이미 (가로 × 세로)예요. 높이만 곱하면 돼요.",sol:"24×7 = 168"},
    {q:"가로 40cm, 세로 30cm, 높이 50cm인 수조에 물을 가득 채우면 몇 L일까요? (1L = 1000cm³)",ans:60,calc:function(){return 40*30*50/1000;},hint:"함정! 부피는 cm³ 로 먼저 구하고, 1000cm³ = 1L 로 바꿔요.",sol:"40×30×50 = 60000cm³ ÷ 1000 = 60L"}
  ]
});

function ell(cx,cy,rx,ry,fill,stroke,w,dash){
  return '<ellipse cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" rx="'+rx.toFixed(1)+'" ry="'+ry.toFixed(1)+'" fill="'+(fill||"none")+'" stroke="'+(stroke||C.ink)+'" stroke-width="'+(w||1.6)+'"'+(dash?' stroke-dasharray="'+dash+'"':"")+'/>';
}

/* ---------- 023 원기둥의 겉넓이 ---------- */
Lessons.add(23, {
  emoji:"🥫",
  why:"참치 캔에 라벨을 붙이고 뚜껑까지 만들려면 종이와 철판이 얼마나 필요할까요?<br>원기둥을 가위로 잘라 펼치면 <b>원 2개와 직사각형 1개</b>가 나와요.",
  formula:"원기둥의 겉넓이 = 2 × (밑면의 넓이) + (옆면의 넓이) = 2πr² + 2πrh",
  tip:"옆면은 '가로 = 밑면의 둘레(2πr), 세로 = 높이(h)'인 직사각형!",
  vizCap:"'펼치기'를 끝까지 밀거나 ▶ 를 눌러 보세요. 옆면이 직사각형으로 펴지고, 가로는 원의 둘레와 같아져요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240", play:"t", playMs:3500,
      sliders:[{id:"r",label:"반지름 r",min:1,max:5,val:3,unit:"cm"},{id:"h",label:"높이 h",min:1,max:8,val:5,unit:"cm"},{id:"t",label:"펼치기",min:0,max:100,val:0,unit:"%"}],
      draw:function(v){
        var r=v.r,h=v.h,t=v.t/100,s=Math.min(300/(2*Math.PI*r),200/(4*r+h)),rs=r*s,hs=h*s,H=4*rs+hs,y0=(240-H)/2,full=2*Math.PI*rs,wd=2*rs+(full-2*rs)*t,g="";
        g += circ(180,y0+rs,rs,C.c2,C.c,2) + rect(180-wd/2,y0+2*rs,wd,hs,C.a2,C.a,2) + circ(180,y0+3*rs+hs,rs,C.c2,C.c,2);
        g += T(180,y0+rs+4,"밑면",{size:12}) + T(180,y0+3*rs+hs+4,"밑면",{size:12}) + T(180,y0+2*rs+hs/2+4,t>=0.99?"옆면: 가로 2πr × 세로 h":"옆면",{size:12});
        var ba=3.14*r*r, sd=2*3.14*r*h;
        var ro="밑면 1개: 3.14 × "+(r*r)+" = "+fmt(ba)+" → 2개는 <b>"+fmt(2*ba)+"</b><br>옆면: 2 × 3.14 × "+r+" × "+h+" = <b>"+fmt(sd)+"</b><br>겉넓이 = "+fmt(2*ba)+" + "+fmt(sd)+" = <b>"+fmt(2*ba+sd)+"cm²</b>"+(t<0.99?"<br>👉 '펼치기'를 끝까지 밀어 보세요.":"");
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"원기둥을 가위로 잘라 펼치면 어떤 도형들이 나올까요?",opts:["원 2개와 직사각형 1개","원 1개와 직사각형 2개","원 2개와 부채꼴 1개"],ans:0,why:"위·아래 밑면이 원 2개, 옆면은 펴면 직사각형 1개예요."},
    {q:"옆면 직사각형의 가로 길이는 밑면 원의 무엇과 같을까요?",opts:["둘레 2πr","지름 2r","반지름 r"],ans:0,why:"옆면을 한 바퀴 감으면 밑면 원의 둘레와 딱 맞아요. 그래서 가로 = 2πr."},
    {q:"옆면의 세로는 높이 h 예요. 옆면의 넓이는?",opts:["2πr × h","πr² × h","2πr + h"],ans:0,why:"직사각형 = 가로 × 세로 = 2πr × h = 2πrh."},
    {q:"밑면 2개(각 πr²)와 옆면을 모두 더한 겉넓이는?",opts:["2πr² + 2πrh","πr² + 2πrh","2πr² × 2πrh"],ans:0,why:"2 × πr² + 2πrh. 이것이 원기둥의 겉넓이 공식이에요!"}
  ],
  example:{q:"반지름 2cm, 높이 7cm인 원기둥의 겉넓이는? (π = 3.14, cm²)",steps:["밑면 1개: 3.14 × 2 × 2 = 12.56 → 2개는 25.12","옆면: 2 × 3.14 × 2 × 7 = 87.92","겉넓이 = 25.12 + 87.92 = 113.04","답: 113.04cm²"],ans:113.04,calc:function(){return r2(2*3.14*2*2+2*3.14*2*7);}},
  quiz:[
    {q:"반지름 3cm, 높이 5cm인 원기둥의 겉넓이는? (π=3.14, cm²)",ans:150.72,calc:function(){return r2(2*3.14*3*3+2*3.14*3*5);},hint:"밑면 2개: 2×3.14×9, 옆면: 2×3.14×3×5 를 더해요.",sol:"56.52 + 94.2 = 150.72"},
    {q:"반지름 5cm, 높이 10cm인 원기둥의 겉넓이는? (π=3.14, cm²)",ans:471,calc:function(){return r2(2*3.14*5*5+2*3.14*5*10);},hint:"밑면 2개: 2×3.14×25, 옆면: 2×3.14×5×10.",sol:"157 + 314 = 471"},
    {q:"지름 8cm, 높이 6cm인 원기둥의 겉넓이는? (π=3.14, cm²)",ans:251.2,calc:function(){return r2(2*3.14*4*4+2*3.14*4*6);},hint:"함정! 지름 8 → 반지름 4 로 바꿔서 계산해요.",sol:"r=4 → 100.48 + 150.72 = 251.2"}
  ]
});

/* ---------- 024 원기둥의 부피 ---------- */
Lessons.add(24, {
  emoji:"🪙",
  why:"동전을 차곡차곡 쌓으면 원기둥 모양이 돼요. 동전 한 개의 넓이를 알면 쌓은 동전 더미의 부피도 알 수 있지 않을까요?<br>직육면체처럼 <b>밑면 × 높이</b>로 생각해 봐요.",
  formula:"원기둥의 부피 = (밑면의 넓이) × (높이) = πr²h",
  tip:"직육면체와 똑같이 '밑넓이 × 높이'. 다른 점은 밑면이 원이라는 것뿐!",
  vizCap:"반지름과 높이(층 수)를 바꿔 보세요. 얇은 원판 한 장의 넓이는 πr² 이고, 그것을 h장 쌓아요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240", play:"h", playMs:3500,
      sliders:[{id:"r",label:"반지름 r",min:1,max:5,val:3,unit:"cm"},{id:"h",label:"높이 h(쌓은 장 수)",min:1,max:8,val:4,unit:"cm"}],
      draw:function(v){
        var r=v.r,h=v.h,rx=r*13,ry=rx*0.32,th=15,cx=180,H=h*th,yb=(240+H)/2,g="",i;
        g += ell(cx,yb,rx,ry,"#99f6e4",C.a,1.4);
        for(i=0;i<h;i++){
          var yt=yb-(i+1)*th;
          g += poly([[cx-rx,yt+th],[cx+rx,yt+th],[cx+rx,yt],[cx-rx,yt]],i%2?"#5eead4":"#99f6e4",C.a,{w:1});
          g += path("M"+(cx-rx)+" "+(yt+th)+" A"+rx+" "+ry+" 0 0 0 "+(cx+rx)+" "+(yt+th),i%2?"#5eead4":"#99f6e4",C.a,1);
          g += ell(cx,yt,rx,ry,"#ccfbf1",C.a,1.2);
        }
        var ba=3.14*r*r;
        var ro="원판 한 장의 넓이(밑면) πr² = 3.14 × "+(r*r)+" = <b>"+fmt(ba)+"</b><br>"+h+"장 쌓으면 부피 = "+fmt(ba)+" × "+h+" = <b>"+fmt(ba*h)+"cm³</b>";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"반지름 r 인 아주 얇은 원판 한 장의 넓이(= 원기둥의 밑면의 넓이)는?",opts:["πr²","2πr","πr"],ans:0,why:"원의 넓이 공식 πr² 이에요. 이게 곧 밑넓이가 돼요."},
    {q:"이 원판을 높이 h 만큼 쌓으면 부피는 밑넓이의 몇 배일까요?",opts:["h배","2배","r배"],ans:0,why:"높이 1cm마다 같은 모양이 쌓이니까 높이가 h 이면 h배예요."},
    {q:"직육면체의 부피는 (밑넓이) × (높이)였죠. 원기둥의 부피는?",opts:["πr² × h","2πr × h","πr × h²"],ans:0,why:"밑넓이 πr² 에 높이 h 를 곱한 πr²h 가 원기둥의 부피예요!"}
  ],
  example:{q:"반지름 5cm, 높이 4cm인 원기둥의 부피는? (π = 3.14, cm³)",steps:["밑넓이: 3.14 × 5 × 5 = 78.5","높이를 곱해요: 78.5 × 4 = 314","답: 314cm³"],ans:314,calc:function(){return r2(3.14*5*5*4);}},
  quiz:[
    {q:"반지름 2cm, 높이 5cm인 원기둥의 부피는? (π=3.14, cm³)",ans:62.8,calc:function(){return r2(3.14*2*2*5);},hint:"밑넓이 3.14×4 에 높이 5 를 곱해요.",sol:"12.56 × 5 = 62.8"},
    {q:"반지름 10cm, 높이 3cm인 원기둥의 부피는? (π=3.14, cm³)",ans:942,calc:function(){return r2(3.14*10*10*3);},hint:"3.14 × 100 = 314 에 높이 3을 곱해요.",sol:"314 × 3 = 942"},
    {q:"지름 6cm, 높이 10cm인 원기둥의 부피는? (π=3.14, cm³)",ans:282.6,calc:function(){return r2(3.14*3*3*10);},hint:"함정! 지름 6 → 반지름 3 으로 바꿔서 계산해요.",sol:"r=3 → 3.14×9×10 = 282.6"}
  ]
});

/* ---------- 025 삼각뿔의 부피 ---------- */
Lessons.add(25, {
  emoji:"🔺",
  why:"삼각기둥 모양 물통과 같은 밑면·같은 높이의 삼각뿔 모양 컵이 있어요. 컵으로 물을 몇 번 부으면 물통이 가득 찰까요?<br>실제로 해 보면 <b>딱 3번</b>이에요!",
  formula:"삼각뿔의 부피 = <sup>1</sup>⁄<sub>3</sub> × (밑넓이) × (높이) = <sup>1</sup>⁄<sub>3</sub>Sh",
  tip:"뿔의 부피는 같은 밑면·높이인 기둥의 3분의 1 (뿔 3개 = 기둥 1개)",
  vizCap:"'붓는 횟수'를 0에서 3까지 올려 보세요. 삼각뿔 컵으로 3번 부으면 삼각기둥이 가득 차요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240", play:"n", playMs:3500,
      sliders:[{id:"S",label:"밑넓이 S",min:2,max:12,val:6,unit:"cm²"},{id:"h",label:"높이 h",min:2,max:9,val:6,unit:"cm"},{id:"n",label:"붓는 횟수",min:0,max:3,val:0,show:function(n){return n+"번";}}],
      draw:function(v){
        var S=v.S,h=v.h,n=v.n,k=Math.sqrt(S)/3,H=h*12,Hw=H*n/3,yb=200,x1=40,x2=210,g="";
        var A=[x1,yb],B=[x1+70*k,yb],Cc=[x1+58*k,yb-20*k],ap=[x1+25*k,yb-H];
        g += line(A[0],A[1],Cc[0],Cc[1],"#94a3b8",1.6,"5 4");
        g += poly([A,B,ap],C.a2,C.a) + poly([B,Cc,ap],"rgba(20,184,166,.55)",C.a);
        var A2=[x2,yb],B2=[x2+70*k,yb],C2=[x2+58*k,yb-20*k];
        function up(p,d){ return [p[0],p[1]-d]; }
        if(n>0){
          g += poly([A2,B2,up(B2,Hw),up(A2,Hw)],"#7dd3fc","#0ea5e9",{w:1}) + poly([B2,C2,up(C2,Hw),up(B2,Hw)],"#38bdf8","#0ea5e9",{w:1}) + poly([up(A2,Hw),up(B2,Hw),up(C2,Hw)],"#bae6fd","#0ea5e9",{w:1});
        }
        g += line(A2[0],A2[1],C2[0],C2[1],"#94a3b8",1.6,"5 4");
        g += poly([A2,B2,up(B2,H),up(A2,H)],"none",C.ink) + poly([B2,C2,up(C2,H),up(B2,H)],"none",C.ink) + poly([up(A2,H),up(B2,H),up(C2,H)],"none",C.ink);
        g += T(x1+35*k,yb+22,"삼각뿔") + T(x2+35*k,yb+22,"삼각기둥(물통)");
        g += T(180,24,n===3?"삼각뿔 3번 → 물통이 가득!":"삼각뿔 컵으로 "+n+"번 부었어요",{size:13});
        var Vp=S*h, ro="기둥의 부피 S×h = "+S+"×"+h+" = <b>"+Vp+"</b><br>삼각뿔 = 기둥의 <sup>1</sup>⁄<sub>3</sub> = "+Vp+" ÷ 3 = <b>"+fmt(Vp/3)+"cm³</b> · 지금 물통에는 "+fmt(Vp*n/3)+"cm³ (<sup>"+n+"</sup>⁄<sub>3</sub>)";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"밑넓이 S, 높이 h 인 삼각기둥의 부피는?",opts:["S × h","S + h","S × h ÷ 2"],ans:0,why:"기둥의 부피는 (밑넓이) × (높이) = Sh."},
    {q:"같은 밑면·같은 높이인 삼각뿔 컵으로 물을 부으면 몇 번 부어야 삼각기둥이 가득 찰까요?",opts:["3번","2번","4번"],ans:0,why:"삼각기둥은 부피가 같은 삼각뿔 3개로 나눌 수 있어요. 그래서 3번!"},
    {q:"그렇다면 삼각뿔의 부피는 삼각기둥의 몇 분의 몇일까요?",opts:["3분의 1","2분의 1","4분의 1"],ans:0,why:"3번 부으면 기둥 1개가 되니까 뿔 1개는 기둥의 1/3."},
    {q:"삼각뿔의 부피는 어떤 식일까요?",opts:["<sup>1</sup>⁄<sub>3</sub> × S × h","S × h","<sup>1</sup>⁄<sub>2</sub> × S × h"],ans:0,why:"기둥 Sh 의 1/3 이므로 (1/3)Sh. 삼각뿔의 부피 공식이에요!"}
  ],
  example:{q:"밑넓이가 15cm², 높이가 6cm인 삼각뿔의 부피는? (cm³)",steps:["같은 밑면·높이의 기둥 부피: 15 × 6 = 90","뿔은 기둥의 1/3: 90 ÷ 3 = 30","답: 30cm³"],ans:30,calc:function(){return 15*6/3;}},
  quiz:[
    {q:"밑넓이가 12cm², 높이가 9cm인 삼각뿔의 부피는? (cm³)",ans:36,calc:function(){return 12*9/3;},hint:"12 × 9 = 108 을 3으로 나눠요.",sol:"12×9÷3 = 36"},
    {q:"밑면이 밑변 6cm, 높이 4cm인 삼각형이고 뿔의 높이가 10cm인 삼각뿔의 부피는? (cm³)",ans:40,calc:function(){return (6*4/2)*10/3;},hint:"먼저 밑면(삼각형)의 넓이 6×4÷2 를 구하고, 그다음 ⅓ × 밑넓이 × 높이!",sol:"밑넓이 12 → 12×10÷3 = 40"},
    {q:"부피가 24cm³, 밑넓이가 6cm²인 삼각뿔의 높이는? (cm)",ans:12,calc:function(){return 3*24/6;},hint:"거꾸로! 24 = ⅓ × 6 × h 이므로 h = 24 × 3 ÷ 6.",sol:"24×3÷6 = 12"}
  ]
});

/* ---------- 026 원뿔의 부피 ---------- */
Lessons.add(26, {
  emoji:"🍦",
  why:"아이스크림 콘과 같은 크기의 원통 컵이 있어요. 콘에 담은 아이스크림 3개를 컵에 부어야 가득 찬다고 해요.<br>왜 하필 <b>3개</b>일까요?",
  formula:"원뿔의 부피 = <sup>1</sup>⁄<sub>3</sub> × (밑넓이) × (높이) = <sup>1</sup>⁄<sub>3</sub>πr²h",
  tip:"원기둥의 1/3! (뿔 3개 = 기둥 1개)",
  vizCap:"'붓는 횟수'를 0에서 3까지 올려 보세요. 같은 밑면·같은 높이인 원뿔 3번이 원기둥 1개를 채워요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240", play:"n", playMs:3500,
      sliders:[{id:"r",label:"반지름 r",min:1,max:5,val:3,unit:"cm"},{id:"h",label:"높이 h",min:2,max:8,val:6,unit:"cm"},{id:"n",label:"붓는 횟수",min:0,max:3,val:0,show:function(n){return n+"번";}}],
      draw:function(v){
        var r=v.r,h=v.h,n=v.n,rx=r*10,ry=rx*0.3,H=h*14,yb=198,c1=95,c2=265,Hw=H*n/3,yw=yb-Hw,g="";
        g += path("M"+(c1-rx)+" "+yb+" A"+rx+" "+ry+" 0 0 1 "+(c1+rx)+" "+yb,"none","#94a3b8",1.5,"4 3");
        g += path("M"+(c1-rx)+" "+yb+" L"+c1+" "+(yb-H)+" L"+(c1+rx)+" "+yb+" A"+rx+" "+ry+" 0 0 1 "+(c1-rx)+" "+yb+" Z",C.a2,C.a,1.8);
        g += line(c1,yb-H,c1,yb,"#94a3b8",1.4,"4 3") + T(c1+10,yb-H/2,"h",{size:12});
        if(n>0){
          g += path("M"+(c2-rx)+" "+yb+" L"+(c2-rx)+" "+yw+" L"+(c2+rx)+" "+yw+" L"+(c2+rx)+" "+yb+" A"+rx+" "+ry+" 0 0 1 "+(c2-rx)+" "+yb+" Z","#7dd3fc","#0ea5e9",1) + ell(c2,yw,rx,ry,"#bae6fd","#0ea5e9",1.2);
        }
        g += path("M"+(c2-rx)+" "+(yb-H)+" L"+(c2-rx)+" "+yb+" A"+rx+" "+ry+" 0 0 0 "+(c2+rx)+" "+yb+" L"+(c2+rx)+" "+(yb-H),"none",C.ink,1.8);
        g += ell(c2,yb-H,rx,ry,"none",C.ink,1.8);
        g += T(c1,yb+ry+16,"원뿔") + T(c2,yb+ry+16,"원기둥");
        g += T(180,22,n===3?"원뿔 3번 → 원기둥이 가득!":"원뿔로 "+n+"번 부었어요",{size:13});
        var Vc=3.14*r*r*h, ro="원기둥 πr²h = 3.14×"+(r*r)+"×"+h+" = <b>"+fmt(Vc)+"</b><br>원뿔 = 원기둥의 <sup>1</sup>⁄<sub>3</sub> = "+fmt(Vc)+" ÷ 3 = <b>"+fmt(Vc/3)+"cm³</b> (π=3.14)";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"밑면의 반지름 r, 높이 h 인 원기둥의 부피는?",opts:["πr²h","<sup>1</sup>⁄<sub>3</sub>πr²h","2πrh"],ans:0,why:"원기둥은 (밑넓이) × (높이) = πr² × h."},
    {q:"같은 밑면·같은 높이인 원뿔로 물을 부으면, 원기둥을 채우는 데 몇 번 필요할까요?",opts:["3번","2번","4번"],ans:0,why:"실험해 보면 딱 3번! 원뿔 3개의 부피가 원기둥 1개와 같아요."},
    {q:"그러면 원뿔의 부피는 원기둥의 몇 분의 몇일까요?",opts:["3분의 1","2분의 1","3배"],ans:0,why:"원뿔 3개 = 원기둥 1개 → 원뿔 1개 = 원기둥의 1/3."},
    {q:"원뿔의 부피 공식은?",opts:["<sup>1</sup>⁄<sub>3</sub>πr²h","3πr²h","πr²h"],ans:0,why:"원기둥 πr²h 의 1/3 이므로 (1/3)πr²h. 원뿔의 부피 공식이에요!"}
  ],
  example:{q:"밑면의 반지름이 2cm, 높이가 6cm인 원뿔의 부피는? (π = 3.14, cm³)",steps:["밑넓이: 3.14 × 2 × 2 = 12.56","원기둥이라면 12.56 × 6 = 75.36","원뿔은 그 1/3: 75.36 ÷ 3 = 25.12","답: 25.12cm³"],ans:25.12,calc:function(){return r2(3.14*2*2*6/3);}},
  quiz:[
    {q:"밑면의 반지름이 3cm, 높이가 8cm인 원뿔의 부피는? (π=3.14, cm³)",ans:75.36,calc:function(){return r2(3.14*3*3*8/3);},hint:"3.14 × 9 × 8 을 구하고 3으로 나눠요. (9 ÷ 3 을 먼저 해도 돼요.)",sol:"3.14×9×8÷3 = 75.36"},
    {q:"밑면의 반지름이 6cm, 높이가 5cm인 원뿔의 부피는? (π=3.14, cm³)",ans:188.4,calc:function(){return r2(3.14*6*6*5/3);},hint:"3.14 × 36 × 5 ÷ 3. 36 ÷ 3 = 12 부터!",sol:"3.14×12×5 = 188.4"},
    {q:"밑면의 지름이 10cm, 높이가 6cm인 원뿔의 부피는? (π=3.14, cm³)",ans:157,calc:function(){return r2(3.14*5*5*6/3);},hint:"함정! 지름 10 → 반지름 5 로 바꿔서 계산해요.",sol:"r=5 → 3.14×25×6÷3 = 157"}
  ]
});

/* ---------- 027 구의 겉넓이 ---------- */
Lessons.add(27, {
  emoji:"🏀",
  why:"농구공 가죽을 새로 입히려면 가죽이 얼마나 필요할까요? 구는 둥글어서 펼칠 수도 없는데…<br>구의 겉넓이는 <b>같은 반지름 원 4개</b>와 신기하게 똑같아요!",
  formula:"구의 겉넓이 = 4 × π × r × r = 4πr²",
  tip:"큰 원(πr²) 4장 = 구의 겉껍질!",
  vizCap:"'채운 원 수'를 0에서 4로 올려 보세요. 구의 겉넓이는 반지름이 같은 원 4개의 넓이와 같아요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240", play:"n", playMs:3500,
      sliders:[{id:"r",label:"반지름 r",min:1,max:6,val:4,unit:"cm"},{id:"n",label:"채운 원 수",min:0,max:4,val:0,show:function(n){return n+"개";}}],
      draw:function(v){
        var r=v.r,n=v.n,R=r*8,cx=66,cy=120,g="",i,cs=[[190,62],[290,62],[190,178],[290,178]];
        g += circ(cx,cy,R,"#e0f2fe",C.c,2) + ell(cx,cy,R,R*0.3,"none",C.c,1.2,"4 3") + line(cx,cy,cx+R,cy,C.e,2) + T(cx+R/2,cy-6,"r",{fill:C.e,size:12}) + T(cx,cy+R+18,"구");
        for(i=0;i<4;i++){
          g += circ(cs[i][0],cs[i][1],R,i<n?C.b2:"#f1f5f9",i<n?C.b:"#94a3b8",1.8);
          if(i<n) g += T(cs[i][0],cs[i][1]+4,"πr²",{size:12});
        }
        var one=3.14*r*r;
        var ro = n===0 ? "큰 원 한 개의 넓이 πr² = 3.14 × "+(r*r)+" = <b>"+fmt(one)+"cm²</b><br>👉 '채운 원 수'를 늘려 보세요."
          : n<4 ? "원 "+n+"개 → "+n+" × "+fmt(one)+" = <b>"+fmt(n*one)+"</b>"
          : "원 4개 → 4 × "+fmt(one)+" = <b>"+fmt(4*one)+"cm²</b> = 구의 겉넓이 4πr² 🎉";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"구를 딱 맞게 감싸는 원기둥(반지름 r)의 높이는 얼마일까요?",opts:["2r","r","4r"],ans:0,why:"구의 지름이 2r 이니까 원기둥의 높이도 2r 이에요."},
    {q:"그 원기둥의 옆면 넓이(2πr × 높이)는?",opts:["4πr²","2πr²","πr²"],ans:0,why:"2πr × 2r = 4πr². (밑면은 빼고 옆면만!)"},
    {q:"4πr² 은 반지름 r 인 원의 넓이 πr² 의 몇 배일까요?",opts:["4배","2배","3배"],ans:0,why:"4πr² ÷ πr² = 4. 큰 원 4장만큼의 넓이예요."},
    {q:"아르키메데스는 '구의 겉넓이는 이 원기둥의 옆면의 넓이와 같다'는 것을 알아냈어요. 구의 겉넓이는?",opts:["4πr²","πr²","<sup>4</sup>⁄<sub>3</sub>πr³"],ans:0,why:"옆면의 넓이와 같으니 4πr². (4/3πr³ 은 부피 공식이에요.)"}
  ],
  example:{q:"반지름이 7cm인 구의 겉넓이는? (π = 3.14, cm²)",steps:["공식: 4 × π × r × r","r × r = 7 × 7 = 49","4 × 3.14 = 12.56 이고, 12.56 × 49 = 615.44","답: 615.44cm²"],ans:615.44,calc:function(){return r2(4*3.14*7*7);}},
  quiz:[
    {q:"반지름이 5cm인 구의 겉넓이는? (π=3.14, cm²)",ans:314,calc:function(){return r2(4*3.14*5*5);},hint:"4 × 3.14 × 25 예요. 4 × 25 = 100 부터 해도 좋아요.",sol:"4×3.14×25 = 314"},
    {q:"겉넓이가 50.24cm²인 구의 반지름은? (π=3.14, cm)",ans:2,calc:function(){return Math.sqrt(50.24/(4*3.14));},hint:"거꾸로! 4 × 3.14 = 12.56 으로 나누면 r² 이 나와요.",sol:"50.24÷12.56 = 4 = r² → 2"},
    {q:"지름이 12cm인 구의 겉넓이는? (π=3.14, cm²)",ans:452.16,calc:function(){return r2(4*3.14*6*6);},hint:"함정! 지름 12 → 반지름 6 으로 바꿔요.",sol:"r=6 → 4×3.14×36 = 452.16"}
  ]
});

/* 직선 y = mx + b 를 좌표평면 범위 안에서 잘라 그리기 */
function clipLine(P,m,b,xr,yr,col,w){
  var lo=xr[0], hi=xr[1];
  if(m!==0){
    var xa=(yr[0]-b)/m, xb=(yr[1]-b)/m;
    lo=Math.max(lo,Math.min(xa,xb)); hi=Math.min(hi,Math.max(xa,xb));
  }else if(b<yr[0]||b>yr[1]) return "";
  if(lo>hi) return "";
  return line(P.X(lo),P.Y(m*lo+b),P.X(hi),P.Y(m*hi+b),col,w||3);
}
function eqText(m,n){
  var t="";
  if(m===0) return "y = "+sg(n);
  t = m===1 ? "x" : (m===-1 ? "−x" : sg(m)+"x");
  if(n>0) t += " + "+n; else if(n<0) t += " − "+Math.abs(n);
  return "y = "+t;
}

/* ---------- 028 구의 부피 ---------- */
Lessons.add(28, {
  emoji:"🌍",
  why:"지구본 속에 물을 가득 채우면 몇 mL일까요? 구는 밑면도 높이도 없는데 부피를 어떻게 구할까요?<br>아르키메데스는 <b>구를 딱 맞는 원기둥에 넣고 원뿔 2개를 파내는</b> 아이디어로 알아냈어요.",
  formula:"구의 부피 = <sup>4</sup>⁄<sub>3</sub> × π × r³ = <sup>4</sup>⁄<sub>3</sub>πr³",
  tip:"구 = 원기둥(2πr³) − 원뿔 2개(2×⅓πr³)",
  vizCap:"'높이 위치'를 움직여 같은 높이로 자른 두 단면(구, 기둥−뿔)의 넓이가 언제나 같은지 확인하세요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240", play:"p", playMs:4000,
      sliders:[{id:"r",label:"반지름 r",min:2,max:6,val:4,unit:"cm"},{id:"p",label:"자르는 높이",min:0,max:100,val:50,step:5,show:function(p){return "중심에서 "+p+"%";}}],
      draw:function(v){
        var r=v.r,yy=r*v.p/100,R=20+(r-2)*9.25,k=R/r,cx1=66,cx2=186,cy=125,k2=32/r,g="";
        var sec=Math.sqrt(Math.max(0,r*r-yy*yy)), yc=cy-yy*k;
        g += rect(cx1-R,cy-R,2*R,2*R,C.b2,C.ink,1.6);
        g += poly([[cx1-R,cy-R],[cx1+R,cy-R],[cx1,cy]],"#fff",C.ink) + poly([[cx1-R,cy+R],[cx1+R,cy+R],[cx1,cy]],"#fff",C.ink);
        g += circ(cx2,cy,R,C.a2,C.a,2);
        g += line(cx1-R-4,yc,cx1+R+4,yc,C.e,1.8,"4 3") + line(cx2-R-4,yc,cx2+R+4,yc,C.e,1.8,"4 3");
        g += T(cx1,cy+R+18,"기둥 − 원뿔 2개",{size:12}) + T(cx2,cy+R+18,"구",{size:12});
        g += T(300,28,"구의 단면",{size:12}) + circ(300,70,sec*k2,C.a2,C.a,2);
        g += T(300,136,"기둥−뿔 단면",{size:12}) + circ(300,182,32,C.b2,C.b,2) + circ(300,182,yy*k2,"#fff",C.ink,1.4);
        var A1=3.14*(r*r-yy*yy), A2=3.14*r*r-3.14*yy*yy, Vs=4/3*3.14*r*r*r;
        var ro="높이 "+fmt(yy)+"에서 자른 단면<br>구: π(r²−y²) = <b>"+fmt(A1)+"</b> · 기둥−뿔: πr² − πy² = <b>"+fmt(A2)+"</b> → 항상 같아요!<br>그래서 구 = 원기둥 − 원뿔 2개 = 2πr³ − <sup>2</sup>⁄<sub>3</sub>πr³ = <sup>4</sup>⁄<sub>3</sub>πr³ ≈ <b>"+fmt(Vs)+"cm³</b> (π=3.14)";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"구를 딱 맞게 감싸는 원기둥(반지름 r, 높이 2r)의 부피는?",opts:["2πr³","πr³","4πr³"],ans:0,why:"πr² × 2r = 2πr³."},
    {q:"원기둥의 위·아래 밑면을 각각 밑면으로 하고 꼭짓점이 구의 중심에 오는 원뿔 2개를 생각해요. 원뿔 1개(밑면 πr², 높이 r)의 부피는?",opts:["<sup>1</sup>⁄<sub>3</sub>πr³","πr³","<sup>1</sup>⁄<sub>2</sub>πr³"],ans:0,why:"(1/3) × πr² × r = (1/3)πr³. 2개면 (2/3)πr³."},
    {q:"같은 높이로 자르면 '구의 단면'과 '(원기둥 − 원뿔 2개)의 단면'의 넓이는 어떨까요?",opts:["항상 같다","구가 더 크다","기둥−뿔이 더 크다"],ans:0,why:"둘 다 π(r²−y²) 예요. 단면이 모두 같으니 부피도 같아요!"},
    {q:"그러면 구의 부피 = 2πr³ − <sup>2</sup>⁄<sub>3</sub>πr³ = ?",opts:["<sup>4</sup>⁄<sub>3</sub>πr³","<sup>2</sup>⁄<sub>3</sub>πr³","<sup>5</sup>⁄<sub>3</sub>πr³"],ans:0,why:"2 − 2/3 = 4/3. 그래서 구의 부피 = (4/3)πr³ 이에요!"}
  ],
  example:{q:"반지름이 3cm인 구의 부피는? (π = 3.14, cm³)",steps:["공식: (4/3) × π × r³","r³ = 3 × 3 × 3 = 27","(4/3) × 27 = 36 (먼저 약분하면 편해요)","36 × 3.14 = 113.04, 답: 113.04cm³"],ans:113.04,calc:function(){return r2(4/3*27*3.14);}},
  quiz:[
    {q:"반지름이 6cm인 구의 부피를 π 를 써서 나타내면 □π 예요. □에 들어갈 수는? (부피의 단위 cm³ 는 빼고 숫자만)",ans:288,calc:function(){return 4/3*6*6*6;},hint:"6³ = 216, 그다음 (4/3) 곱하기: 216 ÷ 3 × 4.",sol:"216÷3×4 = 288 → 288π"},
    {q:"지름이 18cm인 구의 부피를 π 를 써서 나타내면 □π 예요. □에 들어갈 수는? (부피의 단위 cm³ 는 빼고 숫자만)",ans:972,calc:function(){return 4/3*9*9*9;},hint:"함정! 지름 18 → 반지름 9. 9³ = 729.",sol:"r=9 → 729÷3×4 = 972 → 972π"},
    {q:"부피가 <sup>256</sup>⁄<sub>3</sub>π cm³ 인 구의 반지름은? (cm)",ans:4,calc:function(){return Math.cbrt((256/3)/(4/3));},hint:"거꾸로! (4/3)r³ = 256/3 → r³ = 64.",sol:"r³ = 256/3 ÷ 4/3 = 64 → r = 4"}
  ]
});

/* ---------- 029 직선의 기울기 ---------- */
Lessons.add(29, {
  emoji:"🏔️",
  why:"등산로가 얼마나 가파른지 숫자로 말할 수 있을까요?<br>계단을 <b>가로로 몇 칸 갈 때 세로로 몇 칸 오르는지</b>를 비교하면 가파름을 숫자로 나타낼 수 있어요.",
  formula:"기울기 = <sup>(y의 증가량)</sup>⁄<sub>(x의 증가량)</sub> = <sup>y₂ − y₁</sup>⁄<sub>x₂ − x₁</sub>",
  tip:"기울기 = 세로 ÷ 가로 (올라간 높이 ÷ 간 거리)",
  vizCap:"x의 증가량(가로)과 y의 증가량(세로)을 바꿔 보세요. 가로 대비 세로가 클수록 가파르고, 내려가면 기울기가 음수예요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240",
      sliders:[{id:"dx",label:"x의 증가량",min:1,max:6,val:3},{id:"dy",label:"y의 증가량",min:-3,max:5,val:2}],
      draw:function(v){
        var dx=v.dx,dy=v.dy,P=VZ.plane({x:[-6.5,6.5],y:[-4,4],w:360,h:240,pad:20}),Ax=-3,Ay=-1,Bx=Ax+dx,By=Ay+dy,m=dy/dx,g=P.axes();
        g += clipLine(P,m,Ay-m*Ax,[-6.5,6.5],[-4,4],C.d,2.5);
        g += line(P.X(Ax),P.Y(Ay),P.X(Bx),P.Y(Ay),C.c,4) + line(P.X(Bx),P.Y(Ay),P.X(Bx),P.Y(By),C.e,4);
        g += dot(P.X(Ax),P.Y(Ay),C.ink) + dot(P.X(Bx),P.Y(By),C.ink);
        g += T((P.X(Ax)+P.X(Bx))/2,P.Y(Ay)+(dy>=0?16:-8),"→ "+dx,{fill:C.c,size:12}) + T(P.X(Bx)+8,(P.Y(Ay)+P.Y(By))/2+4,(dy>=0?"↑ ":"↓ ")+Math.abs(dy),{fill:C.e,size:12,anchor:"start"});
        var exact = dy%dx===0;
        var ro="기울기 = "+sg(dy)+" ÷ "+dx+" "+(exact?"= ":"≈ ")+"<b>"+sg(fmt(m))+"</b><br>"+(dy>0?"오른쪽으로 갈수록 <b>올라가는</b> 직선 (기울기 +)":dy<0?"오른쪽으로 갈수록 <b>내려가는</b> 직선 (기울기 −)":"올라가지도 내려가지도 않는 <b>수평선</b> (기울기 0)");
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"직선 위를 오른쪽으로 1칸 움직일 때마다 올라가는 높이는 위치와 상관없이 어떨까요?",opts:["항상 같다","갈수록 커진다","갈수록 작아진다"],ans:0,why:"직선은 어디서나 같은 가파르기를 가져요. 그래서 하나의 숫자로 나타낼 수 있어요."},
    {q:"오른쪽으로 2칸 갈 때 위로 6칸 올랐다면, 오른쪽으로 1칸 갈 때는 몇 칸 오를까요?",opts:["3칸","4칸","12칸"],ans:0,why:"6 ÷ 2 = 3칸. (세로 ÷ 가로)로 구해요."},
    {q:"이처럼 (y의 증가량) ÷ (x의 증가량)에 붙인 이름은?",opts:["기울기","절편","좌표"],ans:0,why:"기울기가 클수록 직선이 가팔라요."},
    {q:"두 점 (x₁, y₁), (x₂, y₂)를 지나는 직선의 기울기는?",opts:["(y₂ − y₁) ÷ (x₂ − x₁)","(x₂ − x₁) ÷ (y₂ − y₁)","(y₂ + y₁) ÷ (x₂ + x₁)"],ans:0,why:"y의 증가량 = y₂ − y₁, x의 증가량 = x₂ − x₁. 분자·분모의 위치(y가 위)와 빼는 순서를 같게 해요!"}
  ],
  example:{q:"두 점 (0, 1), (2, 5)를 지나는 직선의 기울기는?",steps:["x의 증가량: 2 − 0 = 2","y의 증가량: 5 − 1 = 4","기울기 = 4 ÷ 2 = 2","답: 2"],ans:2,calc:function(){return (5-1)/(2-0);}},
  quiz:[
    {q:"두 점 (1, 2), (3, 8)을 지나는 직선의 기울기는?",ans:3,calc:function(){return (8-2)/(3-1);},hint:"y의 증가량 8−2, x의 증가량 3−1.",sol:"(8−2)÷(3−1) = 6÷2 = 3"},
    {q:"두 점 (−2, 5), (4, −1)을 지나는 직선의 기울기는?",ans:-1,calc:function(){return (-1-5)/(4-(-2));},hint:"x의 증가량은 4−(−2) = 6. 내려가면 y의 증가량이 음수예요.",sol:"(-1-5)÷(4+2) = -6÷6 = -1 (답: -1)"},
    {q:"기울기가 −<sup>3</sup>⁄<sub>2</sub> 인 직선 위에서 x가 4만큼 늘어날 때, y의 증가량은?",ans:-6,calc:function(){return (-3/2)*4;},hint:"거꾸로! (y의 증가량) = 기울기 × (x의 증가량).",sol:"-3/2 × 4 = -6 (답: -6)"}
  ]
});

/* ---------- 030 직선의 방정식 ---------- */
Lessons.add(30, {
  emoji:"📈",
  why:"택시를 타면 기본요금에 1km마다 일정한 요금이 더해져요. 이런 '일정하게 늘어나는' 관계는 직선으로 그려져요.<br>직선 위의 모든 점이 지키는 규칙을 식 하나로 쓴 것이 <b>직선의 방정식</b>이에요.",
  formula:"기울기 m, y절편 n 인 직선: <b>y = mx + n</b><br>점 (x₁, y₁)을 지나고 기울기 m 인 직선: y − y₁ = m(x − x₁)",
  tip:"y절편 n = 출발점(기본요금), m = 한 칸마다 늘어나는 양",
  vizCap:"기울기 m 과 y절편 n 을 바꿔 보세요. n 은 y축과 만나는 높이, m 은 오른쪽 1칸당 변하는 높이예요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240",
      sliders:[{id:"m",label:"기울기 m",min:-3,max:3,val:1,step:0.5},{id:"n",label:"y절편 n",min:-3,max:3,val:1}],
      draw:function(v){
        var m=v.m,n=v.n,P=VZ.plane({x:[-6.5,6.5],y:[-4,4],w:360,h:240,pad:20}),g=P.axes();
        g += clipLine(P,m,n,[-6.5,6.5],[-4,4],C.d,3);
        if(Math.abs(n+m)<=4) g += line(P.X(0),P.Y(n),P.X(1),P.Y(n),C.c,3) + line(P.X(1),P.Y(n),P.X(1),P.Y(n+m),C.e,3);
        g += dot(P.X(0),P.Y(n),C.e) + T(P.X(0)+8,P.Y(n)-8,"(0, "+sg(n)+")",{size:11,anchor:"start"});
        g += T(180,22,eqText(m,n),{size:14,fill:C.d});
        var y2=m*2+n;
        var ro="<b>"+eqText(m,n)+"</b><br>y절편 n = "+sg(n)+" → y축과 (0, "+sg(n)+")에서 만나요 · 기울기 m = "+sg(m)+" → 오른쪽 1칸마다 "+sg(m)+"만큼<br>확인: x = 2 이면 y = "+sg(m)+" × 2 + ("+sg(n)+") = <b>"+sg(y2)+"</b>";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"직선이 y축과 점 (0, 3)에서 만나요. 이때 y절편은?",opts:["3","0","(0, 3)"],ans:0,why:"y축과 만나는 점의 y좌표 3 이 y절편이에요."},
    {q:"기울기가 m 인 직선에서 x = 0 일 때 y = n 이에요. x가 0에서 x까지 변하면 y는 처음 값 n 에서 얼마나 달라질까요?",opts:["m × x 만큼","m + x 만큼","x ÷ m 만큼"],ans:0,why:"x가 1 늘 때 y가 m 늘어나니까, x가 x 늘면 y는 m × x 늘어나요."},
    {q:"그러면 기울기 m, y절편 n 인 직선 위의 점 (x, y)에서 y 는?",opts:["y = mx + n","y = m + nx","y = n − mx"],ans:0,why:"y = (처음 값 n) + (늘어난 양 mx) = mx + n. 이것이 직선의 방정식이에요."},
    {q:"y절편 대신 직선 위의 한 점 (x₁, y₁)과 기울기 m 을 알 때, 직선의 방정식은?",opts:["y − y₁ = m(x − x₁)","y + y₁ = m(x + x₁)","y − x₁ = m(x − y₁)"],ans:0,why:"점 (x₁, y₁)에서 출발해 x가 (x − x₁) 변하면 y는 m(x − x₁) 변하므로 y − y₁ = m(x − x₁)."}
  ],
  example:{q:"기울기가 2이고 점 (1, 5)를 지나는 직선의 y절편은?",steps:["직선의 방정식을 y = 2x + n 이라고 놓아요.","점 (1, 5)를 대입: 5 = 2 × 1 + n","5 = 2 + n 이므로 n = 3","답: 3 (직선은 y = 2x + 3)"],ans:3,calc:function(){return 5-2*1;}},
  quiz:[
    {q:"기울기가 3이고 y절편이 −2인 직선 위에서 x = 4 일 때 y의 값은?",ans:10,calc:function(){return 3*4+(-2);},hint:"y = 3x − 2 에 x = 4 를 넣어요.",sol:"3×4 − 2 = 10"},
    {q:"기울기가 −2이고 점 (2, 5)를 지나는 직선의 y절편은?",ans:9,calc:function(){return 5-(-2)*2;},hint:"y = −2x + n 에 (2, 5)를 넣으면 5 = −4 + n.",sol:"5 = −2×2 + n → n = 9"},
    {q:"두 점 (2, 1), (4, 7)을 지나는 직선 위에서 x = 6 일 때 y의 값은?",ans:13,calc:function(){var m=(7-1)/(4-2);return m*(6-2)+1;},hint:"먼저 기울기 (7−1)÷(4−2) 를 구하고, y − 1 = m(x − 2) 에 x = 6 을 넣어요.",sol:"m = 3 → y − 1 = 3×4 → y = 13"}
  ]
});

/* ---------- 031 내접원과 삼각형의 넓이 ---------- */
function foot(P,Q,I){
  var dx=Q[0]-P[0],dy=Q[1]-P[1],t=((I[0]-P[0])*dx+(I[1]-P[1])*dy)/(dx*dx+dy*dy);
  return [P[0]+t*dx,P[1]+t*dy];
}
Lessons.add(31, {
  emoji:"⭕",
  why:"삼각형 모양 땅 안에 가장 큰 원형 연못을 파면 반지름은 얼마가 될까요?<br>삼각형의 세 변에 모두 닿는 원이 <b>내접원</b>이에요. 이 원의 반지름을 알면 삼각형의 넓이를 아주 쉽게 구할 수 있어요.",
  formula:"내접원의 반지름이 r 이고 세 변이 a, b, c 인 삼각형의 넓이 S = <sup>1</sup>⁄<sub>2</sub> × r × (a + b + c)",
  tip:"삼각형 = 내접원 중심에서 나눈 작은 삼각형 3개, 높이는 모두 r!",
  vizCap:"삼각형의 밑변·높이·꼭짓점 위치를 바꿔 보세요. 세 조각 삼각형의 넓이를 더하면 전체 넓이와 같아요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 240",
      sliders:[{id:"bs",label:"밑변",min:4,max:9,val:6},{id:"h",label:"높이",min:3,max:7,val:4},{id:"p",label:"꼭짓점 위치",min:0,max:8,val:2}],
      draw:function(v){
        var bs=v.bs,h=v.h,p=v.p,mx=Math.max(bs,p),s=Math.min(320/mx,180/h),ox=(360-mx*s)/2,yb=(240+h*s)/2+4;
        var X=function(x){return ox+x*s;},Y=function(y){return yb-y*s;};
        var A=[0,0],B=[bs,0],Cc=[p,h],a=Math.hypot(p-bs,h),b=Math.hypot(p,h),c=bs,per=a+b+c,S=bs*h/2,r=2*S/per;
        var I=[(b*bs+c*p)/per,(c*h)/per];
        function Q(pt){return [X(pt[0]),Y(pt[1])];}
        var g=poly([Q(I),Q(A),Q(B)],C.c2,C.ink,{w:1}) + poly([Q(I),Q(B),Q(Cc)],C.a2,C.ink,{w:1}) + poly([Q(I),Q(Cc),Q(A)],C.b2,C.ink,{w:1});
        g += poly([Q(A),Q(B),Q(Cc)],"none",C.ink,{w:2.4}) + circ(X(I[0]),Y(I[1]),r*s,"none",C.d,2.5);
        var f1=foot(A,B,I),f2=foot(B,Cc,I),f3=foot(Cc,A,I);
        g += line(X(I[0]),Y(I[1]),X(f1[0]),Y(f1[1]),C.e,1.8,"4 3") + line(X(I[0]),Y(I[1]),X(f2[0]),Y(f2[1]),C.e,1.8,"4 3") + line(X(I[0]),Y(I[1]),X(f3[0]),Y(f3[1]),C.e,1.8,"4 3");
        g += dot(X(I[0]),Y(I[1]),C.d) + T(X(I[0])+10,Y(I[1])-6,"r",{fill:C.e,size:12});
        g += T((X(A[0])+X(B[0]))/2,Y(0)+16,"c",{size:12}) + T((X(B[0])+X(Cc[0]))/2+10,(Y(0)+Y(h))/2,"a",{size:12}) + T((X(A[0])+X(Cc[0]))/2-10,(Y(0)+Y(h))/2,"b",{size:12});
        var ro="세 변: a = "+fmt(a)+", b = "+fmt(b)+", c = "+fmt(c)+" → 둘레 a+b+c = <b>"+fmt(per)+"</b><br>내접원 반지름 r ≈ <b>"+fmt(r)+"</b><br>세 조각: ½cr + ½ar + ½br = ½ × "+fmt(r)+" × "+fmt(per)+" = <b>"+fmt(r*per/2)+"</b> = 삼각형 넓이 ½×"+bs+"×"+h+" = <b>"+fmt(S)+"</b>";
        return {g:g, ro:ro};
      }});
  },
  derive:[
    {q:"내접원의 중심 I 를 세 꼭짓점과 이으면 삼각형은 몇 개의 작은 삼각형으로 나뉠까요?",opts:["3개","2개","4개"],ans:0,why:"꼭짓점 A, B, C 와 I 를 이으면 △IAB, △IBC, △ICA 로 3개예요."},
    {q:"각 작은 삼각형에서 원래 삼각형의 변을 밑변으로 보면, 높이는 무엇일까요?",opts:["내접원의 반지름 r","변의 길이","지름 2r"],ans:0,why:"원은 각 변에 접하고, 접점으로 그은 반지름은 변에 수직이라 높이 = r 이에요."},
    {q:"세 변이 a, b, c 일 때 세 작은 삼각형의 넓이는 각각?",opts:["½ar, ½br, ½cr","ar, br, cr","½a, ½b, ½c"],ans:0,why:"삼각형 넓이 = ½ × 밑변 × 높이 이고 높이는 모두 r 이에요."},
    {q:"세 조각의 넓이를 모두 더하면 삼각형의 넓이 S 는?",opts:["½r(a + b + c)","r(a + b + c)","½r × abc"],ans:0,why:"½ar + ½br + ½cr = ½r(a+b+c). 이것이 내접원을 이용한 삼각형의 넓이 공식이에요!"}
  ],
  example:{q:"세 변이 3, 4, 5인 삼각형의 내접원의 반지름이 1일 때, 이 삼각형의 넓이는?",steps:["공식: S = ½ × r × (a + b + c)","a + b + c = 3 + 4 + 5 = 12","S = ½ × 1 × 12 = 6","검산: 직각삼각형 ½ × 3 × 4 = 6 ✓"],ans:6,calc:function(){return 0.5*1*(3+4+5);}},
  quiz:[
    {q:"내접원의 반지름이 3이고 세 변이 9, 12, 15인 삼각형의 넓이는?",ans:54,calc:function(){return 0.5*3*(9+12+15);},hint:"둘레 9+12+15 = 36, 그 다음 ½ × 3 × 36.",sol:"½×3×36 = 54"},
    {q:"직각을 낀 두 변이 5, 12이고 빗변이 13인 직각삼각형의 내접원의 반지름은?",ans:2,calc:function(){return 2*(5*12/2)/(5+12+13);},hint:"넓이 S = ½×5×12 = 30. S = ½r(a+b+c) 에서 r = 2S ÷ 둘레.",sol:"2×30 ÷ 30 = 2"},
    {q:"세 변이 13, 14, 15이고 넓이가 84인 삼각형의 내접원의 반지름은?",ans:4,calc:function(){return 2*84/(13+14+15);},hint:"함정! r = S ÷ 둘레 가 아니라 r = 2S ÷ 둘레 예요. 둘레는 42.",sol:"84 = ½×r×42 → r = 168÷42 = 4"}
  ]
});
})();
