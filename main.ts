f=require('fs');p='/input/'
q=f.readdirSync(p)[0];f.writeFileSync('/output/'+q.slice(0,-2)+'out',(''+f.readFileSync(p+q)).replace(/.*\n/,'').replace(/(\w)\1*/g,(m,c)=>m.length+c))