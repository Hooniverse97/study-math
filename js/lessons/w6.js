/* 집필 F (w6): 공식 83~100 */
(function(){
var C = VZ.C, T = VZ.T, poly = VZ.poly, line = VZ.line, fmt = VZ.fmt;
function fact(n){ return n<=1 ? 1 : n*fact(n-1); }
function nPr(n,r){ return fact(n)/fact(n-r); }
function nCr(n,r){ return fact(n)/(fact(r)*fact(n-r)); }
function nHr(n,r){ return nCr(n+r-1,r); }
function rad(d){ return d*Math.PI/180; }
var KN={3:"삼",4:"사",5:"오",6:"육",7:"칠",8:"팔",9:"구",10:"십",11:"십일",12:"십이"};
function r2(x){ return Math.round(x*100)/100; }
/* 부채꼴: 중심 (cx,cy), 반지름 R, 중심각 deg (0°에서 반시계) */
function secPath(cx,cy,R,deg){ var a=rad(deg); return "M"+cx+" "+cy+" L"+(cx+R)+" "+cy+" A"+R+" "+R+" 0 "+(deg>180?1:0)+" 0 "+(cx+R*Math.cos(a))+" "+(cy-R*Math.sin(a))+" Z"; }
function arcPath(cx,cy,R,deg){ var a=rad(deg); return "M"+(cx+R)+" "+cy+" A"+R+" "+R+" 0 "+(deg>180?1:0)+" 0 "+(cx+R*Math.cos(a))+" "+(cy-R*Math.sin(a)); }

/* ---------- 083 분모의 유리화 ---------- */
Lessons.add(83, {
  emoji:"🧽",
  why:"1/(√3+√2) 처럼 분모에 √ 가 붙어 있으면 값을 어림하기도, 더하기도 불편해요.<br>분모를 <b>깨끗한 정수</b>로 바꾸는 청소 기술, 그게 <b>분모의 유리화</b>예요. 비결은 합과 차의 곱셈공식!",
  formula:"1/(√a+√b) = (√a−√b)/(a−b)  (a≠b)",
  tip:"분모가 (√a+√b) 면 부호만 바꾼 (√a−√b) 를 분자·분모에 곱해요.",
  vizCap:"a, b 를 바꿔 보세요. 유리화 전·후의 값(막대 길이)은 같고, 분모만 정수로 바뀌어요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 220",
      sliders:[{id:"a",label:"수 a",min:2,max:15,val:5},{id:"b",label:"수 b",min:2,max:15,val:3}],
      draw:function(v){
        var A=Math.max(v.a,v.b),B=Math.min(v.a,v.b); if(A===B) B=A-1;
        var sa=Math.sqrt(A),sb=Math.sqrt(B),v1=1/(sa+sb),v2=(sa-sb)/(A-B),W=v1*560,N=A-B;
        var g=T(180,24,"1/(√"+A+"+√"+B+") 의 값을 막대로 비교",{size:13});
        g+=T(40,56,"유리화 전: 분모 √"+A+"+√"+B+" ≈ "+fmt(sa+sb),{anchor:"start",size:12})+VZ.rect(40,64,W,22,C.a2,C.a);
        g+=T(40,118,"유리화 후: (√"+A+"−√"+B+")/"+N+" , 분모 = "+N,{anchor:"start",size:12})+VZ.rect(40,126,v2*560,22,C.b2,C.b);
        g+=T(180,184,"두 막대 길이가 같아요. 값은 그대로예요!",{size:12});
        var ro="분모 × (√"+A+"−√"+B+"): (√"+A+"+√"+B+")(√"+A+"−√"+B+") = "+A+"−"+B+" = <b>"+N+"</b> (√가 사라짐)<br>값: "+fmt(v1,3)+" = "+fmt(v2,3)+" ✔ (같은 수!)";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"(√a+√b)(√a−√b) 를 전개하면?",opts:["a − b","a + b","2√a"],ans:0,why:"합과 차의 곱셈공식 (x+y)(x−y)=x²−y² 에서 (√a)²−(√b)² = a−b. 가운데 √ 항은 서로 없어져요."},
    {q:"분모에만 (√a−√b) 를 곱하면 분수의 값이 달라져요. 값을 그대로 두려면?",opts:["분자에도 똑같이 곱한다","분자에서 뺀다","분모에 한 번 더 곱한다"],ans:0,why:"(√a−√b)/(√a−√b) = 1 이니까, 분자·분모에 같은 수를 곱하면 값은 그대로예요."},
    {q:"1/(√3+√2) 의 분모를 유리화하려면 분자·분모에 무엇을 곱할까요?",opts:["√3 − √2","√3 + √2","√3 × √2"],ans:0,why:"부호만 바꾼 짝꿍 (√3−√2) 를 곱해야 분모가 3−2=1 이 돼요."},
    {q:"그럼 1/(√a+√b) 는 어떤 꼴이 될까요?",opts:["(√a−√b)/(a−b)","(√a+√b)/(a−b)","(√a−√b)/(a+b)"],ans:0,why:"분자는 1×(√a−√b), 분모는 a−b. 이것이 분모의 유리화 공식이에요."}
  ],
  example:{q:"12/(√7+√3) = a(√7−√3) 일 때, a 는?",steps:["분자·분모에 (√7−√3) 를 곱해요","분모: (√7+√3)(√7−√3) = 7−3 = 4","분자: 12(√7−√3)","12(√7−√3)/4 = 3(√7−√3) → a = 3"],ans:3,calc:function(){return 12/(7-3);}},
  quiz:[
    {q:"10/(√6+1) = a(√6−1) 일 때, a 는?",ans:2,calc:function(){return 10/(6-1);},hint:"분모에 (√6−1) 를 곱하면 6−1 이 돼요. 10을 그 수로 나눠요.",sol:"분모 6−1=5, 10÷5 = 2"},
    {q:"15/(√7−2) = a(√7+2) 일 때, a 는? (분모는 √7−√4 로 생각해요)",ans:5,calc:function(){return 15/(7-4);},hint:"이번엔 부호가 반대! (√7+2) 를 곱하면 분모는 7−4.",sol:"분모 7−4=3, 15÷3 = 5"},
    {q:"1/(√1+√2) + 1/(√2+√3) + … + 1/(√24+√25) 의 값은?",ans:4,calc:function(){var s=0,k; for(k=1;k<=24;k++) s+=1/(Math.sqrt(k)+Math.sqrt(k+1)); return Math.round(s*100)/100;},hint:"각 항을 유리화하면 √(k+1)−√k. 더하면 중간 항이 줄줄이 지워져요.",sol:"(√2−1)+(√3−√2)+…+(√25−√24) = √25−1 = 4"}
  ]
});

/* ---------- 084 순열 ---------- */
Lessons.add(84, {
  emoji:"🏁",
  why:"달리기 결승에 8명이 올라왔어요. 금·은·동메달은 몇 가지 방법으로 나눠질까요?<br>누구를 뽑느냐뿐 아니라 <b>순서</b>까지 따지는 경우의 수가 <b>순열</b>이에요.",
  formula:"<sub>n</sub>P<sub>r</sub> = n × (n−1) × … × (n−r+1) = n! / (n−r)!",
  tip:"자리는 r개, 첫 자리는 n가지에서 시작해 한 자리마다 1가지씩 줄어요.",
  vizCap:"사람 수 n 과 자리 수 r 을 바꿔 보세요. 각 자리에서 고를 수 있는 경우의 수가 하나씩 줄어드는 걸 확인해요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 210", play:"r", playMs:3000,
      sliders:[{id:"n",label:"사람 수 n",min:3,max:8,val:5},{id:"r",label:"자리 수 r",min:1,max:5,val:3}],
      draw:function(v){
        var n=v.n,r=Math.min(v.r,n),i,g="",w=54,gap=10,tot=r*w+(r-1)*gap,sx=(360-tot)/2,parts=[],x;
        for(i=0;i<n;i++) g+=VZ.circle(180-(n-1)*17+i*34,26,9,i<r?C.a2:"#f1f5f9",i<r?C.a:"#94a3b8");
        for(i=0;i<r;i++){
          x=sx+i*(w+gap);
          g+=T(x+w/2,66,(i+1)+"번째 자리",{size:10})+VZ.rect(x,74,w,50,C.b2,C.b)+T(x+w/2,106,""+(n-i),{size:22});
          if(i<r-1) g+=T(x+w+gap/2,106,"×",{size:15});
          parts.push(n-i);
        }
        g+=T(180,156,parts.join(" × ")+" = "+nPr(n,r),{size:16})+T(180,184,"자리마다 후보가 1명씩 줄어요",{size:11,fill:"#64748b"});
        var ro=n+"P"+r+" = "+parts.join(" × ")+" = <b>"+nPr(n,r)+"가지</b><br>팩토리얼로 쓰면 "+n+"!/"+(n-r)+"! = "+fact(n)+"/"+fact(n-r);
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"A, B, C 세 명 중 2명을 뽑아 한 줄로 세울 때, 첫째 자리에 설 수 있는 사람은 몇 명일까요?",opts:["3명","2명","1명"],ans:0,why:"아무도 아직 안 섰으니 3명 모두 후보예요."},
    {q:"첫째 자리에 한 명이 섰어요. 둘째 자리에 설 수 있는 사람은?",opts:["2명","3명","1명"],ans:0,why:"이미 선 사람은 또 설 수 없으니 한 명 줄어 2명이에요."},
    {q:"그러면 3명 중 2명을 줄 세우는 방법은 모두 몇 가지일까요?",opts:["3 × 2 = 6가지","3 + 2 = 5가지","3 × 3 = 9가지"],ans:0,why:"자리마다 경우의 수를 곱해요(곱의 법칙). 3×2 = 6."},
    {q:"n명 중 r명을 순서대로 세우는 경우의 수 nPr 은?",opts:["n×(n−1)×…×(n−r+1)","n × r","n! ÷ r!"],ans:0,why:"n에서 시작해 1씩 줄어드는 수를 r개 곱해요. 이게 n!/(n−r)! 와 같아요."}
  ],
  example:{q:"5명 중 3명을 뽑아 한 줄로 세우는 방법은 몇 가지? (5P3)",steps:["자리 3개: 첫째 5명, 둘째 4명, 셋째 3명 후보","5 × 4 × 3 을 계산해요","5 × 4 = 20, 20 × 3 = 60","답: 60가지"],ans:60,calc:function(){return nPr(5,3);}},
  quiz:[
    {q:"6명 중 회장과 부회장을 한 명씩 뽑는 방법은 몇 가지?",ans:30,calc:function(){return nPr(6,2);},hint:"회장 후보 6명, 부회장 후보는 회장을 뺀 5명.",sol:"6 × 5 = 30"},
    {q:"6명이 달리기를 해서 1등, 2등, 3등을 가리는 경우는 몇 가지?",ans:120,calc:function(){return nPr(6,3);},hint:"6 × 5 × □ 처럼 3개를 곱해요.",sol:"6 × 5 × 4 = 120"},
    {q:"nP2 = 56 일 때 n 은? (n은 자연수)",ans:8,calc:function(){var n; for(n=2;n<=20;n++) if(nPr(n,2)===56) return n;},hint:"nP2 = n(n−1). 이웃한 두 자연수의 곱이 56이에요.",sol:"8 × 7 = 56 이므로 n = 8"}
  ]
});

