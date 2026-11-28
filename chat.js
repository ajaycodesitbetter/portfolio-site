(function(){
const D=window.AJ,css=getComputedStyle(document.documentElement);
const st=document.createElement('style');st.textContent=`
#ck{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);width:min(480px,calc(100vw - 20px));z-index:20;font:15px/1.5 'Courier Prime',monospace}
#ck{filter:drop-shadow(0 6px 10px rgba(40,25,5,.35))}#ck .box{background:#f1e4b9 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.8' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 .4 0 0 0 0 .3 0 0 0 0 .1 0 0 0 .09 0'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E");color:var(--ink,#111);border:0;border-radius:0;font-family:'Special Elite','Courier Prime',monospace;padding:9px 0}
#ck .x{display:none;position:absolute;top:6px;right:8px;z-index:2;width:28px;height:28px;border:1px solid var(--ink,#111);background:var(--card,#fff);color:var(--ink,#111);font:18px/1 monospace;border-radius:2px;cursor:pointer;padding:0}#ck.open .x{display:block}#ck .log{display:none;padding:10px 46px 8px 18px!important;max-height:300px;overflow:auto}
#ck.open .log{display:block}
#ck .m{margin:0 0 10px;font-size:14px}#ck .u{text-align:right;color:var(--mute,#777)}
#ck .a{color:var(--ink,#111)}#ck a{color:var(--acc,var(--g,#f60))}#ck .a b{color:var(--acc,var(--g,#f60))}
#ck .sg{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
#ck .sg button{font:inherit;font-size:12px;border:1px solid var(--line,#ddd);background:none;color:var(--ink,#111);border-radius:2px;padding:4px 10px;cursor:pointer}
#ck .sg button:hover{border-color:var(--acc,var(--g,#f60))}
#ck form{display:flex;align-items:center;gap:10px;padding:8px 16px;border-top:1px solid transparent}
#ck.open form{border-top-color:var(--line,#ddd)}
#ck input{flex:1;background:none;border:0;outline:0;color:inherit;font:inherit;font-size:14px;min-width:0}
#ck kbd{font:11px 'Courier Prime',monospace;color:var(--mute,#777);border:1px solid #9a8650;border-radius:5px;padding:1px 7px;background:#f6ecc8}
#ck button.s{width:32px;height:30px;border-radius:5px;border:0;background:#3b3a1e;color:#f1e4b9;cursor:pointer;display:grid;place-items:center;padding:0}#ck button.s svg{width:14px;height:14px}#ck input::placeholder{color:#7a6a45;opacity:1}#ck input{caret-color:var(--acc)}
@media(max-width:640px){#ck kbd{display:none}}`;document.head.append(st);
const el=document.createElement('div');el.id='ck';el.innerHTML=`<div class=box><button type=button class=x id=cx aria-label="Close chat">\u00d7</button><div class=log id=cl aria-live=polite></div><form id=cf><input id=ci placeholder="Ask about my work, projects or experience..." aria-label="Ask about Ajay" maxlength=300><kbd>\u2318 K</kbd><button class=s aria-label=Send><svg viewBox="0 0 16 16" fill="currentColor"><path d="M1 1l14 7-14 7 2.500-7z"/></svg></button></form></div>`;document.body.append(el);
const bx=el.querySelector('.box');let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
function tear(){const w=bx.offsetWidth,h=bx.offsetHeight;sd=7;const pts=[];
for(let x=0;x<=w;x+=5)pts.push([x,2+rnd()*5]);
for(let y=0;y<=h-12;y+=7)pts.push([w-rnd()*3,6+y]);
for(let x=w;x>=0;x-=4)pts.push([x,h-2-rnd()*6]);
for(let y=h-12;y>=0;y-=7)pts.push([rnd()*3,6+y]);
bx.style.clipPath='polygon('+pts.map(p=>p[0].toFixed(1)+'px '+p[1].toFixed(1)+'px').join(',')+')'}
new ResizeObserver(tear).observe(bx);
const log=el.querySelector('#cl'),inp=el.querySelector('#ci');if(innerWidth<520)inp.placeholder='Ask about my work or projects...';
const add=(c,h)=>{const p=document.createElement('p');p.className='m '+c;p.innerHTML=h;log.append(p);el.classList.add('open');log.scrollTop=1e9;return p};
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function local(q){q=q.toLowerCase();const P=D.projects;
const hit=P.find(p=>q.includes(p.n.toLowerCase()));
if(hit)return `<b>${hit.n}</b>: ${hit.d} <a href="${hit.u}" target=_blank rel=noopener>Open</a>`;
if(/project|built|build|work/.test(q))return 'He has built '+P.map(p=>`<b>${p.n}</b>`).join(', ')+'. Ask about any one of them.';
if(/open ?source|pr|merge|meshery|github/.test(q))return D.oss.text;
if(/paper|research|maicm|publish/.test(q))return `${D.paper.t}. ${D.paper.v}`;
if(/youtube|video|content/.test(q))return 'He makes tech videos on YouTube, mostly about AI tools and how to set them up.';
if(/club|aitsc|founder|lead|gyaan/.test(q))return D.club;
if(/college|study|student|education|btech|b\.tech/.test(q))return D.about;
if(/where|live|city|gwalior/.test(q))return 'Gwalior, India.';
if(/contact|email|hire|intern|reach|message|hi\b|hello/.test(q))return 'Best way is email: <a href="mailto:hey@ajaymathuriya.com">hey@ajaymathuriya.com</a>. Or find him on <a href="https://www.linkedin.com/in/ajaymathuriya" target=_blank rel=noopener>LinkedIn</a>.';
if(/who|about|ajay/.test(q))return D.tag;
return 'I only know what is on this page. Try asking about his projects, open source, paper, or how to contact him.'}
async function ask(q){add('u',esc(q));const w=add('a','...');
let out=null;try{const r=await fetch('/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({q})});if(r.ok){const j=await r.json();if(j.a)out=esc(j.a)}}catch(e){}
w.innerHTML=out||local(q)}
el.querySelector('#cf').onsubmit=e=>{e.preventDefault();const q=inp.value.trim();if(q){inp.value='';ask(q)}};
const shut=()=>{el.classList.remove('open');inp.blur()};
el.querySelector('#cx').onclick=shut;
document.addEventListener('pointerdown',e=>{if(!el.contains(e.target))shut()},true);
inp.addEventListener('focus',()=>{if(log.children.length)el.classList.add('open');if(!log.children.length){add('a','Hi, I answer questions about Ajay. <div class=sg>'+['Projects','Open source','Contact'].map(s=>`<button type=button>${s}</button>`).join('')+'</div>');log.querySelectorAll('.sg button').forEach(b=>b.onclick=()=>ask(b.textContent))}});
addEventListener('keydown',e=>{if(((e.key==='k'&&(e.metaKey||e.ctrlKey))||(e.key==='/'&&document.activeElement.tagName!=='INPUT'))&&!(e.key==='/'&&document.activeElement.tagName==='TEXTAREA')){e.preventDefault();inp.focus()}if(e.key==='Escape')shut()});
})();
