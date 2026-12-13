import {fillStands} from './aficion.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Cuatro rectas y cuatro esquinas de radio creciente en torno al centro del campo.
const V=(...args)=>new T.Vector3(...args)
const ivory=0xe1e5df, concrete=0xb9ad95, dark=0x20304a
function point(i,r,h){
 const side=Math.floor(i/64)%4,k=i%64
 const a=side%2?40:22,b=side%2?22:40
 const angle=Math.PI/48*(k<12?k-12:k>52?k-52:0)
 const x=a*T.MathUtils.clamp((k-32)/20,-1,1)+Math.sin(angle)*r
 const z=-b-r*Math.cos(angle)
 return V(x,h,z).applyAxisAngle(V(0,1,0),-side*Math.PI/2)
}
function seats(tier,rows){
 const el=document.createElement('canvas')
 el.width=2048;el.height=rows*24
 const ctx=el.getContext('2d')
 ctx.fillStyle='#c7ced3';ctx.fillRect(0,0,el.width,el.height)
 const base=['#971d41','#1844bb','#911f46'][tier]
 for(let row=0;row<rows;row++){
  const y=row*24
  ctx.fillStyle='#758298';ctx.fillRect(0,y,2048,3)
  for(let col=0;col<256;col++){
   if(col%16<2)continue
   const x=col*8
   ctx.fillStyle=tier===2&&(col<35||col>221)?'#94afc6':base
   ctx.fillRect(x,y+3,8,20)
   ctx.fillStyle='rgba(0,0,26,'+(.08+Math.random()*.34)+')'
   ctx.fillRect(x,y+6,7,16)
   ctx.fillStyle='#ffffff32';ctx.fillRect(x,y+4,7,3)
  }
  if(row===Math.floor(rows*.58)){
   for(let x=0;x<2048;x+=256){
    ctx.fillStyle='#f3ede5';ctx.fillRect(x,y-6,51,46)
    ctx.fillStyle='#182034';ctx.fillRect(x+5,y+4,41,34)
   }
  }
 }
 const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 return new T.MeshBasicMaterial({map,side:T.DoubleSide})
}
function motto(){
 const el=document.createElement('canvas')
 el.width=2048;el.height=512
 const ctx=el.getContext('2d')
 ctx.font='900 340px Arial';ctx.textAlign='center';ctx.fillStyle='#ffda18'
 ctx.fillText('Hackathon',1024,371,1990)
 const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 return new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide})
}
export function stadiumBowl(){
 const bowl=new T.Group()
 const batches=new Map()
 function beam(a,b,size,color,height=size){
  const g=new T.BoxGeometry(size,height,a.distanceTo(b))
  const obj=new T.Object3D()
  obj.position.lerpVectors(a,b,.5);obj.lookAt(b);obj.updateMatrix()
  g.applyMatrix4(obj.matrix)
  if(!batches.has(color))batches.set(color,[])
  batches.get(color).push(g)
 }
 function band(r,h,r2,h2,material,side,first=0,last=64,v=0,v2=1){
  const pos=[],uv=[],indices=[]
  for(let i=first;i<=last;i++){
   const k=side*64+i,u=(i-first)/(last-first)
   pos.push(...point(k,r,h).toArray(),...point(k,r2,h2).toArray())
   uv.push(u,v,u,v2)
   const n=2*(i-first)
   if(i>first)indices.push(n-2,n-1,n,n-1,n+1,n)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices);g.computeVertexNormals()
  bowl.add(new T.Mesh(g,material))
 }
 const finish=color=>new T.MeshLambertMaterial({color,side:T.DoubleSide})
 const rim=finish(ivory),wall=finish(concrete),glass=finish(dark)
 const tiers=[[25,1,42,11,23],[41,13,59,26,27],[58,28,76,43,26]]
 tiers.forEach(([r,h,r2,h2,rows],t)=>{
  const texture=seats(t,rows)
  for(let side=0;side<4;side++){
   band(r,h,r2,h2,texture,side)
   band(r,h-1.5,r,h,rim,side)
   band(r2,h2,r2,h2+1,glass,side)
   band(r2,h2+1,r2,h2+1.5,rim,side)
   if(t<2)band(r2,h2,r2-1,h2+2,wall,side)
   for(let i=side*64;i<(side+1)*64;i+=4){
    beam(point(i,r,h+.06),point(i,r2,h2+.06),.5,ivory,.14)
   }
  }
 })
 // El lema ocupa el tercer anillo, frente a la tribuna cubierta.
 band(58,29.6,76,44.6,motto(),3,12,52)
 for(let s=0;s<4;s++){
  band(76,-.8,76,43,s===1?glass:wall,s)
  for(let y=4;y<42;y+=6)band(76.1,y,76.1,y+1.2,glass,s)
 }
 for(let i=0;i<256;i+=2){
  beam(point(i,76.6,0),point(i,76.6,44),1.4,concrete)
  beam(point(i,76,44),point(i,76,46),.18,ivory)
  beam(point(i,76,46),point(i+2,76,46),.16,ivory)
 }
 // Marquesina con cerchas trianguladas en el lateral de la tribuna principal.
 band(33,45,79,46,finish(0xc4cfcf),1,9,55)
 for(let i=73;i<=119;i+=2){
  const a=point(i,33,45.3),b=point(i,79,46.3)
  const peak=a.clone().lerp(b,.66);peak.y+=4.3
  beam(a,b,.48,ivory);beam(a,peak,.4,ivory);beam(peak,b,.4,ivory)
  for(let k=1;k<9;k++){
   const f=k/9
   const top=f<.66?a.clone().lerp(peak,f/.66):peak.clone().lerp(b,(f-.66)/.34)
   beam(a.clone().lerp(b,(k-1)/9),top,.2,ivory)
   beam(a.clone().lerp(b,f),top,.18,ivory)
  }
 }
 for(const [color,geos] of batches){
  bowl.add(new T.Mesh(mergeGeometries(geos),finish(color)))
  geos.forEach(g=>g.dispose())
 }
 const plaza=new T.Mesh(new T.CircleGeometry(185,96),finish(0x878f91))
 plaza.rotation.x=-Math.PI/2;plaza.position.y=-.8;bowl.add(plaza)
 const lawn=new T.Mesh(new T.PlaneGeometry(1600,1600),finish(0x436c43))
 lawn.rotation.x=-Math.PI/2;lawn.position.y=-1;bowl.add(lawn)
 // Entorno exterior visible desde la cámara aérea.
 let seed=941
 function random(){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  return seed/4294967296
 }
 function instances(geometry,count,place){
  const mesh=new T.InstancedMesh(geometry,finish(0xffffff),count)
  const dummy=new T.Object3D()
  for(let i=0;i<count;i++){
   const [x,y,z,w,h,d,color,angle=0]=place(i)
   dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.y=angle
   dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)
   mesh.setColorAt(i,new T.Color(color))
  }
  bowl.add(mesh)
 }
 bowl.userData.attendance=fillStands(bowl,tiers,point,random)
 const box=new T.BoxGeometry()
 instances(box,4,i=>i<2?[0,-.76,i?143:-143,800,.06,16,0x545964]:[i===2?129:-129,-.76,0,15,.06,800,0x545964])
 const blocks=[]
 for(let x=-12;x<=12;x++)for(let z=-10;z<=10;z++){
  if(Math.abs(x)<5&&Math.abs(z)<6)continue
  const h=5+random()*13
  blocks.push([x*34,h/2-1,z*31,15+random()*13,h,10+random()*10,random()>.5?0xd3b691:0xc78f72])
 }
 instances(box,blocks.length,i=>blocks[i])
 instances(box,blocks.length,i=>{
  const [x,y,z,w,h,d]=blocks[i]
  return [x,y+h/2,z,w+.4,1,d+.4,0xa14f37]
 })
 instances(new T.IcosahedronGeometry(1,0),1850,i=>{
  const theta=random()*Math.PI*2
  const r=i<480?1+random()*.04:1.4+random()*1.8
  const size=1.7+random()*3
  return [Math.cos(theta)*118*r,1+size*.5,Math.sin(theta)*135*r,size,size*1.3,size,[0x235337,0x486c28,0x336839][i%3]]
 })
 instances(box,320,i=>{
  const x=i%80*3.1-122
  return [x,.05,(i<160?1:-1)*(125+6*(Math.floor(i/80)%2)),1.7,1.55,4,[0xf4f5eb,0x30435a,0x773829,0x70777a][i%4]]
 })
 return bowl
}
