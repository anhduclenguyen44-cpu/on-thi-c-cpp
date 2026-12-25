const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const S=path.join(__dirname,'..');const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css'};
const srv=http.createServer((q,r)=>{const f=S+(q.url==='/'?'/index.html':q.url.split('?')[0]);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':T[path.extname(f)]});r.end(fs.readFileSync(f));}).listen(0);
(async()=>{const u='http://localhost:'+srv.address().port+'/';const b=await chromium.launch();const errs=[];
const O=process.argv[2];fs.mkdirSync(O,{recursive:true});
const ids=(()=>{const L=require(S+'/parse.js');for(const f of['b1','b2','b3','b4'])require(S+'/'+f+'.js');return L.map(l=>l.id)})();
const mk=async(w,h,s)=>{const c=await b.newContext({viewport:{width:w,height:h},colorScheme:s});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/ERR_|Failed to load/.test(m.text())&&errs.push(m.text()));return p;};
await Promise.all([360,720,1280].map(async w=>{const p=await mk(w,900,'light');await p.goto(u,{waitUntil:'domcontentloaded'});
 for(const id of['','so-tay','bay-thi','cau-sai','thi-thu',...ids]){await p.evaluate(h=>location.hash=h||'bai-hoc',id);await p.waitForTimeout(60);
  const o=await p.evaluate(()=>{const W=innerWidth;return[document.documentElement.scrollWidth-W,[...document.querySelectorAll('main *')].filter(e=>!e.closest('.scroll,pre,.src,.jump,svg')&&e.getBoundingClientRect().right>W+1).slice(0,3).map(e=>e.className+':'+e.textContent.slice(0,30))]});
  if(o[0]>0||o[1].length)errs.push(w+' '+id+' tràn '+JSON.stringify(o));
  // bấm hết mọi trace, kiểm tra mọi mũi tên có đích
  const m=await p.evaluate(()=>{let bad=[];for(const v of document.querySelectorAll('.viz'))for(let i=0;i<20;i++){const P=v.querySelectorAll('.ptr').length,A=v.querySelectorAll('.mem>svg>path').length;if(v.querySelector('.mem')&&P!==A)bad.push(v.querySelector('h4').textContent+' '+i+' '+P+'/'+A);const n=v.querySelector('[data-a="1"]');if(!n||n.disabled)break;n.click();}return bad});
  if(m.length&&w===1280)errs.push(id+' mũi tên '+m);}
}));
const d=await mk(1280,900,'light');await d.goto(u);await d.waitForTimeout(700);await d.screenshot({path:O+'/home.png',fullPage:true});
await d.goto(u+'#ham');await d.waitForTimeout(400);await d.screenshot({path:O+'/ham.png',fullPage:true});
await d.goto(u+'#thi-thu');await d.click('.btn.main');const n=await d.locator('.q').count();for(let i=0;i<n;i++)await d.locator('.q').nth(i).locator('button[data-k="'+(i%4?0:1)+'"]').click();await d.reload();const kept=await d.locator('.pick').count();await d.click('.bar button');console.log('thi thử',n,'giữ',kept,await d.locator('.score').textContent());await d.screenshot({path:O+'/exam.png'});
await d.goto(u+'#cau-sai');await d.waitForTimeout(200);console.log('câu sai',await d.locator('.q').count());await d.locator('.q').first().locator('button[data-k="2"]').click();await d.screenshot({path:O+'/sai.png'});
const n2=await mk(1280,900,'dark');await n2.goto(u);await n2.waitForTimeout(400);await n2.screenshot({path:O+'/homed.png'});
await d.goto(u+'#bay-thi');await d.waitForTimeout(200);await d.screenshot({path:O+'/bay.png'});
await d.goto(u+'#bai-hoc');await d.waitForTimeout(300);await d.screenshot({path:O+'/home2.png',fullPage:true});
const k=await mk(390,844,'dark');await k.goto(u+'#da-hinh');await k.waitForTimeout(600);await k.screenshot({path:O+'/dark.png',fullPage:true});
console.log(errs.length?errs:'không lỗi');await b.close();srv.close();})();
