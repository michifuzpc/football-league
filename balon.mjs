// Metros y segundos. Parámetros de juego ajustados para la escala del campo.
export const radius=.15
const gravity=9.81
export function fly(b,dt){
 const speed=Math.hypot(b.vx,b.vz)
 const airborne=b.y>radius||b.vy>0
 // La rotación lateral desvía la trayectoria mientras hay vuelo.
 const angle=airborne?b.spin*.006*dt:0
 const drag=airborne?1/(1+.009*Math.hypot(speed,b.vy)*dt):
  Math.max(0,1-(2.15+.014*speed*speed)*dt/(speed||1))
 const c=Math.cos(angle)*drag,s=Math.sin(angle)*drag
 const vx=b.vx*c-b.vz*s
 b.vz=b.vx*s+b.vz*c
 b.vx=vx
 b.spin*=Math.exp(-(airborne?.5:4)*dt)
 b.x+=b.vx*dt;b.z+=b.vz*dt
 if(airborne){
  b.y+=b.vy*dt-gravity*dt*dt/2
  b.vy-=gravity*dt
  if(b.y<=radius){
   b.y=radius
   const impact=-b.vy
   b.vy=impact>1.25?impact*.56:0
   const loss=1-Math.min(.21,impact*.023)
   b.vx*=loss;b.vz*=loss
  }
 }
 if(!airborne){b.wx=b.vz/radius;b.wz=-b.vx/radius}
 b.roll+=b.wx*dt;b.turn+=b.wz*dt;b.yaw+=b.spin*dt
}

// El pie da un toque y deja rodar el balón hasta la próxima zancada.
export function dribble(b,p,dt){
 const speed=p.speed
 const ahead=speed>8?1.12:speed>0?.78:.5
 const dx=p.x+p.dx*ahead-b.x,dz=p.z+p.dz*ahead-b.z
 const error=Math.hypot(dx,dz)
 b.nextTouch-=dt
 const turning=b.vx*p.dx+b.vz*p.dz<-.1
 if(b.nextTouch<=0||turning||error>1.45||(!speed&&Math.hypot(b.vx,b.vz)>1.6)){
  const interval=speed>8?.29:.21
  const correction=Math.min(1/interval,6/(error||1))
  b.vx=p.dx*speed+dx*correction
  b.vz=p.dz*speed+dz*correction
  if(speed){b.vx+=.48*p.dx;b.vz+=.48*p.dz}
  b.nextTouch=interval
 }
 fly(b,dt)
}