/* ---------- 085 조합 ---------- */
Lessons.add(85, {
  emoji:"🍨",
  why:"아이스크림 가게에서 서로 다른 맛 6가지 중 3가지를 골라 콘에 담아요. 담는 <b>순서는 상관없어요</b>.<br>뽑기만 하고 줄은 세우지 않는 경우의 수, 이것이 <b>조합</b>이에요.",
  formula:"<sub>n</sub>C<sub>r</sub> = <sub>n</sub>P<sub>r</sub> / r! = n! / (r!(n−r)!)",
  tip:"순열로 먼저 센 뒤, 같은 묶음이 r! 번 겹쳐 센 것만큼 나눠요.",
  vizCap:"n 과 r 을 바꾸면 가능한 뽑기(●가 뽑힌 것)가 모두 나열돼요. 개수를 세어 공식과 비교해 보세요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 200",
      sliders:[{id:"n",label:"전체 n",min:3,max:6,val:5},{id:"r",label:"뽑는 수 r",min:1,max:6,val:2}],
      draw:function(v){
        var n=v.n,r=Math.min(v.r,n),list=[],m,j,c,i,g="",x0,y0,cnt;
        for(m=0;m<(1<<n);m++){ c=0; for(j=0;j<n;j++) if(m&(1<<j)) c++; if(c===r) list.push(m); }
        g+=T(180,22,n+"개 중 "+r+"개를 뽑는 방법 전부 ("+list.length+"가지)",{size:13});
        for(i=0;i<list.length;i++){
          x0=10+(i%5)*70; y0=36+Math.floor(i/5)*34;
          g+=VZ.rect(x0,y0,64,26,"#fff","#cbd5e1",1);
          for(j=0;j<n;j++) g+=VZ.circle(x0+32-(n-1)*5+j*10,y0+13,3.8,(list[i]&(1<<j))?C.a:"#f1f5f9",(list[i]&(1<<j))?C.a:"#94a3b8",1);
        }
        cnt=nCr(n,r);
        var ro=n+"P"+r+" = "+nPr(n,r)+" (순서까지 센 것)<br>같은 묶음이 "+r+"! = "+fact(r)+"번씩 겹쳐 세어졌으니 "+nPr(n,r)+" ÷ "+fact(r)+" = <b>"+cnt+"가지</b> (그림의 칸 수와 같아요)";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"4명 중 2명을 뽑아 줄을 세우면 4P2 는?",opts:["12가지","6가지","8가지"],ans:0,why:"4 × 3 = 12가지예요."},
    {q:"{A, B} 두 사람을 뽑았어요. 줄 세우기에서는 AB 와 BA 를 몇 가지로 셀까요?",opts:["2가지","1가지","4가지"],ans:0,why:"순서를 따지면 AB, BA 는 서로 달라서 2가지(= 2!)로 세어져요."},
    {q:"조합은 순서를 따지지 않으니 AB 와 BA 가 같아요. 4명 중 2명을 뽑는 조합의 수는?",opts:["12 ÷ 2 = 6가지","12 × 2 = 24가지","12 − 2 = 10가지"],ans:0,why:"모든 묶음이 2번씩 중복되어 세어졌으니 2로 나눠요."},
    {q:"일반적으로 n명 중 r명을 뽑는 조합 nCr 은?",opts:["nPr ÷ r!","nPr × r!","nPr − r!"],ans:0,why:"r명을 줄 세우는 방법이 r! 가지니까 r! 로 나눠요. 그래서 nCr = n!/(r!(n−r)!)."}
  ],
  example:{q:"7명 중 대표 3명을 뽑는 방법은 몇 가지? (7C3)",steps:["순열로 먼저: 7P3 = 7 × 6 × 5 = 210","3명을 줄 세우는 방법 3! = 6 으로 나눠요","210 ÷ 6 = 35","답: 35가지"],ans:35,calc:function(){return nCr(7,3);}},
  quiz:[
    {q:"5명 중 청소 당번 2명을 뽑는 방법은 몇 가지?",ans:10,calc:function(){return nCr(5,2);},hint:"5P2 = 20 을 2! 로 나눠요.",sol:"5×4÷2 = 10"},
    {q:"9명 중 대표 3명을 뽑는 방법은 몇 가지?",ans:84,calc:function(){return nCr(9,3);},hint:"9 × 8 × 7 ÷ (3 × 2 × 1)",sol:"504 ÷ 6 = 84"},
    {q:"12명 중 10명을 뽑는 방법은 몇 가지? (12C10)",ans:66,calc:function(){return nCr(12,10);},hint:"함정! 뽑는 10명은 곧 '안 뽑는 2명'을 고르는 것과 같아요. 12C10 = 12C2.",sol:"12C2 = 12×11÷2 = 66"}
  ]
});

