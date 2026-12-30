// 수식 목록(원본) → formulas.txt / console.js / preview.png 생성
const fs=require('fs');
const S=[]; // {l,c,f,w,...}
const T=s=>S.push({folder:s});
const D=l=>S.push({l,hidden:true});
const F=(l,c,f=1,line=false,w=1.5)=>S.push({l,c,f,lines:line,w});           // 채운 도형
const G=(l,c,w=2,o=1,d=[0,1])=>{ // t 구간을 모두 0~1로 정규화
 if(d[0]!==0||d[1]!==1){const n=x=>typeof x=='number'?x:{'2\\pi':6.284,'\\frac{\\pi}{2}':1.571,'\\frac{3\\pi}{2}':4.712}[x];
  const a=n(d[0]),b=+(n(d[1])-a).toFixed(3),u=`\\left(${a}+${b}t\\right)`;l=l.replace(/\\[a-zA-Z]+|t/g,m=>m=='t'?u:m)}
 S.push({l,c,w,o,lines:true})};                // 선
const P=(l,c,s=3,o=1)=>S.push({l,c,ps:s,o,pts:true});                      // 점
const pi='\\pi', L='\\left(',R='\\right)';
const f=(s)=>s.replace(/\[\[/g,'\\left[').replace(/\]\]/g,'\\right]').replace(/\(/g,'\\left(').replace(/\)/g,'\\right)').replace(/\*/g,'\\cdot ')
 .replace(/(arctan|sin|cos|polygon|join|random|rgb|abs)(?=\\left)/g,m=>['sin','cos','arctan'].includes(m)?'\\'+m:'\\operatorname{'+m+'}')
 .replace(/ for /g,'\\operatorname{for}').replace(/(?<![\\a-z])pi\b/g,'\\pi ');

T('0. 도구 함수');
D(f('P(u,v)=(-4.2+0.784u-0.621v,-1+0.621u+0.784v)'));           // 충돌 방향으로 회전한 좌표계
D(f('A(p,q)=arctan(q.y-p.y,q.x-p.x)'));
D(f('E(p,q,r,s)=polygon(join([[p+r(cos(A(p,q)+\\frac{pi}{2}+\\frac{pi k}{10}),sin(A(p,q)+\\frac{pi}{2}+\\frac{pi k}{10})) for k=[[0...10]]]],[[q+s(cos(A(p,q)-\\frac{pi}{2}+\\frac{pi k}{10}),sin(A(p,q)-\\frac{pi}{2}+\\frac{pi k}{10})) for k=[[0...10]]]]))')); // 팔다리용 캡슐
D(f('M(t)=3.1+0.14sin(5t)+0.1cos(9t)+0.07sin(17t)'));            // 운석 반지름
D(f('S_{k}=[[0...35]]'));

T('1. 하늘과 별');
D(f('C_{sky}=rgb(8+2.6S_{k},8+0.9S_{k},34+1.7S_{k})'));
F(f('polygon((-17,9.5-0.53S_{k}),(17,9.5-0.53S_{k}),(17,8.9-0.53S_{k}),(-17,8.9-0.53S_{k}))'),'C_{sky}');
P(f('(-16+32random(130,3),-4+13random(130,8))'),'#ffffff',2,.8);
P(f('(-16+32random(22,5),-1+10random(22,12))'),'#bfe6ff',5,.9);
F(f('(x+11)^{2}+(y-5.2)^{2}\\le 3.2'),'#d9d3ff',.92);
F(f('(x+11)^{2}+(y-5.2)^{2}\\le 3.2')+'\\left\\{\\left(x+10.4\\right)^{2}+\\left(y-5.6\\right)^{2}\\le 2.6\\right\\}','#2a2354',1);
G(f('(-11+(2.6+0.13k)cos(t)-0,5.2+(0.5+0.04k)sin(t)-0.25(2.6+0.13k)cos(t))').replace(/k/g,f('([[0...3]])')),'#9f96e8',1.2,.7,[0,'2\\pi']);

