import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {depth,roof} from './red.mjs'

// Dimensiones interiores: 7,32 x 2,44 m. El grosor del tubo queda fuera del vano.
export function goalFrame(){
 const frame=new T.Group()
 const steel=[],fittings=[]
 function tube(a,b,r,parts=steel,segments=12){
  const start=new T.Vector3(...a),end=new T.Vector3(...b)
  const g=new T.CylinderGeometry(r,r,start.distanceTo(end),segments)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),end.clone().sub(start).normalize()))
  g.translate(...start.lerp(end,.5).toArray())
  parts.push(g)
 }
 const base=depth(0)
 tube([-3.72,2.5,0],[3.72,2.5,0],.06,steel,32)
 tube([-3.66,.022,-base],[3.66,.022,-base],.022)
 for(const s of [-1,1]){
  const x=s*3.72
  tube([x,0,0],[x,2.5,0],.06,steel,32)
  steel.push(new T.SphereGeometry(.06,24,16).translate(x,2.5,0))
  tube([x,0,0],[x,.045,0],.077,fittings)
  tube([s*3.66,.022,0],[s*3.66,.022,-base],.022)
  for(let i=1;i<20;i++){
   const y=i*2.44/20
   tube([x,y,-.042],[s*3.66,y,-.06],.008,fittings,6)
  }
  for(let j=0;j<=5;j++){
   const z=-base*j/5
   tube([s*3.66,0,z],[s*3.66,.036,z],.032,fittings)
  }
  const y=roof(s*3.66,1)
  tube([s*3.66,y,-depth(y)],[s*5.2,2.96,-5.3],.006)
  tube([s*5.2,0,-5.3],[s*5.2,3,-5.3],.031,fittings)
 }
 for(let i=0;i<=60;i++){
  const x=7.32*i/60-3.66
  tube([x,2.5,-.04],[x,2.44,-.06],.008,fittings,6)
  if(i%5===0)tube([x,0,-base],[x,.036,-base],.033,fittings)
 }
 for(const [parts,color] of [[steel,0xffffff],[fittings,0xa5b1ba]]){
  const geo=mergeGeometries(parts)
  frame.add(new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.42,metalness:.12})))
  parts.forEach(g=>g.dispose())
 }
 return frame
}

// Los tres paños y el techo coinciden en cada vértice de las costuras.
export function goalNet(){
 const nodes=[],lines=[]
 function grid(cols,rows,position){
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
   const index=nodes.length/3
   nodes.push(...position(i/cols,j/rows))
   if(i)lines.push(index-1,index)
   if(j)lines.push(index-cols-1,index)
  }
 }
 grid(60,20,(u,v)=>{
  const x=7.32*u-3.66,y=roof(x,1)*v
  return [x,y,-depth(y)]
 })
 for(const x of [-3.66,3.66])grid(18,20,(u,v)=>{
  const y=roof(x,u)*v
  return [x,y,-u*depth(y)]
 })
 grid(60,18,(u,v)=>{
  const x=7.32*u-3.66,y=roof(x,v)
  return [x,y,-v*depth(y)]
 })
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(nodes,3).setUsage(T.DynamicDrawUsage))
 geo.setIndex(lines)
 return new T.LineSegments(geo,new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.73,depthWrite:false}))
}
