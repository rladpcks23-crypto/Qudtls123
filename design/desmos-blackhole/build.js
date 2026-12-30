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
 .replace(/(arctan|sin|cos|polygon|join|random|rgb|abs|total|sort)(?=\\left)/g,m=>['sin','cos','arctan'].includes(m)?'\\'+m:'\\operatorname{'+m+'}')
 .replace(/ for /g,'\\operatorname{for}').replace(/(?<![\\a-z])pi\b/g,'\\pi ');


const cr=(p,closed,n=6)=>{const o=[],m=p.length,g=i=>closed?p[(i+m)%m]:p[Math.max(0,Math.min(m-1,i))];
 for(let i=0;i<(closed?m:m-1);i++){const[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)];if(b[2]&&0)continue;
  for(let k=0;k<n;k++){const t=k/n;o.push([0,1].map(q=>+(.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t)).toFixed(2)))}}
 if(!closed)o.push(p[m-1]);return o};
const pts=a=>a.map(q=>`(${q[0]},${q[1]})`).join(',');
const B=(p,c,o=1)=>F(f(`polygon(${pts(cr(p,true))})`),c,o);
const Q=(p,c,w=3,o=1)=>S.push({l:f(`[[${pts(cr(p,false))}]]`),c,w,o,lines:true,poly:true});
const glow=(x,y,r,c,o,n=14)=>F(f(`(x-(${x}))^{2}+(y-(${y}))^{2}\\le (${r}*\\frac{([[1...${n}]])}{${n}})^{2}`),c,o);

