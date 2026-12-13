import * as T from 'three'

export function cornerFlags(scene,halfWidth,length){
 const white=new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide})
 const pole=new T.CylinderGeometry(.033,.04,1.65,12)
 const cap=new T.SphereGeometry(.046,10,8)
 const arc=new T.RingGeometry(.94,1.06,32,1,0,Math.PI/2)
 const cloth=new T.PlaneGeometry(.62,.4,16,4)
 cloth.translate(.31,0,0)
 const vertices=cloth.attributes.position
 const rest=vertices.array.slice()
 for(const side of [-1,1])for(const end of [0,length]){
  const corner=new T.Group()
  corner.name='Banderín de córner'
  corner.position.set(side*halfWidth,0,end)
  const mast=new T.Mesh(pole,white)
  mast.position.y=.825
  const tip=new T.Mesh(cap,white)
  tip.position.y=1.65
  const flag=new T.Mesh(cloth,white)
  flag.position.y=1.42
  flag.rotation.y=side===1?.45:Math.PI-.45
  const line=new T.Mesh(arc,white)
  line.rotation.x=Math.PI/2
  line.scale.set(-side,end===0?1:-1,1)
  line.position.y=.009
  corner.add(mast,tip,flag,line)
  scene.add(corner)
 }
 return time=>{
  for(let i=0;i<vertices.count;i++){
   const x=rest[3*i],y=rest[3*i+1]
   vertices.setY(i,y+x*(.045*Math.sin(9*x-4*time)-.12))
   vertices.setZ(i,x*.16*Math.sin(13*x+2*y-5*time))
  }
  vertices.needsUpdate=true
  cloth.computeVertexNormals()
 }
}
