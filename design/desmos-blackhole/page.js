// formulas.txt + colors.md + console.js → index.html (수식별 복사 페이지)
const fs=require('fs'),{chromium}=require('playwright');
const F=fs.readFileSync('formulas.txt','utf8').trim().split('\n');
const M=fs.readFileSync('colors.md','utf8').split('\n').filter(l=>/^\| \d/.test(l)).map(l=>l.split('|').slice(1,-1).map(x=>x.trim()));
const data=F.map((l,i)=>({l,g:M[i][1].replace(/^\d+\. /,''),k:M[i][2],c:M[i][3],o:M[i][4],w:M[i][5]}));
const js=x=>JSON.stringify(x).replace(/</g,'\\u003c');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:675}});
await p.setContent(`<body style="margin:0"><img style="width:1200px;display:block" src="data:image/png;base64,${fs.readFileSync('preview.png','base64')}">`);
const img=(await p.screenshot({type:'jpeg',quality:82})).toString('base64');
fs.writeFileSync('index.html',`<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>블랙홀 함수 복사</title>
<meta name="claude:search" content="Desmos 그래픽 계산기용 블랙홀 그림의 함수 84개를 하나씩 복사하는 페이지. 묶음별로 수식, 색, 불투명도, 굵기가 있고 복사한 항목이 표시된다. 어두운 보라색 밤하늘 디자인의 수식 목록, 복사 도구.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gothic+A1:wght@400;600;800&display=swap">
<style>
*{box-sizing:border-box;min-width:0}
body{margin:0;background:#120729;color:#f4ecff;color-scheme:dark;font:16px/1.55 'Gothic A1',sans-serif;overflow-x:clip}
img{display:block;width:100%;max-height:56vh;object-fit:cover}
main{max-width:900px;margin:auto;padding:28px 16px 64px}
h1{font-size:clamp(32px,6vw,46px);line-height:1.1;margin:0 0 12px}h2{font-size:22px;margin:40px 0 4px}p{margin:0 0 16px;max-width:60ch}
button{min-height:44px;border:0;border-radius:8px;padding:0 16px;font:600 16px 'Gothic A1',sans-serif;background:#4a1b5c;color:#fff;cursor:pointer}
button:focus-visible{outline:3px solid #fff;outline-offset:2px}
.all{display:flex;flex-wrap:wrap;gap:8px}.all button,.f>button{background:#ffc88a;color:#120729}
.f{display:grid;grid-template-columns:minmax(0,1fr) 88px;gap:8px 12px;align-items:center;padding:14px 0;border-bottom:1px solid #4a1b5c}
.f.done>button{background:#4a1b5c;color:#fff}.f>button{padding:0}
code{display:block;font:14px/1.5 ui-monospace,monospace;max-height:4.5em;overflow:auto;overflow-wrap:anywhere}
.m{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:4px 14px;font-size:14px;color:#d3bfe8}
.m button{font-size:14px;padding:0 12px}.m i{display:inline-block;width:14px;height:14px;border-radius:50%;border:1px solid #fff;margin-right:8px;vertical-align:-2px}
#s{position:sticky;top:0;background:#120729;padding:10px 0;font-weight:600;z-index:1}
textarea{width:100%;height:120px;font-size:16px}
</style></head><body><img alt="보라색 원반을 두른 블랙홀과 바다, 절벽 위의 여행자" src="data:image/jpeg;base64,${img}">
<main><h1>블랙홀 함수 84개</h1><p>복사를 누르고 Desmos의 빈 수식 칸에 붙여넣으세요. 앞 수식을 뒤에서 쓰니 위에서부터 순서대로 넣어야 합니다.</p>
<div class="all"><button id="all">84개 한 번에 복사</button><button id="con">PC 콘솔용 코드 복사 (색 포함)</button></div>
<div id="s" role="status">복사한 함수 0 / 84</div><div id="x"></div><div id="list"></div></main>
<script>{
const D=${js(data)},C=${js(fs.readFileSync('console.js','utf8'))},$=i=>document.getElementById(i),done=new Set();
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
let g='',h='';D.forEach((d,i)=>{if(d.g!==g){g=d.g;h+='<h2>'+g+'</h2>'}
const m=d.k==='정의'?'<span>보조 수식 (화면에 안 그려짐)</span>':'<span>'+d.k+'</span><button data-c="'+i+'">'+(d.c[0]==='#'?'<i style="background:'+d.c+'"></i>':'')+'색 '+d.c+' 복사</button><span>불투명도 '+d.o+'</span>'+(d.w?'<span>'+(d.k==='점'?'크기 ':'굵기 ')+d.w+'</span>':'');
h+='<div class="f"><code tabindex="0">'+esc(d.l)+'</code><button data-i="'+i+'" aria-label="'+(i+1)+'번 함수 복사">복사</button><div class="m"><span>'+(i+1)+'번</span>'+m+'</div></div>'});
$('list').innerHTML=h;
async function copy(t){try{await navigator.clipboard.writeText(t);$('x').textContent='';return true}catch(e){}
const a=document.createElement('textarea');a.value=t;a.readOnly=true;a.setAttribute('aria-label','복사할 내용');$('x').replaceChildren(a);a.focus();a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}
if(ok)$('x').textContent='';else{$('s').textContent='자동 복사가 막혔어요. 아래 칸을 길게 눌러 복사하세요.';a.scrollIntoView({block:'center'})}return ok}
$('all').onclick=async()=>{if(await copy(D.map(d=>d.l).join('\\n')))$('s').textContent='84개를 모두 복사했습니다'};
$('con').onclick=async()=>{if(await copy(C))$('s').textContent='콘솔용 코드를 복사했습니다'};
$('list').onclick=async e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.c){const c=D[b.dataset.c].c;if(await copy(c))$('s').textContent=c+' 복사됨';return}
const i=+b.dataset.i;if(await copy(D[i].l)){done.add(i);b.textContent='복사됨';b.parentNode.classList.add('done');$('s').textContent=(i+1)+'번 복사됨 · '+done.size+' / 84'}};
}</script></body></html>`);
const c=await b.newContext({viewport:{width:390,height:844},permissions:['clipboard-read','clipboard-write']});const q=await c.newPage();const er=[];q.on('pageerror',e=>er.push(e.message));
await c.route('http://localhost/',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html','utf8')}));await q.goto('http://localhost/');
let bad=0;for(let i=0;i<84;i++){await q.evaluate(i=>document.querySelector('[data-i="'+i+'"]').click(),i);await q.waitForTimeout(15);if(await q.evaluate(()=>navigator.clipboard.readText())!==F[i])bad++}
await q.click('#all');const all=await q.evaluate(()=>navigator.clipboard.readText())===F.join('\n');
console.log({bad,all,er,wide:await q.evaluate(()=>document.documentElement.scrollWidth)});
await q.screenshot({path:'/tmp/claude-0/s/516288843163/scratchpad/page.png'});await b.close()})();
