import{readdirSync as r,readFileSync as f,writeFileSync as w}from'fs'
let{I='/input',O='/output'}=process.env
for(let n of r(I)){let[a,...s]=(f(I+'/'+n)+'').trim().split(/\r?\n/);w(O+'/'+n.slice(0,-3)+'.out',s.slice(0,+a).map(x=>x.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n')+'\n')}
