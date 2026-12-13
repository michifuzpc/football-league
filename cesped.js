import * as T from 'three'

// Textura sin costuras de 10 x 10 m. El patrón de corte se aplica por franjas.
export function grass(){
 const canvas=document.createElement('canvas')
 const size=1024
 canvas.width=canvas.height=size
 const ctx=canvas.getContext('2d')
 const pixels=ctx.createImageData(size,size)
 let seed=815
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 function noise(n){
  const grid=Float32Array.from({length:n*n},()=>random()-.5)
  const sample=(x,y)=>grid[(y%n)*n+x%n]
  return (x,y)=>{
   const a=x*n/size,b=y*n/size,i=Math.floor(a),j=Math.floor(b)
   const u=a-i,v=b-j
   return (sample(i,j)*(1-u)+sample(i+1,j)*u)*(1-v)+(sample(i,j+1)*(1-u)+sample(i+1,j+1)*u)*v
  }
 }
 const patch=noise(9),tuft=noise(64)
 for(let y=0;y<size;y++){
  const track=3*Math.sin(y*Math.PI/32)+1.6*Math.sin(y*Math.PI/8)
  for(let x=0;x<size;x++){
   const i=4*(y*size+x)
   const value=track+patch(x,y)*21+tuft(x,y)*30+(random()-.5)*56
   pixels.data[i]=92+value
   pixels.data[i+1]=145+value
   pixels.data[i+2]=55+value*.65
   pixels.data[i+3]=255
  }
 }
 ctx.putImageData(pixels,0,0)
 for(const color of ['#c4d87480','#32541d99','#82ac4f85']){
  ctx.beginPath();ctx.strokeStyle=color
  for(let i=0;i<48000;i++){
   const x=random()*size,y=random()*size
   ctx.moveTo(x,y);ctx.lineTo(x+random()*4-2,y+1+random()*5)
  }
  ctx.stroke()
 }
 const map=new T.CanvasTexture(canvas)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.repeat.set(10,.5);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 return [0xd7e5d5,0xf4f5e5].map(color=>new T.MeshLambertMaterial({map,color}))
}