T('0. 도구 함수');
D(f('U(r,a)=(2+r(0.97cos(a)+0.065sin(a)),2.7+r(-0.242cos(a)+0.262sin(a)))')); // 기울어진 원반 좌표
D(f('S_{k}=[[0...47]]'));
T('1. 하늘');
D(f('C_{sky}=rgb(5+0.028S_{k}^{2},5+0.006S_{k}^{2},20+1.25S_{k})'));
F(f('polygon((-17,9.3-0.28S_{k}),(17,9.3-0.28S_{k}),(17,8.95-0.28S_{k}),(-17,8.95-0.28S_{k}))'),'C_{sky}');
D(f('N_{s}=2.8+15random(260,11)')); D(f('A_{s}=6.283random(260,12)')); D(f('L_{s}=0.05+0.3random(260,13)'));
D(f('B_{s}=0.25+0.75random(260,14)^{2}')); D(f('C_{star}=rgb(150B_{s}+40,170B_{s}+30,255B_{s})'));
G(f('(2+N_{s}cos(A_{s}+tL_{s}),2.7+N_{s}sin(A_{s}+tL_{s}))'),'C_{star}',1.3,.6);
P(f('(-16+32random(120,3),-3+12random(120,8))'),'#ffffff',2,.7);
glow(2,2.7,9,'#7a35ff',.022,24); glow(2,2.7,5,'#ff4fa0',.025,18);
T('2. 제트');
const jet=(w,c,o)=>{F(f(`polygon((2.3-${w}*0.15,3.7),(2.3+${w}*0.15,3.7),(4.1+${w},11),(4.1-${w},11))`),c,o);F(f(`polygon((1.75-${w}*0.15,1.7),(1.75+${w}*0.15,1.7),(0.43+${w}*0.7,-3.6),(0.43-${w}*0.7,-3.6))`),c,o)};
for(let q=1;q<=9;q++)jet((q*.13).toFixed(2),'#7fd8ff',.07); jet('0.07','#ffffff',.8);
G(f('(2+0.242(1+7.5t)+(0.12+0.5t)J*0.5sin(15t+2.1J),2.7+0.97(1+7.5t))').replace(/J/g,f('([[-2,-1,1,2]])')),'#c8f1ff',1.2,.6);
T('3. 강착원반 (뒤쪽)');
D(f('n=[[0...109]]')); D(f('q=\\frac{n}{109}')); D(f('r_{n}=2.35+7.4q^{1.15}'));
D(f('b=(1-q)^{0.55}(0.5+0.5random(110,7))+0.05'));
D(f('C_{disk}=rgb(255b^{0.4}(1-0.45q^{3}),225b^{1.1}(1-q)^{0.7}+20q,60+150q^{0.8}+110b(1-q)^{4}-70(1-q)^{2}b)'));
D(f('O_{d}=0.95(1-q^{3})(0.55+0.45random(110,9))+0.02'));
const wob='r_{n}(1+0.012sin(3a+9q))';
const half=(a0,c,w,o)=>G(f(`U(r_{n}(1+0.012sin(3(${a0}+3.1416t)+9q)),${a0}+\\frac{0.1}{r_{n}}+(3.1416-\\frac{0.2}{r_{n}})t)`),c,w,o);
half('0','C_{disk}',4.5,'O_{d}');
T('4. 블랙홀');
D(f('m=[[0...17]]')); D(f('C_{halo}=rgb(255-3m,214-9.5m,150-1.5m)'));
G(f('(2+(1.98+0.045m)cos(6.2832t),2.7+(1.98+0.045m)sin(6.2832t))'),'C_{halo}',4,.33);
F(f('(x-2)^{2}+(y-2.7)^{2}\\le 3.8'),'#020108');
G(f('(2+1.96cos(6.2832t),2.7+1.96sin(6.2832t))'),'#ffb45e',9,.35);
G(f('(2+1.96cos(6.2832t),2.7+1.96sin(6.2832t))'),'#fff6de',3,1);
T('5. 강착원반 (앞쪽)');
half('3.1416','C_{disk}',4.5,'O_{d}');
// 다가오는 쪽이 더 밝다(도플러 효과)
G(f('U(2.35+0.09J,2.5+0.06J+(2.4-0.1J)t)').replace(/J/g,f('([[0...16]])')),'#fff3cf',3,.32);
D(f('R_{d}=2.4+7random(420,51)^{1.3}')); D(f('A_{d}=6.283random(420,52)'));
S.push({l:f('U(R_{d},A_{d})')+'\\left\\{\\sin\\left(A_{d}\\right)<0.1\\right\\}',c:'#ffe9c0',ps:1.8,o:.75,pts:true});
D(f('R_{e}=8.6+4.5random(170,53)')); D(f('A_{e}=6.283random(170,54)'));
P(f('U(R_{e},A_{e})'),'#d77bff',2.2,.6);
T('6. 수평선의 산맥');
const mt=(b,k,c)=>F(f(`polygon(join([[(-17,-3.7)]],[[(0.2i,-3.6+(${b})(0.12+(\\frac{0.2i-1}{14})^{2})(1+0.5sin(${k}*0.2i)+0.3sin(${k}*0.47i+1)+0.22abs(sin(${k}*1.1i)))) for i=[[-85...85]]]],[[(17,-3.7)]]))`),c);
mt(2.3,1.1,'#4a1b5c'); mt(1.5,1.9,'#2b1044'); mt(.8,2.9,'#120729');
T('7. 거울 바다');
F(f('polygon((-17,-3.6),(17,-3.6),(17,-10),(-17,-10))'),'#0a0520');
D(f('z=[[0...21]]'));
F(f('polygon((-17,-3.6),(17,-3.6),(17,-3.6-0.15z),(-17,-3.6-0.15z))'),'#8a2f78',.035);
D(f('Y_{w}=5.6random(520,61)^{1.5}')); D(f('X_{w}=(random(520,62)+random(520,63)+random(520,64)-1.5)(9+0.6Y_{w})'));
D(f('L_{w}=(0.12+0.22Y_{w})(0.4+random(520,65))')); D(f('K_{w}=\\frac{1}{1+0.06X_{w}^{2}}'));
D(f('C_{w}=rgb(110+145K_{w},45+165K_{w}^{1.6},140+20K_{w})'));
G(f('(1.4+X_{w}+L_{w}(2t-1),-3.65-Y_{w}+0.02sin(9t))'),'C_{w}',2,.6);
D(f('Y_{j}=5.4random(90,71)'));
G(f('(0.43+0.5(random(90,72)-0.5)(1+0.5Y_{j})+(0.15+0.12Y_{j})(2t-1),-3.65-Y_{j})'),'#d6f4ff',2.2,.75);
G(f('(-17+34t,-3.6)'),'#ffc88a',1.6,.8);
glow(.43,-3.6,1.5,'#bfeaff',.06,10);
T('8. 빨려 올라가는 암석');
D(f('g=[[1...34]]')); D(f('R_{g}=5.2+0.24g')); D(f('T_{g}=3.05+0.021g+0.35(random(34,81)-0.5)')); D(f('s=(0.05+0.2random(34,82)^{2})(0.4+0.03g)'));
D(f('X_{g}=2+R_{g}cos(T_{g})')); D(f('Y_{g}=2.7+0.72R_{g}sin(T_{g})'));
F(f('polygon((X_{g}-s,Y_{g}-0.2s),(X_{g}-0.2s,Y_{g}+1.1s),(X_{g}+0.9s,Y_{g}+0.5s),(X_{g}+0.6s,Y_{g}-0.9s),(X_{g}-0.4s,Y_{g}-1.2s))'),'#0d0620');
G(f('(X_{g}-0.2s+1.1st,Y_{g}+1.1s-0.6st)'),'#ffb27a',2,.95);
T('9. 절벽과 여행자');
F(f('polygon((-17,-10),(-17,-5.1),(-15.6,-5.3),(-14.4,-5),(-12.6,-5.25),(-11,-5.15),(-9.4,-5.3),(-8.1,-5.25),(-7.2,-5.4),(-7.45,-5.9),(-8.2,-6.3),(-8,-6.9),(-8.9,-7.5),(-8.7,-8.2),(-9.6,-10))'),'#05020f');
Q([[-9.4,-5.3],[-8.1,-5.25],[-7.2,-5.4],[-7.45,-5.9],[-8.2,-6.3],[-8,-6.9],[-8.9,-7.5],[-8.7,-8.2],[-9.6,-10]],'#ff9d73',1.6,.75);
B([[-8.45,-3.62],[-8.27,-3.75],[-8.28,-3.98],[-8.12,-4.25],[-8.1,-4.75],[-8.08,-5.27],[-8.5,-5.28],[-8.8,-5.2],[-9.35,-4.95],[-9.9,-5.02],[-9.3,-4.65],[-8.85,-4.3],[-8.66,-4],[-8.66,-3.75]],'#05020f');
Q([[-8.45,-3.62],[-8.27,-3.75],[-8.28,-3.98],[-8.12,-4.25],[-8.1,-4.75],[-8.08,-5.25]],'#ffd0a0',2);
Q([[-8.7,-4.05],[-9.05,-4],[-9.5,-4.2],[-10,-4.05],[-10.5,-4.25]],'#ff5c8a',3.5);

