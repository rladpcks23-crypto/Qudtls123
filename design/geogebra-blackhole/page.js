// formulas.txt → index.html (GeoGebra용 수식별 복사 페이지)
const fs=require('fs'),{chromium}=require('playwright');
const L=fs.readFileSync('formulas.txt','utf8').trim().split('\n'),D=[],end=[];
for(const l of L){if(/^\w+(=|: )/.test(l))D.push({l,s:[]});else if(/^(ShowAxes|ShowGrid|ZoomIn)/.test(l))end.push(l);else D.at(-1).s.push(l)}
D.push({l:end[0],s:end.slice(1),e:1});
const N={sky:'하늘',star:'별 궤적',glow:'빛 번짐',jet:'빛기둥',beam:'빛기둥 중심',back:'원반 뒤쪽',halo:'분홍 고리',hole:'블랙홀',edge:'빛나는 테두리',front:'원반 앞쪽',hillA:'먼 산',hillB:'가까운 산',sea:'바다',wave:'물결',shore:'수평선',cliff:'절벽',cloak:'여행자 망토',head:'여행자 머리',rim:'여행자 역광',scarf:'목도리'};
const W={SetColor:'색',SetFilling:'채우기',SetLineThickness:'굵기',SetLayer:'순서',ShowLabel:'이름표 끄기',ShowGrid:'격자 끄기',ZoomIn:'화면 맞추기'};
for(const d of D){const n=d.l.match(/^\w+/)[0];d.n=d.e?'마무리: 축 끄기':(N[n]||N[n.replace(/[\dA-C]$/,'')]+' '+n.slice(-1));d.s=d.s.map(x=>[W[x.match(/^\w+/)[0]],x])}
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:675}});
await p.setContent(`<body style="margin:0"><img style="width:1200px;height:675px;object-fit:cover;display:block" src="data:image/png;base64,${fs.readFileSync('preview.png','base64')}">`);
const img=(await p.screenshot({type:'jpeg',quality:82})).toString('base64');
let h=fs.readFileSync('../desmos-blackhole/index.html','utf8');
const css=h.match(/<style>[\s\S]*?<\/style>/)[0];
fs.writeFileSync('index.html',`<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>블랙홀 함수 복사</title>
<meta name="claude:search" content="GeoGebra 그래픽 계산기용 블랙홀 그림의 함수 39개를 하나씩 복사하는 페이지. 함수마다 색, 채우기, 굵기, 순서 명령을 따로 복사할 수 있고 복사한 항목이 표시된다. 어두운 보라색 밤하늘 디자인의 수식 목록, 복사 도구.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gothic+A1:wght@400;600;800&display=swap">
${css}</head><body><img alt="보라색 원반을 두른 블랙홀과 바다, 절벽 위의 여행자" src="data:image/jpeg;base64,${img}">
<main><h1>블랙홀 함수 39개</h1><p>GeoGebra 그래픽 계산기용입니다. 한 번에 한 줄씩 입력 칸에 붙여넣고 Enter를 누르세요. 함수를 먼저 넣은 뒤, 그 아래 색과 채우기 버튼의 명령도 같은 칸에 한 줄씩 넣으면 그림과 똑같아집니다.</p>
<div id="s" role="status">복사한 함수 0 / 39</div><div id="x"></div><div id="list"></div></main>
<script>{
const D=${JSON.stringify(D).replace(/</g,'\\u003c')},$=i=>document.getElementById(i),done=new Set();
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
$('list').innerHTML=D.map((d,i)=>'<div class="f"><code tabindex="0">'+esc(d.l)+'</code><button data-i="'+i+'" aria-label="'+d.n+' 복사">복사</button><div class="m"><span>'+(d.e?'':(i+1)+'번 ')+d.n+'</span>'+d.s.map((s,j)=>'<button data-i="'+i+'" data-j="'+j+'">'+s[0]+'</button>').join('')+'</div></div>').join('');
async function copy(t){try{await navigator.clipboard.writeText(t);$('x').textContent='';return true}catch(e){}
const a=document.createElement('textarea');a.value=t;a.readOnly=true;a.setAttribute('aria-label','복사할 내용');$('x').replaceChildren(a);a.focus();a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}
if(ok)$('x').textContent='';else{$('s').textContent='자동 복사가 막혔어요. 아래 칸을 길게 눌러 복사하세요.';a.scrollIntoView({block:'center'})}return ok}
$('list').onclick=async e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,d=D[i],j=b.dataset.j;
if(!await copy(j?d.s[j][1]:d.l))return;
if(j){b.style.background='#7a4a8c';$('s').textContent=d.n+' '+d.s[j][0]+' 복사됨';return}
b.textContent='복사됨';b.parentNode.classList.add('done');if(!d.e)done.add(i);$('s').textContent=d.n+' 복사됨 · '+done.size+' / 39'};
}</script></body></html>`);
const c=await b.newContext({viewport:{width:390,height:844},permissions:['clipboard-read','clipboard-write']}),q=await c.newPage();
await c.route('http://localhost/',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html','utf8')}));await q.goto('http://localhost/');
const got=await q.evaluate(async()=>{const o=[];for(const b of document.querySelectorAll('#list button')){b.click();await new Promise(r=>setTimeout(r,15));o.push(await navigator.clipboard.readText())}return o});
console.log('buttons',got.length,'lines',L.length,'match',JSON.stringify(got)===JSON.stringify(L),await q.evaluate(()=>document.documentElement.scrollWidth));
await q.screenshot({path:'/tmp/claude-0/s/516288843163/scratchpad/page.png'});await b.close()})();
