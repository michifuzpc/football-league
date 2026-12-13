import test from 'node:test'
import assert from 'node:assert/strict'
import {match} from './partido.mjs'
const tick=(game,n,input={x:0,z:0})=>{
 for(let i=0;i<n;i++)game.step(1/60,input)
}
test('dos equipos de once y saque azul',()=>{
 const game=match()
 for(const team of [0,1]){
  const roster=game.players.filter(p=>p.team===team)
  assert.equal(roster.length,11)
  assert.equal(roster.filter(p=>p.slot===0).length,1)
 }
 assert.equal(game.owner,game.active)
 assert.equal(game.ball.z,55)
})
test('conducción, pase y cambio de control',()=>{
 const game=match(),p=game.active,startZ=game.ball.z
 tick(game,25,{x:0,z:-1,sprint:true})
 assert.ok(startZ-game.ball.z>2.5)
 game.action('j')
 assert.notEqual(p,game.active)
 assert.equal(game.owner,null)
 assert.ok(Math.hypot(game.ball.vx,game.ball.vz)>15)
})
test('el disparo suma una vez y reinicia con la CPU',()=>{
 const game=match()
 game.owner.z=2
 game.owner.x=2.4
 game.owner.dx=.5
 game.owner.dz=-.86
 Object.assign(game.ball,{x:2.4,z:1.5})
 game.action('shoot')
 tick(game,45)
 assert.deepEqual(game.score,[1,0])
 tick(game,90)
 assert.equal(game.owner.team,1)
 assert.deepEqual(game.score,[1,0])
})
test('partido completo y resultado estable al terminar',()=>{
 const game=match()
 tick(game,18000)
 assert.equal(game.time,0)
 assert.ok(game.players.every(p=>Number.isFinite(p.x+p.z)))
 const score=[...game.score]
 tick(game,60)
 assert.deepEqual(game.score,score)
})

test('el balón sigue en juego más allá de los antiguos límites',()=>{
 const game=match()
 game.action('j')
 Object.assign(game.ball,{x:35,z:106,vx:2,vz:2})
 tick(game,1)
 assert.ok(game.ball.vx>0 && game.ball.vz>0)
 Object.assign(game.ball,{x:37.49,z:109.99})
 tick(game,1)
 assert.equal(game.setPiece,undefined)
 tick(game,6)
 assert.equal(game.setPiece.type,"esquina")
})

import {goalFlight,advanceGoal,deformNet,depth,roof} from './red.mjs'
function remate(side,speed,x=0,y=1,vx=0,vy=0){
 const line=side?110:0
 const b={x,y,z:line,vx,vy,vz:side?speed:-speed}
 const p=goalFlight(b,side,line)
 for(let i=0;i<120&&!p.impact;i++)advanceGoal(p,b,1/60)
 assert.ok(p.impact)
 return p.impact
}
test('más velocidad produce mayor desplazamiento y los anclajes quedan fijos',()=>{
 const weak=remate(0,10),strong=remate(0,31)
 assert.ok(strong.amplitude>weak.amplitude)
 const rest=new Float32Array([0,1,-depth(1),3.66,1,0,0,0,-depth(0),3,1,-depth(1)])
 const out=rest.slice()
 deformNet(rest,out,{...strong,age:.11},1)
 assert.ok(out[2]<rest[2]-.5)
 assert.deepEqual(out.slice(3),rest.slice(3))
 deformNet(rest,out,{...strong,age:2},1)
 assert.deepEqual(rest,out)
})
test('el remate cruzado mueve el lateral correcto en ambos arcos',()=>{
 for(const side of [0,1]){
  const hit=remate(side,20,3.35,1,10)
  assert.equal(hit.x,3.66)
  const sign=side?-1:1
  const rest=new Float32Array([3.66*sign,1,-.4,-3.66*sign,1,-.4])
  const out=rest.slice()
  deformNet(rest,out,{...hit,age:.11},sign)
  assert.ok(sign*out[0]>3.66)
  assert.equal(out[3],rest[3])
 }
})
test('un tiro ascendente alcanza el techo y un gol se limpia al sacar',()=>{
 const top=remate(1,18,0,2.2,0,5)
 assert.ok(Math.abs(top.y-roof(0,top.d/depth(top.y)))<.002)
 const m=match()
 m.action('j')
 Object.assign(m.ball,{x:2,y:1,z:.25,vx:0,vy:0,vz:-30})
 tick(m,1)
 assert.equal(m.goal.impact,null)
 tick(m,10)
 assert.ok(m.goal.impact)
 assert.ok(m.ball.z<-1.7)
 tick(m,115)
 assert.equal(m.goal,null)
 assert.deepEqual(m.score,[1,0])
})