T('2. 운석의 불꽃 꼬리');
const tail=(r,w,a,n,ph)=>f(`polygon(join([[P(10.3-${r}cos(\\frac{pi k}{40}),${r}sin(\\frac{pi k}{40})) for k=[[-20...20]]]],[[P(10.3+0.25k,${r}+${w}k+${a}sin(${n}k+${ph})*\\frac{k}{12}) for k=[[1...50]]]],[[P(10.3+0.25k,-${r}-${w}k-${a}sin(${n}k+${ph}+1)*\\frac{k}{12}) for k=[[50...1]]]]))`);
F(tail(4.3,.03,.16,.42,0),'#7a1430',.45);
F(tail(3.95,.012,.17,.5,2),'#c92a1e',.6);
F(tail(3.6,-.008,.17,.46,1),'#ff6a1a',.75);
F(tail(3.35,-.03,.15,.55,3),'#ffc23d',.85);
const H='h=[[-14...14]]';
G(f('P(10+t,(0.24+0.008t)K+0.18sin(1.6t+2K))').replace(/K/g,f('([[-14...14]])')),'#fff0b0',1.2,.6,[2,16]);
G(f('P(10+t,(0.33+0.012t)K+0.22sin(1.3t+K))').replace(/K/g,f('([[-13...13]])')),'#ff8a2b',1.6,.55,[1,16]);

T('3. 운석');
F(f('polygon([[P(10.3+M(\\frac{pi k}{60})cos(\\frac{pi k}{60}),M(\\frac{pi k}{60})sin(\\frac{pi k}{60})) for k=[[0...119]]]])'),'#2b1a22');
for(const[u,v,r]of[[11.2,1.3,.75],[10.9,-1.5,.6],[12.2,-.3,.5],[9.3,1.9,.42],[9,-1.9,.35],[10.2,.35,.4]]){
 F(f(`polygon([[P(${u}+${r}cos(\\frac{pi k}{15}),${v}+${(r*.8).toFixed(2)}sin(\\frac{pi k}{15})) for k=[[0...29]]]])`),'#170d14',1);
 G(f(`P(${u}+${r}cos(t),${v}+${(r*.8).toFixed(2)}sin(t))`),'#9a5140',2,.9,['\\frac{\\pi}{2}','\\frac{3\\pi}{2}'.replace('3','3')]);
}
G(f('P(7.2+tcos(0.42J)+0.07sin(9t+J),tsin(0.42J)+0.16sin(5t+2J)+0.07sin(13t))').replace(/J/g,f('([[-2...2]])')),'#ff5a1f',5,.6,[0,2.3]);
G(f('P(7.2+tcos(0.42J)+0.07sin(9t+J),tsin(0.42J)+0.16sin(5t+2J)+0.07sin(13t))').replace(/J/g,f('([[-2...2]])')),'#ffe08a',2,1,[0,2.2]);
G(f('P(10.3+M(t)cos(t),M(t)sin(t))'),'#ff9a3c',3,1,[0,'2\\pi']);

T('4. 도시');
D(f('X_{1}=[[-16...16]]')); D(f('H_{1}=-6.2+2.6random(33,21)'));
F(f('polygon((X_{1}-0.55,-10),(X_{1}-0.55,H_{1}),(X_{1}+0.55,H_{1}),(X_{1}+0.55,-10))'),'#3a2450');
D(f('X_{2}=-16+1.6([[0...20]])')); D(f('H_{2}=-7.4+2.2random(21,4)'));
F(f('polygon((X_{2}-0.65,-10),(X_{2}-0.65,H_{2}),(X_{2}+0.65,H_{2}+0.3),(X_{2}+0.65,-10))'),'#1a1230');
G(f('(X_{2}-0.65+1.3t,H_{2}+0.3t)'),'#ff9a5c',2,.9,[0,1]);
G(f('(X_{2},H_{2}+0.15+0.9t)'),'#1a1230',2,1,[0,1]);
D(f('W_{x}=[[X_{2}[i]-0.4+0.27a for i=[[1...21]],a=[[0...3]]]]'));
P(f('[[(X_{2}[i]-0.4+0.27a,H_{2}[i]-0.35-0.42b) for i=[[1...21]],a=[[0...3]],b=[[0...4]]]]\\left\\{Q>0\\right\\}').replace('\\left\\{Q>0\\right\\}',''),'#ffd27a',3,.55);
S.splice(S.findIndex(e=>e.l&&e.l.startsWith('W_{x}')),1);

