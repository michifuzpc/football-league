import {goalVideo} from './gol.js'
import {penaltyShot} from './penales.mjs'
import {loadSquad,cinemaActor} from './jugadores.js'
import {repertoire} from './tacticas.mjs'
import {celebrate} from './celebracion.js'
import {stadiumAudio} from './hinchada.js'
import {cornerFlags} from "./banderines.js"
import {grass} from './cesped.js'
import {commentary} from './narrador.js'
import {goalFrame,goalNet} from './arco.js'
import {deformNet} from './red.mjs'
import {stadiumBowl} from './estadio.js'
import {createTifo} from './tifo.js'
import {createWeather} from './clima.js'
import './public/assets/sponsors/sponsors.js'
import sheet from './public/assets/sponsors/patrocinadores.jpeg'
import {match,matchClock,lengthZ,midfield,halfWidth} from './partido.mjs'
import {cameras} from './camaras.js'
import * as T from 'three'
const $=s=>document.querySelector(s)
const canvas=$('canvas'), menu=$('#menu'), back=$('#back'), play=$('#play')
const audio=new Audio('public/ambiente.m4a')
const renderer=new T.WebGLRenderer({canvas,antialias:true})
const scene=new T.Scene(), cam=new T.PerspectiveCamera(35,16/9,.04,160)
scene.background=new T.Color(0x99dafa)
scene.fog=new T.FogExp2(0xcceaff,.009)
scene.add(new T.HemisphereLight(0xfffaff,0x98aa96,1.85))
const sun=new T.DirectionalLight(0xffedcf,2.15)
sun.position.set(-6,10,4)
scene.add(sun)
const white=0xfffbee,blue=0x1244bc,yellow=0xffca08,black=0x151826
const {sin,cos,PI}=Math
const sat=x=>Math.max(0,Math.min(1,x))
const ease=x=>sat(x)**2*(3-2*sat(x))
const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(.5,16,12)
const materials=new Map()
function add(parent,obj,x=0,y=0,z=0){
 parent.add(obj);obj.position.set(x,y,z);return obj
}
function group(p,...xyz){return add(p,new T.Group(),...xyz)}
function shape(p,color,x,y,z,w,h,d,geo=cube){
 if(!materials.has(color)) materials.set(color,color.isMaterial?color:new T.MeshLambertMaterial({color}))
 const m=add(p,new T.Mesh(geo,materials.get(color)),x,y,z)
 m.scale.set(w,h,d);return m
}
const oval=(...args)=>shape(...args,sphere)
function decal(parent,text,x,y,z,w,h,bg,fg='white'){
 const el=document.createElement('canvas');el.width=512;el.height=128
 const ctx=el.getContext('2d')
 if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,512,128)}
 ctx.fillStyle=fg;ctx.font='900 102px Arial';ctx.textAlign='center'
 ctx.fillText(text,256,101,475)
 const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace
 return add(parent,new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true})),x,y,z)
}
// Una textura por marca, compartida por el partido y la cinemática.
const sponsors=window.createSponsors(sheet)
const brands=[...sponsors.placements.vallas,...sponsors.placements.estadisticas]
const boards=brands.map(brand=>{
 const el=document.createElement('canvas')
 el.width=960;el.height=240
 const ctx=el.getContext('2d')
 const map=new T.CanvasTexture(el)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
 function paint(loaded){
  const [name,,,w,h]=brand
  ctx.fillStyle='#101e37'
  ctx.fillRect(0,0,960,240)
  ctx.fillStyle='white'
  ctx.fillRect(4,5,952,230)
  if(!loaded||!w)sponsors.draw(ctx,[name],5,6,950,228)
  else if(w/h<1.5){
   sponsors.draw(ctx,brand,24,6,240,228)
   ctx.fillStyle='#101e37'
   ctx.textAlign='center';ctx.textBaseline='middle'
   ctx.font='900 107px Arial'
   ctx.fillText(name.toUpperCase(),602,123,640)
  }else sponsors.draw(ctx,brand,5,6,950,228)
  map.needsUpdate=true
 }
 paint(false)
 return {paint,material:new T.MeshBasicMaterial({map,fog:false})}
})
const tifo=createTifo(sponsors)
sponsors.ready.then(()=>{
 tifo.paint()
 boards.forEach(board=>board.paint(true))
 if(!menu.hidden)frame(0,true)
}).catch(error=>console.warn('Vallas con texto provisional',error))
function advertising(stand,side){
 const count=side%2?21:14
 const width=6/stand.scale.x
 const panel=new T.PlaneGeometry(width,1.5)
 for(let j=0;j<count;j++){
  const board=boards[(j+side*2)%boards.length]
  add(stand,new T.Mesh(panel,board.material),(j-(count-1)/2)*width,.75,-42)
 }
}
// Metros. El arco está en z=0 y el punto penal en z=11.
const turf=grass()
const matchKits=[[0x192541,0x141e34],[0xb0091b,0xe0dfe6]]
const cinemaKits=[[blue,white],[yellow,blue]]
const bowl=stadiumBowl()
bowl.position.z=midfield
scene.add(bowl)
const waveFlags=cornerFlags(scene,halfWidth,lengthZ)
function stadium(scene){
 const pitch=group(scene)
 for(let i=-4;i<midfield/5;i++)shape(pitch,turf[Math.abs(i%2)],0,-.06,i*5+2.5,100,.1,5)
 for(const [w,d] of [[40.32,16.5],[18.32,5.5],[halfWidth*2,midfield]]){
  shape(pitch,white,0,0,d,w,.01,.12)
  for(const side of [-1,1])shape(pitch,white,side*w/2,0,d/2,.12,.01,d)
 }
 shape(pitch,white,0,0,0,2*halfWidth,.01,.12)
 oval(pitch,white,0,0,11,.25,.02,.25)
 const arc=new T.TorusGeometry(9.15,.055,5,80,1.84)
 add(pitch,new T.Mesh(arc,materials.get(white)),0,.008,11).rotation.set(PI/2,0,.65)
 pitch.add(goalFrame())
 const mesh=goalNet()
 const geo=mesh.geometry
 pitch.add(mesh)
 {
  const far=pitch.clone()
  far.rotation.y=PI;far.position.z=lengthZ;scene.add(far)
  const other=far.children[pitch.children.indexOf(mesh)]
  other.geometry=geo.clone()
  const rest=geo.attributes.position.array.slice()
  scene.userData.nets=[mesh,other].map((net,side)=>{
   net.frustumCulled=false
   const attr=net.geometry.attributes.position
   let active=false
   return hit=>{
    if(!active&&!hit)return
    deformNet(rest,attr.array,hit,side?-1:1)
    attr.needsUpdate=true
    active=!!hit
   }
  })
  add(scene,new T.Mesh(new T.TorusGeometry(9.15,.063,6,96),materials.get(white)),0,.01,midfield).rotation.x=PI/2
  oval(scene,white,0,.01,midfield,.38,.02,.38)
 }
 for(let i=0;i<4;i++){
  const stand=group(scene,0,0,midfield)
  if(i%2===0)stand.position.z+=i===0?-20:20
  stand.rotation.y=i*PI/2
  advertising(stand,i)
  tifo.mount(stand,i)
 }
}
const shade=new T.MeshBasicMaterial({color:0x102330,transparent:true,opacity:.29})
const cinema=group(scene)
stadium(cinema)
let cast
async function prepareCast(){
 const [ten,portrait,keeper,...brazil]=await Promise.all([
  cinemaActor(9,'italy'),cinemaActor(2,'italy'),cinemaActor(11,'keeper'),
  ...Array.from({length:7},(_,i)=>cinemaActor(12+i,'brazil'))
 ])
 for(const actor of [ten,keeper,...brazil]){
  cinema.add(actor.root)
  oval(actor.root,shade,.15,.012,-.08,.86,.008,.49)
  if(actor===ten)actor.root.rotation.y=PI
 }
 // El dorsal 10 del partido es calvo. Conservar su camiseta y usar el pelo rizado del 03.
 ten.head.geometry.dispose()
 ten.head.geometry=portrait.head.geometry
 const tail=group(ten.head,0,.043,-.105)
 for(let i=0;i<8;i++){
  const w=.084-i*.006
  oval(tail,0x291912,.009*sin(i*2),-i*.031,-.025-.04*sin(i*.4),w,.067,w)
 }
 oval(tail,0x142d74,0,-.045,-.046,.087,.023,.089)
 decal(ten.torso,'BAGGIO',0,.409,-.124,.31,.07).rotation.y=PI
 cast={ten,keeper,brazil,tail}
}
const ball=group(scene)
oval(ball,white,0,0,0,.222,.222,.222)
for(const axis of ['x','y','z'])for(const s of [-1,1])oval(ball,black,0,0,0,.082,.082,.082).position[axis]=s*.083
const shadow=oval(scene,shade,0,.02,11,.24,.01,.2)
function shot(x,y,z,a,b,d,fov){
 cam.near=y>100?4:.15;cam.far=950
 cam.position.set(x,y,z);cam.lookAt(a,b,d);cam.fov=fov;cam.updateProjectionMatrix()
}
const selector=$('#camera')
cameras.forEach(([name],i)=>selector.add(new Option((i+1)+' · '+name,String(i+1))))
selector.onchange=()=>{if(!menu.hidden)frame(0,true)}
document.addEventListener('keydown',event=>{
 if(numbers.open||$("#publish").open)return
 if(event.target.closest('#menu select'))return
 if(event.altKey || event.ctrlKey || event.metaKey || event.repeat)return
 const next=event.key.toLowerCase()==='c'
 if(!next && !/^\d$/.test(event.key))return
 const index=next?(selector.selectedIndex+1)%selector.length:Number(event.key)
 if(index>=selector.length)return
 event.preventDefault()
 selector.selectedIndex=index
 selector.onchange()
})
function renderScene(){
 const density=scene.fog.density
 scene.fog.density*=selector.selectedIndex===8?.045:.61
 renderer.render(scene,cam)
 scene.fog.density=density
}
function frame(t,poster=false){
 if(poster)bowl.userData.setFanKits(cinemaKits)
 bowl.userData.animateFans(t,ease((t-9)/.8))
 tifo.wave(t)
 waveFlags(t)
 const kick=t-8.46
 let z=15.85,actorX=-1.22
 if(cast){
  const {ten,keeper,tail}=cast
  // El clip original tiene el balón en Z local 8 y contacta a los 1,70 s.
  const run=sat((t-6.46)/2)
  ten.sample(kick<0?.55*sat(t/6.46)+1.15*run:1.7+kick)
  const advance=ten.pelvis.position.z
  actorX=.01-ten.pelvis.position.x-1.77*(1-run)
  z=19-advance+1.49*(1-run)
  ten.pelvis.position.x=ten.pelvis.position.z=0
  ten.root.position.set(actorX,0,z)
  const bow=ease((t-10.25)/1.2)
  ten.head.rotation.x+=.06*sin(t*2)+.49*bow
  ten.torso.rotation.x+=.12*bow
  tail.rotation.x=.18*sin(t*12)*sin(PI*run)-.38*bow
  keeper.sample((kick+.32)*1.26)
  keeper.root.position.x=keeper.pelvis.position.x*.54
 }
 // Trayectoria balística hasta la grada, con cruce del arco a 3,4 m.
 const u=Math.max(0,kick)
 ball.position.set(-1.6*u,.115+8.92*u-4.905*u*u,11-21*u)
 ball.rotation.set(-24*u,0,0)
 shadow.position.set(ball.position.x,.02,ball.position.z)
 ball.visible=shadow.visible=u<1.59
 cast?.brazil.forEach((p,i)=>{
  const a=Math.max(0,t-11)
  p.sample(Math.max(0,t-9.75-i*.054))
  p.root.position.set((i-3)*1.68,0,43-i%3*1.6+a*(1.85+i%3*.18))
  for(const side of [-1,1]){
   const stride=side*sin(a*10+i)*ease(a*3)
   p.root.getObjectByName('Muslo'+side).rotation.x+=.66*stride
   p.root.getObjectByName('Pierna'+side).rotation.x+=.82*Math.max(0,-stride)
  }
 })
 const selected=cameras[selector.selectedIndex-1]
 if(selected)shot(...selected[1]({x:actorX,z,time:t}))
 else if(poster)shot(-4.3,1.71,19.9,-1.15,1.04,12,31)
 else if(t<.61)shot(24,13,20,0,.5,7,29)
 else if(t<4.83)shot(-1.96,1.61,13.06,-1.22,1.39,15.85,24+3*sin(t*.8))
 else if(t<10.05){
  const pan=ease((t-7.32)/2.19)
  shot(24-6*pan,13-4*pan,20-9*pan,0,.61+pan,7.75-7.75*pan,30-11*pan)
 }else if(t<11.6)shot(.57,1.77,12.38,actorX,1.49,z,26)
 else shot(-1.1,1.49,51+(t-11.6)*.9,0,1.23,43+(t-11)*1.85,49)
 renderScene()
}
let raf
function home(){
 if(pen){
  clips.hide()
  pen=null;cast.keeper.root.scale.x=1;$('#penalty').hidden=true;target.visible=false
  cast.brazil.forEach(p=>p.root.visible=true)
  cinema.userData.nets[0](null)
 }
 stopGame()
 cancelAnimationFrame(raf)
 audio.pause()
 menu.hidden=false;back.hidden=true
 frame(0,true)
 play.focus()
}
async function loadCast(){
 play.disabled=true;$("#pens").disabled=true
 play.textContent='Cargando…'
 try{
  await prepareCast()
  if(!menu.hidden)frame(0,true)
  play.textContent='Cinemática'
 }catch(error){
  console.error(error)
  play.textContent='Reintentar cinemática'
 }finally{play.disabled=false;$('#pens').disabled=false}
}
play.onclick=()=>{
 if($('#start').disabled)return
 if(!cast)return loadCast()
 menu.hidden=true;back.hidden=false;back.focus()
 audio.currentTime=0
 audio.play().catch(()=>{})
 const start=performance.now()
 function tick(now){
  const t=(now-start)/1000
  if(t>=13)return home()
  frame(t)
  raf=requestAnimationFrame(tick)
 }
 tick(start)
}
back.onclick=home
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.hidden&&!numbers.open&&!$('#publish').open)home()})
frame(0,true)
loadCast()

