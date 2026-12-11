f=require('fs')
x=process.env.MAKEFUN_INPUT_DIR||'/input'
y=process.env.MAKEFUN_OUTPUT_DIR||'/output'
d=f.readdirSync(x)+''
f.writeFileSync(y+'/'+d.replace('in','out'),f.readFileSync(x+'/'+d,'utf8').replace(/\d+\n|(.)\1*/g,(a,b)=>a.length+b||''))