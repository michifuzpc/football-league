import * as T from 'three'

// Las tribunas comparten una sola tela y una textura de la lámina original.
export function createTifo(sponsors){
 const canvas=document.createElement('canvas')
 canvas.width=1440
 canvas.height=480
 const ctx=canvas.getContext('2d')
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=8
 const material=new T.MeshBasicMaterial({map})
 const cloth=new T.PlaneGeometry(25.2,8.4,84,24)
 const vertex=cloth.attributes.position
 const rest=vertex.array.slice()
 function paint(){
  ctx.fillStyle='#0a1e42'
  ctx.fillRect(0,0,1440,480)
  ctx.fillStyle='#bcfa52'
  for(const y of [10,460])ctx.fillRect(0,y,1440,10)
  sponsors.draw(ctx,sponsors.placements.tifo[0],95,33,1250,414)
  for(const side of [0,1]){
   ctx.save()
   ctx.translate(side*1440,0)
   if(side)ctx.scale(-1,1)
   for(let i=-1;i<6;i++){
    ctx.fillStyle=i%2?'#bcfa52':'#2371db'
    ctx.beginPath()
    ctx.moveTo(0,84+i*60)
    ctx.lineTo(95,33+i*60)
    ctx.lineTo(95,62+i*60)
    ctx.lineTo(0,113+i*60)
    ctx.fill()
   }
   ctx.restore()
  }
  map.needsUpdate=true
 }
 function mount(stand,side){
  const end=side%2===0
  const banner=new T.Mesh(cloth,material)
  banner.name='Tifo · Anthony Baldoceda · '+['Norte','Oeste','Sur','Este'][side]
  banner.position.set(0,20.4,end?-68:-70)
  banner.rotation.x=-.88
  banner.scale.set(end?1.7:1.95,2.22,1)
  stand.add(banner)
 }
 function wave(t){
  for(let i=0;i<vertex.count;i++){
   const x=rest[i*3],y=rest[i*3+1]
   const fold=Math.sin(x*2.1+y*.45-t*1.8)
   const swell=Math.sin(x*.8-y*.6+t*2.3)
   vertex.setZ(i,.09*fold+.18*swell)
   vertex.setY(i,y+.06*swell)
  }
  vertex.needsUpdate=true
 }
 return {mount,paint,wave}
}