T('5. 옥상');
F(f('polygon((-9.6,-10),(-9.6,-4.6),(-7.4,-4.6),(-6.9,-4.75),(-6.3,-4.6),(-3.6,-4.6),(-3.1,-4.9),(-3.1,-10))'),'#0c0a1c');
F(f('polygon((-10,-5.15),(-10,-4.75),(-9.7,-4.6),(-3.3,-4.6),(-2.7,-4.8),(-2.8,-5.15))'),'#241b3d');
G(f('(-10+7.2t,-5.15)'),'#5b4a8c',2,1,[0,1]);
G(f('(-9.7+6.4t,-4.6)'),'#7defff',2.5,1,[0,1]);
G(f('(-5+(0.9t)J+0.1sin(11t+J),-4.6-1.5t(1-0.12J^{2})+0.08sin(17t))').replace(/J/g,f('([[-2...2]])')),'#7defff',2,.9,[0,1]);
P(f('([[(-9+0.75a,-5.9-0.7b) for a=[[0...7]],b=[[0...5]]]])'),'#ffd27a',4,.35);

T('6. 에너지 방벽');
F(f('polygon(join([[P(7cos(0.05k),7sin(0.05k)) for k=[[-22...22]]]],[[P(4.9cos(0.05k),4.9sin(0.05k)) for k=[[22...-22]]]]))'),'#25b8ff',.16);
F(f('polygon(join([[P(7cos(0.05k),7sin(0.05k)) for k=[[-22...22]]]],[[P(6.2cos(0.05k),6.2sin(0.05k)) for k=[[22...-22]]]]))'),'#5fe0ff',.3);
G(f('P(7cos(t),7sin(t))'),'#35c8ff',12,.45,[-1.1,1.1]);
G(f('P(7cos(t),7sin(t))'),'#eaffff',4,1,[-1.1,1.1]);
G(f('P((4.9+0.3J+0.11cos(36t+pi J))cos(t),(4.9+0.3J+0.11cos(36t+pi J))sin(t))').replace(/J/g,f('([[0...6]])')),'#8ff0ff',1.5,.75,[-1.1,1.1]);
G(f('P(tcos(0.11J),tsin(0.11J))').replace(/J/g,f('([[-10...10]])')),'#8ff0ff',1,.4,[.5,7]);
G(f('P(tcos(0.022J),tsin(0.022J))').replace(/J/g,f('([[-3...3]])')),'#ffffff',2.5,.7,[.3,7]);

T('7. 충돌 섬광');
for(const[r,o]of[[1.5,.2],[1,.35],[.6,.6],[.3,1]])
 F(f(`polygon([[P(7+${r}(0.6+0.4cos(8*\\frac{pi k}{40}))cos(\\frac{pi k}{40}),${(r*1.7).toFixed(2)}(0.6+0.4cos(8*\\frac{pi k}{40}))sin(\\frac{pi k}{40})) for k=[[0...79]]]])`),o==1?'#ffffff':'#fff3c4',o);
G(f('P(7-0.35t^{2}-0.3t,J(1.1t+0.13t^{2}))').replace(/J/g,f('([[-3,-2.3,-1.7,-1.2,1.2,1.7,2.3,3]])')),'#ffe9a6',2,.85,[.3,1.6]);
P(f('P(6.6-2.6random(70,31),-6+12random(70,32))'),'#ffd36b',4,.9);

