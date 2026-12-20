/* 집필 C (w3): 공식 33,34,35,36,37,38,40,41,42,44,45,46,47,48,49 */
(function(){
var C = VZ.C, T = VZ.T, poly = VZ.poly, line = VZ.line, fmt = VZ.fmt;
var RAD = Math.PI/180;
function mn(v){ return String(v).replace(/-/g,"−"); }
/* 다항식 문자열: terms=[[계수,"x²"],[계수,"x"],[계수,""]] */
function pl(terms){
  var s="";
  terms.forEach(function(t){
    var c=t[0], v=t[1]; if(c===0) return;
    var ab=Math.abs(c), body=(ab===1&&v)?v:(ab+v);
    if(s==="") s=(c<0?"−":"")+body; else s+=(c<0?" − ":" + ")+body;
  });
  return s||"0";
}
/* 포물선 y=A(x−p)(x−q) 그리기 (40, 42 공용) */
function parab(A,p,q,axis){
  var P=VZ.plane({x:[-6,6],y:[-10,10],w:360,h:260,pad:24,stepx:2,stepy:2});
  var g=P.axes(), segs=[], cur=[], i, x, y;
  for(i=0;i<=60;i++){
    x=-6+i*0.2; y=A*(x-p)*(x-q);
    if(y>=-10&&y<=10){ cur.push([P.X(x),P.Y(y)]); } else { if(cur.length) segs.push(cur); cur=[]; }
  }
  if(cur.length) segs.push(cur);
  segs.forEach(function(s){
    if(s.length<2) return;
    g+=VZ.path("M"+s.map(function(q2){return q2[0].toFixed(1)+" "+q2[1].toFixed(1);}).join(" L"),"none",C.c,2.6);
  });
  if(axis) g+=line(P.X((p+q)/2),P.Y(-10),P.X((p+q)/2),P.Y(10),C.d,1.5,"5 4");
  g+=VZ.circle(P.X(p),P.Y(0),5.5,C.e,"#fff",1.5)+VZ.circle(P.X(q),P.Y(0),5.5,C.b,"#fff",1.5);
  return {g:g,P:P};
}

/* ---------- 033 제곱근의 근삿값 ---------- */
Lessons.add(33, {
  emoji:"🔢",
  why:"계산기 없이 √200 의 값을 알아야 한다면? 제곱근표에는 √2 ≈ 1.414 만 있어요.<br>그런데 <b>√2 만 알면 √200, √20000, √0.02 도</b> 바로 알 수 있대요. 비결이 뭘까요?",
  formula:"√(100a) = 10√a,  √(a/100) = √a ÷ 10  (√2 ≈ 1.414 기준)",
  tip:"넓이가 100배 → 한 변은 10배! 소수점이 두 칸 움직이면 제곱근은 한 칸.",
  vizCap:"넓이 a 짜리 작은 정사각형을 k×k 칸 붙였어요. k를 10까지 밀어 보세요. 넓이가 100배일 때 한 변은 몇 배일까요?",
  viz:function(el){
    VZ.make(el,{vb:"0 0 360 250",
      sliders:[{id:"a",label:"작은 정사각형 넓이 a",min:2,max:7,val:2},{id:"k",label:"한 줄의 칸 수 k",min:1,max:10,val:3}],
      draw:function(v){
        var a=v.a,k=v.k,S=200,x0=80,y0=14,cell=S/k,g="",i;
        g+=poly([[x0,y0],[x0+S,y0],[x0+S,y0+S],[x0,y0+S]],C.c2,C.ink,{w:2});
        g+=poly([[x0,y0],[x0+cell,y0],[x0+cell,y0+cell],[x0,y0+cell]],C.b2,C.e,{w:2});
        for(i=1;i<k;i++){ g+=line(x0+i*cell,y0,x0+i*cell,y0+S,"#fff",1.2)+line(x0,y0+i*cell,x0+S,y0+i*cell,"#fff",1.2); }
        if(k<=5) g+=T(x0+cell/2,y0+cell/2+4,"a",{fill:C.e,size:12});
        g+=T(180,y0+S+22,"큰 정사각형: 넓이 "+(k*k*a)+" (= "+(k*k)+"×"+a+")",{size:13});
        var r=Math.sqrt(a), ro="작은 한 변 √"+a+" ≈ "+fmt(r,3)+" → 큰 한 변은 "+k+"배 = "+k+"√"+a+" ≈ <b>"+fmt(k*r,2)+"</b>";
        if(k===10) ro+="<br>🎉 넓이가 100배(√"+(100*a)+")일 때 한 변은 10배! √"+(100*a)+" = 10√"+a+" ≈ "+fmt(10*r,2);
        else ro+="<br>👉 k를 10까지 밀어 넓이가 100배가 되는 순간을 찾아보세요.";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"정사각형의 넓이가 100배가 되면 한 변의 길이는 몇 배가 될까요?",opts:["10배","100배","50배"],ans:0,why:"한 변이 10배면 넓이는 10×10 = 100배예요. 거꾸로, 넓이 100배 ⇒ 한 변 10배!"},
    {q:"√200 = √(2×100) = ?",opts:["10√2","100√2","2√10"],ans:0,why:"√100 = 10 이 바깥으로 나와요. √200 = 10√2."},
    {q:"√2 ≈ 1.414 일 때 √200 의 근삿값은?",opts:["14.14","141.4","1.414"],ans:0,why:"10√2 ≈ 10 × 1.414 = 14.14."},
    {q:"√0.02 = √(2/100) = √2 ÷ 10 ≈ ?",opts:["0.1414","1.414","0.01414"],ans:0,why:"작아질 때도 같아요. 100으로 나누면 제곱근은 10으로 나뉘어서 1.414 ÷ 10 = 0.1414."}
  ],
  example:{q:"√2 = 1.414 일 때 √200 의 값은? (소수 둘째 자리까지)",steps:["200 = 2 × 100 으로 쪼개요.","√200 = √2 × √100 = √2 × 10","10 × 1.414 = 14.14","답: 14.14"],ans:14.14,calc:function(){return Math.round(1.414*10*100)/100;}},
  quiz:[
    {q:"√6 = 2.449 일 때 √600 의 값은?",ans:24.49,calc:function(){return Math.round(2.449*10*100)/100;},hint:"600 = 6 × 100 이에요. √100 = 10.",sol:"√600 = 10√6 = 10×2.449 = 24.49"},
    {q:"√3 = 1.732 일 때 √30000 의 값은?",ans:173.2,calc:function(){return Math.round(1.732*100*100)/100;},hint:"30000 = 3 × 10000 이에요. √10000 = 100.",sol:"√30000 = 100√3 = 100×1.732 = 173.2"},
    {q:"√30 = 5.477 일 때 √0.3 의 값은? (소수 둘째 자리까지 반올림)",ans:0.55,calc:function(){return Math.round(5.477/10*100)/100;},hint:"함정! 0.3 = 30/100 이에요. 100으로 나누면 제곱근은 10으로 나눠요.",sol:"√0.3 = √30 ÷ 10 = 0.5477 → 0.55"}
  ]
});

/* ---------- 034 황금비 ---------- */
Lessons.add(34, {
  emoji:"🖼️",
  why:"신용카드, 파르테논 신전, 명함… 왜 '가장 아름다운 비율'이라 불리는 모양이 있을까요?<br>긴 부분과 짧은 부분이 <b>전체와 긴 부분의 관계를 그대로 닮게</b> 나누는 비율이 바로 황금비예요.",
  formula:"(a+b) : a = a : b  ⇒  a/b = (1+√5)/2 ≈ 1.618",
  tip:"1.618… 은 '일 점 육 일 팔'! 긴 부분 = 짧은 부분 × 1.618",
  vizCap:"막대를 a와 b로 나눠요. 비 a÷b 를 움직여서, 아래 두 막대(a÷b 와 (a+b)÷a)가 같아지는 곳을 찾아보세요.",
  viz:function(el){
    VZ.make(el,{vb:"0 0 360 230",
      sliders:[{id:"r",label:"a ÷ b",min:100,max:250,val:140,show:function(x){return (x/100).toFixed(2);}}],
      draw:function(v){
        var r=v.r/100,L=300,x0=30,a=L*r/(1+r),b=L-a,y=46,g="";
        g+=poly([[x0,y],[x0+a,y],[x0+a,y+34],[x0,y+34]],C.a2,C.a,{w:2})+poly([[x0+a,y],[x0+L,y],[x0+L,y+34],[x0+a,y+34]],C.b2,C.b,{w:2});
        g+=T(x0+a/2,y+22,"a")+T(x0+a+b/2,y+22,"b")+line(x0,y-10,x0+L,y-10,C.ink,2)+T(x0+L/2,y-16,"a + b");
        var r1=r,r2=1+1/r,u=80;
        g+=poly([[x0,120],[x0+r1*u,120],[x0+r1*u,140],[x0,140]],C.a,C.a)+T(x0+r1*u+6,135,"a÷b = "+fmt(r1,2),{anchor:"start",size:12});
        g+=poly([[x0,160],[x0+r2*u,160],[x0+r2*u,180],[x0,180]],C.b,C.b)+T(x0+r2*u+6,175,"(a+b)÷a = "+fmt(r2,2),{anchor:"start",size:12});
        var ro, d=Math.abs(r1-r2);
        if(d<0.012) ro="🎉 두 비가 거의 같아요! 이게 <b>황금비 ≈ 1.618</b>. 짧은 쪽을 1이라 하면 긴 쪽은 1.618.";
        else ro="a÷b = "+fmt(r1,2)+",  (a+b)÷a = "+fmt(r2,2)+" → 아직 달라요. "+(r1>r2?"a 가 너무 길어요. 줄여 보세요.":"a 가 아직 짧아요. 늘려 보세요.");
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"(a+b) : a = a : b 에서 '외항의 곱 = 내항의 곱' 을 쓰면?",opts:["a² = b(a+b)","a² = a+b","a(a+b) = b²"],ans:0,why:"바깥 두 개 (a+b)·b, 안쪽 두 개 a·a 가 같아요. a² = b(a+b)."},
    {q:"b = 1, a = x 로 놓으면 식은 x² = x + 1 이에요. 한쪽으로 모으면?",opts:["x² − x − 1 = 0","x² + x − 1 = 0","x² − x + 1 = 0"],ans:0,why:"x + 1 을 왼쪽으로 넘기면 x² − x − 1 = 0."},
    {q:"근의 공식으로 풀면 x = ?",opts:["(1 ± √5)/2","(−1 ± √5)/2","(1 ± √3)/2"],ans:0,why:"a=1, b=−1, c=−1 → x = (1 ± √(1+4))/2 = (1 ± √5)/2."},
    {q:"길이는 양수예요. 그러면 a/b = x = ?",opts:["(1+√5)/2 ≈ 1.618","(1−√5)/2 ≈ −0.618","1"],ans:0,why:"(1−√5)/2 는 음수라서 버려요. 황금비 = (1+√5)/2 ≈ 1.618."}
  ],
  example:{q:"황금비로 나눈 막대에서 짧은 부분 b = 5cm 이면 긴 부분 a 는? (a÷b = 1.618, cm)",steps:["황금비: a ÷ b = 1.618","그러니까 a = b × 1.618","a = 5 × 1.618 = 8.09","답: 8.09cm"],ans:8.09,calc:function(){return Math.round(5*1.618*100)/100;}},
  quiz:[
    {q:"황금비 직사각형의 짧은 변이 20cm 입니다. 긴 변은? (비율 1.618, cm)",ans:32.36,calc:function(){return Math.round(20*1.618*100)/100;},hint:"긴 변 = 짧은 변 × 1.618",sol:"20×1.618 = 32.36"},
    {q:"황금비 직사각형의 긴 변이 24.27cm 입니다. 짧은 변은? (비율 1.618, cm)",ans:15,calc:function(){return Math.round(24.27/1.618*100)/100;},hint:"거꾸로! 짧은 변 = 긴 변 ÷ 1.618",sol:"24.27 ÷ 1.618 = 15"},
    {q:"황금비로 나눈 선분에서 짧은 부분 b = 10cm 입니다. 선분 전체 길이 a+b 는? (비율 1.618, cm)",ans:26.18,calc:function(){return Math.round((10*1.618+10)*100)/100;},hint:"함정! 먼저 긴 부분 a = 10×1.618 를 구한 뒤 b 를 더해야 전체예요.",sol:"a = 16.18, a+b = 16.18+10 = 26.18"}
  ]
});

/* ---------- 035 제곱 공식 ---------- */
Lessons.add(35, {
  emoji:"🟪",
  why:"101² 을 암산으로 구할 수 있을까요? 101×101 을 세로셈으로 하면 번거롭죠.<br>그런데 101 = 100 + 1 로 쪼개면 <b>한 줄</b>에 끝나요.",
  formula:"(a+b)² = a² + 2ab + b²,   (a−b)² = a² − 2ab + b²",
  tip:"가운데 항은 '2ab' 예요. (a+b)² = a²+b² 라고 쓰면 반쪽짜리 오답!",
  vizCap:"한 변이 (a+b)인 큰 정사각형을 4조각으로 나눴어요. a와 b를 바꿔 보며 조각 넓이를 확인하세요.",
  viz:function(el){
    VZ.make(el,{vb:"0 0 360 250",
      sliders:[{id:"a",label:"a",min:1,max:8,val:5},{id:"b",label:"b",min:1,max:8,val:3}],
      draw:function(v){
        var a=v.a,b=v.b,S=190,s=S/(a+b),x0=85,y0=10,A=a*s,B=b*s,g="";
        g+=poly([[x0,y0],[x0+A,y0],[x0+A,y0+A],[x0,y0+A]],C.a2,C.a,{w:2})+T(x0+A/2,y0+A/2+5,"a²",{size:14});
        g+=poly([[x0+A,y0],[x0+S,y0],[x0+S,y0+A],[x0+A,y0+A]],C.b2,C.b,{w:2})+T(x0+A+B/2,y0+A/2+5,"ab",{size:13});
        g+=poly([[x0,y0+A],[x0+A,y0+A],[x0+A,y0+S],[x0,y0+S]],C.b2,C.b,{w:2})+T(x0+A/2,y0+A+B/2+5,"ab",{size:13});
        g+=poly([[x0+A,y0+A],[x0+S,y0+A],[x0+S,y0+S],[x0+A,y0+S]],C.c2,C.c,{w:2})+T(x0+A+B/2,y0+A+B/2+5,"b²",{size:12});
        g+=T(x0+A/2,y0+S+18,"a")+T(x0+A+B/2,y0+S+18,"b")+T(180,y0+S+36,"전체 한 변 a+b");
        var ro="(a+b)² = ("+a+"+"+b+")² = <b>"+((a+b)*(a+b))+"</b><br>a² + 2ab + b² = "+(a*a)+" + "+(2*a*b)+" + "+(b*b)+" = <b>"+(a*a+2*a*b+b*b)+"</b> ✔ 같아요!";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"한 변이 (a+b) 인 정사각형을 a, b 로 나누면 정사각형 2개(a×a, b×b)와 나머지는?",opts:["a×b 직사각형 2개","a×b 직사각형 1개","b×b 정사각형 2개"],ans:0,why:"오른쪽 위와 왼쪽 아래에 a×b 직사각형이 하나씩, 모두 2개예요."},
    {q:"네 조각의 넓이를 모두 더하면?",opts:["a² + ab + ab + b²","a² + b²","a + b + ab"],ans:0,why:"a² + ab + ab + b² 이에요. 큰 정사각형 넓이 = 4조각의 합!"},
    {q:"같은 항 ab + ab 를 모으면 (a+b)² = ?",opts:["a² + 2ab + b²","a² + b²","2a² + 2b²"],ans:0,why:"ab 가 두 개라 2ab. 그래서 a² + 2ab + b²."},
    {q:"(a−b)² 은 (a+b)² 에서 b 자리에 −b 를 넣으면 돼요. 결과는?",opts:["a² − 2ab + b²","a² − 2ab − b²","a² − b²"],ans:0,why:"가운데 2ab 의 부호만 바뀌고 b² 은 (−b)² = b² 이라 그대로 +예요."}
  ],
  example:{q:"52² 을 (50+2)² 로 보고 계산하면?",steps:["52 = 50 + 2 로 쪼개요.","(50+2)² = 50² + 2×50×2 + 2²","= 2500 + 200 + 4","답: 2704"],ans:2704,calc:function(){return 50*50+2*50*2+2*2;}},
  quiz:[
    {q:"103² 의 값은?",ans:10609,calc:function(){return 100*100+2*100*3+3*3;},hint:"103 = 100 + 3 으로 쪼개요.",sol:"10000 + 600 + 9 = 10609"},
    {q:"98² 의 값은?",ans:9604,calc:function(){return 100*100-2*100*2+2*2;},hint:"98 = 100 − 2. (a−b)² 공식!",sol:"10000 − 400 + 4 = 9604"},
    {q:"a + b = 7, ab = 10 일 때 a² + b² 의 값은?",ans:29,calc:function(){return 7*7-2*10;},hint:"함정! (a+b)² = a² + 2ab + b² 에서 2ab 를 빼면 a² + b² 가 남아요.",sol:"49 − 20 = 29"}
  ]
});

/* ---------- 036 이차식의 곱셈 공식 ---------- */
Lessons.add(36, {
  emoji:"🧩",
  why:"가로 (2x+1), 세로 (3x+5) 인 직사각형 땅의 넓이를 x 에 대한 식으로 쓰고 싶어요.<br>괄호 두 개를 곱할 때 <b>빠뜨리는 항 없이</b> 전개하는 방법이 있을까요?",
  formula:"(ax+b)(cx+d) = acx² + (ad+bc)x + bd",
  tip:"안·밖·안·밖! x 계수는 (바깥끼리 + 안쪽끼리) 곱의 합.",
  vizCap:"가로 (ax+b), 세로 (2x+d) 인 직사각형(c=2)을 4조각으로 잘랐어요. 조각마다 넓이를 읽어 보세요.",
  viz:function(el){
    VZ.make(el,{vb:"0 0 360 250",
      sliders:[{id:"a",label:"a",min:1,max:3,val:2},{id:"b",label:"b",min:1,max:4,val:3},{id:"d",label:"d",min:1,max:4,val:2}],
      draw:function(v){
        var a=v.a,b=v.b,c=2,d=v.d,X=46,U=18,W=a*X+b*U,H=c*X+d*U,x0=(360-W)/2,y0=26,g="",i;
        g+=poly([[x0,y0],[x0+a*X,y0],[x0+a*X,y0+c*X],[x0,y0+c*X]],C.a2,C.a,{w:2});
        g+=poly([[x0+a*X,y0],[x0+W,y0],[x0+W,y0+c*X],[x0+a*X,y0+c*X]],C.c2,C.c,{w:2});
        g+=poly([[x0,y0+c*X],[x0+a*X,y0+c*X],[x0+a*X,y0+H],[x0,y0+H]],C.b2,C.b,{w:2});
        g+=poly([[x0+a*X,y0+c*X],[x0+W,y0+c*X],[x0+W,y0+H],[x0+a*X,y0+H]],C.e2,C.e,{w:2});
        for(i=1;i<a;i++) g+=line(x0+i*X,y0,x0+i*X,y0+c*X,"#fff",1.4);
        for(i=1;i<c;i++) g+=line(x0,y0+i*X,x0+a*X,y0+i*X,"#fff",1.4);
        g+=T(x0+a*X/2,y0+c*X/2+5,(a*c)+"x²",{size:14})+T(x0+a*X+b*U/2,y0+c*X/2+5,(b*c)+"x",{size:11})+T(x0+a*X/2,y0+c*X+d*U/2+5,(a*d)+"x",{size:12})+T(x0+a*X+b*U/2,y0+c*X+d*U/2+4,""+(b*d),{size:11});
        g+=T(x0+a*X/2,y0-8,a+"x")+T(x0+a*X+b*U/2,y0-8,""+b)+T(x0-8,y0+c*X/2,(c*1)+"x",{anchor:"end"})+T(x0-8,y0+c*X+d*U/2+4,""+d,{anchor:"end"});
        var ro="("+pl([[a,"x"],[b,""]])+")("+pl([[c,"x"],[d,""]])+") = "+pl([[a*c,"x²"],[a*d+b*c,"x"],[b*d,""]])+"<br>x 의 계수 = ad + bc = "+a+"×"+d+" + "+b+"×"+c+" = <b>"+(a*d+b*c)+"</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"가로 (2x+1), 세로 (3x+5) 직사각형에서 가장 큰 조각(2x × 3x)의 넓이는?",opts:["6x²","5x²","6x"],ans:0,why:"2x × 3x = 6x². 계수끼리 곱하고 x 끼리 곱해요."},
    {q:"x 에 상수가 곱해진 조각은 2x×5 와 1×3x. 각각의 넓이는?",opts:["10x 와 3x","7x 와 8x","5x 와 3x"],ans:0,why:"2x×5 = 10x, 1×3x = 3x."},
    {q:"x 가 붙은 두 조각을 한 항으로 모으면?",opts:["13x","10x","30x"],ans:0,why:"10x + 3x = 13x. 이게 (ad+bc)x 예요."},
    {q:"상수 조각 1×5 까지 더해 (2x+1)(3x+5) 를 정리하면?",opts:["6x² + 13x + 5","6x² + 8x + 5","5x² + 13x + 6"],ans:0,why:"6x² + 13x + 5. 일반식으로 쓰면 acx² + (ad+bc)x + bd."}
  ],
  example:{q:"(2x+3)(x+4) 를 전개했을 때 x 의 계수는?",steps:["a=2, b=3, c=1, d=4 로 읽어요.","ad = 2×4 = 8,  bc = 3×1 = 3","ad + bc = 8 + 3 = 11","전개하면 2x² + 11x + 12 이므로 답: 11"],ans:11,calc:function(){return 2*4+3*1;}},
  quiz:[
    {q:"(x+3)(x+7) 을 전개했을 때 x 의 계수는?",ans:10,calc:function(){return 1*7+3*1;},hint:"a=1, b=3, c=1, d=7. ad+bc 를 구해요.",sol:"1×7 + 3×1 = 10"},
    {q:"(3x+1)(2x+5) 를 전개했을 때 x 의 계수는?",ans:17,calc:function(){return 3*5+1*2;},hint:"바깥끼리 3×5, 안쪽끼리 1×2.",sol:"15 + 2 = 17"},
    {q:"(2x−3)(x+4) 를 전개했을 때 x 의 계수는?",ans:5,calc:function(){return 2*4+(-3)*1;},hint:"함정! b = −3 이에요. 부호를 챙겨요.",sol:"2×4 + (−3)×1 = 8 − 3 = 5"}
  ]
});

/* ---------- 037 합차 공식 ---------- */
Lessons.add(37, {
  emoji:"✂️",
  why:"52 × 48 을 암산으로 할 수 있을까요? 50 을 가운데 두고 52 는 +2, 48 은 −2 예요.<br>이렇게 <b>합과 차를 곱하면</b> 놀랍게 간단해져요.",
  formula:"(a+b)(a−b) = a² − b²",
  tip:"합 × 차 = 제곱의 차. 가운데 항은 서로 지워져서 사라져요!",
  vizCap:"큰 정사각형에서 작은 정사각형을 뗀 L자 모양을 잘라 옮겨요. '옮기기'를 끝까지 밀거나 ▶ 를 눌러 보세요.",
  viz:function(el){
    VZ.make(el,{vb:"0 0 360 260",play:"t",playMs:3200,
      sliders:[{id:"a",label:"큰 변 a",min:6,max:10,val:8},{id:"b",label:"작은 변 b",min:1,max:5,val:3},{id:"t",label:"옮기기",min:0,max:100,val:0,unit:"%"}],
      draw:function(v){
        var a=v.a,b=v.b,u=v.t/100,s=Math.min(300/(a+b),200/a),ox=(360-(a+b)*s)/2,oy=(250-a*s)/2+4;
        var X=function(x){return ox+x*s;},Y=function(y){return oy+y*s;},g="";
        var R=function(x1,y1,x2,y2){return [[X(x1),Y(y1)],[X(x2),Y(y1)],[X(x2),Y(y2)],[X(x1),Y(y2)]];};
        g+=poly(R(0,0,a,a-b),C.a2,C.a,{w:2});
        g+=poly(R(a-b,a-b,a,a),"none",C.e,{w:1.6,extra:'stroke-dasharray="5 4"'});
        var c0=[(a-b)/2,a-b+b/2],c1=[a+b/2,(a-b)/2],cx=c0[0]+(c1[0]-c0[0])*u,cy=c0[1]+(c1[1]-c0[1])*u,w=(a-b)+(b-(a-b))*u,h=b+((a-b)-b)*u;
        g+=poly([[X(cx-w/2),Y(cy-h/2)],[X(cx+w/2),Y(cy-h/2)],[X(cx+w/2),Y(cy+h/2)],[X(cx-w/2),Y(cy+h/2)]],C.b2,C.b,{w:2});
        g+=T(X((a-b)/2+0),Y(0)-6,"a",{size:12,fill:C.a});
        g+=T(180,Y(a)+22,u>=0.99?"가로 a+b, 세로 a−b 인 직사각형!":"큰 정사각형 a×a 에서 b×b 를 뗀 L자 모양");
        var ro=u>=0.99
          ? "🎉 직사각형 (a+b)×(a−b) = "+(a+b)+"×"+(a-b)+" = <b>"+((a+b)*(a-b))+"</b> = a²−b² = "+(a*a)+"−"+(b*b)
          : "L자의 넓이 a²−b² = "+(a*a)+"−"+(b*b)+" = <b>"+(a*a-b*b)+"</b><br>👉 '옮기기'를 끝까지 밀어 직사각형으로 바꿔 보세요.";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"한 변이 a 인 정사각형에서 한 변이 b 인 정사각형을 떼어내면 남는 넓이는?",opts:["a² − b²","(a−b)²","a² + b²"],ans:0,why:"큰 넓이에서 작은 넓이를 빼니까 a² − b²."},
    {q:"남은 L자 모양을 한 번 자르고 옮겨 붙이면 어떤 도형이 될까요?",opts:["직사각형","정사각형","삼각형"],ans:0,why:"아래쪽 조각을 오른쪽으로 돌려 붙이면 반듯한 직사각형이 돼요."},
    {q:"그 직사각형의 가로와 세로는?",opts:["가로 a+b, 세로 a−b","가로 a, 세로 b","가로 a+b, 세로 a+b"],ans:0,why:"위쪽 조각 가로 a 에 옮겨 온 조각의 폭 b 가 더해져 a+b, 세로는 a−b."},
    {q:"넓이를 두 가지로 쓰면 a² − b² = ?",opts:["(a+b)(a−b)","(a−b)²","(a+b)²"],ans:0,why:"직사각형 넓이 = 가로×세로 = (a+b)(a−b). 이게 합차 공식!"}
  ],
  example:{q:"31 × 29 를 (30+1)(30−1) 로 보고 계산하면?",steps:["30 을 가운데 두면 31 = 30+1, 29 = 30−1","(30+1)(30−1) = 30² − 1²","= 900 − 1","답: 899"],ans:899,calc:function(){return 30*30-1;}},
  quiz:[
    {q:"52 × 48 의 값은?",ans:2496,calc:function(){return 50*50-2*2;},hint:"50 을 가운데 두고 (50+2)(50−2).",sol:"2500 − 4 = 2496"},
    {q:"101 × 99 의 값은?",ans:9999,calc:function(){return 100*100-1*1;},hint:"(100+1)(100−1) 이에요.",sol:"10000 − 1 = 9999"},
    {q:"a² − b² = 45, a + b = 9 일 때 a − b 의 값은?",ans:5,calc:function(){return 45/9;},hint:"거꾸로! a² − b² = (a+b)(a−b) 이니까 45 = 9 × (a−b).",sol:"45 ÷ 9 = 5"}
  ]
});

/* ---------- 038 제곱식 인수분해 공식 ---------- */
Lessons.add(38, {
  emoji:"🔨",
  why:"x² + 6x + 9 처럼 긴 식이 사실은 (x+3)² 하나로 뭉쳐진다면? 식이 훨씬 짧아지고 방정식도 쉬워져요.<br>곱셈 공식을 <b>거꾸로</b> 읽으면 '뭉치기' 공식이 돼요.",
  formula:"a² ± 2ab + b² = (a ± b)²",
  tip:"앞·뒤가 제곱수이고 가운데가 '2×앞×뒤' 면 완전제곱식!",
  vizCap:"4조각이 흩어져 있어요. '합치기'를 끝까지 밀거나 ▶ 를 눌러 한 변 a+b 의 정사각형으로 맞춰 보세요.",
  viz:function(el){
    VZ.make(el,{vb:"0 0 360 262",play:"t",playMs:2800,
      sliders:[{id:"a",label:"a",min:2,max:8,val:5},{id:"b",label:"b",min:1,max:4,val:2},{id:"t",label:"합치기",min:0,max:100,val:0,unit:"%"}],
      draw:function(v){
        var a=v.a,b=v.b,S=200,s=S/(a+b),A=a*s,B=b*s,gap=(100-v.t)/100*18,x0=(360-S-gap)/2,y0=14,g="";
        g+=poly([[x0,y0],[x0+A,y0],[x0+A,y0+A],[x0,y0+A]],C.a2,C.a,{w:2})+T(x0+A/2,y0+A/2+5,"a²",{size:14});
        g+=poly([[x0+A+gap,y0],[x0+S+gap,y0],[x0+S+gap,y0+A],[x0+A+gap,y0+A]],C.b2,C.b,{w:2})+T(x0+A+gap+B/2,y0+A/2+5,"ab",{size:12});
        g+=poly([[x0,y0+A+gap],[x0+A,y0+A+gap],[x0+A,y0+S+gap],[x0,y0+S+gap]],C.b2,C.b,{w:2})+T(x0+A/2,y0+A+gap+B/2+5,"ab",{size:12});
        g+=poly([[x0+A+gap,y0+A+gap],[x0+S+gap,y0+A+gap],[x0+S+gap,y0+S+gap],[x0+A+gap,y0+S+gap]],C.c2,C.c,{w:2})+T(x0+A+gap+B/2,y0+A+gap+B/2+5,"b²",{size:11});
        var done=v.t>=99;
        g+=T(180,y0+S+gap+22,done?"한 변이 a+b 인 정사각형 완성!":"a² + ab + ab + b²  (4조각)");
        var ro=done
          ? "🎉 4조각이 정사각형 한 개! a²+2ab+b² = "+(a*a)+"+"+(2*a*b)+"+"+(b*b)+" = <b>"+((a+b)*(a+b))+"</b> = ("+a+"+"+b+")²"
          : "조각 넓이의 합 = "+(a*a)+"+"+(a*b)+"+"+(a*b)+"+"+(b*b)+" = "+((a+b)*(a+b))+"<br>👉 '합치기'를 끝까지 밀어 한 덩어리로 만들어 보세요.";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"a² 한 조각, ab 두 조각, b² 한 조각을 빈틈없이 붙이면 어떤 도형?",opts:["한 변이 a+b 인 정사각형","a×b 직사각형","한 변이 a 인 정사각형"],ans:0,why:"네 조각이 꼭 맞아 한 변이 a+b 인 큰 정사각형이 돼요."},
    {q:"그 정사각형의 넓이를 한 덩어리로 쓰면?",opts:["(a+b)²","a² + b²","(ab)²"],ans:0,why:"한 변 × 한 변 = (a+b)²."},
    {q:"그러면 a² + 2ab + b² 를 인수분해하면?",opts:["(a+b)²","(a+2b)²","(a−b)²"],ans:0,why:"조각을 합친 결과 그대로, (a+b)²."},
    {q:"가운데 항의 부호가 마이너스인 a² − 2ab + b² 는?",opts:["(a−b)²","(a+b)²","(a−2b)²"],ans:0,why:"2ab 의 부호만 따라가요. a² − 2ab + b² = (a−b)²."}
  ],
  example:{q:"x = 6 일 때 x² + 8x + 16 의 값은? ((x+4)² 로 묶어서 계산)",steps:["x² + 8x + 16 에서 앞 x², 뒤 4², 가운데 2×x×4 = 8x","그래서 x² + 8x + 16 = (x+4)²","x = 6 을 넣으면 (6+4)² = 10²","답: 100"],ans:100,calc:function(){return (6+4)*(6+4);}},
  quiz:[
    {q:"97² + 2×97×3 + 3² 의 값은?",ans:10000,calc:function(){return (97+3)*(97+3);},hint:"a=97, b=3 인 (a+b)² 꼴이에요.",sol:"(97+3)² = 100² = 10000"},
    {q:"51² − 2×51×1 + 1² 의 값은?",ans:2500,calc:function(){return (51-1)*(51-1);},hint:"가운데 항이 마이너스니까 (a−b)² 꼴.",sol:"(51−1)² = 50² = 2500"},
    {q:"x² + kx + 49 가 완전제곱식 (x+7)² 이 되도록 하는 양수 k 는?",ans:14,calc:function(){return 2*7;},hint:"함정! 가운데 항은 7 이 아니라 2×x×7 → 계수는 2×7.",sol:"(x+7)² = x² + 14x + 49 → k = 14"}
  ]
});

/* ---------- 040 근의 공식 ---------- */
Lessons.add(40, {
  emoji:"🎯",
  why:"공을 던져 올렸을 때 '땅에 떨어지는 때'를 알려면 x² 이 들어간 방정식을 풀어야 해요.<br>인수분해가 안 되는 식도 <b>숫자만 대입하면 풀리는 만능 공식</b>이 있어요.",
  formula:"ax² + bx + c = 0  ⇒  x = (−b ± √(b²−4ac)) / 2a",
  tip:"b²−4ac 가 제곱수면 근이 정수·분수! 0 이면 중근, 음수면 실근 없음.",
  vizCap:"두 근 p, q 와 a 를 정하면 방정식이 만들어져요. 공식에 넣은 값과 그래프가 x축과 만나는 점(●)이 같은지 확인해 보세요.",
  viz:function(el){
    VZ.make(el,{vb:"0 0 360 260",
      sliders:[{id:"p",label:"근 p",min:-4,max:4,val:-2},{id:"q",label:"근 q",min:-4,max:4,val:4},{id:"a",label:"a",min:1,max:3,val:1}],
      draw:function(v){
        var p=v.p,q=v.q,A=v.a,B=-A*(p+q),Cc=A*p*q,D=B*B-4*A*Cc,sq=Math.round(Math.sqrt(D));
        var r=parab(A,p,q,false),lo=Math.min(p,q),hi=Math.max(p,q);
        var x1=(-B+sq)/(2*A),x2=(-B-sq)/(2*A);
        var ro=pl([[A,"x²"],[B,"x"],[Cc,""]])+" = 0 &nbsp;(a="+A+", b="+mn(B)+", c="+mn(Cc)+")<br>b²−4ac = "+mn(B*B)+" − "+(Cc<0?"("+mn(4*A*Cc)+")":mn(4*A*Cc))+" = <b>"+D+"</b> = "+sq+"² (완전제곱수!)<br>x = ("+mn(-B)+" ± "+sq+") / "+(2*A)+" → "+(lo===hi?"<b>x = "+mn(lo)+"</b> (중근)":"<b>x = "+mn(hi)+" 또는 "+mn(lo)+"</b>");
        return {g:r.g,ro:ro};
      }});
  },
  derive:[
    {q:"ax² + bx + c = 0 의 양변을 a 로 나누면?",opts:["x² + (b/a)x + c/a = 0","x² + bx + c = 0","ax² + x + c = 0"],ans:0,why:"모든 항을 a 로 나누면 x² 의 계수가 1 이 돼요."},
    {q:"x² + (b/a)x 를 완전제곱식으로 만들려면 무엇을 더해야 할까요? (x의 계수의 절반의 제곱)",opts:["(b/2a)²","b/2a","(b/a)²"],ans:0,why:"x 의 계수 b/a 의 절반은 b/2a, 그 제곱 (b/2a)² 을 양변에 더해요."},
    {q:"그러면 (x + b/2a)² = ?",opts:["(b² − 4ac)/4a²","(b² + 4ac)/4a²","b²/4a²"],ans:0,why:"(b/2a)² − c/a = (b² − 4ac)/4a²."},
    {q:"양변에 제곱근을 씌우고 정리하면 x = ?",opts:["(−b ± √(b²−4ac)) / 2a","(b ± √(b²−4ac)) / 2a","(−b ± √(b²−4ac)) / a"],ans:0,why:"x + b/2a = ±√(b²−4ac)/2a 이고, b/2a 를 넘기면 근의 공식이에요."}
  ],
  example:{q:"x² − 2x − 8 = 0 의 두 근 중 큰 근은?",steps:["a = 1, b = −2, c = −8","b² − 4ac = 4 + 32 = 36,  √36 = 6","x = (2 ± 6) / 2 → 8/2 = 4 또는 −4/2 = −2","답: 큰 근 4"],ans:4,calc:function(){return (2+Math.sqrt(4+32))/2;}},
  quiz:[
    {q:"x² − 5x + 6 = 0 의 두 근 중 큰 근은?",ans:3,calc:function(){return (5+Math.sqrt(25-24))/2;},hint:"a=1, b=−5, c=6. b² − 4ac = 25 − 24.",sol:"x = (5 ± 1)/2 = 3 또는 2 → 큰 근 3"},
    {q:"2x² + x − 6 = 0 의 양수인 근은? (소수로)",ans:1.5,calc:function(){return (-1+Math.sqrt(1+48))/4;},hint:"a=2, b=1, c=−6. b² − 4ac = 1 + 48 = 49.",sol:"x = (−1 ± 7)/4 = 1.5 또는 −2 → 양수 근 1.5"},
    {q:"3x² − 2x − 8 = 0 의 양수인 근은?",ans:2,calc:function(){return (2+Math.sqrt(4+96))/6;},hint:"함정! b = −2 이니까 −b = +2 예요. b² − 4ac = 4 + 96.",sol:"x = (2 ± 10)/6 = 2 또는 −4/3 → 양수 근 2"}
  ]
});

/* ---------- 041 짝수 근의 공식 ---------- */
Lessons.add(41, {
  emoji:"✌️",
  why:"x² − 6x + 5 = 0 처럼 x 의 계수가 짝수일 때, 근의 공식을 쓰면 4ac 와 2a 때문에 숫자가 커져요.<br><b>2를 미리 빼 두면</b> 계산이 반으로 줄어요.",
  formula:"ax² + 2b′x + c = 0  ⇒  x = (−b′ ± √(b′²−ac)) / a",
  tip:"x 의 계수가 짝수면 반으로 쪼개 b′ 로! 루트 안은 b′² − ac, 분모는 a.",
  vizCap:"큰 정사각형(넓이 b²−4ac)은 작은 정사각형(넓이 b′²−ac) 4개로 이루어져요. 한 변이 2배인 이유를 확인하세요.",
  viz:function(el){
    VZ.make(el,{vb:"0 0 360 250",
      sliders:[{id:"a",label:"a",min:1,max:3,val:1},{id:"m",label:"두 근의 가운데 m",min:-4,max:4,val:3},{id:"k",label:"두 근 사이 거리의 절반 k",min:0,max:4,val:2}],
      draw:function(v){
        var a=v.a,m=v.m,k=v.k,Bp=-a*m,Cc=a*(m*m-k*k),B=2*Bp,D=B*B-4*a*Cc,Dp=Bp*Bp-a*Cc,w=a*k*8,g="",bx=120-w,by=222,sx=285-w/2;
        g+=poly([[bx,by-2*w],[bx+2*w,by-2*w],[bx+2*w,by],[bx,by]],C.c2,C.c,{w:2})+line(bx+w,by-2*w,bx+w,by,"#fff",2)+line(bx,by-w,bx+2*w,by-w,"#fff",2);
        g+=poly([[sx,by-w],[sx+w,by-w],[sx+w,by],[sx,by]],C.b2,C.b,{w:2});
        g+=T(120,by+18,"넓이 b²−4ac = "+D+"",{size:12})+T(285,by+18,"b′²−ac = "+Dp,{size:12});
        g+=T(180,16,"작은 정사각형 4개 → 한 변 2배",{size:12,fill:C.c});
        var x1=m+k,x2=m-k;
        var ro=pl([[a,"x²"],[B,"x"],[Cc,""]])+" = 0 → b = "+mn(B)+", <b>b′ = "+mn(Bp)+"</b><br>b′²−ac = "+Dp+" → √ = "+(a*k)+"  (일반 공식의 √"+D+" = "+(2*a*k)+" 의 절반)<br>x = ("+mn(-Bp)+" ± "+(a*k)+") / "+a+" → <b>x = "+mn(Math.max(x1,x2))+(k===0?" (중근)":" 또는 "+mn(Math.min(x1,x2)))+"</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"x 의 계수가 짝수 b 일 때 b = 2b′ 로 놓아요. 그러면 b² − 4ac = ?",opts:["4b′² − 4ac","2b′² − 4ac","b′² − 4ac"],ans:0,why:"b² = (2b′)² = 4b′² 이에요."},
    {q:"4b′² − 4ac 에서 4 를 묶으면?",opts:["4(b′² − ac)","2(b′² − ac)","4(b′² − 4ac)"],ans:0,why:"4b′² − 4ac = 4(b′² − ac)."},
    {q:"√(4(b′²−ac)) = ?",opts:["2√(b′²−ac)","4√(b′²−ac)","√(b′²−ac)"],ans:0,why:"√4 = 2 가 루트 밖으로 나와요."},
    {q:"x = (−2b′ ± 2√(b′²−ac)) / 2a 에서 분자·분모의 2 를 약분하면?",opts:["(−b′ ± √(b′²−ac)) / a","(−b′ ± √(b′²−ac)) / 2a","(−2b′ ± √(b′²−ac)) / a"],ans:0,why:"분자 전체 2 와 분모 2 가 약분되어 (−b′ ± √(b′²−ac))/a."}
  ],
  example:{q:"x² + 8x + 12 = 0 의 두 근 중 큰 근은?",steps:["8 = 2×4 이니까 b′ = 4, a = 1, c = 12","b′² − ac = 16 − 12 = 4,  √4 = 2","x = (−4 ± 2) / 1 → −2 또는 −6","답: 큰 근 −2"],ans:-2,calc:function(){return -4+Math.sqrt(16-12);}},
  quiz:[
    {q:"x² − 6x + 5 = 0 의 두 근 중 큰 근은?",ans:5,calc:function(){return 3+Math.sqrt(9-5);},hint:"b = −6 → b′ = −3. x = −b′ ± √(b′²−ac).",sol:"x = 3 ± √(9−5) = 3 ± 2 → 5 또는 1, 큰 근 5"},
    {q:"3x² − 10x + 3 = 0 의 두 근 중 큰 근은?",ans:3,calc:function(){return (5+Math.sqrt(25-9))/3;},hint:"b′ = −5, a = 3, c = 3. 분모는 a = 3.",sol:"x = (5 ± 4)/3 = 3 또는 1/3 → 큰 근 3"},
    {q:"x² + 4x − 12 = 0 의 두 근 중 작은 근은?",ans:-6,calc:function(){return -2-Math.sqrt(4+12);},hint:"함정! c = −12 라서 b′² − ac = 4 + 12. −b′ = −2 도 잊지 말아요.",sol:"x = −2 ± √16 = −2 ± 4 → 2 또는 -6, 작은 근 -6"}
  ]
});

/* ---------- 042 근과 계수의 관계 공식 ---------- */
Lessons.add(42, {
  emoji:"🤝",
  why:"방정식을 풀지 않고도 두 근의 <b>합</b>과 <b>곱</b>을 알 수 있다면 어떨까요?<br>두 근 α, β 가 계수와 몰래 연결되어 있어요.",
  formula:"ax² + bx + c = 0 의 두 근 α, β:  α + β = −b/a,  αβ = c/a",
  tip:"합은 −b/a (마이너스 주의!), 곱은 c/a.",
  vizCap:"p, q, a 를 바꿔 방정식을 만들어요. 보라색 점선(대칭축)은 두 근의 한가운데 — 합의 절반이에요.",
  viz:function(el){
    VZ.make(el,{vb:"0 0 360 260",
      sliders:[{id:"p",label:"근 α",min:-4,max:4,val:-1},{id:"q",label:"근 β",min:-4,max:4,val:3},{id:"a",label:"a",min:1,max:3,val:1}],
      draw:function(v){
        var p=v.p,q=v.q,A=v.a,B=-A*(p+q),Cc=A*p*q,r=parab(A,p,q,true);
        var ro=pl([[A,"x²"],[B,"x"],[Cc,""]])+" = 0 (a="+A+", b="+mn(B)+", c="+mn(Cc)+")<br>두 근의 합 α+β = "+mn(p)+" + ("+mn(q)+") = <b>"+mn(p+q)+"</b> = −b/a = "+mn(-B)+"/"+A+"<br>두 근의 곱 αβ = <b>"+mn(p*q)+"</b> = c/a = "+mn(Cc)+"/"+A;
                return {g:r.g,ro:ro};
      }});
  },
  derive:[
    {q:"두 근이 α, β 인 이차방정식은 a(x−α)(x−β) = 0 꼴이에요. 전개하면?",opts:["ax² − a(α+β)x + aαβ","ax² + a(α+β)x + aαβ","ax² − aαβx + a(α+β)"],ans:0,why:"(x−α)(x−β) = x² − (α+β)x + αβ 이고 a 를 곱해요."},
    {q:"ax² + bx + c 와 x 의 계수를 비교하면 b = ?",opts:["−a(α+β)","a(α+β)","aαβ"],ans:0,why:"x 의 계수끼리 같으니까 b = −a(α+β)."},
    {q:"그러면 α + β = ?",opts:["−b/a","b/a","−c/a"],ans:0,why:"b = −a(α+β) 를 a 로 나누고 부호를 정리하면 α+β = −b/a."},
    {q:"상수항을 비교하면 c = aαβ. 그러면 αβ = ?",opts:["c/a","−c/a","c"],ans:0,why:"양변을 a 로 나눠서 αβ = c/a."}
  ],
  example:{q:"x² − 3x − 10 = 0 의 두 근의 합과 곱을 더하면?",steps:["a = 1, b = −3, c = −10","합 α+β = −b/a = 3","곱 αβ = c/a = −10","합 + 곱 = 3 + (−10) = −7"],ans:-7,calc:function(){return -(-3)/1+(-10)/1;}},
  quiz:[
    {q:"2x² − 10x + 8 = 0 의 두 근의 합은?",ans:5,calc:function(){return -(-10)/2;},hint:"합 = −b/a. b = −10, a = 2.",sol:"−(−10)/2 = 5"},
    {q:"3x² + 5x − 12 = 0 의 두 근의 곱은?",ans:-4,calc:function(){return -12/3;},hint:"곱 = c/a. c = −12, a = 3.",sol:"c/a = -12/3 = -4"},
    {q:"x² − 5x + 3 = 0 의 두 근을 α, β 라 할 때 α² + β² 의 값은?",ans:19,calc:function(){return 5*5-2*3;},hint:"함정! α²+β² = (α+β)² − 2αβ. 합 5, 곱 3 을 먼저 구해요.",sol:"5² − 2×3 = 25 − 6 = 19"}
  ]
});

/* ---------- 044 직각삼각형의 넓이 ---------- */
Lessons.add(44, {
  emoji:"📐",
  why:"삼각자(직각삼각형) 한 장의 넓이는? 직각을 낀 두 변만 알면 되는데, 이때는 높이를 따로 찾을 필요가 없어요.<br>왜냐하면 한 변이 <b>이미 높이</b>이기 때문이에요.",
  formula:"직각삼각형의 넓이 = ½ × (직각을 낀 두 변의 곱) = ½ab",
  tip:"직각을 낀 두 변 = 밑변 & 높이. 빗변은 넓이 계산에 쓰지 않아요.",
  vizCap:"똑같은 직각삼각형을 하나 더 돌려 붙이면? '붙이기'를 끝까지 밀거나 ▶ 를 눌러 보세요.",
  viz:function(el){
    VZ.make(el,{vb:"0 0 360 250",play:"t",playMs:3000,
      sliders:[{id:"a",label:"밑변 a",min:2,max:10,val:6,unit:"cm"},{id:"b",label:"높이 b",min:2,max:8,val:4,unit:"cm"},{id:"t",label:"붙이기",min:0,max:100,val:0,unit:"%"}],
      draw:function(v){
        var a=v.a,b=v.b,t=v.t,s=20,x0=(360-a*s)/2,yb=215;
        var A=[x0,yb],B=[x0+a*s,yb],Cc=[x0,yb-b*s],M=[(B[0]+Cc[0])/2,(B[1]+Cc[1])/2];
        var g=poly([A,B,Cc],C.b2,C.b,{extra:'transform="rotate('+(t*1.8)+' '+M[0]+' '+M[1]+')"'});
        g+=poly([A,B,Cc],C.a2,C.a);
        g+=poly([[x0,yb-10],[x0+10,yb-10],[x0+10,yb]],"none",C.ink,{w:1.2});
        g+=T((A[0]+B[0])/2,yb+20,"a")+T(x0-12,yb-b*s/2+4,"b");
        var ro=t>=99
          ? "🎉 삼각형 2개가 <b>직사각형</b>! 직사각형 = "+a+"×"+b+" = <b>"+(a*b)+"</b> → 직각삼각형은 절반 = <b>"+(a*b/2)+"cm²</b>"
          : "직각삼각형 넓이 = ½×"+a+"×"+b+" = <b>"+(a*b/2)+"cm²</b><br>👉 '붙이기'를 끝까지 밀어 보세요.";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"똑같은 직각삼각형 2개를 빗변의 가운데를 중심으로 180° 돌려 붙이면 어떤 도형이 될까요?",opts:["직사각형","정삼각형","원"],ans:0,why:"직각이 마주 보는 위치에 하나 더 생기고, 네 각이 모두 직각인 직사각형이 돼요."},
    {q:"그 직사각형의 가로와 세로는?",opts:["직각을 낀 두 변 a, b","빗변과 밑변","a + b 와 a − b"],ans:0,why:"두 삼각형이 맞붙어도 직각을 낀 두 변이 가로, 세로 그대로예요."},
    {q:"직사각형의 넓이는?",opts:["a × b","a + b","a × b ÷ 2"],ans:0,why:"가로 × 세로 = ab."},
    {q:"직각삼각형은 그 직사각형의 얼마일까요?",opts:["절반 → ½ab","4분의 1 → ¼ab","그대로 → ab"],ans:0,why:"삼각형 2개가 직사각형이니 삼각형 1개는 절반, ½ab."}
  ],
  example:{q:"직각을 낀 두 변이 6cm, 8cm 인 직각삼각형의 넓이는? (cm²)",steps:["직각을 낀 두 변: 6, 8 (빗변 10 은 안 써요)","두 변을 곱해요: 6 × 8 = 48","절반으로: 48 ÷ 2 = 24","답: 24cm²"],ans:24,calc:function(){return 6*8/2;}},
  quiz:[
    {q:"직각을 낀 두 변이 9cm, 4cm 인 직각삼각형의 넓이는? (cm²)",ans:18,calc:function(){return 9*4/2;},hint:"9 × 4 = 36 을 반으로.",sol:"9×4÷2 = 18"},
    {q:"직각을 낀 두 변이 5cm, 12cm 인 직각삼각형의 넓이는? (cm², 빗변은 13cm)",ans:30,calc:function(){return 5*12/2;},hint:"빗변 13 은 쓰지 않아요.",sol:"5×12÷2 = 30"},
    {q:"빗변이 17cm, 한 변이 8cm 인 직각삼각형의 넓이는? (cm²)",ans:60,calc:function(){return 8*Math.sqrt(17*17-8*8)/2;},hint:"함정! 다른 변을 피타고라스로 먼저 구해요: √(17² − 8²).",sol:"다른 변 = 15, 넓이 = 8×15÷2 = 60"}
  ]
});

/* ---------- 045 각과 삼각형의 넓이 ---------- */
Lessons.add(45, {
  emoji:"🌗",
  why:"높이를 직접 잴 수 없는 삼각형 땅이 있어요. 잴 수 있는 건 두 변과 그 <b>사이의 각</b> 뿐이에요.<br>이 정보만으로 넓이를 알 수 있을까요?",
  formula:"삼각형의 넓이 S = ½ab·sinC  (a, b 는 두 변, C 는 그 사이의 각)",
  tip:"두 변 × 사이각의 sin ÷ 2. C = 90° 면 sin90° = 1 → 직각삼각형 공식!",
  vizCap:"두 변 a, b 와 사이각 C 를 바꿔 보세요. 점선은 높이 h = b·sinC 예요.",
  viz:function(el){
    VZ.make(el,{vb:"0 0 360 250",
      sliders:[{id:"a",label:"변 a",min:3,max:8,val:6},{id:"b",label:"변 b",min:3,max:8,val:5},{id:"C",label:"사이각 C",min:20,max:160,step:10,val:60,unit:"°"}],
      draw:function(v){
        var a=v.a,b=v.b,Cd=v.C,s=20,x0=180,y0=215,r=Cd*RAD;
        var P=[x0,y0],Aa=[x0+a*s,y0],Bb=[x0+b*s*Math.cos(r),y0-b*s*Math.sin(r)];
        var g=poly([P,Aa,Bb],C.a2,C.a,{w:2});
        g+=line(Bb[0],Bb[1],Bb[0],y0,C.e,2,"5 4");
        g+=VZ.path("M"+(x0+24)+" "+y0+" A24 24 0 0 0 "+(x0+24*Math.cos(r)).toFixed(1)+" "+(y0-24*Math.sin(r)).toFixed(1),"none",C.b,2.4);
        g+=T(x0+40*Math.cos(r/2),y0-40*Math.sin(r/2)+4,"C",{fill:C.b})+T(x0+a*s/2,y0+20,"a")+T((P[0]+Bb[0])/2-10*Math.sin(r),(P[1]+Bb[1])/2-10*Math.cos(r),"b",{fill:C.d});
        var h=b*Math.sin(r),S=a*h/2;
        var ro="sin"+Cd+"° ≈ "+fmt(Math.sin(r),3)+" → 높이 h = b·sinC ≈ "+fmt(h,2)+"<br>S = ½·"+a+"·"+b+"·sin"+Cd+"° ≈ <b>"+fmt(S,2)+"</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"변 a 를 밑변으로 놓으면, 변 b 와 사이각 C 로 높이 h 를 나타낼 수 있어요. h = ?",opts:["b·sinC","b·cosC","b ÷ sinC"],ans:0,why:"꼭짓점에서 수선을 내리면 빗변이 b 인 직각삼각형이 생겨요. 높이는 각 C 의 맞은편이라 b·sinC."},
    {q:"밑변 a, 높이 h 인 삼각형의 넓이는?",opts:["½·a·h","a·h","½·a·b"],ans:0,why:"삼각형 = 밑변 × 높이 ÷ 2."},
    {q:"h 대신 b·sinC 를 넣으면 S = ?",opts:["½ab·sinC","ab·sinC","½ab·cosC"],ans:0,why:"S = ½·a·(b·sinC) = ½ab·sinC."},
    {q:"C = 90° 일 때 sin90° = 1 이므로 S = ?",opts:["½ab (직각삼각형 공식)","ab","0"],ans:0,why:"S = ½ab·1 = ½ab. 앞에서 배운 직각삼각형 공식과 같아요!"}
  ],
  example:{q:"두 변이 6, 8 이고 그 사이각이 30° 인 삼각형의 넓이는? (sin30° = ½)",steps:["공식: S = ½·a·b·sinC","a = 6, b = 8, sin30° = 0.5","S = ½ × 6 × 8 × 0.5","= 24 × 0.5 = 12  → 답: 12"],ans:12,calc:function(){return 0.5*6*8*Math.sin(30*RAD);}},
  quiz:[
    {q:"두 변이 8, 5 이고 사이각이 30° 인 삼각형의 넓이는? (sin30° = ½)",ans:10,calc:function(){return 0.5*8*5*Math.sin(30*RAD);},hint:"½ × 8 × 5 × ½ 를 차례로.",sol:"½×8×5×½ = 10"},
    {q:"두 변이 10, 6 이고 사이각이 150° 인 삼각형의 넓이는? (sin150° = ½)",ans:15,calc:function(){return 0.5*10*6*Math.sin(150*RAD);},hint:"함정! 둔각이어도 sin150° = ½ 이에요.",sol:"½×10×6×½ = 15"},
    {q:"한 변이 8, 사이각이 30°, 넓이가 12 인 삼각형에서 사이각을 낀 다른 변의 길이는? (sin30° = ½)",ans:6,calc:function(){return 2*12/(8*Math.sin(30*RAD));},hint:"거꾸로! 12 = ½ × 8 × b × ½ → 12 = 2b.",sol:"12 = 2b → b = 6"}
  ]
});

/* ---------- 046 원주각과 중심각 ---------- */
Lessons.add(46, {
  emoji:"🎡",
  why:"원 위의 두 점 A, B 를 바라보는 각은 서 있는 자리마다 다를까요? 그리고 원의 중심에서 본 각과는 무슨 관계일까요?<br>놀랍게도 <b>원 위 어디서 봐도 같고</b>, 중심에서 본 각의 딱 절반이에요.",
  formula:"원주각 ∠APB = ½ × 중심각 ∠AOB (같은 호 AB)",
  tip:"같은 호를 보면 원주각은 중심각의 절반! 지름 위의 원주각은 90°.",
  vizCap:"호 AB 의 중심각 θ 를 정하고, 점 P 를 큰 호를 따라 움직여 보세요. 원주각이 변하나요?",
  viz:function(el){
    VZ.make(el,{vb:"0 0 360 250",
      sliders:[{id:"th",label:"중심각 ∠AOB",min:40,max:180,step:10,val:100,unit:"°"},{id:"pos",label:"점 P 위치",min:0,max:100,val:30}],
      draw:function(v){
        var th=v.th,u=v.pos/100,Ox=180,Oy=118,R=90;
        var pt=function(d,rr){rr=rr||R;return [Ox+rr*Math.cos(d*RAD),Oy-rr*Math.sin(d*RAD)];};
        var Bd=-90+th/2,Ad=-90-th/2,Pd=Bd+(360-th)*(0.06+0.88*u);
        var A=pt(Ad),B=pt(Bd),Pp=pt(Pd),O=[Ox,Oy];
        var g=VZ.circle(Ox,Oy,R,"none",C.ink,2);
        g+=line(O[0],O[1],A[0],A[1],C.b,2.4)+line(O[0],O[1],B[0],B[1],C.b,2.4)+line(Pp[0],Pp[1],A[0],A[1],C.a,2.4)+line(Pp[0],Pp[1],B[0],B[1],C.a,2.4);
        g+=VZ.circle(O[0],O[1],3.5,C.ink,C.ink,1)+VZ.circle(Pp[0],Pp[1],4.5,C.a,"#fff",1.5)+VZ.circle(A[0],A[1],4.5,C.ink,"#fff",1.5)+VZ.circle(B[0],B[1],4.5,C.ink,"#fff",1.5);
        var la=pt(Ad,R+14),lb=pt(Bd,R+14),lp=pt(Pd,R+14);
        g+=T(la[0],la[1]+4,"A")+T(lb[0],lb[1]+4,"B")+T(lp[0],lp[1]+4,"P",{fill:C.a})+T(O[0],O[1]-8,"O");
        g+=T(Ox,Oy+R*0.45,th+"°",{fill:C.b,size:13});
        var pm=[Pp[0]+(O[0]-Pp[0])*0.32,Pp[1]+(O[1]-Pp[1])*0.32];
        g+=T(pm[0],pm[1]+4,(th/2)+"°",{fill:C.a,size:13});
        var v1=[A[0]-Pp[0],A[1]-Pp[1]],v2=[B[0]-Pp[0],B[1]-Pp[1]];
        var ang=Math.acos((v1[0]*v2[0]+v1[1]*v2[1])/(Math.hypot(v1[0],v1[1])*Math.hypot(v2[0],v2[1])))/RAD;
        var ro="중심각 ∠AOB = <b>"+th+"°</b><br>원주각 ∠APB = <b>"+fmt(ang,1)+"°</b> = "+th+"° ÷ 2 ✔<br>👉 P 를 움직여도 원주각은 그대로예요!";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"점 P 에서 중심 O 를 지나는 지름 PQ 를 그어요. 삼각형 OPA 에서 OP = OA (반지름)이니까 어떤 삼각형일까요?",opts:["이등변삼각형","정삼각형","직각삼각형"],ans:0,why:"두 변이 반지름으로 같아서 이등변삼각형, 그래서 ∠OPA = ∠OAP."},
    {q:"∠AOQ 는 삼각형 OPA 의 외각이에요. ∠AOQ = ?",opts:["∠OPA + ∠OAP = 2∠OPA","∠OPA","½∠OPA"],ans:0,why:"외각 = 이웃하지 않는 두 내각의 합. 두 각이 같으니 2∠OPA."},
    {q:"같은 방법으로 ∠BOQ = 2∠OPB. 둘을 더하면 ∠AOB = ?",opts:["2(∠OPA + ∠OPB) = 2∠APB","½∠APB","∠APB"],ans:0,why:"∠AOQ + ∠BOQ = 2(∠OPA + ∠OPB) = 2∠APB."},
    {q:"그러므로 원주각 ∠APB 는 중심각 ∠AOB 의?",opts:["절반","2배","같은 크기"],ans:0,why:"∠AOB = 2∠APB ⇒ ∠APB = ½∠AOB."}
  ],
  example:{q:"한 호에 대한 중심각이 90° 입니다. 같은 호에 대한 원주각은? (°)",steps:["같은 호를 보는 원주각 = 중심각의 절반","중심각 = 90°","90 ÷ 2 = 45","답: 45°"],ans:45,calc:function(){return 90/2;}},
  quiz:[
    {q:"한 호에 대한 중심각이 120° 일 때 원주각은? (°)",ans:60,calc:function(){return 120/2;},hint:"원주각은 중심각의 절반.",sol:"120 ÷ 2 = 60"},
    {q:"한 호에 대한 원주각이 35° 일 때 중심각은? (°)",ans:70,calc:function(){return 35*2;},hint:"거꾸로! 중심각은 원주각의 2배.",sol:"35 × 2 = 70"},
    {q:"원 O 에서 호 AB 에 대한 원주각 ∠APB = 40° 입니다. 삼각형 OAB 에서 ∠OAB 의 크기는? (°)",ans:50,calc:function(){return (180-2*40)/2;},hint:"함정! 먼저 중심각 ∠AOB = 2×40. 삼각형 OAB 는 OA = OB 인 이등변삼각형이에요.",sol:"∠AOB = 80°, ∠OAB = (180−80)÷2 = 50"}
  ]
});

/* ---------- 047 접현의 정리 ---------- */
Lessons.add(47, {
  emoji:"🪀",
  why:"원에 닿는 접선과 원 위의 현 AB 가 만나 이루는 각이 있어요. 이 각은 현 반대편에서 본 원주각과 같다는데, 정말일까요?<br>접선이 <b>원주각의 특별한 경우</b>라고 생각하면 쉬워요.",
  formula:"접선과 현이 이루는 각 ∠TAB = 그 호 AB 에 대한 원주각 ∠APB",
  tip:"접점 A 에서 시작하는 현과 접선이 만든 각 = 그 각 '안쪽 호'에 대한 원주각.",
  vizCap:"호 AB 의 중심각 θ 와 점 P 위치를 바꿔 보세요. 접선과 현이 이루는 각(주황)이 원주각(초록)과 같아요.",
  viz:function(el){
    VZ.make(el,{vb:"0 0 360 250",
      sliders:[{id:"th",label:"호 AB 의 중심각",min:30,max:170,step:10,val:100,unit:"°"},{id:"pos",label:"점 P 위치",min:0,max:100,val:50}],
      draw:function(v){
        var th=v.th,u=v.pos/100,Ox=180,Oy=112,R=85;
        var pt=function(d,rr){rr=rr||R;return [Ox+rr*Math.cos(d*RAD),Oy-rr*Math.sin(d*RAD)];};
        var Bd=-90+th,Pd=Bd+(360-th)*(0.08+0.84*u);
        var A=pt(-90),B=pt(Bd),Pp=pt(Pd),al=th/2;
        var g=VZ.circle(Ox,Oy,R,"none",C.ink,2)+line(30,A[1],335,A[1],C.e,2.2);
        g+=line(A[0],A[1],B[0],B[1],C.b,2.4)+line(Pp[0],Pp[1],A[0],A[1],C.a,2.4)+line(Pp[0],Pp[1],B[0],B[1],C.a,2.4);
        g+=VZ.path("M"+(A[0]+32)+" "+A[1]+" A32 32 0 0 0 "+(A[0]+32*Math.cos(al*RAD)).toFixed(1)+" "+(A[1]-32*Math.sin(al*RAD)).toFixed(1),"none",C.b,2.6);
        g+=VZ.circle(A[0],A[1],4.5,C.ink,"#fff",1.5)+VZ.circle(B[0],B[1],4.5,C.ink,"#fff",1.5)+VZ.circle(Pp[0],Pp[1],4.5,C.a,"#fff",1.5);
        var lb=pt(Bd,R+14),lp=pt(Pd,R+14);
        g+=T(A[0]-12,A[1]+18,"A")+T(lb[0],lb[1]+4,"B")+T(lp[0],lp[1]+4,"P",{fill:C.a})+T(325,A[1]-6,"T",{fill:C.e});
        g+=T(A[0]+50*Math.cos(al*RAD/2)+4,A[1]-50*Math.sin(al*RAD/2)*0.7,al+"°",{fill:C.b,size:13});
        var pm=[Pp[0]+(Ox-Pp[0])*0.3,Pp[1]+(Oy-Pp[1])*0.3];
        g+=T(pm[0],pm[1]+4,al+"°",{fill:C.a,size:13});
        var v1=[A[0]-Pp[0],A[1]-Pp[1]],v2=[B[0]-Pp[0],B[1]-Pp[1]];
        var ang=Math.acos((v1[0]*v2[0]+v1[1]*v2[1])/(Math.hypot(v1[0],v1[1])*Math.hypot(v2[0],v2[1])))/RAD;
        var ro="접선과 현이 이루는 각 ∠TAB = <b>"+al+"°</b><br>원주각 ∠APB = <b>"+fmt(ang,1)+"°</b> ✔ 같아요!<br>(호 AB 의 중심각 "+th+"° 의 절반)";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"접점 A 에서 지름 AD 를 그으면 접선 AT 와 지름은 어떤 관계일까요?",opts:["수직 (∠TAD = 90°)","평행","한 직선"],ans:0,why:"접선은 접점을 지나는 반지름(지름)에 수직이에요."},
    {q:"그러면 ∠TAB = 90° − ∠BAD 예요. 이번엔 삼각형 ABD 에서 ∠ABD 는? (AD 는 지름)",opts:["90°","60°","45°"],ans:0,why:"지름에 대한 원주각은 90° 예요."},
    {q:"삼각형 ABD 의 내각의 합으로 ∠ADB = ?",opts:["90° − ∠BAD","∠BAD","180° − ∠BAD"],ans:0,why:"∠ABD = 90° 이므로 ∠ADB + ∠BAD = 90°."},
    {q:"∠ADB 와 ∠APB 는 같은 호 AB 에 대한 원주각이라 같아요. 그래서 ∠TAB = ?",opts:["∠APB","2∠APB","½∠APB"],ans:0,why:"∠TAB = 90° − ∠BAD = ∠ADB = ∠APB. 접현각 = 원주각!"}
  ],
  example:{q:"호 AB 의 중심각이 80° 입니다. 접선과 현 AB 가 이루는 각 ∠TAB 는? (°)",steps:["접선과 현이 이루는 각 = 그 호의 원주각","원주각 = 중심각의 절반","80 ÷ 2 = 40","답: 40°"],ans:40,calc:function(){return 80/2;}},
  quiz:[
    {q:"원주각 ∠APB = 62° 일 때, 접선과 현이 이루는 각 ∠TAB 는? (°, 같은 호 AB)",ans:62,calc:function(){return 62;},hint:"접현각과 같은 호의 원주각은 크기가 같아요.",sol:"∠TAB = ∠APB = 62"},
    {q:"호 AB 의 중심각이 150° 일 때, 접선과 현이 이루는 각은? (°)",ans:75,calc:function(){return 150/2;},hint:"중심각의 절반.",sol:"150 ÷ 2 = 75"},
    {q:"접선 AT 와 현 AB 가 이루는 각 ∠TAB = 70° 입니다. 원의 중심을 O 라 할 때 ∠OAB 는? (°)",ans:20,calc:function(){return 90-70;},hint:"함정! 접선과 반지름 OA 는 수직(90°)이에요.",sol:"∠TAO = 90°, ∠OAB = 90 − 70 = 20"}
  ]
});

/* ---------- 048 방멱의 정리 ---------- */
Lessons.add(48, {
  emoji:"🎪",
  why:"원 안의 점 P 를 지나는 줄을 이리저리 돌려도, 줄이 원과 만나는 두 점까지의 거리를 <b>곱하면 항상 같은 값</b>이 나온대요.<br>정말 그럴까요?",
  formula:"PA · PB = PC · PD,   (접선 PT 일 때) PT² = PA · PB",
  tip:"한 점에서 나눈 두 조각을 곱해요. 원 밖에서는 '전체 길이'×'바깥 조각' 이에요.",
  vizCap:"원 안의 점 P 가 만드는 두 현. P 의 위치와 두 번째 현의 각도를 바꿔 보며 곱을 비교하세요.",
  viz:function(el){
    VZ.make(el,{vb:"0 0 360 250",
      sliders:[{id:"d",label:"중심에서 P 까지",min:0,max:4,step:0.5,val:2},{id:"ph",label:"현 CD 의 각도",min:20,max:160,step:10,val:60,unit:"°"}],
      draw:function(v){
        var d=v.d,ph=v.ph*RAD,s=20,Ox=180,Oy=122,R=5;
        var X=function(x){return Ox+x*s;},Y=function(y){return Oy-y*s;};
        var ux=Math.cos(ph),uy=Math.sin(ph),bq=-d*ux,disc=Math.sqrt(d*d*ux*ux-d*d+R*R),t1=bq-disc,t2=bq+disc;
        var Pp=[d,0],Cc=[d+t1*ux,t1*uy],Dd=[d+t2*ux,t2*uy];
        var g=VZ.circle(Ox,Oy,R*s,"none",C.ink,2);
        g+=line(X(-R),Y(0),X(R),Y(0),C.a,2.4)+line(X(Cc[0]),Y(Cc[1]),X(Dd[0]),Y(Dd[1]),C.b,2.4);
        [[-R,0,"A",-14,5],[R,0,"B",14,5],[Cc[0],Cc[1],"C",-12,12],[Dd[0],Dd[1],"D",12,-6]].forEach(function(q){
          g+=VZ.circle(X(q[0]),Y(q[1]),4,C.ink,"#fff",1.4)+T(X(q[0])+q[3],Y(q[1])+q[4],q[2]);
        });
        g+=VZ.circle(X(Pp[0]),Y(Pp[1]),4.5,C.e,"#fff",1.5)+T(X(Pp[0])+4,Y(Pp[1])+16,"P",{fill:C.e});
        var PA=R+d,PB=R-d,PC=-t1,PD=t2;
        var ro="PA · PB = "+fmt(PA,2)+" × "+fmt(PB,2)+" = <b>"+fmt(PA*PB,2)+"</b><br>PC · PD = "+fmt(PC,2)+" × "+fmt(PD,2)+" = <b>"+fmt(PC*PD,2)+"</b> ✔ 같아요!<br>(반지름 5 일 때 5² − (중심~P)² = "+fmt(R*R-d*d,2)+")";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"원 안의 점 P 에서 만나는 두 현 AB, CD 에서 삼각형 PAC 와 PDB 는 어떤 관계일까요?",opts:["닮음","합동","아무 관계 없음"],ans:0,why:"맞꼭지각 ∠APC = ∠DPB, 같은 호의 원주각 ∠ACP = ∠DBP 로 두 각이 같아서 닮음이에요."},
    {q:"닮음이면 대응하는 변의 비가 같아요. PA : PD = ?",opts:["PC : PB","PB : PC","PA : PC"],ans:0,why:"A↔D, C↔B 가 대응이라 PA : PD = PC : PB."},
    {q:"내항의 곱 = 외항의 곱 으로 정리하면 PA · PB = ?",opts:["PC · PD","PC + PD","PA · PC"],ans:0,why:"PA·PB = PC·PD. 이게 방멱의 정리!"},
    {q:"P 가 원 밖에 있고 한 직선이 접선 PT 이면 PC = PD = PT 로 볼 수 있어요. PT² = ?",opts:["PA · PB","PA + PB","PA²"],ans:0,why:"접선은 두 교점이 한 점으로 모인 경우예요. PT·PT = PA·PB."}
  ],
  example:{q:"원 안의 점 P 에서 현 AB 가 PA = 6, PB = 2 로 나뉩니다. 다른 현 CD 에서 PC = 3 이면 PD 는?",steps:["방멱의 정리: PA·PB = PC·PD","PA·PB = 6 × 2 = 12","12 = 3 × PD","답: PD = 4"],ans:4,calc:function(){return 6*2/3;}},
  quiz:[
    {q:"원 안의 점 P 에서 두 현 AB, CD 가 만나요. PA = 4, PB = 6, PC = 3 일 때 PD 는?",ans:8,calc:function(){return 4*6/3;},hint:"PA·PB = PC·PD → 24 = 3 × PD.",sol:"24 ÷ 3 = 8"},
    {q:"원 밖의 점 P 에서 두 할선이 원과 PA=2, PB=10 (A, B 는 한 할선과 원의 두 교점)과 PC=4, PD (C, D 는 다른 할선과 원의 두 교점)로 만나요. PD 는?",ans:5,calc:function(){return 2*10/4;},hint:"PA·PB = PC·PD → 20 = 4 × PD.",sol:"20 ÷ 4 = 5"},
    {q:"원 밖의 점 P 에서 접선 PT 와 할선이 있어요. 할선은 원과 A, B 에서 만나고 PA = 4, AB = 5 일 때 PT 는?",ans:6,calc:function(){return Math.sqrt(4*(4+5));},hint:"함정! PB = PA + AB = 9. PT² = PA·PB.",sol:"PT² = 4×9 = 36 → PT = 6"}
  ]
});

/* ---------- 049 정삼각형의 높이 공식 ---------- */
Lessons.add(49, {
  emoji:"🔺",
  why:"한 변이 10cm 인 정삼각형 모양 깃발이 있어요. 줄자 없이 세로 길이(높이)를 알 수 있을까요?<br>정삼각형을 반으로 접으면 <b>익숙한 직각삼각형</b>이 나타나요.",
  formula:"한 변이 a 인 정삼각형의 높이 h = (√3/2)·a",
  tip:"한 변의 절반 × √3. 한 변이 2 면 높이 √3!",
  vizCap:"정삼각형을 높이로 반으로 가르는 '쪼개기'를 밀어 보세요. 한 변 a 를 바꿔도 높이는 a 의 √3/2 배예요.",
  viz:function(el){
    VZ.make(el,{vb:"0 0 360 250",play:"t",playMs:2400,
      sliders:[{id:"a",label:"한 변 a",min:2,max:10,val:6,unit:"cm"},{id:"t",label:"쪼개기",min:0,max:100,val:0,unit:"%"}],
      draw:function(v){
        var a=v.a,s=22,W=a*s,hh=Math.sqrt(3)/2*W,gap=v.t/100*16,x0=180-W/2,yb=222;
        var Tp=[180,yb-hh],L=[x0,yb],R=[x0+W,yb],M=[180,yb];
        var g=poly([[Tp[0]-gap,Tp[1]],[L[0]-gap,L[1]],[M[0]-gap,M[1]]],C.a2,C.a,{w:2})+poly([[Tp[0]+gap,Tp[1]],[M[0]+gap,M[1]],[R[0]+gap,R[1]]],C.b2,C.b,{w:2});
        g+=line(Tp[0]-gap,Tp[1],M[0]-gap,M[1],C.e,2,"5 4")+T(180-gap-12,(Tp[1]+yb)/2,"h",{fill:C.e,anchor:"end"});
        g+=T(L[0]+W/4-gap,yb+18,"a/2")+T(R[0]-W/4+gap,yb+18,"a/2")+T(L[0]+W/4-gap-16,yb-hh/2-4,"a",{fill:C.a,anchor:"end"});
        var h=Math.sqrt(3)/2*a;
        var ro="높이² = a² − (a/2)² = "+(a*a)+" − "+(a*a/4)+" = "+(a*a*3/4)+"<br>h = (√3/2)×"+a+" = "+fmt(a/2,1)+"√3 ≈ <b>"+fmt(h,2)+"cm</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"정삼각형의 꼭대기에서 밑변에 수선을 내리면 밑변은 어떻게 나뉠까요?",opts:["반반 (a/2 씩)","2 : 1","나뉘지 않아요"],ans:0,why:"정삼각형은 대칭이라 수선이 밑변의 한가운데를 지나요."},
    {q:"생긴 직각삼각형에서 빗변은 a, 한 변은 a/2. 피타고라스로 h² = ?",opts:["a² − a²/4 = 3a²/4","a² + a²/4","a²/4"],ans:0,why:"h² + (a/2)² = a² 이니까 h² = a² − a²/4 = 3a²/4."},
    {q:"h = √(3a²/4) = ?",opts:["(√3/2)·a","(3/4)·a","(√3/4)·a"],ans:0,why:"√(3a²/4) = √3·a / 2 = (√3/2)a."},
    {q:"한 변이 2cm 인 정삼각형의 높이는?",opts:["√3 cm","2√3 cm","√3/2 cm"],ans:0,why:"(√3/2) × 2 = √3 cm."}
  ],
  example:{q:"한 변이 10cm 인 정삼각형의 높이는? (√3 = 1.732, 소수 둘째 자리까지 반올림, cm)",steps:["공식: h = (√3/2)·a","h = (√3/2) × 10 = 5√3","5 × 1.732 = 8.66","답: 8.66cm"],ans:8.66,calc:function(){return Math.round(10/2*1.732*100)/100;}},
  quiz:[
    {q:"한 변이 8cm 인 정삼각형의 높이는? (√3 = 1.732, 소수 둘째 자리까지 반올림, cm)",ans:6.93,calc:function(){return Math.round(8/2*1.732*100)/100;},hint:"높이 = 한 변의 절반 × √3 = 4√3.",sol:"4 × 1.732 = 6.928 → 6.93"},
    {q:"높이가 6√3 cm 인 정삼각형의 한 변은? (cm)",ans:12,calc:function(){return 2*(6*Math.sqrt(3))/Math.sqrt(3);},hint:"거꾸로! 6√3 = (√3/2)·a. 양변을 √3 으로 나눠요.",sol:"6 = a/2 → a = 12"},
    {q:"둘레가 36cm 인 정삼각형의 높이는? (√3 = 1.732, 소수 둘째 자리까지 반올림, cm)",ans:10.39,calc:function(){return Math.round(36/3/2*1.732*100)/100;},hint:"함정! 먼저 한 변 = 36 ÷ 3 = 12.",sol:"6 × 1.732 = 10.392 → 10.39"}
  ]
});
})();
