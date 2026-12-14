f=require('fs');[i]=f.globSync('/in*/*');f.writeFileSync('/output'+i.slice(6,-2)+'out',(f.readFileSync(i)+'').replace(/.*\n/,'').replace(/(\w)\1*/g,m=>m.length+m[0]))
