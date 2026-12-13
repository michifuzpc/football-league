export function stadiumAudio(button){
 const bed=new Audio('public/audio/tribuna.wav')
 const shout=new Audio('public/audio/grito.wav')
 bed.loop=true
 bed.volume=.23
 let enabled=true,live=false,energy=0
 function play(sound){
  sound.play().catch(error=>{
   if(error.name!=='AbortError')button.title='Audio no disponible. Pulsa H para reintentar.'
  })
 }
 function pause(){
  live=false
  bed.pause();shout.pause()
  energy=0
 }
 let context,mix
 function recordTrack(){
  try{
   if(!context){
    context=new AudioContext()
    mix=context.createMediaStreamDestination()
    for(const sound of [bed,shout]){
     const node=context.createMediaElementSource(sound)
     node.connect(context.destination);node.connect(mix)
    }
   }
   context.resume()
   return mix.stream.getAudioTracks()[0].clone()
  }catch{return null}
 }
 function start(){
  context?.resume()
  live=true
  if(enabled)play(bed)
 }
 function react(event){
  if(!live)return
  const goal=event.startsWith('gol')
  const intensity=goal?1:event==='atajada'?.62:event==='tiro'?.35:0
  if(!intensity||intensity<=energy)return
  energy=intensity
  if(!enabled)return
  shout.volume=.62*intensity
  shout.playbackRate=goal?1:.95
  if(goal||shout.paused){shout.currentTime=0;play(shout)}
 }
 button.onclick=()=>{
  enabled=!enabled
  button.setAttribute('aria-pressed',String(enabled))
  button.textContent=enabled?'Afición · ON':'Afición · OFF'
  button.title=enabled?'Silenciar afición (H)':'Activar afición (H)'
  if(!enabled){bed.pause();shout.pause()}
  else if(live)start()
 }
 return {pause,start,react,recordTrack,update(dt){
  energy=Math.max(0,energy-dt*.37)
  return energy
 }}
}
