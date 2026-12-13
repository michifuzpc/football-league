import {execFileSync} from 'node:child_process'
import {readFileSync,mkdirSync} from 'node:fs'
const folder='public/audio/narrador'
mkdirSync(folder,{recursive:true})
for(const [id,line] of Object.entries(JSON.parse(readFileSync('frases.json')))){
 if(!/^[a-zA-Z0-9]+$/.test(id))throw Error(id)
 const file=folder+'/'+id+'.wav'
 execFileSync('say',['-v','Eddy (Español (México))','-r',id.startsWith('gol')?'175':'200','-o',file,'--data-format=LEI16@22050',line])
 if(readFileSync(file).length<5000)throw Error(file)
}
