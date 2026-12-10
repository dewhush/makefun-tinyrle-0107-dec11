r=require('fs'),p=r.readdirSync(d='/input/')[0],
r.writeFileSync('/output/'+p.slice(0,-2)+'out',(''+r.readFileSync(d+p)).replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))