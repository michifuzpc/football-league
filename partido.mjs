import {tactics} from './tacticas.mjs'
import {fly,dribble,radius} from './balon.mjs'
import {goalFlight,advanceGoal} from './red.mjs'
export const lengthZ=110,halfWidth=37.5,midfield=lengthZ/2
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const slots=[[0,2],[-21,19],[-7,16],[7,16],[21,19],[-14,32],[0,29],[14,32],[-20,46],[20,46],[0,52]]
const dir=p=>p.team?1:-1
export function matchClock({time,duration}){
 const seconds=Math.floor(5400*(1-time/duration)+1e-7)
 const two=n=>String(n).padStart(2,'0')
 return two(Math.floor(seconds/60))+':'+two(seconds%60)
}
const levels={
 easy:   {press:5.4,run:5,keeper:3.6,power:.48,aim:4.6,passAfter:4.6},
 normal: {press:7,run:6.1,keeper:5,power:.68,aim:3.1,passAfter:3.5},
 hard:   {press:8.5,run:7.4,keeper:6.5,power:.84,aim:2.95,passAfter:2.4}
}
export function match(report=()=>{},duration=90,difficulty='normal'){
 const cpu=Object.hasOwn(levels,difficulty)?levels[difficulty]:levels.normal
 const players=Array.from({length:22},(_,i)=>({team:+(i>=11),slot:i%11}))
 const plan=tactics(difficulty,players)
 const ball={x:0,z:midfield,y:.15}
 const state={players,ball,score:[0,0],duration,time:duration,wait:0,charge:0}
 const nearest=(team,target,except)=>players.filter(p=>p.team===team&&p.slot&&p!==except)
  .sort((a,b)=>dist(a,target)-dist(b,target))[0]
 const stats=state.stats=Array.from({length:2},()=>({possession:0,passes:0,shots:0,saves:0,corners:0}))
 let shotTeam=null
 function motion(p,name,duration){
  p.motion=name;p.motionTime=duration
 }
 function own(p){
  if(shotTeam!==null&&!p.slot&&p.team!==shotTeam)motion(p,'Atajada',1.25)
  plan.receive(p)
  if(shotTeam!==null&&!p.slot&&p.team!==shotTeam){stats[p.team].saves++;report('atajada')}
  else if(state.owner&&state.owner.team!==p.team)report(p.team?'rojo':'azul')
  shotTeam=null
  state.last=p;state.owner=p; state.hold=0;state.charge=0
  if(!p.team)state.active=p
  else state.active=nearest(0,p)
  // Amortiguar la recepción sin cambiar de golpe el punto de contacto.
  ball.vx*=.17;ball.vz*=.17;ball.vy=Math.min(0,ball.vy*.14)
  ball.spin=0;ball.nextTouch=0
 }
 function reset(team){
  plan.reset()
  state.goal=null
  for(const p of players){
   const [x,z]=slots[p.slot]
   Object.assign(p,{x,z:p.team?z:lengthZ-z,dx:0,dz:dir(p),stride:0,kick:0,speed:0,motionTime:0})
  }
  state.active=players[10]
  const first=players[team*11+10]
  players[(1-team)*11+10].z=midfield+dir(first)*9.5
  first.z=midfield-dir(first)*.57
  state.owner=null;shotTeam=null
  Object.assign(ball,{x:0,y:radius,z:midfield,vx:0,vy:0,vz:0,spin:0,wx:0,wz:0,roll:0,turn:0,yaw:0})
  own(first)
 }
 reset(0)
 function kick(p,x,z,speed,height,spin=0){
  motion(p,shotTeam!==null?'Tiro':p.slot?'Pase':'Despeje en carrera',.56)
  const d=Math.hypot(x-ball.x,z-ball.z)||1
  p.dx=(x-ball.x)/d;p.dz=(z-ball.z)/d;p.kick=.28
  Object.assign(ball,{vx:p.dx*speed,vz:p.dz*speed,vy:height,spin,wx:p.dz*speed*2,wz:-p.dx*speed*2})
  state.owner=null;state.last=p;state.charge=0
 }
 function pass(p,long=false,preferred=null){
  const value=q=>{
   const d=dist(q,p)||1
   return ((q.x-p.x)*p.dx+(q.z-p.z)*p.dz)/d-Math.abs(d-(long?27:13))*.034
  }
  const target=preferred??players.filter(q=>q!==p&&q.team===p.team&&q.slot).sort((a,b)=>value(b)-value(a))[0]
  if(!p.team)plan.observePass(p,target)
  stats[p.team].passes++
  report(long?'largo':'pase')
  shotTeam=null
  const range=dist(target,ball)
  const speed=long?clamp(15+range*.36,20,31):clamp(11+range*.52,12,22)
  kick(p,target.x,target.z,speed,long?clamp(range*5.15/speed,3.2,8):0)
  if(!p.team)state.active=target
 }
 function shoot(p,curve=0){
  stats[p.team].shots++
  report('tiro')
  shotTeam=p.team
  const aim=p.team?Math.sin(state.time*4)*cpu.aim:clamp(p.dx*4-p.x*.12,-3.15,3.15)
  if(!p.team)plan.observeShot(aim)
  const power=p.team?cpu.power:state.charge
  const adjusted=p.team&&curve?curve*.091*dist(ball,{x:0,z:lengthZ}):aim
  kick(p,adjusted,p.team?lengthZ:0,20+power*14,1.8+power*3.5,curve*37)
 }
 function prepare(type,team,x,z){
  plan.reset()
  const end=z<midfield?0:lengthZ
  const inward=end===0?1:-1,side=x<0?-1:1
  const band=type==='banda',corner=type==='esquina'
  const bx=side*(band?halfWidth:corner?halfWidth-.45:4.7)
  const bz=band?clamp(z,0,lengthZ):end+inward*(corner?.45:5.5)
  const taker=type==='arco'?players[team*11]:nearest(team,{x:bx,z:bz})
  state.owner=null;state.charge=0;shotTeam=null
  Object.assign(ball,{x:bx,z:bz,y:band?1.93:radius,vx:0,vy:0,vz:0,spin:0,wx:0,wz:0})
  for(const q of players){
   q.motionTime=q.stride=q.kick=q.speed=0
   if(q.team===team)continue
   if(type==='arco'&&Math.abs(q.x)<20.2&&Math.abs(q.z-end)<16.6)q.z=end+inward*17
   if(dist(q,ball)<(band?2:9.15))q.x=bx-side*(band?2.5:9.5)
  }
  const dx=band||corner?-side:0,dz=band?0:inward
  Object.assign(taker,{x:bx-.47*dx,z:bz-.47*dz,dx,dz})
  const short=nearest(team,ball,taker)
  short.x=side*(band?29:corner?26:12)
  short.z=band?clamp(bz+dir(taker)*4,3,lengthZ-3):end+inward*(corner?6:19)
  const destination=band?{x:side*20,z:clamp(bz+dir(taker)*13,6,lengthZ-6)}:
   {x:side*(corner?2:8),z:end+inward*(corner?10:41)}
  const long=players.filter(q=>q.team===team&&q.slot&&q!==short&&q!==taker)
   .sort((a,b)=>dist(a,destination)-dist(b,destination))[0]
  Object.assign(long,destination)
  state.active=team?nearest(0,ball):taker
  if(corner)stats[team].corners++
  state.setPiece={type,team,taker,short,long,elapsed:0}
 }
 function resume(deep){
  const {type,taker,short,long}=state.setPiece
  const target=deep?long:short
  const band=type==='banda'
  const range=dist(target,ball)
  const speed=band?(deep?15:10):deep?28:17
  const lift=band?(deep?5.8:3.2):deep?range*5.35/speed:0
  state.setPiece=null
  report(deep?'largo':'pase')
  kick(taker,target.x,target.z,speed,lift)
  if(!taker.team)state.active=target
 }
 function checkExit(prev){
  // El balón debe cruzar por completo. Interpolar evita confundir las dos
  // líneas si un tiro diagonal rebasa ambas durante el mismo paso.
  const tx=Math.abs(ball.x)>halfWidth+radius?
   (Math.sign(ball.x)*(halfWidth+radius)-prev.x)/(ball.x-prev.x):Infinity
  const side=+(ball.z>midfield)
  const tz=ball.z< -radius||ball.z>lengthZ+radius?
   ((side?lengthZ+radius:-radius)-prev.z)/(ball.z-prev.z):Infinity
  if(tx===Infinity&&tz===Infinity)return false
  const team=1-state.last.team
  if(tx+1e-9<tz){
   prepare('banda',team,ball.x,prev.z+tx*(ball.z-prev.z))
  }else{
   const x=prev.x+tz*(ball.x-prev.x),y=prev.y+tz*(ball.y-prev.y)
   if(Math.abs(x)+radius<=3.66&&y+radius<=2.44){
    report(side?'golRojo':'golAzul')
    state.owner=null
    state.goal=goalFlight(ball,side,side?lengthZ:0)
    // En un autogol festeja el atacante más cercano.
    state.goal.hero=state.last.team===side?state.last:nearest(side,ball)
    state.goal.style=(state.goal.hero.slot+state.score[side])%4
    state.score[side]++;state.restart=1-side;state.wait=2
   }else{
    if(shotTeam!==null)report('fuera')
    prepare(team===side?'esquina':'arco',team,x,ball.z)
   }
  }
  return true
 }
 state.action=(key,curve=0)=>{
  if(state.wait||state.time<=0)return
  if(state.setPiece){
   if(!state.setPiece.team&&(key==='j'||key==='l'))resume(key==='l')
   return
  }
  const p=state.active
  if(key===' '&&(state.owner===p||(!state.owner&&dist(p,ball)<1.32&&ball.vy<=0&&ball.y<1.2))){
   shotTeam=null
   const drift=p.speed*.82
   kick(p,ball.x+p.dx,ball.z+p.dz,drift,4.6)
   motion(p,"Levantada con empeine",.49)
   ball.wx=-p.dz*13;ball.wz=p.dx*13
   return
  }
  if(state.owner===p){
   if(key==='j'||key==='l')pass(p,key==='l')
   if(key==='shoot')shoot(p,curve)
  }else if(!state.owner||state.owner.team){
   if(key==='q')state.active=nearest(0,ball,p)
   if(key==='j'&&dist(p,ball)<2.25&&ball.y<1.6)own(p)
  }
 }
 state.step=(dt,input,clockStep=dt)=>{
  if(state.time<=0)return
  state.time=Math.max(0,state.time-clockStep)
  if(state.time<1e-8)state.time=0
  if(state.wait>0){
   advanceGoal(state.goal,ball,dt)
   state.wait=Math.max(0,state.wait-dt)
   if(!state.wait)reset(state.restart)
   return
  }

  if(state.setPiece){
   const restart=state.setPiece
   restart.elapsed+=dt
   if(restart.team&&restart.elapsed>=1.6)resume(restart.type!=='banda')
   return
  }
  if(state.owner)stats[state.owner.team].possession+=dt
  state.hold+=dt
  const chase=[nearest(0,ball,state.active),nearest(1,ball)]
  const cover=plan.cover(state.owner,chase[1])
  for(const p of players){
   const sign=dir(p),goal=p.team?0:lengthZ
   let x=0,z=0,speed=5.6
   if(p===state.active&&p.slot){
    x=input.x;z=input.z;speed=input.sprint?9:6.7
    if(input.power&&state.owner===p)state.charge=Math.min(1,state.charge+dt*1.4)
   }else if(!p.slot){
    x=clamp(ball.x*.48+(p.team&&state.last.team===0?plan.keeperBias():0),-3,3)-p.x
    z=goal+sign*(Math.abs(goal-ball.z)<12?2.8:1.4)-p.z
    speed=p.team?cpu.keeper:5
   }else if(p===state.owner){
    x=-p.x*.4;z=lengthZ-goal-p.z;speed=p.team?cpu.run:6.1
    const move=plan.attack(p,state.hold,z)
    if(move.type==='shoot')shoot(p,move.curve)
    else if(move.type==='pass')pass(p,false,move.target)
    else if(state.hold>cpu.passAfter&&Math.abs(z)>38){plan.reset();pass(p)}
    else if(move.burst)speed+=1.35
   }else if(p===cover?.marker){
    x=cover.x-p.x;z=cover.z-p.z;speed=cpu.press
   }else if(p===plan.receiver){
    // Esperar el pase en el punto elegido, sin perseguir el balón por detrás.
    speed=0
   }else if(p===plan.runner&&p.z<lengthZ-8){
    x=-p.x*.04;z=1;speed=cpu.run
   }else if(p===chase[p.team]&&state.owner?.team!==p.team){
    x=ball.x-p.x;z=ball.z-p.z;speed=p.team?cpu.press:7
   }else{
    const [sx,sz]=slots[p.slot]
    const advance=clamp((ball.z-goal)*sign*.64+sz-29,6,lengthZ-6)
    x=clamp(sx+ball.x*.32,-31,31)-p.x
    z=goal+advance*sign-p.z
   }
   const d=Math.hypot(x,z)
   p.motionTime=Math.max(0,p.motionTime-dt)
   p.kick=Math.max(0,p.kick-dt)
   p.speed=0
   if(d>.12){
    p.dx=x/d;p.dz=z/d
    const step=Math.min(d,speed*dt)
    p.speed=step/dt
    p.x=clamp(p.x+p.dx*step,-halfWidth+.4,halfWidth-.4)
    p.z=clamp(p.z+p.dz*step,.6,lengthZ-.6)
    p.stride+=step*2
   }else p.stride=0
  }
  const o=state.owner
  const prev={x:ball.x,y:ball.y,z:ball.z}
  if(o)dribble(ball,o,dt)
  else fly(ball,dt)
  if(checkExit(prev))return
  if(o){
   if(!o.slot&&state.hold>.6){o.dx=0;o.dz=dir(o);pass(o,true)}
   else if(state.hold>.6&&o.slot){
    const defender=players.find(q=>q.team!==o.team&&dist(q,ball)<(q.slot?.81:1.6))
    if(defender)own(defender)
   }
  }else{
   const receiver=players.find(p=>!p.kick&&(!p.slot||ball.vy<=0)&&dist(p,ball)<(p.slot?.88:1.35)&&ball.y<(p.slot?1.16:2.1))
   if(receiver&&!receiver.slot&&shotTeam!==null&&receiver.team!==shotTeam&&
      dist(receiver,ball)>.96&&Math.hypot(ball.vx,ball.vz)>18){
    // Una mano a máxima extensión desvía el disparo sin atrapar la pelota.
    stats[receiver.team].saves++
    motion(receiver,"Atajada",1.25)
    state.last=receiver;receiver.kick=.35;shotTeam=null
    ball.vx=(ball.x<receiver.x?-1:1)*14
    ball.vz*=.36;ball.vy=3.5
   }else if(receiver)own(receiver)
   else if(Math.hypot(ball.vx,ball.vz)<3&&dist(state.active,ball)>10)state.active=nearest(0,ball)
  }
 }
 return state
}