// Partido independiente del reloj de la cinemática.
const field=group(scene), hud=$('#hud'), keys=new Set()
field.visible=false
const fansAudio=stadiumAudio($("#fans"))
const narrator=commentary($('#narrator'))
$('#narrator').onclick=()=>narrator.toggle(game&&!paused&&game.time>0)
const weather=createWeather(scene,sun,shade,$('#weather'))
$('#weather').onclick=()=>{
 if(game?.time>0&&!paused)weather.toggle()
}
let game, squad, marker, paused, previous, accumulator
async function setupField(){
 const start=$('#start')
 start.disabled=true;$("#pens").disabled=true
 try{
  squad=await loadSquad(n=>{start.textContent='Cargando '+n+' / 22'})
 }finally{
  start.disabled=false;$("#pens").disabled=!cast
  start.textContent='▶　Jugar'
 }
 stadium(field)
 for(const model of squad){
  field.add(model.root)
  oval(model.root,shade,.17,.005,-.1,.86,.008,.49)
 }
 marker=add(field,new T.Mesh(new T.ConeGeometry(.29,.45,5),new T.MeshBasicMaterial({color:0xbcfa52})))
 marker.rotation.z=PI
}
function stopGame(){
 fansAudio.pause()
 narrator.stop()
 weather.reset()
 game=null;keys.clear();hud.hidden=true;field.visible=false;cinema.visible=true
 ball.scale.setScalar(1);shadow.scale.set(.24,.01,.2)
}
function view(){
 const {x,z}=game.ball
 if(selector.selectedIndex===8){shot(...cameras[7][1]());return Math.atan2(cam.position.x,cam.position.z-midfield)}
 if(selector.selectedIndex===9){
  const end=z<midfield?0:lengthZ
  const sign=end?1:-1
  const close=Math.abs(z-end)<16
  shot(-sign*9,1.68,end+sign*4.25,close?-sign*1.65:x,1.29,close?end+sign*.7:z,close?34:45)
  return Math.atan2(cam.position.x-x,cam.position.z-z)
 }
 if(game.goal&&selector.selectedIndex===0){
  const {sign,line}=game.goal
  shot(-sign*3.6,3.05,line+sign*7.6,0,1.1,line+sign,43)
  return 0
 }
 const a=game.time*.16
 const offsets=[[0,18,22],[17,15,9],[0,32,.1],[0,5,9],[0,4,-10],[-21,9,0],[3,1.7,8],[16*sin(a),11,16*cos(a)]]
 const [dx,h,dz]=offsets[selector.selectedIndex]
 const cx=Math.max(-41,Math.min(41,x+dx)),cz=Math.max(-5,Math.min(lengthZ+6,z+dz))
 shot(cx,h,cz,x,.55,z,selector.selectedIndex===2?51:55)
 return Math.atan2(cx-x,cz-z)
}
function drawMatch(dt){
 const {players,active,score,time,wait,charge}=game
 field.userData.nets.forEach((update,i)=>update(game.goal?.side===i?game.goal.impact:null))
 tifo.wave(game.duration-time)
 waveFlags(game.duration-time)
 $('#weather').disabled=paused||!time
 for(let i=0;i<players.length;i++){
  const p=players[i],m=squad[i]
  m.animate(p,game,dt)
 }
 marker.visible=!wait
 marker.position.set(active.x,2.36,active.z)
 const b=game.ball
 ball.position.set(b.x,b.y,b.z);shadow.position.set(b.x,.02,b.z)
 ball.rotation.set(b.roll,b.yaw,b.turn)
 $('#clock').textContent=matchClock(game)
 $('#goals').textContent=score[0]+' – '+score[1]
 const restart=game.setPiece
 const label=restart?({banda:'Saque de banda',arco:'Saque de arco',esquina:'Tiro de esquina'}[restart.type]+(restart.team?' · Rojo (CPU)':' · Azul · J corto / L largo')):''
 const message=!time?'Final · '+(score[0]===score[1]?'Empate':score[0]>score[1]?'Ganaste':'Ganó la CPU')+' · R para repetir':paused?'Pausa · P para continuar':wait?'¡GOL! · PJG SYSTEM':restart?label:time>game.duration-3?'Azul · Sigue el indicador verde':''
 $('#banner').style.top=(wait||restart)&&!paused&&time?'73%':time>game.duration-3&&!paused?'72%':'42%'
 $('#banner').hidden=!message;$('#banner').textContent=message
 $('#power').hidden=!charge;$('#power').value=charge
 if(game.goal&&wait<=1.65)celebrate(game,squad,shot)
 else view()
 for(const m of squad)m.detail(cam)
 renderScene()
}
const measure=new URLSearchParams(location.search).has('rendimiento')
let frames=0,sample=0
function loop(now){
 if(measure&&!paused){
  frames++
  if(now-sample>=2000){
   if(sample)console.info(squad.length+' jugadores · '+Math.round(frames*1000/(now-sample))+' FPS')
   sample=now;frames=0
  }
 }
 const realDelta=Math.max(0,(now-previous)/1000)
 const delta=Math.min(.2,realDelta)
 previous=now
 if(!paused&&game.time>0){
  const angle=view()
  const axis=(a,b)=>Number(keys.has(a)||keys.has(b))
  const x=axis('d','arrowright')-axis('a','arrowleft')
  const z=axis('s','arrowdown')-axis('w','arrowup')
  const input={x:x*cos(angle)+z*sin(angle),z:z*cos(angle)-x*sin(angle),sprint:keys.has('shift'),power:keys.has('k')}
  weather.update(delta)
  const slowMotion=game.wait>0
  accumulator+=delta*(slowMotion?.5:1)
  // El festejo no consume tiempo de juego.
  if(!slowMotion)game.time=Math.max(0,game.time-realDelta)
  while(accumulator>=1/60){game.step(1/60,input,0);accumulator-=1/60}
  narrator.update(game,weather.raining)
  bowl.userData.animateFans(game.duration-game.time,fansAudio.update(delta))
  if(!game.time)fansAudio.pause()
 }
 drawMatch(paused||!game.time?0:delta)
 raf=requestAnimationFrame(loop)
}
const difficulty=$('#difficulty')
difficulty.onchange=()=>{$('#strategy').textContent=repertoire[difficulty.value]}
difficulty.onchange()
$('#start').onclick=async()=>{
 cancelAnimationFrame(raf)
 if(!squad){
  const alert=$('#menu [role=alert]')
  alert.textContent=''
  try{await setupField()}catch(error){
   console.error(error)
   alert.textContent='No se pudo cargar la plantilla. Pulsa Jugar para reintentar.'
   return
  }
 }
 bowl.userData.setFanKits(matchKits)
 weather.reset()
 game=match(event=>{narrator.say(event);fansAudio.react(event)},Number($("#duration").value),$("#difficulty").value);paused=false;keys.clear()
 fansAudio.start()
 narrator.start(game.duration)
 menu.hidden=true;hud.hidden=false;back.hidden=false;back.focus()
 cinema.visible=false;field.visible=true
 ball.visible=shadow.visible=true
 ball.scale.setScalar(1.4);shadow.scale.set(.336,.01,.28)
 previous=performance.now();accumulator=0
 loop(previous)
}
document.addEventListener('keydown',e=>{
 if(!game||e.altKey||e.metaKey||e.ctrlKey)return
 const k=e.key.toLowerCase()
 if(k==='e'&&!e.repeat){e.preventDefault();toggleNumbers();return}
 if(numbers.open||$("#publish").open)return
 if(k.startsWith('arrow')||k===' ')e.preventDefault()
 if(e.repeat)return
 if(k==='h'){$('#fans').click();return}
 if(k==='n'){$('#narrator').click();return}
 if(k==='p'){paused=!paused;if(paused){narrator.stop();fansAudio.pause()}else if(game.time)fansAudio.start();keys.clear();return}
 if(k==='r'&&!game.time){$('#start').click();return}
 if(paused)return
 if(k==='t'){$('#weather').click();return}
 keys.add(k);game.action(k)
})
document.addEventListener('keyup',e=>{
 const k=e.key.toLowerCase()
 if(game&&!paused&&keys.has(k)&&k==='k')game.action('shoot',Number(keys.has('x'))-Number(keys.has('z')))
 keys.delete(k)
})
window.addEventListener('blur',()=>{keys.clear();if(game){paused=true;narrator.stop();fansAudio.pause()}})

