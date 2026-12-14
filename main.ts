f=require('fs');[i]=f.globSync('/in*/*');f.writeFileSync(i.replace(/in/g,'out'),(f.readFileSync(i)+'').replace(/^.*\n|(\w)\1*/g,(m,c)=>c?m.length+c:''))