test('la narración distingue el pase, el gol y el reinicio',()=>{
 const events=[]
 const m=match(event=>events.push(event))
 m.action('j')
 Object.assign(m.ball,{x:2,y:1,z:.25,vx:0,vy:0,vz:-30})
 tick(m,125)
 assert.deepEqual(events,['pase','golAzul'])
})

import {fly} from './balon.mjs'
test('los botes pierden altura y la rodadura se detiene',()=>{
 const b=match().ball
 b.vy=6;b.vz=-13
 const peaks=[]
 for(let i=0;i<600;i++){
  const vy=b.vy
  fly(b,1/60)
  if(vy>0&&b.vy<=0)peaks.push(b.y)
  assert.ok(b.y>=.15)
 }
 assert.ok(peaks.length>=3&&peaks.every((y,i)=>!i||y<peaks[i-1]))
 assert.equal(b.vy,0)
 assert.equal(Math.abs(b.vz),0)
})
test('los efectos opuestos curvan el disparo sin cambiar la altura',()=>{
 const shots=[-1,0,1].map(curve=>{
  const m=match()
  m.charge=1;m.action('shoot',curve)
  tick(m,32)
  return m.ball
 })
 assert.ok(shots[0].x<-.5&&shots[2].x>.5)
 assert.equal(shots[1].x,0)
 assert.equal(shots[0].y,shots[2].y)
})
test('un toque aéreo se puede repetir durante la caída',()=>{
 const m=match()
 m.action(' ')
 tick(m,35)
 assert.ok(m.ball.y>1&&m.ball.vy<0)
 tick(m,6)
 m.action(' ')
 assert.ok(m.ball.vy>0)
})
test('el giro cambia la trayectoria sin recolocar el balón',()=>{
 const m=match()
 tick(m,20,{x:0,z:-1,sprint:true})
 const z=m.ball.z
 tick(m,1,{x:0,z:1})
 assert.ok(Math.abs(m.ball.z-z)<.25)
 tick(m,30,{x:0,z:1})
 assert.ok(m.ball.z>z+3)
})

import {matchClock} from './partido.mjs'
test('el reloj televisivo recorre 90 minutos en todas las duraciones',()=>{
 assert.equal(match().duration,90)
 for(const duration of [30,60,90,120,180,300,600]){
  const m=match(undefined,duration)
  assert.equal(matchClock(m),'00:00')
  tick(m,duration*30)
  assert.equal(matchClock(m),'45:00')
  tick(m,duration*30)
  assert.equal(m.time,0)
  assert.equal(matchClock(m),'90:00')
 }
})

function exitBall(team,values){
 const m=match()
 m.action('j')
 m.last=m.players[team*11+1]
 Object.assign(m.ball,{x:10,y:.15,z:55,vx:0,vy:0,vz:0},values)
 tick(m,1)
 return m
}
test('ambas bandas, último toque y reposición manual o de CPU',()=>{
 for(const sign of [-1,1])for(const team of [0,1]){
  const m=exitBall(team,{x:sign*37.6,vx:sign*10})
  assert.equal(m.setPiece.type,'banda')
  assert.equal(m.setPiece.team,1-team)
  assert.equal(m.ball.x,sign*37.5)
  assert.equal(m.ball.z,55)
  if(team)m.action('j')
  else tick(m,100)
  assert.equal(m.setPiece,null)
  assert.equal(m.last.team,1-team)
  assert.ok(m.ball.vx*sign<0)
 }
})
test('ambas líneas de fondo: último toque del atacante da saque de arco y del defensor da córner',()=>{
 for(const end of [0,110])for(const team of [0,1])for(const x of [-9,9]){
  const m=exitBall(team,{x,z:end,vz:end?20:-20})
  const corner=team===(end?0:1)
  assert.equal(m.setPiece.type,corner?'esquina':'arco')
  assert.equal(m.setPiece.team,1-team)
  assert.equal(m.setPiece.taker.slot===0,!corner)
  assert.equal(Math.sign(m.ball.x),Math.sign(x))
  assert.ok(Math.abs(end-m.ball.z)<(corner?1:5.51))
  if(team)m.action('l')
  else tick(m,100)
  assert.equal(m.setPiece,null)
  assert.ok(m.ball.vz*(end?-1:1)>0)
 }
})
test('tiro alto, salida diagonal y gol en propia puerta',()=>{
 assert.equal(exitBall(0,{x:0,z:0,y:3,vz:-20}).setPiece.type,'arco')
 assert.equal(exitBall(0,{x:37.6,z:0,vx:20,vz:-20}).setPiece.type,'banda')
 assert.equal(exitBall(0,{x:37.5,z:-.1,vx:20,vz:-20}).setPiece.type,'arco')
 assert.deepEqual(exitBall(1,{x:0,z:0,vz:-20}).score,[1,0])
})
test('un desvío del arquero cambia el último toque y concede esquina',()=>{
 const m=match()
 m.action('shoot')
 Object.assign(m.ball,{x:1.18,z:2.5,vz:-28,vx:0,y:1})
 tick(m,1)
 assert.equal(m.last,m.players[11])
 tick(m,24)
 assert.equal(m.setPiece.type,'esquina')
 assert.equal(m.setPiece.team,0)
})
test('salir conduciendo por la banda concede la pelota al rival',()=>{
 const m=match()
 Object.assign(m.active,{x:37,z:55,dx:1,dz:0})
 Object.assign(m.ball,{x:37.48,z:55})
 tick(m,12,{x:1,z:0,sprint:true})
 assert.equal(m.setPiece.type,'banda')
 assert.equal(m.setPiece.team,1)
})