/* ---------- 086 중복조합 ---------- */
Lessons.add(86, {
  emoji:"🍩",
  why:"도넛 가게에 3가지 맛이 있어요. 같은 맛을 여러 개 골라도 되고, 순서는 상관없이 4개를 담으려면 몇 가지일까요?<br><b>중복을 허락하는 조합</b>을 별(★)과 막대(|)로 쉽게 셀 수 있어요.",
  formula:"<sub>n</sub>H<sub>r</sub> = <sub>n+r−1</sub>C<sub>r</sub>",
  tip:"종류가 n개면 칸막이 막대는 n−1개. 별 r개와 막대 n−1개의 자리 정하기!",
  vizCap:"n 종류에서 r 개를 고르면 별 r개와 막대 n−1개가 한 줄로 서요. '예시 넘기기'로 여러 경우를 보세요.",
  viz:function(el){
    function comps(n,r){ var res=[]; (function rec(i,left,cur){ if(i===n-1){ res.push(cur.concat([left])); return; } var k; for(k=0;k<=left;k++) rec(i+1,left-k,cur.concat([k])); })(0,r,[]); return res; }
    VZ.make(el, {vb:"0 0 360 210",
      sliders:[{id:"n",label:"종류 n",min:2,max:5,val:3},{id:"r",label:"고르는 개수 r",min:1,max:5,val:2},{id:"k",label:"예시 넘기기",min:0,max:100,val:0}],
      draw:function(v){
        var n=v.n,r=v.r,list=comps(n,r),idx=Math.round(v.k/100*(list.length-1)),cm=list[idx],slots=n+r-1,sp=32,sx=180-(slots-1)*sp/2,g="",p=0,i,j,start,x;
        g+=T(180,24,n+"종류 중 "+r+"개 고르기 · 예시 "+(idx+1)+" / "+list.length,{size:13});
        for(i=0;i<n;i++){
          start=p;
          for(j=0;j<cm[i];j++){ g+=T(sx+p*sp,92,"★",{size:24,fill:C.b}); p++; }
          x=cm[i]>0 ? (sx+start*sp+sx+(p-1)*sp)/2 : sx+start*sp-sp/2;
          g+=T(Math.max(24,Math.min(336,x)),128,"종류"+(i+1)+": "+cm[i]+"개",{size:10,fill:C.c});
          if(i<n-1){ g+=VZ.rect(sx+p*sp-3,64,6,40,C.c,C.c); p++; }
        }
        g+=T(180,176,"별 "+r+"개 + 막대 "+(n-1)+"개 = "+slots+"자리 중 별 자리 "+r+"개 고르기",{size:12});
        var ro="<sub>"+n+"</sub>H<sub>"+r+"</sub> = <sub>"+(n+r-1)+"</sub>C<sub>"+r+"</sub> = <b>"+nHr(n,r)+"가지</b><br>※ 순서를 구분해 "+n+"<sup>"+r+"</sup> = "+Math.pow(n,r)+" 로 세면 틀려요!";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"3가지 맛(바닐라, 딸기, 초코) 중 2개를 고를 때 '바닐라 2개'도 가능한가요?",opts:["가능해요 (중복 허용)","불가능해요","순서가 다르면 가능해요"],ans:0,why:"중복조합은 같은 것을 여러 번 골라도 되는 조합이에요."},
    {q:"3종류를 칸으로 나누려면 칸막이 막대는 몇 개 필요할까요?",opts:["2개","3개","1개"],ans:0,why:"칸이 3개면 사이를 가르는 막대는 2개(= n−1)예요."},
    {q:"★★|| 는 '첫째 종류 2개'를 뜻해요. 별 2개와 막대 2개를 한 줄에 놓는 방법의 수는? (4자리 중 별 자리 2개 고르기)",opts:["4C2 = 6가지","4P2 = 12가지","3² = 9가지"],ans:0,why:"어느 2자리가 별인지만 정하면 돼요. 순서 없는 선택이니까 조합 4C2 = 6."},
    {q:"일반적으로 n종류에서 r개를 중복 허용해 고르는 방법 nHr 은?",opts:["n+r−1 C r","n+r C r","n−r+1 C r"],ans:0,why:"별 r개 + 막대 (n−1)개 = n+r−1 자리 중 별 자리 r개를 고르니까 nHr = n+r−1Cr."}
  ],
  example:{q:"서로 다른 3종류에서 4개를 중복 허용해 고르는 방법은? (3H4)",steps:["별 4개, 막대 3−1 = 2개 → 모두 6자리","6자리 중 별 4자리를 고르면 돼요: 6C4","6C4 = 6C2 = 6×5÷2 = 15","답: 15가지"],ans:15,calc:function(){return nHr(3,4);}},
  quiz:[
    {q:"서로 다른 3종류의 사탕에서 2개를 고르는 방법은 몇 가지? (같은 종류 중복 가능)",ans:6,calc:function(){return nHr(3,2);},hint:"3H2 = 4C2",sol:"4C2 = 6"},
    {q:"서로 다른 4종류의 도넛에서 3개를 고르는 방법은 몇 가지? (중복 가능)",ans:20,calc:function(){return nHr(4,3);},hint:"4H3 = (4+3−1)C3 = 6C3",sol:"6C3 = 20"},
    {q:"x + y + z = 6 을 만족하는 음이 아닌 정수 (x, y, z) 의 순서쌍은 모두 몇 개?",ans:28,calc:function(){var c=0,x,y; for(x=0;x<=6;x++) for(y=0;y<=6-x;y++) c++; return c;},hint:"x, y, z 세 종류 중 6개를 중복 허용해 고르는 것과 같아요. 3H6.",sol:"3H6 = 8C6 = 8C2 = 28"}
  ]
});

/* ---------- 087 로그의 정의 ---------- */
Lessons.add(87, {
  emoji:"🔍",
  why:"박테리아가 1시간마다 2배로 늘어 8마리가 됐다면 몇 시간이 지났을까요? 답은 3시간이에요.<br>'2를 몇 번 곱하면 8일까?'를 물어보는 기호가 바로 <b>로그(log)</b>예요.",
  formula:"a<sup>x</sup> = N ⇔ x = log<sub>a</sub>N  (a>0, a≠1, N>0)",
  tip:"log₂8 = '2를 몇 번 곱해야 8이 될까?' → 3",
  vizCap:"밑 a 와 횟수 x 를 바꿔 보세요. 1에서 시작해 a를 x번 곱한 값 N 을 로그가 되돌려 알려줘요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 200", play:"x", playMs:3000,
      sliders:[{id:"a",label:"밑 a",min:2,max:5,val:2},{id:"x",label:"곱한 횟수 x",min:0,max:4,val:3}],
      draw:function(v){
        var a=v.a,x=v.x,g="",k,bx,val,N=Math.pow(a,x);
        for(k=0;k<=4;k++){
          bx=20+k*66; val=Math.pow(a,k);
          g+=VZ.rect(bx,60,54,50,k<=x?(k===x?C.b2:C.a2):"#f1f5f9",k<=x?(k===x?C.b:C.a):"#cbd5e1",k===x?2.4:1.4)+T(bx+27,92,""+val,{size:17,fill:k<=x?C.ink:"#94a3b8"});
          g+=T(bx+27,52,a+(k>0?"^"+k:"⁰"),{size:11,fill:"#64748b"});
          if(k<4) g+=T(bx+60,88,"→",{size:12,fill:k<x?C.e:"#cbd5e1"});
        }
        g+=T(180,28,"1 에서 출발해서 "+a+" 를 곱할 때마다 오른쪽 칸으로 →",{size:12});
        g+=T(180,150,x+"번 곱해서 "+N+" 도착!",{size:15,fill:C.e})+T(180,180,a+"^"+x+" = "+N+"  ⇔  log"+a+" "+N+" = "+x,{size:14});
        var ro=a+"를 <b>"+x+"번</b> 곱하면 <b>"+N+"</b> → log<sub>"+a+"</sub>"+N+" = <b>"+x+"</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"2를 3번 곱하면 얼마일까요? (2³)",opts:["8","6","9"],ans:0,why:"2 × 2 × 2 = 8 이에요."},
    {q:"거꾸로 '2를 몇 번 곱해야 8이 될까요?'라고 물으면 답은?",opts:["3번","4번","8번"],ans:0,why:"2³ = 8 이니까 3번이에요. 이 '몇 번'을 log₂8 이라고 써요."},
    {q:"log₂8 의 '2' 는 어떤 역할일까요?",opts:["계속 곱하는 수(밑)","곱한 횟수","결과 값"],ans:0,why:"밑(a)은 계속 곱하는 수, 8은 결과(N), 로그의 값 3은 곱한 횟수(지수)예요."},
    {q:"a^x = N 을 로그로 바꿔 쓰면?",opts:["x = log_a N","N = log_a x","a = log_x N"],ans:0,why:"지수 x 가 로그의 값이에요: a^x = N ⇔ x = log_a N."}
  ],
  example:{q:"log₃81 의 값은?",steps:["log₃81 = '3을 몇 번 곱해야 81?'","3 → 9 → 27 → 81 (곱하기 3을 4번)","3⁴ = 81 이므로","답: 4"],ans:4,calc:function(){return Math.round(Math.log(81)/Math.log(3));}},
  quiz:[
    {q:"log₂32 의 값은?",ans:5,calc:function(){return Math.round(Math.log(32)/Math.log(2));},hint:"2, 4, 8, 16, 32 … 몇 번 곱했나요?",sol:"2⁵ = 32 이므로 5"},
    {q:"log₅125 의 값은?",ans:3,calc:function(){return Math.round(Math.log(125)/Math.log(5));},hint:"5 × 5 × 5 = ?",sol:"5³ = 125 이므로 3"},
    {q:"log<sub>x</sub>64 = 3 일 때 양수 x 는?",ans:4,calc:function(){return Math.round(Math.pow(64,1/3));},hint:"함정! 밑을 구해요. x를 3번 곱해 64가 되는 수.",sol:"x³ = 64 이므로 x = 4"}
  ]
});

/* ---------- 088 로그의 성질 ---------- */
Lessons.add(88, {
  emoji:"➕",
  why:"로그는 '곱한 횟수'를 말해요. 그래서 큰 수의 곱셈이 <b>횟수의 덧셈</b>으로 바뀌어요.<br>옛날 과학자들은 이 성질로 복잡한 곱셈을 덧셈으로 풀었답니다!",
  formula:"log(MN) = logM + logN · log(M/N) = logM − logN · log(M<sup>k</sup>) = k·logM",
  tip:"곱셈 → 덧셈, 나눗셈 → 뺄셈, 거듭제곱 → 앞으로 내려와 곱셈!",
  vizCap:"M = 2^p, N = 2^q 로 놓고 막대 길이가 log₂ 의 값이에요. 곱하면 막대가 이어 붙고, 나누면 잘려요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 215",
      sliders:[{id:"p",label:"log₂M = p",min:1,max:5,val:3},{id:"q",label:"log₂N = q",min:1,max:5,val:2},{id:"k",label:"거듭제곱 k",min:1,max:3,val:2}],
      draw:function(v){
        var p=v.p,q=v.q,k=v.k,u=13,x0=90,g="",d=p-q,i;
        g+=T(20,22,"곱셈: log(M×N) = logM + logN",{anchor:"start",size:12});
        g+=VZ.rect(x0,30,p*u,22,C.a2,C.a)+VZ.rect(x0+p*u,30,q*u,22,C.b2,C.b)+T(x0+p*u/2,46,"p="+p,{size:11})+T(x0+p*u+q*u/2,46,"q="+q,{size:11})+T(x0+(p+q)*u+8,46,"= "+(p+q),{anchor:"start",size:13,fill:C.e});
        g+=T(20,82,"나눗셈: log(M÷N) = logM − logN",{anchor:"start",size:12});
        g+=VZ.rect(x0,90,p*u,22,C.a2,C.a)+T(x0+p*u/2,106,"p="+p,{size:11});
        g+=(d>=0 ? VZ.rect(x0,118,d*u+0.01,18,C.e2,C.e) : VZ.rect(x0+d*u,118,-d*u,18,C.e2,C.e));
        g+=VZ.line(x0,86,x0,140,"#64748b",1)+T(x0+Math.max(d,0)*u+(d>=0?10:6),132,"p−q = "+d,{anchor:"start",size:12,fill:C.e});
        g+=T(20,166,"거듭제곱: log(Mᵏ) = k × logM",{anchor:"start",size:12});
        for(i=0;i<k;i++) g+=VZ.rect(x0+i*p*u,174,p*u,22,i%2?C.b2:C.a2,i%2?C.b:C.a)+T(x0+i*p*u+p*u/2,190,"p",{size:11});
        g+=T(x0+k*p*u+8,190,"= "+(k*p),{anchor:"start",size:13,fill:C.e});
        var ro="M = 2<sup>"+p+"</sup> = "+Math.pow(2,p)+", N = 2<sup>"+q+"</sup> = "+Math.pow(2,q)+"<br>log₂(M×N) = log₂"+(Math.pow(2,p+q))+" = "+(p+q)+" = "+p+"+"+q+" ✔<br>log₂(M÷N) = "+d+" = "+p+"−"+q+" ✔ · log₂(M<sup>"+k+"</sup>) = "+(k*p)+" = "+k+"×"+p+" ✔";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"2³ × 2² 는 2의 몇 제곱일까요?",opts:["2⁵","2⁶","2¹"],ans:0,why:"지수법칙: 밑이 같은 곱셈은 지수를 더해요. 3+2 = 5."},
    {q:"log₂8 = 3, log₂4 = 2, 그리고 8×4 = 32 = 2⁵ 이니 log₂32 = 5. 이 사실을 식으로 쓰면?",opts:["log₂(8×4) = log₂8 + log₂4","log₂(8×4) = log₂8 × log₂4","log₂(8×4) = log₂8 − log₂4"],ans:0,why:"5 = 3 + 2 이에요. 곱셈이 로그에서는 덧셈이 돼요: log(MN) = logM + logN."},
    {q:"2³ ÷ 2² = 2¹ 이에요. 로그로는 log₂(8÷4) = ?",opts:["log₂8 − log₂4","log₂8 ÷ log₂4","log₂8 + log₂4"],ans:0,why:"나눗셈은 지수를 빼므로 로그에서는 뺄셈이에요: 3−2 = 1."},
    {q:"4³ = (2²)³ = 2⁶ 이에요. 그러면 log₂(4³) 은 3 × log₂4 와 어떨까요? (log₂4 = 2)",opts:["같다 (6 = 3×2)","다르다","알 수 없다"],ans:0,why:"지수 k 가 로그 앞으로 내려와요: log(M^k) = k·logM."}
  ],
  example:{q:"log₆2 + log₆18 의 값은?",steps:["밑이 같은 로그의 합은 곱 안으로 넣어요","log₆(2 × 18) = log₆36","6² = 36 이므로 log₆36 = 2","답: 2"],ans:2,calc:function(){return Math.round(Math.log(2*18)/Math.log(6));}},
  quiz:[
    {q:"log₁₀20 + log₁₀50 의 값은?",ans:3,calc:function(){return Math.round(Math.log10(20*50));},hint:"20 × 50 = 1000 = 10 의 몇 제곱?",sol:"log₁₀1000 = 3"},
    {q:"log₂96 − log₂3 의 값은?",ans:5,calc:function(){return Math.round(Math.log2(96/3));},hint:"뺄셈은 나눗셈으로 합쳐요: 96 ÷ 3",sol:"log₂32 = 5"},
    {q:"2log₃18 − log₃4 의 값은?",ans:4,calc:function(){return Math.round(Math.log(18*18/4)/Math.log(3));},hint:"함정! 2log₃18 = log₃(18²) 부터. 그다음 4로 나눠요.",sol:"log₃(324÷4) = log₃81 = 4"}
  ]
});

/* ---------- 089 로그의 밑변환 ---------- */
Lessons.add(89, {
  emoji:"📏",
  why:"log₄8 처럼 밑이 4인 로그는 계산기에 없을 때가 많아요. 그런데 길이를 cm 로 재든 inch 로 재든 <b>비율</b>은 같듯이, 로그도 어떤 자(밑)로 재든 비율은 같아요.<br>그 비율로 밑을 바꿔요!",
  formula:"log<sub>a</sub>b = log<sub>c</sub>b / log<sub>c</sub>a  (c>0, c≠1)",
  tip:"새 밑 c 를 정해서 (진수의 로그) ÷ (밑의 로그)!",
  vizCap:"a = 2^s, b = 2^t 로 놓았어요. log₂ 눈금 t칸을 s칸 묶음으로 나누면 log<sub>a</sub>b 가 됩니다.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 210", play:"t", playMs:3500,
      sliders:[{id:"s",label:"log₂a = s",min:1,max:4,val:2},{id:"t",label:"log₂b = t",min:1,max:6,val:3}],
      draw:function(v){
        var s=v.s,t=v.t,a=Math.pow(2,s),b=Math.pow(2,t),u=40,x0=60,i,gi,g="",cols=[C.a2,C.b2,C.c2,C.d2],strk=[C.a,C.b,C.c,C.d],full=Math.floor(t/s);
        g+=T(180,26,"a = "+a+" , b = "+b+"  (log₂ 눈금 자)",{size:13});
        g+=T(x0,56,"log₂b = "+t+"칸",{anchor:"start",size:12});
        for(i=0;i<t;i++){ gi=Math.floor(i/s); g+=VZ.rect(x0+i*u,64,u,34,cols[gi%4],strk[gi%4],i>=full*s?1:1.6); }
        for(gi=0;gi<full;gi++) g+=T(x0+gi*s*u+s*u/2,86,"한 묶음("+s+"칸)",{size:s>1?10:9});
        if(t%s) g+=T(x0+full*s*u+(t%s)*u/2,86,"남은 "+(t%s),{size:10});
        g+=T(180,134,"묶음 수 = t ÷ s = "+t+" ÷ "+s+" = "+fmt(t/s),{size:16,fill:C.e});
        g+=T(180,170,"log"+a+" "+b+" = log₂"+b+" / log₂"+a+" = "+t+"/"+s,{size:13});
        var ro="log<sub>"+a+"</sub>"+b+" = log₂"+b+" / log₂"+a+" = "+t+"/"+s+" = <b>"+fmt(t/s)+"</b><br>상용로그로 바꿔도 같아요: "+fmt(Math.log10(b),3)+" / "+fmt(Math.log10(a),3)+" ≈ "+fmt(Math.log10(b)/Math.log10(a),3);
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"4 = 2², 8 = 2³ 이에요. log₂4 와 log₂8 의 값은?",opts:["2 와 3","4 와 8","1 과 2"],ans:0,why:"2를 몇 번 곱해야 4, 8이 되는지 물으면 각각 2번, 3번이에요."},
    {q:"'4를 몇 번 곱해야 8일까?'를 2의 눈금으로 보면, 4 한 번은 2 두 번이에요. 8 은 2를 3번 곱한 거니까 4를 몇 번 곱한 셈일까요?",opts:["3/2 번","2/3 번","3 번"],ans:0,why:"2가 3번 = 4가 (3 ÷ 2)번. 한 묶음이 2칸이니 묶음 수는 3/2."},
    {q:"그래서 log₄8 = ?",opts:["log₂8 ÷ log₂4","log₂4 ÷ log₂8","log₂8 × log₂4"],ans:0,why:"(진수의 로그) ÷ (밑의 로그) = 3 ÷ 2 = 3/2."},
    {q:"새 밑을 c 로 바꾼 일반 공식은?",opts:["log_a b = log_c b / log_c a","log_a b = log_c a / log_c b","log_a b = log_c b × log_c a"],ans:0,why:"어떤 자(c)로 재도 (b의 길이) ÷ (a의 길이)는 같아요."}
  ],
  example:{q:"log₄32 의 값은? (소수)",steps:["새 밑을 2로 잡아요: log₄32 = log₂32 / log₂4","log₂32 = 5, log₂4 = 2","5 ÷ 2 = 2.5","답: 2.5"],ans:2.5,calc:function(){return Math.log(32)/Math.log(4);}},
  quiz:[
    {q:"log₉27 의 값은? (소수)",ans:1.5,calc:function(){return Math.log(27)/Math.log(9);},hint:"밑을 3으로: log₃27 ÷ log₃9",sol:"3 ÷ 2 = 1.5"},
    {q:"log₁₆32 의 값은? (소수)",ans:1.25,calc:function(){return Math.log(32)/Math.log(16);},hint:"밑을 2로: log₂32 ÷ log₂16",sol:"5 ÷ 4 = 1.25"},
    {q:"log₂3 × log₃16 의 값은?",ans:4,calc:function(){return Math.round(Math.log(3)/Math.log(2)*(Math.log(16)/Math.log(3))*1000)/1000;},hint:"함정! log₃16 의 밑을 2로 바꾸면 log₂16 / log₂3 이라 log₂3 이 약분돼요.",sol:"log₂3 × (4 / log₂3) = 4"}
  ]
});

