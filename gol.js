const $=s=>document.querySelector(s)
const text='¡Gol Benchips! ⚽ Así se vive un penal en Football League. #ReadySetGo'
const formats=['video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus','video/webm']
export function goalVideo(source,sponsors,audio){
 const screen=$('#transmission'),ctx=screen.getContext('2d',{alpha:false})
 const dialog=$('#publish'),video=$('#preview'),download=$('#downloadGoal'),status=$('#shareStatus')
 const open=$('#openGoal'),share=$('#shareGoal')
 let recording,file,url,lastFrame=0
 $('#caption').value=text
 open.onclick=()=>{
  if(!file)return
  status.textContent=''
  dialog.showModal()
  video.currentTime=0
  video.play().catch(()=>{})
 }
 $('#closeGoal').onclick=()=>dialog.close()
 dialog.onclose=()=>video.pause()
 $('#copyGoal').onclick=async()=>{
  try{await navigator.clipboard.writeText(text);status.textContent='Texto copiado'}
  catch{$('#caption').select();status.textContent='Copia el texto seleccionado.'}
 }
 share.onclick=async()=>{
  video.pause()
  const payload={files:[file],text,title:'¡Gol Benchips!'}
  try{
   if(!navigator.canShare?.(payload)){
    status.textContent='Este navegador no permite compartir archivos directamente. Descarga el video y copia el texto para publicarlo en tu red social.'
    return
   }
   await navigator.share(payload)
   status.textContent='Video enviado al menú de compartir. Confirma la publicación en la red elegida.'
  }catch(e){status.textContent=e.name==='AbortError'?'Se canceló el envío.':'Descarga el video y copia el texto para compartirlo manualmente.'}
 }
 function stop(keep=false){
  const r=recording
  if(!r)return
  recording=null;r.keep=keep
  if(r.rec.state!=='inactive')r.rec.stop()
 }
 function start(){
  stop()
  $('#clipStatus').textContent=''
  screen.hidden=false
  lastFrame=0
  let stream
  try{
   const mimeType=formats.find(f=>MediaRecorder.isTypeSupported(f))
   stream=screen.captureStream(30)
   const track=audio.recordTrack()
   if(track)stream.addTrack(track)
   const rec=new MediaRecorder(stream,{...(mimeType?{mimeType}:{}),videoBitsPerSecond:4500000})
   const r={rec,keep:false},chunks=[]
   rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   rec.onerror=()=>{$('#clipStatus').textContent='Error al grabar el penal.'}
   rec.onstop=()=>{
    stream.getTracks().forEach(t=>t.stop())
    if(!r.keep)return
    if(!chunks.length){$('#clipStatus').textContent='No se pudo guardar el gol.';return}
    const type=(rec.mimeType||chunks[0].type).split(';')[0]
    file=new File(chunks,['Gol-Benchips.'+(type==='video/mp4'?'mp4':'webm')],{type})
    if(url)URL.revokeObjectURL(url)
    url=URL.createObjectURL(file)
    video.src=download.href=url;download.download=file.name
    open.hidden=false
    $('#clipStatus').textContent='Gol grabado'
   }
   rec.start()
   recording=r
  }catch{
   stream?.getTracks().forEach(t=>t.stop())
   $('#clipStatus').textContent='Grabación no disponible en este navegador.'
  }
 }
 function panel(x,y,w,h,color='#061a32f5'){
  ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,14);ctx.fill()
 }
 function label(str,x,y,size,color='white'){
  ctx.font='bold '+size+'px Arial';ctx.fillStyle=color;ctx.textAlign='center';ctx.fillText(str,x,y)
 }
 function logo(item,x,y,w,h){
  try{sponsors.draw(ctx,item,x,y,w,h)}
  catch{label(item[0],x+w/2,y+h*.6,22,'#061a32')}
 }
 function draw(pen,now){
  if(now-lastFrame<30)return
  lastFrame=now
  ctx.drawImage(source,0,0,1280,720)
  const f=pen.flight,lime='#bcfa52'
  if(pen.elapsed<0){
   panel(305,503,670,173)
   label('PRAGMATIC Y HOLISTEC PRESENTAN EL PENAL',640,544,22,lime)
   panel(333,561,614,96,'white')
   logo(sponsors.placements.anuncio[0],378,571,310,76)
   logo(sponsors.placements.anuncio[1],715,564,168,90)
   return
  }
  if(!f.goal){
   panel(401,22,478,74)
   label('PENALES   '+pen.count+' / 5     ·     GOLES   '+pen.goals,640,67,25,lime)
  }
  if(!f.result)return
  if(f.goal){
   panel(401,22,478,106)
   label('¡GOL!    '+pen.goals+' / '+pen.count,517,85,30,lime)
   logo(sponsors.placements.gol[0],633,39,228,72)
  }
  panel(232,488,816,180)
  label(f.goal?'¡Gol Benchips!':'Benchips'+' · '+f.result,640,532,32,lime)
  const cols=[['VELOCIDAD',f.kmh+' km/h'],['POTENCIA',Math.round(pen.power*100)+' %'],['ZONA',f.zone||'Atajado']]
  cols.forEach(([name,value],i)=>{
   const x=[360,595,864][i]
   label(name,x,579,18,'#a9c6df')
   label(value,x,622,i===2?25:30)
  })
 }
 function hide(){stop();screen.hidden=true}
 return {start,stop,draw,hide}
}