test('el festejo sigue al goleador y en autogol elige al equipo beneficiado',()=>{
 for(const side of [0,1])for(const ownGoal of [true,false]){
  const m=match()
  m.action('j')
  const shooter=m.players[(ownGoal?1-side:side)*11+9]
  m.last=shooter
  Object.assign(m.ball,{x:2,y:1,z:side?109.75:.25,vx:0,vy:0,vz:side?30:-30})
  tick(m,1)
  assert.equal(m.goal.hero.team,side)
  if(!ownGoal)assert.equal(m.goal.hero,shooter)
  tick(m,125)
  assert.equal(m.goal,null)
  assert.equal(m.owner.team,1-side)
 }
})

test('la dificultad cambia la presión y el arquero rival sin acelerar al usuario',()=>{
 for(const [level,press,keeper] of [['easy',5.4,3.6],[undefined,7,5],['hard',8.5,6.5]]){
  const m=match(undefined,90,level)
  tick(m,1,{x:1,z:0})
  assert.equal(m.players[21].speed,press)
  assert.equal(m.players[11].speed,keeper)
  assert.equal(m.active.speed,6.7)
 }
})

import {tactics} from './tacticas.mjs'
test('la CPU recuerda pases y remates con umbrales por nivel y olvida al cambiar de partido',()=>{
 const players=match().players
 const [a,b]=players.slice(1)
 for(const [level,n] of [['easy',Infinity],['normal',3],['hard',2]]){
  const cpu=tactics(level,players)
  for(let i=1;i<=4;i++){
   cpu.observePass(a,b);cpu.observeShot(-2);cpu.reset()
   assert.equal(!!cpu.cover(a,players[21]),i>=n)
   assert.equal(cpu.keeperBias()<0,i>=n)
  }
  assert.equal(tactics(level,players).cover(a,players[21]),null)
 }
})
test('pared en normal, tercer hombre y efecto en difícil',()=>{
 const a={team:1,x:0,z:50,slot:1},b={team:1,x:6,z:54,slot:2},c={team:1,x:12,z:53,slot:3}
 const roster=[a,b,c]
 for(const level of ['easy','normal','hard']){
  const cpu=tactics(level,roster)
  assert.equal(cpu.attack(a,1,22).curve!==undefined,level==='hard')
  const move=cpu.attack(a,2,60)
  if(level==='easy'){assert.equal(move.type,'run');continue}
  assert.equal(move.target,b)
  cpu.receive(b)
  assert.equal(cpu.attack(b,.4,56).target,level==='hard'?c:a)
 }
})

import {penaltyShot} from './penales.mjs'
test('el penal distingue gol, atajada, tiro ancho y exceso de potencia',()=>{
 for(const [x,y,power,side,expected] of [[3,1,.6,-1,'¡Gol!'],[0,1,.6,0,'Atajado'],[4,1,.5,1,'Fuera'],[2,2.2,1,0,'Fuera']]){
  const attempt=penaltyShot(x,y,power,side)
  for(let i=0;i<240;i++)attempt.step(1/120)
  assert.equal(attempt.result,expected)
  assert.equal(!!attempt.goal?.impact,expected==='¡Gol!')
 }
})
test('estadísticas por equipo y reinicio en el siguiente partido',()=>{
 const g=match()
 tick(g,15)
 assert.ok(g.stats[0].possession>0)
 g.action('j')
 assert.equal(g.stats[0].passes,1)
 assert.equal(g.stats[1].passes,0)
 const other=match()
 other.action('shoot')
 assert.equal(other.stats[0].shots,1)
 assert.equal(other.stats[0].passes,0)
})