T('8. 떠오르는 파편');
D(f('X_{3}=-11+10random(16,41)')); D(f('Y_{3}=-4.2+3.4random(16,44)-0.15abs(X_{3}+6)')); D(f('R_{3}=0.08+0.14random(16,45)'));
F(f('polygon((X_{3}-R_{3},Y_{3}),(X_{3}-0.3R_{3},Y_{3}+R_{3}),(X_{3}+R_{3},Y_{3}+0.4R_{3}),(X_{3}+0.5R_{3},Y_{3}-0.9R_{3}))'),'#4b3b78',1,true);
T('9. 히어로');
const rib=(x,y,n,s,a,b,ph,w,sl)=>f(`polygon(join([[(${x}-${s}k,${y}+${sl}k+${a}sin(${b}k+${ph})*\\frac{k}{12}+${w}(1-\\frac{k}{${n*1.35}})) for k=[[0...${n}]]]],[[(${x}-${s}k,${y}+${sl}k+${a}sin(${b}k+${ph})*\\frac{k}{12}-${w}(1-\\frac{k}{${n*1.35}})) for k=[[${n}...0]]]]))`);
F(rib(-6,-1.95,34,.15,.2,.33,0,.2,.012),'#b3264f');
F(rib(-6,-2.05,28,.14,.2,.36,1.6,.17,-.02),'#ff5470');
// 뒤쪽 팔·다리
F(f('E((-5.75,-2.15),(-4.95,-1.75),0.2,0.16)'),'#17556b'); F(f('E((-4.95,-1.75),(-4.3,-1.25),0.16,0.12)'),'#17556b');
F(f('E((-6.6,-3.2),(-7.15,-3.75),0.32,0.23)'),'#17556b'); F(f('E((-7.15,-3.75),(-8,-4.4),0.23,0.15)'),'#17556b');
F(f('polygon((-8.25,-4.6),(-8.2,-4.3),(-7.95,-4.2),(-7.75,-4.4),(-7.45,-4.6))'),'#e8e4f5');
// 코트 자락, 몸통
F(f('polygon((-6.1,-2.7),(-6.9,-2.75),(-7.7,-3.05),(-8.6,-3),(-8.1,-3.3),(-8.5,-3.65),(-7.5,-3.6),(-6.6,-3.55),(-6.1,-3.3))'),'#e8e4f5');
F(f('E((-5.85,-2.2),(-6.4,-3.15),0.42,0.33)'),'#1f8a9c');
F(f('polygon((-5.62,-1.85),(-5.42,-2.3),(-6.05,-3.3),(-6.3,-3.4),(-5.85,-2.4))'),'#e8e4f5');
G(f('(-6.72+0.62t,-3.05-0.2t)'),'#ffc23d',5,1,[0,1]);
// 앞다리
F(f('E((-6.3,-3.3),(-5.3,-3.5),0.33,0.25)'),'#1f8a9c'); F(f('E((-5.3,-3.5),(-5.35,-4.35),0.25,0.16)'),'#1f8a9c');
F(f('polygon((-5.6,-4.6),(-5.58,-4),(-5.1,-4),(-5.08,-4.3),(-4.7,-4.45),(-4.65,-4.6))'),'#e8e4f5');
// 머리와 바람에 날리는 머리카락
F(f('E((-5.85,-1.9),(-5.72,-1.6),0.14,0.14)'),'#c98a68');
F(f('E((-5.68,-1.3),(-5.55,-1.48),0.33,0.2)'),'#e0a27e');
F(f('polygon((-5.35,-1.12),(-5.5,-0.9),(-5.8,-0.82),(-6.2,-0.8),(-7,-0.55),(-6.6,-0.9),(-7.4,-0.95),(-6.7,-1.15),(-7.3,-1.45),(-6.5,-1.4),(-6.75,-1.75),(-6.1,-1.65),(-5.9,-1.55),(-5.85,-1.25),(-5.6,-1.1))'),'#3b2a6b');
G(f('(-5.75-1.2t,-0.95-0.13J-0.1sin(4t))').replace(/J/g,f('([[0...3]])')),'#8f7be0',1.5,.9,[.1,.9]);
G(f('(-5.5+0.1t,-1.33+0.05t)'),'#1a1230',4,1,[0,1]);
G(f('(-5.54+0.17t,-1.2-0.04t)'),'#3b2a6b',3,1,[0,1]);
// 앞쪽 팔, 장갑, 숄더
F(f('E((-5.85,-2.1),(-5.05,-1.95),0.24,0.18)'),'#27a3b5'); F(f('E((-5.05,-1.95),(-4.4,-1.2),0.18,0.13)'),'#27a3b5');
F(f('E((-4.72,-1.57),(-4.38,-1.17),0.2,0.17)'),'#e8e4f5');
F(f('E((-5.95,-2.05),(-5.75,-2.05),0.29,0.27)'),'#ff5470');
G(f('(-5.4+0.75t,-2.25+0.12t+0.45t^{4})'),'#b8fbff',2,.9,[0,1]);
G(f('(-5.05-0.03sin(3t),-3.45-0.55t)'),'#b8fbff',2.5,.9,[0,1]);
F(f('(x+4.2)^{2}+(y+1)^{2}\\le 0.5'),'#5fe0ff',.35);
F(f('(x+4.2)^{2}+(y+1)^{2}\\le 0.09'),'#ffffff',1);
G(f('P(Jcos(t),Jsin(t))').replace(/J/g,f('([[0.55,0.85,1.2]])')),'#d8fbff',2,.8,[-1.2,1.2]);