// Las estadísticas congelan el reloj y restauran la pausa anterior al cierre.
const numbers=$('#numbers')
let resumeMatch=false
function toggleNumbers(){
 if(numbers.open){numbers.close();return}
 if(!game)return
 resumeMatch=!paused&&game.time>0
 paused=true;keys.clear();fansAudio.pause();narrator.stop()
 const [a,b]=game.stats,total=a.possession+b.possession
 const share=total?Math.round(100*a.possession/total):null
 const rows=[
  ['Goles',...game.score],
  ['Posesión',share===null?'—':share+'%',share===null?'—':(100-share)+'%'],
  ['Pases intentados',a.passes,b.passes],
  ['Remates',a.shots,b.shots],
  ['Atajadas',a.saves,b.saves],
  ['Tiros de esquina',a.corners,b.corners]
 ]
 $('#statsClock').textContent=matchClock(game)
 $('#numbers tbody').innerHTML=rows.map(([label,left,right])=>'<tr><td>'+left+'</td><td>'+label+'</td><td>'+right+'</td></tr>').join('')
 numbers.showModal()
}
$('#stats').onclick=$('#closeStats').onclick=toggleNumbers
numbers.onclose=()=>{
 if(resumeMatch&&game&&document.hasFocus()){
  paused=false;previous=performance.now();fansAudio.start()
 }
 back.focus()
}