/* ---------- 090 부채꼴의 중심각 정리 ---------- */
Lessons.add(90, {
  emoji:"🍕",
  why:"피자를 60° 조각으로 자르면 호(겉 껍질) 길이가 3cm 예요. 120° 조각이면 껍질 길이는 몇 cm 일까요?<br>한 원에서는 <b>중심각이 커진 만큼 호와 넓이도 똑같이</b> 커져요.",
  formula:"한 원(합동인 원)에서 호의 길이, 부채꼴의 넓이는 중심각의 크기에 정비례",
  tip:"중심각 2배 → 호 2배, 넓이 2배. (단, 현의 길이는 정비례하지 않아요!)",
  vizCap:"오른쪽 부채꼴의 중심각을 바꿔 보세요. 왼쪽 60° 부채꼴과 비교한 배수가 호와 넓이에서 똑같이 나타나요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 220", play:"th", playMs:3500,
      sliders:[{id:"th",label:"중심각 θ",min:30,max:300,val:120,step:30,unit:"°"},{id:"r",label:"반지름 r",min:3,max:9,val:3,unit:"cm"}],
      draw:function(v){
        var th=v.th,r=v.r,R=68,cy=120,k=th/60,l1=2*3.14*r*60/360,l2=2*3.14*r*th/360,s1=3.14*r*r*60/360,s2=3.14*r*r*th/360,g="";
        g+=VZ.circle(90,cy,R,"none","#cbd5e1",1)+VZ.path(secPath(90,cy,R,60),C.a2,C.a,1.6)+VZ.path(arcPath(90,cy,R,60),"none",C.e,3.5);
        g+=VZ.circle(270,cy,R,"none","#cbd5e1",1)+VZ.path(secPath(270,cy,R,th),C.b2,C.b,1.6)+VZ.path(arcPath(270,cy,R,th),"none",C.e,3.5);
        g+=T(90,26,"기준: 중심각 60°",{size:12})+T(270,26,"중심각 "+th+"°",{size:12});
        g+=T(90,210,"호 "+fmt(l1)+" · 넓이 "+fmt(s1),{size:11,fill:"#64748b"})+T(270,210,"호 "+fmt(l2)+" · 넓이 "+fmt(s2),{size:11,fill:"#64748b"});
        var ro="중심각이 "+fmt(k)+"배 → 호의 길이도 "+fmt(l2/l1)+"배, 넓이도 <b>"+fmt(s2/s1)+"배</b><br>(π=3.14, r="+r+"cm) 호: "+fmt(l1)+"cm → "+fmt(l2)+"cm · 넓이: "+fmt(s1)+"cm² → "+fmt(s2)+"cm²";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"같은 크기 피자에서 중심각 60° 조각을 2개 이어 붙이면 중심각은 몇 도일까요?",opts:["120°","60°","180°"],ans:0,why:"60° + 60° = 120° 예요."},
    {q:"그 이어 붙인 부채꼴의 호 길이는 60° 조각 호 길이의 몇 배일까요?",opts:["2배","1배","4배"],ans:0,why:"껍질도 2조각만큼 이어져서 2배예요."},
    {q:"넓이는 60° 조각의 몇 배일까요?",opts:["2배","4배","1배"],ans:0,why:"피자 2조각 분량이니까 넓이도 2배예요. 반지름이 그대로니 모양이 길어지지 않아요."},
    {q:"이 관계를 한마디로 하면?",opts:["호의 길이와 넓이는 중심각에 정비례","호의 길이와 넓이는 중심각에 반비례","현의 길이도 중심각에 정비례"],ans:0,why:"한 원에서 호의 길이, 부채꼴의 넓이는 중심각에 정비례해요. (현의 길이는 정비례하지 않아요.)"}
  ],
  example:{q:"한 원에서 중심각 40° 인 호의 길이가 4cm 일 때, 중심각 120° 인 호의 길이는? (cm)",steps:["중심각이 40° → 120° 로 3배(120 ÷ 40)","호의 길이도 3배","4 × 3 = 12","답: 12cm"],ans:12,calc:function(){return 4*(120/40);}},
  quiz:[
    {q:"한 원에서 중심각 30° 인 호의 길이가 5cm 일 때, 중심각 90° 인 호의 길이는? (cm)",ans:15,calc:function(){return 5*(90/30);},hint:"90 ÷ 30 = 3배",sol:"5 × 3 = 15"},
    {q:"한 원에서 중심각 45° 인 부채꼴의 넓이가 12cm² 일 때, 중심각 135° 인 부채꼴의 넓이는? (cm²)",ans:36,calc:function(){return 12*(135/45);},hint:"135 ÷ 45 = 3배",sol:"12 × 3 = 36"},
    {q:"한 원에서 호 AB : 호 CD = 2 : 5 이고 ∠AOB = 48° 일 때, ∠COD 의 크기는? (도)",ans:120,calc:function(){return 48*5/2;},hint:"호의 길이의 비 = 중심각의 비. 48° 가 2에 해당해요.",sol:"48 ÷ 2 × 5 = 120"}
  ]
});

/* ---------- 091 호의 길이 ---------- */
Lessons.add(91, {
  emoji:"🎡",
  why:"반지름 10m 관람차에서 90° 만큼 돌아가면 우리는 몇 m 를 이동했을까요?<br>원 한 바퀴(원둘레)에서 <b>돌아간 각의 비율</b>만큼만 가면 돼요.",
  formula:"호의 길이 l = 2πr × θ/360",
  tip:"원둘레 2πr 을 360 으로 나눈 1°의 길이 × θ",
  vizCap:"반지름 r 과 중심각 θ 를 바꿔 보세요. 빨간 호의 길이가 원둘레의 θ/360 만큼이에요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 235", play:"th", playMs:3500,
      sliders:[{id:"th",label:"중심각 θ",min:10,max:350,val:90,step:10,unit:"°"},{id:"r",label:"반지름 r",min:2,max:8,val:5,unit:"cm"}],
      draw:function(v){
        var th=v.th,r=v.r,R=11*r,cx=180,cy=118,g="",full=2*3.14*r,l=full*th/360;
        g+=VZ.circle(cx,cy,R,"none","#cbd5e1",1)+VZ.path(secPath(cx,cy,R,th),C.a2,C.a,1.6)+VZ.path(arcPath(cx,cy,R,th),"none",C.e,4);
        g+=VZ.path(arcPath(cx,cy,14,Math.min(th,359)),"none",C.ink,1.2)+T(cx+26,cy-4,th+"°",{size:11,anchor:"start"});
        g+=T(cx+R/2,cy+14,"r",{size:12,fill:"#64748b"});
        g+=T(180,226,"원둘레 2πr = "+fmt(full)+"cm 의 "+th+"/360",{size:12,fill:"#64748b"});
        var ro="l = 2 × 3.14 × "+r+" × "+th+"/360 = "+fmt(full)+" × "+fmt(th/360,3)+" = <b>"+fmt(l)+"cm</b> (π=3.14)";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"반지름이 r 인 원의 둘레(= 중심각 360° 인 호의 길이)는?",opts:["2πr","πr²","πr"],ans:0,why:"원둘레 = 지름 × π = 2πr."},
    {q:"중심각이 θ° 인 부채꼴은 원 전체의 몇 분의 몇일까요?",opts:["θ/360","360/θ","θ/180"],ans:0,why:"원 한 바퀴가 360° 니까 θ° 는 360 분의 θ 예요."},
    {q:"한 원에서 호의 길이는 중심각에 정비례해요. 그러면 호의 길이 l 은?",opts:["2πr × θ/360","2πr + θ/360","πr² × θ/360"],ans:0,why:"원둘레 2πr 의 θ/360 만큼이므로 l = 2πr × θ/360. (πr² 은 넓이에 쓰는 거예요.)"},
    {q:"반지름 6cm, 중심각 60° 의 호의 길이는? (π 는 그대로 써요)",opts:["2π cm","6π cm","12π cm"],ans:0,why:"2π×6 × 60/360 = 12π × 1/6 = 2π cm."}
  ],
  example:{q:"반지름 9cm, 중심각 40° 인 부채꼴의 호의 길이는? (π=3.14, cm)",steps:["공식: l = 2πr × θ/360","2 × 3.14 × 9 = 56.52","56.52 × 40/360 = 56.52 × 1/9","= 6.28 → 답: 6.28cm"],ans:6.28,calc:function(){return 2*3.14*9*40/360;}},
  quiz:[
    {q:"반지름 10cm, 중심각 90° 인 부채꼴의 호의 길이는? (π=3.14, cm)",ans:15.7,calc:function(){return 2*3.14*10*90/360;},hint:"90° 는 원의 4분의 1. 원둘레는 2×3.14×10 = 62.8",sol:"62.8 × 1/4 = 15.7"},
    {q:"반지름 12cm, 중심각 150° 인 부채꼴의 호의 길이는? (π=3.14, cm)",ans:31.4,calc:function(){return 2*3.14*12*150/360;},hint:"원둘레 2×3.14×12 = 75.36, 여기에 150/360 을 곱해요.",sol:"75.36 × 150/360 = 31.4"},
    {q:"지름이 20cm 인 원에서 중심각 72° 인 호의 길이는? (π=3.14, cm)",ans:12.56,calc:function(){return 2*3.14*(20/2)*72/360;},hint:"함정! 지름 20 이면 반지름은 10.",sol:"r=10 → 62.8 × 72/360 = 12.56"}
  ]
});

