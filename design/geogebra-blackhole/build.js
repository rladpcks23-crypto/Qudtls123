// GeoGebra 그래픽 계산기용 블랙홀: 한 줄 = 입력 한 번 (도형 명령 없이 곡선·부등식만 사용)
const fs=require('fs'),{chromium}=require('playwright');const L=[],names=[],T='/tmp/claude-0/s/516288843163/scratchpad/';
const add=(n,def,col,layer,{w,fill}={})=>{names.push(n);L.push(n+(fill!==undefined?': ':'=')+def,`SetColor(${n},${[1,3,5].map(i=>(parseInt(col.slice(i,i+2),16)/255).toFixed(2)).join(',')})`);if(fill!==undefined)L.push(`SetFilling(${n},${fill})`);L.push(`SetLineThickness(${n},${fill!==undefined?0:w})`);L.push(`SetLayer(${n},${layer})`,`ShowLabel(${n},false)`)};
const fr=(a,m)=>`(${a}-${m}*floor((${a})/${m}))`;
add('sky','y>-50','#0B0628',0,{fill:1});
const R=`(3+${fr('k*7.31',14)})`;
add('star',`Sequence(Curve(2+${R}*cos(k*2.4+t),2.7+${R}*sin(k*2.4+t),t,0,0.06+${fr('k*0.37',.25)}),k,1,110)`,'#8E8FD8',1,{w:2});
[7,5.5,4,3].forEach((r,i)=>add('glow'+(i+1),`(x-2)^2+(y-2.7)^2<=${r*r}`,'#7A35FF',1,{fill:.13,w:1}));
add('jet','(x-2-0.36*(y-2.7))*(x-2-0.14*(y-2.7))<=0','#7FD8FF',2,{fill:.35});
add('beam','Curve(2+0.25*t,2.7+t,t,-6.3,9)','#FFFFFF',2,{w:6});
const cols=['#FFF0B8','#FFD27A','#FFAA5E','#F47F6B','#D95C8C','#B044A8','#8234B4','#4F22A0'];
const ring=(i,h)=>{const r=`(${(2.35+i*.9).toFixed(2)}+0.09*k)`;return `Sequence(Curve(2+${r}*(0.97*cos(t)+0.065*sin(t)),2.7+${r}*(-0.242*cos(t)+0.262*sin(t)),t,${h?'pi,2*pi':'0,pi'}),k,0,9)`};
cols.forEach((c,i)=>add('back'+(i+1),ring(i,0),c,3,{w:5}));
add('halo','Sequence(Curve(2+(1.98+0.07*k)*cos(t),2.7+(1.98+0.07*k)*sin(t),t,0,2*pi),k,1,9)','#FF7F96',4,{w:3});
add('hole','(x-2)^2+(y-2.7)^2<=3.8','#000000',5,{fill:1});
add('edge','Curve(2+1.96*cos(t),2.7+1.96*sin(t),t,0,2*pi)','#FFF6DE',5,{w:7});
cols.forEach((c,i)=>add('front'+(i+1),ring(i,1),c,6,{w:5}));
const mt=(h,k)=>`y<=-3.6+${h}*(0.12+((x-1)/14)^2)*(1+0.5*sin(${k}*x)+0.3*sin(${2.35*k}*x+1))`;
add('hillA',mt(2.2,1.1),'#4A1B5C',7,{fill:1});add('hillB',mt(1.2,1.9),'#1C0B38',7,{fill:1});
add('sea','y<=-3.6','#160A33',7,{fill:1});
const wave=(n,x,s,len)=>`Sequence(Curve(${x}+${s}*(${fr('k*0.618',1)}-0.5)+(${len}+0.012*k)*t,-3.7-5.6*(k/${n})^1.4+0.03*sin(9*t),t,-1,1),k,1,${n})`;
add('waveA',wave(90,1.4,26,.25),'#8A3F9C',8,{w:3});add('waveB',wave(70,1.4,10,.3),'#F0A878',8,{w:3});add('waveC',wave(45,.43,1.2,.2),'#D6F4FF',8,{w:4});
add('shore','Curve(t,-3.6,t,-40,40)','#FFC88A',8,{w:3});
add('cliff','y<=-5.25+0.12*sin(2*x)-exp(6*(x+7.4))','#05020F',9,{fill:1});
add('cloak','Sequence(Curve(-8.1-t*(0.35+0.75*(0.05*k)^2),-3.9-0.05*k,t,0,1),k,0,28)','#05020F',9,{w:9});
add('head','(x+8.33)^2+(y+3.8)^2<=0.06','#05020F',9,{fill:1});
add('rim','Curve(-8.1,t,t,-5.3,-4)','#FFD0A0',9,{w:4});
add('scarf','Curve(-8.4-1.9*t,-4.05+0.1*sin(9*t),t,0,1)','#FF5C8A',9,{w:8});
L.push('ShowAxes(false)','ShowGrid(false)','ZoomIn(-16,-9,16,9)');
fs.writeFileSync('formulas.txt',L.join('\n')+'\n');
const open=async b=>{const p=await b.newPage({viewport:{width:1600,height:900}});await p.goto('https://www.geogebra.org/graphing?lang=ko',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.ggbApplet&&ggbApplet.evalCommand);await p.waitForTimeout(2500);return p};
(async()=>{const b=await chromium.launch();await Promise.all([(async()=>{const p=await open(b);
 const r=await p.evaluate(async([L,names])=>{ggbApplet.setErrorDialogsActive(false);const e=[];for(const l of L){for(let i=0;i<15;i++){try{ggbApplet.evalCommand(l);break}catch(x){if(i==14)e.push(l);await new Promise(r=>setTimeout(r,500))}}}
 return {e,missing:names.filter(n=>!ggbApplet.exists(n)),undef:names.filter(n=>ggbApplet.exists(n)&&!ggbApplet.isDefined(n)),lay:names.map(n=>ggbApplet.getLayer(n)).join('')}},[L,names]);
 console.log(L.length,names.length,r);await p.evaluate(()=>ggbApplet.setCoordSystem(-16,16,-9,9));await p.waitForTimeout(2000);
 const g=await p.evaluate(()=>ggbApplet.getBase64());fs.writeFileSync('blackhole.ggb',Buffer.from(g,'base64'));
 const q=await open(b);await q.evaluate(g=>ggbApplet.setBase64(g),g);await q.waitForTimeout(4000);
 console.log('ggb reopened',await q.evaluate(()=>ggbApplet.getAllObjectNames().length));await q.screenshot({path:T+'g.png'});
 fs.writeFileSync('preview.png',Buffer.from(await q.evaluate(()=>ggbApplet.getPNGBase64(1.5,false,72)),'base64'))})(),
(async()=>{const p=await open(b);await p.mouse.click(250,88);await p.waitForTimeout(800);
 const defs=L.filter(l=>/^\w+(=|: )/.test(l)),tests=[...defs,...L.slice(1,6)];
 for(const l of tests){await p.evaluate(t=>{const d=new DataTransfer();d.setData('text/plain',t);document.activeElement.dispatchEvent(new ClipboardEvent('paste',{clipboardData:d,bubbles:true,cancelable:true}))},l);await p.waitForTimeout(120);await p.keyboard.press('Enter');await p.waitForTimeout(500)}
 const h=await p.evaluate(()=>ggbApplet.getAllObjectNames());console.log('pasted',h.length,'missing',names.filter(n=>!h.includes(n)),await p.evaluate(()=>ggbApplet.exists('sky')&&ggbApplet.getColor('sky')));await p.screenshot({path:T+'t.png'})})()]);await b.close()})();
