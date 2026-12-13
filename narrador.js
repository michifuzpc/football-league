import lines from './frases.json'

// Un único canal: un gol puede cortar el relato de un pase o remate.
export function commentary(button){
 const voice=new Audio()
 const variants=new Set(['golAzul','golRojo','atajada','pase','largo','tiro'])
 const count={}
 let enabled=true,rank=0,last=-Infinity,lastPlay='',previousTime,finished,raining
 function stop(){
  voice.pause()
  rank=0
  last=-Infinity
  lastPlay=''
 }
 function say(event){
  if(!enabled||finished)return
  const priority=event.startsWith('gol')?5:
   ['empate','ganaAzul','ganaRojo'].includes(event)?6:
   ['atajada','fuera'].includes(event)?4:event==='tiro'?3:
   ['inicio','minuto','cierre','lluvia','sol'].includes(event)?2:1
  const now=performance.now()
  if(!voice.paused&&priority<=rank)return
  if(priority<3&&now-last<(priority===1?4200:1900))return
  if(priority<3&&lastPlay===event&&now-last<8500)return
  const n=count[event]??0
  count[event]=n+1
  const key=variants.has(event)&&n%2?event+'2':event
  last=now;rank=priority;lastPlay=event
  voice.src='public/audio/narrador/'+key+'.wav'
  voice.play().catch(err=>{
   if(err.name!=='AbortError')button.title='No se pudo reproducir la voz. Pulsa N para volver a activarla.'
  })
  button.dataset.frase=lines[key]
 }
 function start(duration){
  stop()
  previousTime=duration;finished=false;raining=false
  say('inicio')
 }
 function update(game,wet){
  if((game.wait&&game.time>0)||finished)return
  if(!game.time){
   const [a,b]=game.score
   say(a===b?'empate':a>b?'ganaAzul':'ganaRojo')
   finished=true
  }else if(previousTime>10&&game.time<=10)say('cierre')
  else if(previousTime>60&&game.time<=60)say('minuto')
  else if(wet!==raining)say(wet?'lluvia':'sol')
  raining=wet
  previousTime=game.time
 }
 function toggle(playing){
  enabled=!enabled
  button.setAttribute('aria-pressed',String(enabled))
  button.textContent=enabled?'Narrador · ON':'Narrador · OFF'
  button.title=enabled?'Silenciar narrador (N)':'Activar narrador (N)'
  if(!enabled)stop()
  else if(playing)say('sigue')
 }
 return {start,stop,say,update,toggle}
}