/* ---------- 092 부채꼴의 넓이 ---------- */
Lessons.add(92, {
  emoji:"🥧",
  why:"큰 피자의 한 조각, 즉 부채꼴의 넓이는 어떻게 구할까요?<br>두 가지 방법이 있어요. <b>원 전체 넓이의 θ/360</b> 을 구하거나, 호의 길이 l 을 알면 <b>삼각형처럼 ½×r×l</b> 로 구해요.",
  formula:"S = πr² × θ/360 = ½ r l  (l 은 호의 길이)",
  tip:"부채꼴을 펴면 밑변 l, 높이 r 인 삼각형 → 넓이 ½rl",
  vizCap:"같은 눈금(1cm=8칸)으로 부채꼴과 '밑변 l, 높이 r' 삼각형을 나란히 그렸어요. 둘의 넓이가 같아요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 220", play:"th", playMs:3500,
      sliders:[{id:"th",label:"중심각 θ",min:30,max:180,val:90,step:10,unit:"°"},{id:"r",label:"반지름 r",min:2,max:6,val:5,unit:"cm"}],
      draw:function(v){
        var th=v.th,r=v.r,u=8,R=r*u,l=2*3.14*r*th/360,S=3.14*r*r*th/360,cx=64,cy=140,bx=160,by=cy+R/2,g="";
        g+=VZ.path(secPath(cx,cy,R,th),C.a2,C.a,1.6)+VZ.path(arcPath(cx,cy,R,th),"none",C.e,3.5);
        g+=poly([[bx,by],[bx+l*u,by],[bx,by-R]],C.b2,C.b);
        g+=T(bx+l*u/2,by+16,"밑변 l = "+fmt(l)+"cm",{size:11,fill:C.e})+T(bx-6,by-R/2,"r",{size:12,anchor:"end"});
        g+=T(cx,26,"부채꼴",{size:12})+T(bx+60,26,"밑변 l, 높이 r 인 삼각형",{size:12});
        g+=T(180,204,"부채꼴 넓이 = 삼각형 넓이",{size:12,fill:"#64748b"});
        var ro="① πr²×θ/360 = 3.14×"+(r*r)+"×"+th+"/360 = <b>"+fmt(S)+"cm²</b><br>② ½×r×l = ½×"+r+"×"+fmt(l)+" = <b>"+fmt(r*l/2)+"cm²</b> (π=3.14)";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"반지름 r 인 원 전체의 넓이는?",opts:["πr²","2πr","πr"],ans:0,why:"원의 넓이는 πr²."},
    {q:"중심각 θ° 인 부채꼴은 원의 θ/360 이에요. 넓이는?",opts:["πr² × θ/360","2πr × θ/360","πr² + θ/360"],ans:0,why:"넓이도 중심각에 정비례하니까 전체 넓이에 θ/360 을 곱해요."},
    {q:"호의 길이 l = 2πr × θ/360 이에요. S = πr² × θ/360 을 l 로 바꿔 쓰면 (πr²θ/360 = ½ × r × 2πrθ/360)",opts:["½ r l","r l","2 r l"],ans:0,why:"2πrθ/360 이 바로 l 이라서 S = ½ × r × l 이에요."},
    {q:"부채꼴 넓이 ½rl 은 어떤 도형의 넓이 공식과 같은 모양일까요?",opts:["삼각형(밑변×높이÷2)","직사각형","원"],ans:0,why:"펴서 밑변 l, 높이 r 인 삼각형으로 보면 ½×l×r!"}
  ],
  example:{q:"반지름 6cm, 중심각 60° 인 부채꼴의 넓이는? (π=3.14, cm²)",steps:["공식: S = πr² × θ/360","πr² = 3.14 × 36 = 113.04","113.04 × 60/360 = 113.04 ÷ 6","= 18.84 → 답: 18.84cm²"],ans:18.84,calc:function(){return 3.14*6*6*60/360;}},
  quiz:[
    {q:"반지름 10cm, 중심각 90° 인 부채꼴의 넓이는? (π=3.14, cm²)",ans:78.5,calc:function(){return 3.14*10*10*90/360;},hint:"원의 넓이 314 의 4분의 1",sol:"314 × 1/4 = 78.5"},
    {q:"반지름 8cm, 호의 길이 10cm 인 부채꼴의 넓이는? (cm²)",ans:40,calc:function(){return 8*10/2;},hint:"S = ½ r l 을 쓰면 π 도 필요 없어요.",sol:"½ × 8 × 10 = 40"},
    {q:"지름이 12cm, 중심각 120° 인 부채꼴의 넓이는? (π=3.14, cm²)",ans:37.68,calc:function(){return 3.14*(12/2)*(12/2)*120/360;},hint:"함정! 지름 12 → 반지름 6.",sol:"3.14 × 36 × 1/3 = 37.68"}
  ]
});

/* ---------- 093 삼각함수의 정의 ---------- */
Lessons.add(93, {
  emoji:"🎡",
  why:"삼각비는 직각삼각형의 예각(0°~90°)에서만 썼어요. 그럼 회전목마가 한 바퀴 돌 때 말의 높이는 어떻게 표현할까요?<br><b>반지름 1인 원(단위원)</b> 위의 점으로 정의하면 어떤 각이든 sin, cos, tan 을 쓸 수 있어요.",
  formula:"단위원 위의 점 P(x, y): sinθ = y, cosθ = x, tanθ = y/x (x≠0)",
  tip:"cos 는 가로(x), sin 은 세로(y). 가나다순 cos→sin 이 x→y!",
  vizCap:"각 θ 를 돌려 보세요. 점 P 의 가로 좌표가 cosθ, 세로 좌표가 sinθ 예요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 250", play:"th", playMs:6000,
      sliders:[{id:"th",label:"각 θ",min:0,max:360,val:30,step:15,unit:"°"}],
      draw:function(v){
        var th=v.th,a=rad(th),R=95,cx=180,cy=125,c=Math.cos(a),s=Math.sin(a),px=cx+R*c,py=cy-R*s,g="",cz=Math.abs(c)<1e-9;
        g+=VZ.line(cx-R-14,cy,cx+R+14,cy,"#94a3b8",1.2)+VZ.line(cx,cy-R-14,cx,cy+R+14,"#94a3b8",1.2)+VZ.circle(cx,cy,R,"none","#cbd5e1",1.4);
        if(th>0) g+=VZ.path(arcPath(cx,cy,22,th>=360?359.9:th),"none",C.e,2);
        g+=VZ.line(cx,cy,px,py,C.ink,2.4)+VZ.line(px,py,px,cy,C.e,3)+VZ.line(cx,cy,px,cy,C.c,3);
        g+=VZ.circle(px,py,5,C.b,C.ink,1.4);
        g+=T(cx+R+10,cy+14,"1",{size:11,fill:"#64748b"})+T(cx+Math.max(Math.min(px-cx,R-10),-R+10)/2,cy+(s>=0?16:-8),"cosθ",{size:11,fill:C.c});
        g+=T(px+(c>=0?16:-16),(py+cy)/2+4,"sinθ",{size:11,fill:C.e});
        g+=T(px+(c>=0?14:-14),py+(s>=0?-10:16),"P",{size:12});
        var ro="θ = "+th+"° → P(<b>"+fmt(c,3)+"</b>, <b>"+fmt(s,3)+"</b>)<br>cosθ = x = "+fmt(c,3)+" · sinθ = y = "+fmt(s,3)+" · tanθ = y/x = "+(cz?"<b>정의 안 됨</b> (x = 0)":"<b>"+fmt(s/c,3)+"</b>");
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"단위원은 반지름이 얼마인 원일까요?",opts:["1","2","π"],ans:0,why:"반지름이 1 이라서 '단위'원이에요. 빗변이 1 이 되어 계산이 쉬워져요."},
    {q:"원 위의 점 P 에서 x축으로 수선을 그으면 빗변이 1 인 직각삼각형이 생겨요. 밑변(가로)의 길이는 cosθ = 밑변÷빗변 이므로?",opts:["cosθ = x좌표","cosθ = y좌표","cosθ = 1"],ans:0,why:"밑변 ÷ 빗변 = x ÷ 1 = x. 그래서 cosθ 는 점의 x좌표예요."},
    {q:"같은 방식으로 sinθ = 높이 ÷ 빗변 = ?",opts:["y좌표","x좌표","y/x"],ans:0,why:"높이 ÷ 1 = y. sinθ 는 점의 y좌표예요."},
    {q:"tanθ = 높이 ÷ 밑변 은 좌표로 쓰면?",opts:["y/x","x/y","x×y"],ans:0,why:"tanθ = y/x 는 원점과 P 를 잇는 직선의 기울기예요. x = 0 이면 정의되지 않아요."}
  ],
  example:{q:"θ = 30° 일 때 sinθ 의 값은? (소수)",steps:["단위원 위 30° 점 P 의 y좌표를 구해요","빗변 1, 각 30° 인 직각삼각형에서 높이는 빗변의 절반","sin 30° = 1/2","답: 0.5"],ans:0.5,calc:function(){return Math.sin(rad(30));}},
  quiz:[
    {q:"tan 45° 의 값은?",ans:1,calc:function(){return Math.round(Math.tan(rad(45))*1000)/1000;},hint:"45° 점은 x좌표와 y좌표가 같아요. y/x = ?",sol:"x = y 이므로 y/x = 1"},
    {q:"sin 60° 의 값은? (소수 둘째 자리까지 반올림)",ans:0.87,calc:function(){return r2(Math.sin(rad(60)));},hint:"sin 60° = √3/2, √3 ≈ 1.732",sol:"√3/2 ≈ 0.866 → 0.87"},
    {q:"cos 120° 의 값은? (소수)",ans:-0.5,calc:function(){return Math.round(Math.cos(rad(120))*1000)/1000;},hint:"함정! 120° 점은 왼쪽(x<0)에 있어요. 기준각 60° 의 cos 는 0.5.",sol:"cos 120° = -0.5 (x좌표가 음수)"}
  ]
});

