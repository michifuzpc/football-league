import * as T from 'three'

// Un sector por lado y nivel para descartar las tribunas fuera de cámara.
export function fillStands(bowl,tiers,point,random){
 const faces=[0x86452c,0xc7885d,0xf1bb91,0xd79873,0x653c2d,0xdda479]
 const pick=colors=>colors[Math.floor(random()*colors.length)]
 // El desplazamiento es compartido por cada parte del mismo aficionado.
 const clock={value:0},cheer={value:0}
 bowl.userData.animateFans=(time,energy)=>{clock.value=time;cheer.value=energy}
 function fanMaterial(map=null){
  const mat=new T.MeshLambertMaterial({map})
  mat.onBeforeCompile=shader=>{
   shader.uniforms.fanTime=clock;shader.uniforms.cheer=cheer
   shader.vertexShader='attribute float fanColorPhase; uniform float fanTime,cheer;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    vec4 fan=instanceMatrix*vec4(transformed,1.);
    float phase=fanColorPhase;
    float wave=sin(fanTime*4.+phase);
    fan.y+=.045*wave+cheer*.28*abs(sin(8.*fanTime+phase));
    fan.x+=.044*sin(fanTime*2.8+phase);
    vec4 mvPosition=modelViewMatrix*fan;
    gl_Position=projectionMatrix*mvPosition;`)
  }
  return mat
 }
 function textile(kind){
  const el=document.createElement('canvas');el.width=512;el.height=128
  const ctx=el.getContext('2d')
  const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace
  const material=fanMaterial(map)
  function paint(primary,accent){
   ctx.fillStyle=primary;ctx.fillRect(0,0,512,128)
   for(let x=0;x<512;x+=80){
    ctx.fillStyle=accent;ctx.fillRect(x,0,kind==='scarf'?31:13,128)
   }
   ctx.fillStyle=accent
   ctx.fillRect(0,0,512,8);ctx.fillRect(0,120,512,8)
   if(kind==='scarf'){
    ctx.fillStyle=primary;ctx.fillRect(60,12,392,104)
    ctx.fillStyle=accent
    ctx.font='900 78px Arial';ctx.textAlign='center'
    ctx.fillText('¡VAMOS!',256,94)
   }
   map.needsUpdate=true
  }
  return {material,paint}
 }
 const plain=fanMaterial()
 const groups=[0,1].map(()=>({
  solid:fanMaterial(),jersey:textile('shirt'),scarf:textile('scarf')
 }))
 bowl.userData.setFanKits=kits=>{
  groups.forEach(({solid,jersey,scarf},i)=>{
   const [shirt,shorts]=kits[i]
   solid.color.setHex(shirt)
   const primary='#'+solid.color.getHexString()
   const accent='#'+new T.Color(shorts).lerp(new T.Color(0xffffff),.09).getHexString()
   jersey.paint(primary,accent)
   scarf.paint(primary,accent)
  })
 }
 const body=new T.CylinderGeometry(.56,.46,1,7)
 const head=new T.IcosahedronGeometry(.5,0)
 const arm=new T.BoxGeometry()
 const dummy=new T.Object3D()
 function batch(geo,items,material=plain){
  if(!items.length)return
  const instanceGeo=new T.BufferGeometry()
  instanceGeo.index=geo.index;instanceGeo.attributes={...geo.attributes}
  instanceGeo.setAttribute('fanColorPhase',new T.InstancedBufferAttribute(Float32Array.from(items,v=>v[9]),1))
  const mesh=new T.InstancedMesh(instanceGeo,material,items.length)
  items.forEach(([x,y,z,w,h,d,color,angle,tilt],i)=>{
   dummy.position.set(x,y,z)
   dummy.scale.set(w,h,d)
   dummy.rotation.set(0,angle,tilt,'YXZ')
   dummy.updateMatrix()
   mesh.setMatrixAt(i,dummy.matrix)
   mesh.setColorAt(i,new T.Color(color))
  })
  bowl.add(mesh)
 }
 let total=0
 tiers.forEach(([r,h,r2,h2,rows],tier)=>{
  for(let side=0;side<4;side++){
   const {solid,jersey,scarf}=groups[Math.floor(side/2)]
   const bodies=[],heads=[],arms=[],hair=[],scarves=[],striped=[],hands=[]
   for(let row=0;row<rows;row++){
    const f=(row+.45)/rows,radius=r+(r2-r)*f
    const height=h+(h2-h)*f
    for(let section=0;section<16;section++){
     const start=side*64+section*4
     const left=point(start,radius,height),right=point(start+4,radius,height)
     const width=left.distanceTo(right)
     const seats=Math.floor((width-.65)/.505)
     for(let i=0;i<seats;i++){
      const frac=.5+((i+.5+random()*.16)/seats-.5)*(1-.65/width)
      const u=section*4+frac*4
      if(Math.abs(row-rows*.42)<1.5 && u%8<1.65)continue
      const p=point(start+frac*4,radius,height)
      const underBanner=side%2===0?Math.abs(p.x)<21.5:Math.abs(p.z)<24.6
      if(tier===1&&underBanner&&height>13.8&&height<25.7)continue
      const yaw=Math.atan2(-p.x,-p.z)
      const y=height+.35+random()*.16
      const shade=new T.Color().setScalar(.68+.32*random())
      const skin=pick(faces)
      const phase=p.x*3.41+p.z*1.72
      const kit=random()<.47
      const raised=random()<.35
      const hasScarf=raised&&i%3===0
      const top=kit?striped:bodies
      top.push([p.x,y,p.z,.45,.69,.33,shade,yaw,random()*.12-.06,phase])
      heads.push([p.x,y+.47,p.z,.265,.34,.285,skin,yaw,0,phase])
      hair.push([p.x,y+.555,p.z,.296,.225,.315,pick([0x181314,0x45291d,0x36251f,0xcb9e64,0x141925]),yaw,0,phase])
      if(hasScarf)scarves.push([p.x,y+.90,p.z,.99,.168,.036,0xffffff,yaw,0,phase])
      for(const sign of [-1,1]){
       const dx=sign*Math.cos(yaw),dz=-sign*Math.sin(yaw)
       const reach=raised?.287:.207
       arms.push([p.x+dx*reach,y+(raised?.54:0),p.z+dz*reach,
        .105,raised?.685:.54,.105,skin,yaw,sign*(raised?-.33:.08),phase])
       if(raised)hands.push([p.x+dx*.394,y+.86,p.z+dz*.394,.128,.155,.12,skin,yaw,0,phase])
      }
      }
    }
   }
   batch(body,bodies,solid);batch(body,striped,jersey.material)
   batch(head,heads);batch(head,hair);batch(arm,arms)
   batch(head,hands);batch(arm,scarves,scarf.material)
   total+=heads.length
  }
 })
 return total
}