const clips=goalVideo(canvas,sponsors,fansAudio)
let pen=null
const target=add(cinema,new T.Mesh(new T.RingGeometry(.19,.24,40),new T.MeshBasicMaterial({color:0xc3ff42,depthTest:false,side:T.DoubleSide})))
target.visible=false;target.renderOrder=100
const shootPen=$('#shootPen')
function resetPen(){
 clips.hide()
 $('#penalty').classList.remove('live')
 $('#clipStatus').textContent='' 
 Object.assign(pen,{x:0,y:1.15,power:0,charging:false,elapsed:0,flight:null,reported:false,finished:false})
 $('#penPower').hidden=false
 $('#penInfo').textContent='Flechas o WASD para apuntar · Mantén K o el botón y suelta'
 $('#penSponsor').textContent='Pragmatic + Holistec'
 shootPen.textContent='Mantén para tirar';shootPen.disabled=false
 keys.clear()
}
$('#pens').onclick=()=>{
 if(!cast)return loadCast()
 if($('#start').disabled)return
 cancelAnimationFrame(raf)
 menu.hidden=true;back.hidden=false;$('#penalty').hidden=false
 cast.brazil.forEach(p=>p.root.visible=false)
 pen={count:0,goals:0,time:0}
 resetPen();back.focus();fansAudio.start()
 previous=performance.now()
 penaltyFrame(previous)
}
function beginPen(){
 if(!pen)return
 if(pen.finished){
  if(pen.count===5){pen.count=0;pen.goals=0}
  resetPen();return
 }
 if(!pen.flight)pen.charging=true
}
function releasePen(){
 if(!pen?.charging)return
 pen.charging=false
 pen.elapsed=-2.6
 clips.start()
 $('#penalty').classList.add('live')
 pen.direction=Math.floor(Math.random()*3)-1
 pen.flight=penaltyShot(pen.x,pen.y,pen.power,pen.direction)
 shootPen.disabled=true;shootPen.textContent='En juego'
 $('#penInfo').textContent='Lanzamiento en curso'
}
shootPen.onpointerdown=e=>{shootPen.setPointerCapture(e.pointerId);beginPen()}
shootPen.onpointerup=releasePen
shootPen.onpointercancel=()=>{if(pen)pen.charging=false}
document.addEventListener('keydown',e=>{
 if(!pen||$("#publish").open||e.ctrlKey||e.metaKey||e.altKey)return
 const k=e.key.toLowerCase()
 if(k.startsWith('arrow')||k===' '||k==='enter')e.preventDefault()
 if(e.repeat)return
 if(k==='k'||k===' '||k==='enter')beginPen()
 else if(k==='t')weather.toggle()
 else if(k==='h')$('#fans').click()
 else keys.add(k)
})
document.addEventListener('keyup',e=>{
 if(pen&&['k',' ','enter'].includes(e.key.toLowerCase()))releasePen()
})
window.addEventListener('blur',()=>{if(pen)pen.charging=false})
function penaltyFrame(now){
 const dt=Math.min(.1,(now-previous)/1000)
 previous=now
 const {ten,keeper}=cast
 pen.time+=dt
 const f=pen.flight
 if(!f){
  const key=(a,b)=>Number(keys.has(a)||keys.has(b))
  pen.x=T.MathUtils.clamp(pen.x+dt*3.5*(key('d','arrowright')-key('a','arrowleft')),-4,4)
  pen.y=T.MathUtils.clamp(pen.y+dt*2*(key('w','arrowup')-key('s','arrowdown')),.19,2.7)
  if(pen.charging)pen.power=Math.min(1,pen.power+dt*.82)
 }else pen.elapsed+=dt
 const t=Math.max(0,pen.elapsed)
 ten.sample(Math.min(4.1,t))
 ten.root.position.set(.01,0,19)
 keeper.sample(pen.direction&&t>1.43?Math.min(1.9,(t-1.43)*1.35):0)
 keeper.root.scale.x=f&&pen.direction?pen.direction:1
 keeper.root.position.x=(pen.direction||0)*keeper.pelvis.position.x*.54
 if(f&&t>1.7){
  if(t-dt<=1.7)fansAudio.react('tiro')
  for(let left=Math.min(dt,t-1.7);left>0;left-=1/120)f.step(Math.min(left,1/120))
  if(f.result&&!pen.reported){
   pen.reported=true;pen.resultAt=t;pen.count++
   if(f.goal){pen.goals++;fansAudio.react('golAzul')}
   else if(f.result==='Atajado')fansAudio.react('atajada')
   $('#penSponsor').textContent=f.goal?'¡GOL! · PJG SYSTEM':f.result
   $('#penInfo').textContent='Benchips · '+f.kmh+' km/h · '+Math.round(pen.power*100)+' % · '+(f.zone||f.result)
   $('#penPower').hidden=true
  }
  if(pen.reported&&t>pen.resultAt+2.65&&!pen.finished){
   clips.stop(!!f.goal)
   pen.finished=true
   shootPen.disabled=false
   shootPen.textContent=pen.count===5?'Nueva serie · Enter':'Siguiente penal · Enter'
  }
 }
 $('#penPower progress').value=pen.power
 $('#penScore').textContent='Penales '+pen.count+'/5 · Goles '+pen.goals
 target.visible=!f;target.position.set(pen.x,pen.y,.05)
 const b=f?.b??{x:0,y:.15,z:11}
 ball.visible=shadow.visible=true
 ball.scale.setScalar(1.35)
 ball.position.set(b.x,b.y,b.z);shadow.position.set(b.x,.02,b.z)
 ball.rotation.x=(b.z-11)*5
 cinema.userData.nets[0](f?.goal?.impact)
 weather.update(dt)
 bowl.userData.animateFans(pen.time,fansAudio.update(dt))
 tifo.wave(pen.time);waveFlags(pen.time)
 const selected=cameras[selector.selectedIndex-1]
 if(pen.elapsed<0)shot(0,13,18+pen.elapsed*2,0,18,-33,34)
 else if(selected)shot(...selected[1]({x:.01-ten.pelvis.position.x,z:19-ten.pelvis.position.z,time:pen.time}))
 else shot(-2.6,3.1,21.5,0,.7,5,33)
 renderScene()
 if(f)clips.draw(pen,now)
 raf=requestAnimationFrame(penaltyFrame)
}
