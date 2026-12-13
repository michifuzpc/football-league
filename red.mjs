// Coordenadas locales del arco. La profundidad d aumenta hacia la red.
export const depth=y=>2.4-.14*y-.105*Math.sin(Math.PI*y/2.44)
export const roof=(x,f)=>2.44+.22*(x/3.66)**4*f-.075*Math.sin(Math.PI*f)
const radius=.15
const limit=(x,a,b)=>Math.max(a,Math.min(x,b))
export function goalFlight(ball,side,line){
 const sign=side?1:-1
 const shot={side,sign,line,x:ball.x,y:ball.y,d:(ball.z-line)*sign,
  vx:ball.vx,vy:ball.vy,vd:Math.abs(ball.vz),impact:null}
 return shot
}
function movement(hit,t){
 if(t<=0||t>=1.7)return 0
 return hit.amplitude*Math.sin(14*t)*Math.exp(-4.2*t)*Math.min(1,(1.7-t)*5)
}
export function advanceGoal(shot,ball,dt){
 const p=shot
 if(!p.impact){
  // Subpasos para localizar el primer contacto incluso en tiros potentes.
  for(let i=0;i<8;i++){
   const step=dt/8
   p.vy-=9.81*step
   p.x+=p.vx*step;p.y+=p.vy*step;p.d+=p.vd*step
   if(p.y<radius){p.y=radius;p.vy=Math.abs(p.vy)*.35}
   const lateral=Math.abs(p.x)>=3.66-radius
   const ceiling=roof(p.x,limit(p.d/depth(p.y),0,1))
   const top=p.y>=ceiling-radius
   const rear=p.d>=depth(p.y)-radius
   if(!lateral&&!top&&!rear)continue
   const speed=Math.hypot(p.vx,p.vy,p.vd)||1
   const strength=limit(speed/30,.08,1.2)
   const x=lateral?Math.sign(p.x)*3.66:p.x
   const y=top?ceiling:p.y
   const d=rear?depth(y):p.d
   const nx=.52*p.vx/speed+(lateral?.86*Math.sign(x):0)
   const ny=.42*p.vy/speed+(top?.84:0)
   const nd=.72*p.vd/speed+(rear?.28:0)
   const norm=Math.hypot(nx,ny,nd)||1
   p.impact={x,y,d,nx:nx/norm,ny:ny/norm,nd:nd/norm,age:0,amplitude:1.45*strength}
   p.x=limit(x,-3.51,3.51);p.y=Math.min(y,ceiling-radius);p.d=Math.min(d,depth(p.y)-radius)
   break
  }
  // Un balón muy lento puede quedarse dentro sin alcanzar la malla.
 }
 let x=p.x,y=p.y,d=p.d
 if(p.impact){
  const hit=p.impact
  hit.age+=dt
  const t=hit.age,push=movement(hit,Math.min(t,.215))
  const release=Math.max(0,t-.105)
  const rebound=hit.amplitude*(1-Math.exp(-release*3))
  x+=hit.nx*(push-.48*rebound)
  y=Math.max(radius,y+hit.ny*push-4.905*release**2)
  d=Math.max(radius,d+hit.nd*(push-.69*rebound))
 }
 Object.assign(ball,{x,y,z:p.line+p.sign*d})
}
export function deformNet(rest,out,hit,mirror){
 if(!hit){out.set(rest);return}
 for(let i=0;i<rest.length;i+=3){
  const x=rest[i],y=rest[i+1],d=-rest[i+2]
  const dist=Math.hypot(mirror*x-hit.x,y-hit.y,d-hit.d)
  const t=hit.age-dist/13
  // Postes, larguero y borde inferior permanecen sujetos.
  const corner=Math.hypot(Math.abs(x)-3.66,y-roof(3.66,1),d-depth(roof(3.66,1)))
  const fixed=Math.min(1,d/.5,y/.28,corner/.46)
  const displacement=movement(hit,t)*Math.exp(-dist*1.22)*fixed
  out[i]=x+mirror*displacement*hit.nx
  out[i+1]=y+displacement*hit.ny
  out[i+2]=-d-displacement*hit.nd
 }
}