/* ---------- 094 사인법칙 ---------- */
Lessons.add(94, {
  emoji:"🔭",
  why:"강 건너편의 나무까지 직접 잴 수 없을 때, 한쪽에서 각도만 재서 거리를 알 수 있어요.<br>삼각형에서 <b>각의 사인값에 대한 마주 보는 변의 비</b>가 늘 같다는 <b>사인법칙</b> 덕분이에요.",
  formula:"a/sinA = b/sinB = c/sinC = 2R  (R은 외접원의 반지름)",
  tip:"변 ÷ 마주 보는 각의 sin 은 세 쌍 모두 같다!",
  vizCap:"각 A, B 와 변 a 를 바꿔 보세요. 세 비의 값이 늘 같게 나와요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 230",
      sliders:[{id:"A",label:"각 A",min:30,max:90,val:45,step:5,unit:"°"},{id:"B",label:"각 B",min:30,max:70,val:60,step:5,unit:"°"},{id:"a",label:"변 a",min:4,max:12,val:6,unit:"cm"}],
      draw:function(v){
        var A=v.A,B=v.B,a=v.a,Cc=180-A-B,k=a/Math.sin(rad(A)),b=k*Math.sin(rad(B)),c=k*Math.sin(rad(Cc)),bx=b*Math.cos(rad(A)),h=b*Math.sin(rad(A));
        var s=Math.min(260/c,125/h),x0=(360-c*s)/2,yb=190,Pa=[x0,yb],Pb=[x0+c*s,yb],Pc=[x0+bx*s,yb-h*s],g="";
        g+=poly([Pa,Pb,Pc],C.a2,C.a);
        g+=T(Pa[0]+24,Pa[1]-6,"A="+A+"°",{size:10})+T(Pb[0]-26,Pb[1]-6,"B="+B+"°",{size:10})+T(Pc[0],Pc[1]-8,"C="+Cc+"°",{size:10});
        g+=T((Pb[0]+Pc[0])/2+16,(Pb[1]+Pc[1])/2,"a="+fmt(a),{size:12,fill:C.e})+T((Pa[0]+Pc[0])/2-16,(Pa[1]+Pc[1])/2,"b="+fmt(b),{size:12,fill:C.c,anchor:"end"})+T((Pa[0]+Pb[0])/2,Pa[1]+18,"c="+fmt(c),{size:12,fill:C.b});
        var ro="a/sinA = "+fmt(a)+"/"+fmt(Math.sin(rad(A)),3)+" = <b>"+fmt(k)+"</b><br>b/sinB = "+fmt(b)+"/"+fmt(Math.sin(rad(B)),3)+" = <b>"+fmt(b/Math.sin(rad(B)))+"</b> · c/sinC = <b>"+fmt(c/Math.sin(rad(Cc)))+"</b><br>세 값이 같고, 이 값이 외접원 지름 2R 이에요 → R = "+fmt(k/2);
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"삼각형 ABC 에서 꼭짓점 C 에서 밑변 AB 에 높이 h 를 내렸어요. 삼각형 ACH(H는 수선의 발)에서 h = ?",opts:["b × sinA","a × sinA","c × sinA"],ans:0,why:"각 A 의 마주 보는 높이는 빗변 b(AC)에 sinA 를 곱한 b·sinA."},
    {q:"같은 높이 h 를 삼각형 BCH 에서 구하면?",opts:["a × sinB","b × sinB","a × sinA"],ans:0,why:"각 B 에서 빗변은 a(BC) 이므로 h = a·sinB."},
    {q:"b·sinA = a·sinB 의 양변을 sinA·sinB 로 나누면?",opts:["a/sinA = b/sinB","a·sinA = b·sinB","a/sinB = b/sinA"],ans:0,why:"변과 마주 보는 각의 sin 끼리 짝지은 비가 같아요."},
    {q:"이 비의 값은 삼각형의 외접원과 어떤 관계일까요?",opts:["외접원의 지름 2R","외접원의 반지름 R","외접원의 둘레"],ans:0,why:"a/sinA = b/sinB = c/sinC = 2R. 외접원이 클수록 같은 각이라도 변이 길어져요."}
  ],
  example:{q:"삼각형에서 a = 4, A = 30°, B = 90° 일 때 b 는? (sin30° = 0.5)",steps:["사인법칙: a/sinA = b/sinB","4/0.5 = b/1  (sin90° = 1)","b = 4 ÷ 0.5 = 8","답: 8 (직각삼각형의 빗변이 2배!)"],ans:8,calc:function(){return 4*Math.sin(rad(90))/Math.sin(rad(30));}},
  quiz:[
    {q:"삼각형에서 a = 7, A = 30°, B = 90° 일 때 b 는? (sin30° = 0.5)",ans:14,calc:function(){return r2(7*Math.sin(rad(90))/Math.sin(rad(30)));},hint:"b = a × sinB ÷ sinA = 7 × 1 ÷ 0.5",sol:"7 ÷ 0.5 = 14"},
    {q:"외접원의 반지름이 9 인 삼각형에서 각 A = 30° 일 때 변 a 는? (sin30° = 0.5)",ans:9,calc:function(){return r2(2*9*Math.sin(rad(30)));},hint:"a/sinA = 2R 이니까 a = 2R × sinA",sol:"a = 2 × 9 × 0.5 = 9"},
    {q:"삼각형에서 a = 4√2, A = 45°, B = 30° 일 때 b 는? (sin45° = √2/2, sin30° = 1/2)",ans:4,calc:function(){return r2(4*Math.SQRT2*Math.sin(rad(30))/Math.sin(rad(45)));},hint:"b = a × sinB ÷ sinA = 4√2 × (1/2) ÷ (√2/2)",sol:"2√2 ÷ (√2/2) = 4"}
  ]
});

/* ---------- 095 정n각형 넓이 ---------- */
Lessons.add(95, {
  emoji:"🛑",
  why:"정육각형 모양 벌집의 넓이, 정팔각형 정지 표지판의 넓이는 어떻게 구할까요?<br>중심에서 꼭짓점으로 선을 그어 <b>똑같은 이등변삼각형 n개</b>로 자르면 쉬워져요.",
  formula:"정n각형의 넓이 = (n/2) × r² × sin(360°/n)  (r: 외접원의 반지름)",
  tip:"삼각형 한 개 = ½ · r · r · sin(중심각), 그것이 n개!",
  vizCap:"변의 수 n 과 외접원 반지름 r 을 바꿔 보세요. 합동인 삼각형이 n 개로 나뉘어요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 235", play:"n", playMs:4000,
      sliders:[{id:"n",label:"변의 수 n",min:3,max:12,val:6},{id:"r",label:"외접원 반지름 r",min:2,max:8,val:4,unit:"cm"}],
      draw:function(v){
        var n=v.n,r=v.r,R=11*r,cx=180,cy=118,pts=[],i,g="",ang;
        for(i=0;i<n;i++){ ang=rad(-90+i*360/n); pts.push([cx+R*Math.cos(ang),cy+R*Math.sin(ang)]); }
        g+=VZ.circle(cx,cy,R,"none","#cbd5e1",1);
        for(i=0;i<n;i++) g+=poly([[cx,cy],pts[i],pts[(i+1)%n]],i%2?C.b2:C.a2,C.ink,{w:1.2});
        g+=T(cx+10,cy-R/3,"r",{size:11,fill:"#64748b"});
        var t=0.5*r*r*Math.sin(rad(360/n)),S=n*t;
        g+=T(180,226,"중심각 360°÷"+n+" = "+fmt(360/n)+"°",{size:12,fill:"#64748b"});
        var ro="삼각형 1개 = ½×"+r+"×"+r+"×sin"+fmt(360/n)+"° = "+fmt(t)+"cm²<br>정"+KN[n]+"각형 = "+n+" × "+fmt(t)+" = <b>"+fmt(S)+"cm²</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"정n각형의 중심에서 모든 꼭짓점으로 선을 그으면 삼각형이 몇 개 생길까요?",opts:["n개","n−2개","2n개"],ans:0,why:"변이 n개니까 변마다 삼각형이 하나씩, 모두 n개예요."},
    {q:"이 삼각형들의 꼭대기(중심) 각의 크기는 얼마일까요?",opts:["360°÷n","180°÷n","360°×n"],ans:0,why:"한 바퀴 360°를 n등분해요."},
    {q:"삼각형의 두 변이 r, r 이고 그 사이각이 360°/n 이에요. 삼각형 한 개의 넓이는? (S = ½ab·sinC)",opts:["½ r² sin(360°/n)","r² sin(360°/n)","½ r sin(360°/n)"],ans:0,why:"두 변 r, r 과 사이각을 이용한 넓이 공식 ½·r·r·sin(사이각)."},
    {q:"그 삼각형이 n개이니, 정n각형의 넓이는?",opts:["(n/2) r² sin(360°/n)","½ r² sin(360°/n)","n r² sin(360°)"],ans:0,why:"n × ½ r² sin(360°/n) = (n/2) r² sin(360°/n)."}
  ],
  example:{q:"외접원의 반지름이 4cm 인 정육각형의 넓이는? (소수 둘째 자리까지 반올림, sin60° = 0.8660…)",steps:["n = 6, 중심각 360°÷6 = 60°","삼각형 1개 = ½ × 4 × 4 × sin60° = 8 × 0.866… ≈ 6.93","6개 → (6/2) × 16 × sin60° = 48 × 0.8660…","≈ 41.57 → 답: 41.57cm²"],ans:41.57,calc:function(){return r2(6/2*16*Math.sin(rad(60)));}},
  quiz:[
    {q:"외접원의 반지름이 5cm 인 정사각형의 넓이는? (cm²)",ans:50,calc:function(){return r2(4/2*25*Math.sin(rad(90)));},hint:"n=4, 중심각 90°, sin90° = 1",sol:"(4/2) × 25 × 1 = 50"},
    {q:"외접원의 반지름이 4cm 인 정삼각형의 넓이는? (소수 둘째 자리까지 반올림, cm²)",ans:20.78,calc:function(){return r2(3/2*16*Math.sin(rad(120)));},hint:"n=3, 중심각 120°, sin120° = √3/2 ≈ 0.866",sol:"1.5 × 16 × 0.8660… ≈ 20.78"},
    {q:"외접원의 반지름이 6cm 인 정십이각형의 넓이는? (cm²)",ans:108,calc:function(){return r2(12/2*36*Math.sin(rad(30)));},hint:"n=12, 중심각 360°÷12 = 30°, sin30° = 0.5",sol:"(12/2) × 36 × 0.5 = 108"}
  ]
});

/* ---------- 096 등차수열 ---------- */
Lessons.add(96, {
  emoji:"🪜",
  why:"계단을 오를 때 한 칸마다 높이가 일정하게 올라가요. 첫 칸이 5cm 이고 칸마다 3cm 씩 올라간다면 10번째 칸의 높이는?<br>이렇게 <b>일정한 값씩 변하는 수열</b>이 등차수열이에요.",
  formula:"a<sub>n</sub> = a + (n−1)d  (a: 첫째항, d: 공차)",
  tip:"d 는 (n−1)번만 더해요! n번이 아니에요.",
  vizCap:"첫째항 a(초록 바닥)와 공차 d(주황 블록)를 바꿔 보세요. n번째 막대는 d 블록이 n−1개 올라가 있어요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 225",
      sliders:[{id:"a",label:"첫째항 a",min:1,max:8,val:3},{id:"d",label:"공차 d",min:1,max:5,val:2},{id:"n",label:"n 번째",min:1,max:10,val:6}],
      draw:function(v){
        var a=v.a,d=v.d,n=v.n,S=2.6,yb=185,g="",k,x,j,top;
        for(k=1;k<=10;k++){
          x=22+(k-1)*32;
          g+=VZ.rect(x,yb-a*S,28,a*S,C.a2,C.a,1);
          for(j=1;j<k;j++) g+=VZ.rect(x,yb-a*S-j*d*S,28,d*S,C.b2,C.b,1);
          top=yb-(a+(k-1)*d)*S;
          g+=T(x+14,top-4,""+(a+(k-1)*d),{size:9,fill:k===n?C.e:"#64748b"})+T(x+14,yb+14,""+k,{size:10,fill:k===n?C.e:"#64748b"});
          if(k===n) g+=VZ.rect(x-2,top-2,32,yb-top+2,"none",C.e,2.4);
        }
        g+=T(180,18,"막대 = 항의 값 (초록: 첫째항 a, 주황: 공차 d)",{size:11});
        var an=a+(n-1)*d;
        var ro="a<sub>"+n+"</sub> = a + (n−1)d = "+a+" + "+(n-1)+"×"+d+" = <b>"+an+"</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"등차수열 3, 5, 7, 9, … 에서 이웃한 항의 차(공차 d)는?",opts:["2","3","5"],ans:0,why:"5−3 = 7−5 = 2. 항마다 똑같이 2씩 늘어나요."},
    {q:"첫째항 a, 공차 d 일 때 둘째항, 셋째항은?",opts:["a+d, a+2d","a+d, a+d","2a, 3a"],ans:0,why:"둘째항은 d 를 1번, 셋째항은 d 를 2번 더한 거예요."},
    {q:"10번째 항은 첫째항 a 에 d 를 몇 번 더한 걸까요?",opts:["9번","10번","11번"],ans:0,why:"첫째항에서 출발해 9칸 올라가면 10번째. 더하는 횟수는 n−1."},
    {q:"일반항 aₙ 은?",opts:["a + (n−1)d","a + nd","a × (n−1)d"],ans:0,why:"n번째 항 = 첫째항 + (n−1) × 공차."}
  ],
  example:{q:"첫째항 3, 공차 4 인 등차수열의 10번째 항은?",steps:["공식: aₙ = a + (n−1)d","a = 3, d = 4, n = 10 이므로 (n−1) = 9","3 + 9 × 4 = 3 + 36","답: 39"],ans:39,calc:function(){return 3+(10-1)*4;}},
  quiz:[
    {q:"첫째항 5, 공차 3 인 등차수열의 8번째 항은?",ans:26,calc:function(){return 5+(8-1)*3;},hint:"d 를 7번 더해요.",sol:"5 + 7×3 = 26"},
    {q:"등차수열 7, 12, 17, 22, … 의 20번째 항은?",ans:102,calc:function(){return 7+(20-1)*(12-7);},hint:"공차는 12−7 = 5. d 를 19번 더해요.",sol:"7 + 19×5 = 102"},
    {q:"등차수열 4, 10, 16, … 에서 52 는 몇 번째 항일까요?",ans:9,calc:function(){return (52-4)/(10-4)+1;},hint:"거꾸로! 52 = 4 + (n−1)×6 에서 n−1 을 먼저 구해요.",sol:"(52−4)÷6 = 8, n = 8+1 = 9"}
  ]
});