// ---- 출력 ----
let id=0,fid=null; const list=[];
for(const e of S){ id++;
 if(e.folder){fid='f'+id;list.push({type:'folder',id:fid,title:e.folder,collapsed:true});continue}
 const o={type:'expression',id:'e'+id,folderId:fid,latex:e.l};
 if(e.hidden)o.hidden=true; else {
  if(e.c[0]=='#')o.color=e.c;else o.colorLatex=e.c;
  if(e.pts){o.points=true;o.lines=false;o.pointSize=String(e.ps);o.pointOpacity=String(e.o);o.dragMode='NONE'}
  else if(e.f!==undefined){o.fill=true;o.fillOpacity=String(e.f);o.lines=!!e.lines;o.lineWidth='1.5';o.lineOpacity='0.9'}
  else{o.lines=true;o.lineWidth=String(e.w);o.lineOpacity=String(e.o);if(e.dom)o.parametricDomain={min:String(e.dom[0]),max:String(e.dom[1])}}
 }
 list.push(o)}
const state={version:11,randomSeed:'starwarden',graph:{viewport:{xmin:-16,xmax:16,ymin:-9,ymax:9},showGrid:false,showXAxis:false,showYAxis:false},expressions:{list}};
fs.writeFileSync('console.js','Calc.setState('+JSON.stringify(state)+');\n');
// 직접 붙여넣기용: 매개변수 범위는 {} 조건 대신 t 구간을 0~1로 치환하지 않고 그대로 두므로 별도 표기
fs.writeFileSync('formulas.txt',S.filter(e=>e.l).map(e=>e.l).join('\n')+'\n');
let md='# 수식별 색상표\n\n`formulas.txt`의 줄 번호 순서입니다. "정의"는 화면에 그려지지 않는 보조 수식입니다.\n\n| 줄 | 묶음 | 종류 | 색 | 불투명도 | 굵기/크기 |\n|---|---|---|---|---|---|\n',n=0,g='';
for(const e of S){if(e.folder){g=e.folder;continue}n++;md+=e.hidden?`| ${n} | ${g} | 정의 | | | |\n`:`| ${n} | ${g} | ${e.pts?'점':e.f!==undefined?'채우기':'선'} | ${e.c} | ${e.f??e.o} | ${e.ps??(e.f!==undefined?'':e.w)} |\n`}
fs.writeFileSync('colors.md',md);
(async()=>{const{chromium}=require('playwright');const b=await chromium.launch();const p=await b.newPage({viewport:{width:1700,height:950}});
 await p.goto('https://www.desmos.com/calculator',{waitUntil:'domcontentloaded',timeout:90000});await p.waitForFunction(()=>window.Calc,null,{timeout:60000});
 await p.evaluate(fs.readFileSync('console.js','utf8'));await p.waitForTimeout(6000);
 const errs=await p.evaluate(()=>Object.entries(Calc.expressionAnalysis).filter(([k,v])=>v.isError).map(([k,v])=>[k,v.errorMessage,Calc.getState().expressions.list.find(e=>e.id==k)?.latex]));
 console.log('expr',S.filter(e=>e.l).length,'errors',errs.length,JSON.stringify(errs.slice(0,8),null,1));
 const u=await p.evaluate(()=>new Promise(r=>Calc.asyncScreenshot({width:1600,height:900,targetPixelRatio:1.5,mode:'stretch',mathBounds:{left:-16,right:16,bottom:-9,top:9}},r)));
 fs.writeFileSync('preview.png',Buffer.from(u.split(',')[1],'base64'));await b.close()})();