// ---- 출력 ----
let id=0,fid=null; const list=[];
for(const e of S){ id++;
 if(e.folder){fid='f'+id;list.push({type:'folder',id:fid,title:e.folder,collapsed:true});continue}
 const o={type:'expression',id:'e'+id,folderId:fid,latex:e.l};
 if(e.hidden)o.hidden=true; else {
  if(e.c[0]=='#')o.color=e.c;else o.colorLatex=e.c;
  if(e.poly){o.points=false;o.lines=true;o.lineWidth=String(e.w);o.lineOpacity=String(e.o)}
  else if(e.pts){o.points=true;o.lines=false;o.pointSize=String(e.ps);o.pointOpacity=String(e.o);o.dragMode='NONE'}
  else if(e.f!==undefined){o.fill=true;o.fillOpacity=String(e.f);o.lines=!!e.lines;o.lineWidth='1.5';o.lineOpacity='0.9'}
  else{o.lines=true;o.lineWidth=String(e.w);o.lineOpacity=String(e.o);if(e.dom)o.parametricDomain={min:String(e.dom[0]),max:String(e.dom[1])}}
 }
 list.push(o)}
const state={version:11,randomSeed:'event-horizon',graph:{viewport:{xmin:-16,xmax:16,ymin:-9,ymax:9},showGrid:false,showXAxis:false,showYAxis:false},expressions:{list}};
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