/* ---------- 097 등차수열의 합 ---------- */
Lessons.add(97, {
  emoji:"🧮",
  why:"1+2+3+…+100 을 어린 가우스는 순식간에 계산했대요. 비결은 <b>처음과 끝을 짝지어</b> 더하는 것!<br>이 방법은 모든 등차수열의 합에 통해요.",
  formula:"S<sub>n</sub> = n(a + l)/2 = n{2a + (n−1)d}/2  (l: 끝항)",
  tip:"(첫째항 + 끝항) × 항의 개수 ÷ 2 → 사다리꼴 넓이 공식과 닮았어요!",
  vizCap:"초록 막대는 원래 수열, 주황 막대는 거꾸로 쓴 수열이에요. 둘을 합치면 높이가 일정한 직사각형이 돼요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 225",
      sliders:[{id:"a",label:"첫째항 a",min:1,max:8,val:2},{id:"d",label:"공차 d",min:1,max:4,val:2},{id:"n",label:"항의 수 n",min:2,max:10,val:6}],
      draw:function(v){
        var a=v.a,d=v.d,n=v.n,l=a+(n-1)*d,S=3,yb=205,g="",k,x,t1,t2,sum=0;
        for(k=1;k<=n;k++){
          x=30+(k-1)*30; t1=a+(k-1)*d; t2=a+(n-k)*d; sum+=t1;
          g+=VZ.rect(x,yb-t1*S,26,t1*S,C.a2,C.a,1)+VZ.rect(x,yb-t1*S-t2*S,26,t2*S,C.b2,C.b,1)+T(x+13,yb+14,""+k,{size:10,fill:"#64748b"});
        }
        g+=VZ.line(30,yb-(a+l)*S,30+n*30,yb-(a+l)*S,C.e,1.6,"5 4");
        g+=T(30,yb-(a+l)*S-6,"a + l = "+(a+l)+"  (모든 막대쌍의 합이 같아요)",{size:11,anchor:"start",fill:C.e});
        var ro="끝항 l = a+(n−1)d = "+l+"<br>2Sₙ = n(a+l) = "+n+"×"+(a+l)+" = "+(n*(a+l))+" → Sₙ = <b>"+(n*(a+l)/2)+"</b><br>직접 더해도 "+sum+" ✔ (직사각형의 절반!)";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"1+2+3+4+5+6+7+8+9+10 을 처음과 끝끼리 짝지으면 1+10, 2+9, … 각 쌍의 합은?",opts:["모두 11","모두 10","제각각"],ans:0,why:"하나가 1 늘면 짝은 1 줄어서 합이 항상 11."},
    {q:"쌍이 몇 개 만들어질까요? (항 10개)",opts:["5쌍","10쌍","11쌍"],ans:0,why:"10개를 둘씩 묶으니 5쌍. 합 = 5 × 11 = 55."},
    {q:"수열을 한 번 쓰고, 거꾸로 한 번 더 써서 위아래로 더하면 각 쌍의 합은 모두 a+l 이에요. 그러면 2Sₙ = ?",opts:["n(a+l)","(a+l)","n+(a+l)"],ans:0,why:"n개의 쌍이 모두 (a+l) 이므로 2Sₙ = n(a+l)."},
    {q:"그러므로 Sₙ = ?",opts:["n(a+l)/2","n(a+l)","(a+l)/2"],ans:0,why:"2로 나누면 Sₙ = n(a+l)/2. 끝항 l = a+(n−1)d 를 넣으면 n{2a+(n−1)d}/2."}
  ],
  example:{q:"2, 4, 6, …, 20 (첫째항 2, 끝항 20, 10개) 의 합은?",steps:["공식: Sₙ = n(a+l)/2","n = 10, a = 2, l = 20","10 × (2+20) ÷ 2 = 10 × 22 ÷ 2","= 110 → 답: 110"],ans:110,calc:function(){return 10*(2+20)/2;}},
  quiz:[
    {q:"1 + 2 + 3 + … + 50 의 값은?",ans:1275,calc:function(){return 50*(1+50)/2;},hint:"n=50, a=1, l=50",sol:"50 × 51 ÷ 2 = 1275"},
    {q:"첫째항 5, 공차 3 인 등차수열의 첫째항부터 10번째 항까지의 합은?",ans:185,calc:function(){return 10*(2*5+(10-1)*3)/2;},hint:"끝항을 모르니 Sₙ = n{2a+(n−1)d}/2 를 써요.",sol:"10 × (10 + 27) ÷ 2 = 185"},
    {q:"3 + 7 + 11 + … + 43 의 값은?",ans:253,calc:function(){var n=(43-3)/4+1; return n*(3+43)/2;},hint:"함정! 항의 개수부터 구해요. 43 = 3+(n−1)×4",sol:"n = 11, 11 × 46 ÷ 2 = 253"}
  ]
});

/* ---------- 098 등비수열 일반항 ---------- */
Lessons.add(98, {
  emoji:"🦠",
  why:"세균이 하루에 3배씩 늘어난다면 처음 2마리가 5일째에는 몇 마리일까요?<br>더하는 게 아니라 <b>같은 수를 계속 곱해</b> 늘어나는 수열이 <b>등비수열</b>이에요. 늘어나는 속도가 어마어마해요!",
  formula:"a<sub>n</sub> = a · r<sup>n−1</sup>  (a: 첫째항, r: 공비)",
  tip:"r 을 (n−1)번 곱해요. 등차는 '더하기 (n−1)번', 등비는 '곱하기 (n−1)번'!",
  vizCap:"첫째항 a 와 공비 r 을 바꿔 보세요. 막대는 값의 크기를 비교해 보여줘요(가장 큰 막대 기준).",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 230",
      sliders:[{id:"a",label:"첫째항 a",min:1,max:3,val:2},{id:"r",label:"공비 r",min:2,max:3,val:3},{id:"n",label:"n 번째",min:1,max:6,val:5}],
      draw:function(v){
        var a=v.a,r=v.r,n=v.n,mx=a*Math.pow(r,5),yb=190,g="",k,x,val,h;
        for(k=1;k<=6;k++){
          x=26+(k-1)*54; val=a*Math.pow(r,k-1); h=Math.max(3,val/mx*140);
          g+=VZ.rect(x,yb-h,40,h,k===n?C.e2:(k<n?C.a2:"#f1f5f9"),k===n?C.e:(k<n?C.a:"#cbd5e1"),k===n?2.4:1.2);
          g+=T(x+20,yb-h-5,""+val,{size:11,fill:k===n?C.e:C.ink})+T(x+20,yb+15,k+"번째",{size:10,fill:"#64748b"});
          if(k<6) g+=T(x+47,yb+15+14,"×"+r,{size:10,fill:C.b});
        }
        g+=T(180,22,"막대 높이 = 항의 값 (사이마다 ×"+r+")",{size:12});
        var an=a*Math.pow(r,n-1);
        var ro="a<sub>"+n+"</sub> = a·r<sup>n−1</sup> = "+a+" × "+r+"<sup>"+(n-1)+"</sup> = "+a+" × "+Math.pow(r,n-1)+" = <b>"+an+"</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"등비수열 2, 6, 18, 54, … 에서 이웃한 항의 비(공비 r)는?",opts:["3","4","2"],ans:0,why:"6÷2 = 18÷6 = 54÷18 = 3. 항마다 3배가 돼요."},
    {q:"첫째항 a, 공비 r 일 때 둘째항, 셋째항은?",opts:["ar, ar²","a+r, a+2r","ar, 2ar"],ans:0,why:"둘째항은 r 을 1번, 셋째항은 r 을 2번 곱해요."},
    {q:"n번째 항은 첫째항 a 에 r 을 몇 번 곱한 걸까요?",opts:["n−1번","n번","n+1번"],ans:0,why:"첫째항은 r 을 0번 곱한 것, 둘째항 1번, … n번째 항은 (n−1)번."},
    {q:"일반항 aₙ 은?",opts:["a · r^(n−1)","a · r^n","a + (n−1)r"],ans:0,why:"aₙ = a·r^(n−1). 지수가 n−1 이라는 점에 주의!"}
  ],
  example:{q:"첫째항 2, 공비 3 인 등비수열의 5번째 항은?",steps:["공식: aₙ = a·r^(n−1)","a = 2, r = 3, n = 5 → 지수는 n−1 = 4","3⁴ = 81","2 × 81 = 162 → 답: 162"],ans:162,calc:function(){return 2*Math.pow(3,5-1);}},
  quiz:[
    {q:"첫째항 3, 공비 2 인 등비수열의 6번째 항은?",ans:96,calc:function(){return 3*Math.pow(2,6-1);},hint:"2⁵ = 32 에 3을 곱해요.",sol:"3 × 32 = 96"},
    {q:"등비수열 4, 8, 16, … 의 8번째 항은?",ans:512,calc:function(){return 4*Math.pow(8/4,8-1);},hint:"공비 2, 지수는 7. 2⁷ = 128",sol:"4 × 128 = 512"},
    {q:"첫째항 5, 공비 2 인 등비수열에서 320 은 몇 번째 항일까요?",ans:7,calc:function(){var n=1,t=5; while(t<320){ t*=2; n++; } return n;},hint:"거꾸로! 5·2^(n−1) = 320 → 2^(n−1) = 64",sol:"2⁶ = 64 이므로 n−1 = 6, n = 7"}
  ]
});

