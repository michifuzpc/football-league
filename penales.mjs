import {goalFlight,advanceGoal} from './red.mjs'

export function penaltyShot(x,y,power,direction){
 const speed=15+power*19
 const time=11/speed
 const vy=(y-.15)/time+4.905*time+Math.max(0,power-.85)*6
 const b={x:0,y:.15,z:11,vx:x/time,vy,vz:-speed}
 const kmh=Math.round(3.6*Math.hypot(b.vx,b.vy,b.vz))
 let result='',goal=null,zone=''
 function step(dt){
  if(goal){advanceGoal(goal,b,dt);return}
  if(result==='Atajado'||b.z< -6)return
  const previous=b.z
  b.x+=dt*b.vx;b.z+=dt*b.vz
  b.y+=b.vy*dt-4.905*dt*dt;b.vy-=9.81*dt
  if(b.y<.15){b.y=.15;b.vy=Math.abs(b.vy)*.45}
  if(previous>.42&&b.z<=.42&&Math.abs(b.x-direction*1.85)<1.1&&b.y<(direction?1.85:2.12)){
   result='Atajado';b.z=.42;return
  }
  if(!result&&b.z<=-.15){
   const back=(-.15-b.z)/speed
   const side=b.x-b.vx*back,height=b.y-b.vy*back-4.905*back*back
   zone=(side< -1.2?'Izquierda':side>1.2?'Derecha':'Centro')+' · '+(height>1.22?'Arriba':'Abajo')
   if(Math.abs(side)<=3.51&&height<=2.29){
    result='¡Gol!';goal=goalFlight(b,0,0)
   }else result='Fuera'
  }
 }
 return {b,kmh,step,get result(){return result},get goal(){return goal},get zone(){return zone}}
}
