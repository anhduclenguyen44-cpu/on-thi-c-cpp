// Biên dịch và chạy mọi khối mã, câu quiz và mô phỏng; so kết quả thật với kết quả ghi trong bài.
const fs=require('fs'),cp=require('child_process'),os=require('os'),path=require('path');
const S=path.join(__dirname,'../');const LS=require(S+'parse.js');for(const f of['b1','b2','b3','b4'])require(S+f+'.js');
if(process.argv[2]){const[a,b]=process.argv[2].split('/').map(Number);LS.forEach((l,i)=>l.skip=i%b!==a);}
const d=fs.mkdtempSync(os.tmpdir()+'/v');const H={c:'#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n',p:'#include <bits/stdc++.h>\nusing namespace std;\n'};
cp.execSync("printf '#include <bits/stdc++.h>' > "+d+"/pre.h && g++ -std=c++17 -w "+d+"/pre.h");H.p='#include "pre.h"\nusing namespace std;\n';let n=0,bad=0;const norm=s=>s.replace(/\s+/g,' ').trim();
const sh=(c,a,o)=>new Promise(r=>{const p=cp.execFile(c,a,{timeout:30000,...o},(e,out,err)=>r({status:e?(e.code||1):0,stdout:out,stderr:err}));p.stdin&&p.stdin.end()});
async function run(code,flag,chk){const c=flag.includes('c')&&!flag.includes('e');let src;
 if(/\bmain\s*\(/.test(code))src=code;else if(flag.includes('t'))src=code+'\nint main(){}';
 else{const inc=code.split('\n').filter(l=>/^#/.test(l)).join('\n');src=inc+'\nint main(){\n'+code.split('\n').filter(l=>!/^#/.test(l)).join('\n')+'\n'+(chk||'')+'\nreturn 0;}';}
 const f=d+'/a'+(++n)+(c?'.c':'.cpp');fs.writeFileSync(f,H[c?'c':'p']+src);
 const r=await sh(c?'gcc':'g++',[c?'-std=gnu11':'-std=c++17','-w',f,'-o',f+'.x','-lm'],{});
 if(r.status)return{err:r.stderr.split('\n').filter(l=>/error/.test(l))[0]};
 if(flag.includes('x'))return{out:null};
 const e=await sh(f+'.x',[],{cwd:d,timeout:5000});return{out:e.stdout};}
const fail=(w,...m)=>{bad++;console.log('✗',w,...m)};let nq=0,nr=0,nt=0;
(async()=>{const jobs=[];
for(const l of LS){if(l.skip)continue;for(const k in l.secs)for(const b of l.secs[k])jobs.push(async()=>{
  if(b.t==='code'){if(b.flag.includes('x')&&b.out===undefined)return;const r=await run(b.code,b.flag);if(r.err)fail(l.id,b.code.slice(0,50),r.err);else if(b.out!==undefined&&norm(r.out)!==norm(b.out))fail(l.id,'khối mã',b.code.slice(0,60),'\n  thật:',r.out,'\n  ghi:',b.out);}
  if(b.t==='trace'){nt++;const r=await run(b.code,b.flag);const o=b.steps.map(s=>s.out).join('');if(r.err)fail(l.id,b.title,r.err);else if(norm(r.out).replace(/ /g,'')!==norm(o).replace(/ /g,''))fail(l.id,b.title,'thật:',r.out,'ghi:',o);
   for(const s of b.steps)if(!(s.ln>=1&&s.ln<=b.code.split('\n').length)||!s.note)fail(l.id,b.title,'bước hỏng',s);}});
 for(const q of l.quiz)jobs.push(async()=>{nq++;if(q.a.length!==4||new Set(q.a.map(norm)).size!==4||!q.why)fail(q.id,'cấu trúc',q.q);
  if(!q.code||q.flag.includes('x'))return;nr++;const r=await run(q.code,q.flag,q.chk);
  if(q.flag.includes('e')){if(!r.err)fail(q.id,'phải lỗi biên dịch nhưng chạy ra',r.out);else console.log('  lỗi đúng dự kiến',q.id,r.err.replace(/.*error/,'error').slice(0,110));}
  else if(r.err)fail(q.id,r.err);else if(norm(r.out)!==norm(q.a[0]))fail(q.id,q.q,'thật:',JSON.stringify(r.out),'ghi:',q.a[0]);});}
await Promise.all(Array.from({length:os.cpus().length},async()=>{while(jobs.length)await jobs.shift()();}));
console.log({bai:LS.length,quiz:nq,quizChayMa:nr,trace:nt,loi:bad});
})();