/* ---------- 099 등비수열의 합 ---------- */
Lessons.add(99, {
  emoji:"♟️",
  why:"체스판 첫 칸에 쌀 1톨, 둘째 칸에 2톨, 셋째 칸에 4톨… 계속 2배씩 놓으면 모두 몇 톨일까요?<br>하나하나 더하지 않고도, <b>S 와 r×S 를 빼면</b> 대부분이 지워져서 쉽게 구해져요.",
  formula:"S<sub>n</sub> = a(r<sup>n</sup> − 1)/(r − 1)  (r ≠ 1)",
  tip:"Sₙ − r·Sₙ 을 하면 처음 a 와 끝 arⁿ 만 남아요.",
  vizCap:"S(초록)와 r×S(주황)를 같은 눈금으로 비교했어요. r×S − S 는 'arⁿ − a' 만 남아요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 215",
      sliders:[{id:"a",label:"첫째항 a",min:1,max:3,val:1},{id:"r",label:"공비 r",min:2,max:3,val:2},{id:"n",label:"항의 수 n",min:2,max:6,val:5}],
      draw:function(v){
        var a=v.a,r=v.r,n=v.n,g="",k,x,w,S=0,t,rS,cum;
        for(k=1;k<=n;k++) S+=a*Math.pow(r,k-1);
        rS=r*S;
        function strip(y,from,to,col){
          var xx=30,kk,tt,ww;
          for(kk=from;kk<=to;kk++){ tt=a*Math.pow(r,kk-1); ww=Math.max(0.5,tt/rS*300); g+=VZ.rect(xx,y,ww,24,(kk%2)?C.a2:col,(kk%2)?C.a:C.ink,0.8); xx+=ww; }
          return xx;
        }
        g+=T(30,30,"S = a + ar + … + ar^"+(n-1)+"  (= "+S+")",{anchor:"start",size:11});
        strip(36,1,n,C.b2);
        g+=T(30,88,"r×S = ar + ar² + … + ar^"+n+"  (= "+rS+")",{anchor:"start",size:11});
        strip(94,2,n+1,C.b2);
        g+=T(30,146,"r×S − S = ar^"+n+" − a  (= "+(rS-S)+")  → 가운데는 모두 사라짐",{anchor:"start",size:11,fill:C.e});
        g+=VZ.rect(30,152,(rS-S)/rS*300,24,C.e2,C.e,1.6);
        var ro="(r−1)S = a·rⁿ − a = "+a+"×"+Math.pow(r,n)+" − "+a+" = "+(rS-S)+"<br>S = a(rⁿ−1)/(r−1) = "+a+"×("+Math.pow(r,n)+"−1)/"+(r-1)+" = <b>"+S+"</b>";
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"S = a + ar + ar² + … + ar^(n−1) 의 양변에 r 을 곱하면 rS = ?",opts:["ar + ar² + … + arⁿ","a + ar + … + ar^(n−1)","ar^(n−1)"],ans:0,why:"각 항에 r 을 곱하면 지수가 하나씩 커져요. 마지막은 arⁿ."},
    {q:"rS 에서 S 를 빼면(rS − S) 어떤 항들이 살아남을까요?",opts:["처음 −a 와 끝 arⁿ","가운데 항들","모든 항이 남음"],ans:0,why:"ar, ar², … 는 두 식에 모두 있어서 서로 지워지고, rS 의 마지막 arⁿ 과 S 의 첫 항 a 만 남아요."},
    {q:"그래서 (r−1)S = ?",opts:["arⁿ − a = a(rⁿ − 1)","a − arⁿ","arⁿ + a"],ans:0,why:"rS − S = (r−1)S = arⁿ − a."},
    {q:"양변을 (r−1) 로 나누면 Sₙ = ? (r ≠ 1)",opts:["a(rⁿ−1)/(r−1)","a(rⁿ−1)·(r−1)","a·rⁿ/(r−1)"],ans:0,why:"Sₙ = a(rⁿ − 1)/(r − 1). r < 1 이면 분모·분자에 −1 을 곱해 a(1−rⁿ)/(1−r) 로 써도 같아요."}
  ],
  example:{q:"첫째항 3, 공비 2 인 등비수열의 첫째항부터 5번째 항까지의 합은?",steps:["공식: Sₙ = a(rⁿ−1)/(r−1)","a = 3, r = 2, n = 5 → 2⁵ = 32","3 × (32−1) ÷ (2−1) = 3 × 31 ÷ 1","= 93 → 답: 93"],ans:93,calc:function(){return 3*(Math.pow(2,5)-1)/(2-1);}},
  quiz:[
    {q:"1 + 3 + 9 + 27 + 81 의 값은?",ans:121,calc:function(){return 1*(Math.pow(3,5)-1)/(3-1);},hint:"a=1, r=3, n=5. 3⁵ = 243",sol:"(243−1) ÷ 2 = 121"},
    {q:"2, 4, 8, 16, … 의 첫째항부터 8번째 항까지의 합은?",ans:510,calc:function(){return 2*(Math.pow(2,8)-1)/(2-1);},hint:"a=2, r=2, n=8. 2⁸ = 256",sol:"2 × 255 ÷ 1 = 510"},
    {q:"첫째항 16, 공비 1/2 인 등비수열의 첫째항부터 5번째 항까지의 합은?",ans:31,calc:function(){return 16*(Math.pow(0.5,5)-1)/(0.5-1);},hint:"함정! r<1 이어도 공식은 같아요. (1/2)⁵ = 1/32",sol:"16 + 8 + 4 + 2 + 1 = 31"}
  ]
});

/* ---------- 100 원리합계 ---------- */
Lessons.add(100, {
  emoji:"🏦",
  why:"100만 원을 은행에 맡기면 이자가 붙어요. 이자에 <b>이자가 또 붙는 복리</b>와 원금에만 붙는 <b>단리</b>는 시간이 지날수록 차이가 벌어져요.<br>매년 조금씩 모으는 적금은 <b>등비수열의 합</b>으로 계산해요.",
  formula:"단리 P(1+rn) · 연복리 P(1+r)ⁿ · 매년 초 a씩 적립 a(1+r)((1+r)ⁿ−1)/r",
  tip:"단리는 등차수열(+이자), 복리는 등비수열(×(1+r))!",
  vizCap:"이율과 기간을 바꿔 보세요. 파랑(단리)은 일직선, 빨강(복리)은 점점 가팔라져요. 원금은 100만 원이에요.",
  viz:function(el){
    VZ.make(el, {vb:"0 0 360 215", play:"n", playMs:4000,
      sliders:[{id:"rt",label:"연 이율",min:1,max:10,val:5,unit:"%"},{id:"n",label:"기간",min:1,max:20,val:10,unit:"년"}],
      draw:function(v){
        var r=v.rt/100,n=v.n,P=100,cmp=P*Math.pow(1+r,n),smp=P*(1+r*n),ymax=Math.max(cmp,smp)*1.08,x0=40,dx=14.5,yb=185,H=150,g="",k,d1="",d2="",X,Y1,Y2;
        g+=VZ.line(x0,yb,x0+20*dx,yb,"#64748b",1.4)+VZ.line(x0,yb,x0,yb-H-10,"#64748b",1.4);
        for(k=0;k<=20;k+=5) g+=T(x0+k*dx,yb+14,k+"년",{size:10,fill:"#64748b"});
        for(k=0;k<=n;k++){
          X=x0+k*dx; Y1=yb-P*(1+r*k)/ymax*H; Y2=yb-P*Math.pow(1+r,k)/ymax*H;
          d1+=(k?" L":"M")+X+" "+Y1; d2+=(k?" L":"M")+X+" "+Y2;
        }
        g+=VZ.path(d1,"none",C.c,2.4)+VZ.path(d2,"none",C.e,2.4);
        X=x0+n*dx;
        g+=VZ.circle(X,yb-smp/ymax*H,4,C.c,"#fff",1)+VZ.circle(X,yb-cmp/ymax*H,4,C.e,"#fff",1);
        g+=T(X,yb-cmp/ymax*H-9,fmt(cmp,1),{size:11,fill:C.e})+T(X,yb-smp/ymax*H+16,fmt(smp,1),{size:11,fill:C.c});
        g+=T(100,16,"복리 P(1+r)ⁿ",{size:12,fill:C.e})+T(250,16,"단리 P(1+rn)",{size:12,fill:C.c});
        var ro="원금 100만 원, 연 "+v.rt+"%, "+n+"년 후 (만 원, 소수 둘째 자리까지 반올림)<br>단리: 100×(1+"+r+"×"+n+") = <b>"+fmt(smp)+"</b> · 복리: 100×"+fmt(1+r,2)+"<sup>"+n+"</sup> = <b>"+fmt(cmp)+"</b><br>"+(n===1?"1년 뒤에는 단리와 복리가 <b>같아요</b>. 2년째부터 이자에도 이자가 붙어요!":"복리가 단리보다 <b>"+fmt(cmp-smp)+"만 원</b> 더 많아요");
        return {g:g,ro:ro};
      }});
  },
  derive:[
    {q:"단리는 이자가 원금 P 에만 붙어요. 연이율 r 이면 매년 이자는?",opts:["P × r","P × (1+r)","P × r × r"],ans:0,why:"단리는 매년 원금 P 의 r 만큼, 즉 P·r 의 이자만 생겨요. 그래서 n년 후 합계는 P + P·r·n = P(1+rn)."},
    {q:"복리는 이자도 원금에 합쳐요. 1년 후 합계가 P(1+r) 이면 2년 후 합계는?",opts:["P(1+r)²","P(1+2r)","P(1+r)+r"],ans:0,why:"2년째에는 P(1+r) 가 새 원금이라, 거기에 또 (1+r) 배가 돼요. 해마다 (1+r) 배가 곱해지는 등비수열!"},
    {q:"그러면 n년 후 복리의 원리합계는?",opts:["P(1+r)ⁿ","P(1+r)·n","P + nr"],ans:0,why:"첫째항 P, 공비 (1+r) 인 등비수열의 (n+1)번째 항이라 P(1+r)ⁿ."},
    {q:"매년 초 a 원씩 n년 적립하면, n년 말 합계는 a(1+r)ⁿ + a(1+r)ⁿ⁻¹ + … + a(1+r) 이에요. 이것은 어떤 수열의 합일까요?",opts:["첫째항 a(1+r), 공비 (1+r) 인 등비수열의 합","공차가 r 인 등차수열의 합","첫째항 a, 공차 (1+r) 인 등차수열의 합"],ans:0,why:"그래서 등비수열의 합 공식으로 a(1+r)((1+r)ⁿ − 1)/r 이에요."}
  ],
  example:{q:"50만 원을 연 10% 복리로 3년 맡기면 원리합계는? (만 원, 소수 둘째 자리까지 반올림)",steps:["복리 공식: P(1+r)ⁿ, P=50, r=0.1, n=3","(1.1)³ = 1.331","50 × 1.331 = 66.55","답: 66.55만 원"],ans:66.55,calc:function(){return r2(50*Math.pow(1+0.1,3));}},
  quiz:[
    {q:"300만 원을 연 4% 단리로 5년 맡기면 원리합계는? (만 원)",ans:360,calc:function(){return r2(300*(1+0.04*5));},hint:"단리: P(1+rn). 0.04 × 5 = 0.2",sol:"300 × 1.2 = 360"},
    {q:"200만 원을 연 5% 복리로 2년 맡기면 원리합계는? (만 원, 소수 둘째 자리까지 반올림)",ans:220.5,calc:function(){return r2(200*Math.pow(1+0.05,2));},hint:"1.05² = 1.1025",sol:"200 × 1.1025 = 220.5"},
    {q:"매년 초 100만 원씩 3년 동안 연 10% 복리로 적립하면 3년 말 원리합계는? (만 원, 소수 둘째 자리까지 반올림)",ans:364.1,calc:function(){var r=0.1,n=3,a=100,s=0,k; for(k=1;k<=n;k++) s+=a*Math.pow(1+r,k); return r2(s);},hint:"함정! 적립금마다 맡긴 기간이 달라요: 3년, 2년, 1년. 100(1.1³+1.1²+1.1) = 100×1.1×(1.1³−1)/0.1",sol:"133.1 + 121 + 110 = 364.1"}
  ]
});
})();
