import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import inventory from './public/jugadores/inventario.json'

const loader=new GLTFLoader()
const directory='public/jugadores/'
const parties=['Festejo · Baile','Festejo · Manos a las orejas','Festejo · Brazos al cielo','Festejo · A dormir']
async function fetchAsset(path){
 const response=await fetch(directory+path)
 if(!response.ok)throw new Error(path)
 return response
}
async function load(entry,cinematic=false){
 const name=entry.archivo.split('/').pop()
 const [file,lod]=await Promise.all([fetchAsset(name+'.gz'),cinematic?null:fetchAsset(name.replace('.glb','.lod'))])
 const bytes=await new Response(file.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 const data=await loader.parseAsync(bytes,'')
 const indices=lod?new Uint32Array(await lod.arrayBuffer()):null
 const levels=[]
 let start=0
 for(let i=0;indices&&i<data.parser.json.meshes.length;i++){
  const count=indices[start++]
  levels.push(new T.BufferAttribute(indices.subarray(start,start+count),1))
  start+=count
 }
 const root=data.scene
 root.name=name
 root.getObjectByName('Balon').removeFromParent()
 const meshes=[]
 root.traverse(o=>{
  if(!o.isMesh)return
  o.geometry.computeVertexNormals()
  if(o.isSkinnedMesh)o.frustumCulled=false
  if(cinematic)return
  const low=levels[data.parser.associations.get(o).meshes]
  meshes.push({geo:o.geometry,high:o.geometry.index,low})
 })
 const mixer=new T.AnimationMixer(root)
 const actions=new Map()
 for(const clip of data.animations){
  clip.tracks=clip.tracks.filter(t=>!t.name.startsWith('Balon.'))
  // El motor del partido controla el avance en metros. Conservar el balanceo vertical.
  const pelvis=clip.tracks.find(t=>t.name==='Pelvis.position')
  if(pelvis&&!cinematic)for(let i=2;i<pelvis.values.length;i+=3)pelvis.values[i]=0
  actions.set(clip.name,mixer.clipAction(clip))
 }
 if(cinematic)return {root,actions,mixer}
 let current,previousPlayer
 function animate(p,game,dt){
  if(previousPlayer!==p){
   mixer.stopAllAction();current=null;previousPlayer=p
   root.rotation.y=Math.atan2(p.dx,p.dz)
  }
  let name='Reposo',speed=1,offset=0,once=false
  const goal=game.goal
  if(goal&&goal.hero===p&&game.wait<=1.65){
   const t=(1.65-game.wait)*2
   name=t<.78?'Correr':parties[goal.style]
   if(t>=.78){once=true;speed=actions.get(name).getClip().duration/2.52}
  }else if(goal){
   if(goal.side===p.team)name='Festejo · Brazos al cielo'
  }else if(p.motionTime>0){
   name=p.motion;once=true
   offset=entry.animaciones.find(a=>a.nombre===name)?.contacto_s||0
  }else if(!game.setPiece&&p.speed>.1){
   if(game.owner===p){
    name=p.speed>7?'Carrera con balón':'Conducción corta'
    speed=Math.min(1.65,p.speed/(p.speed>7?4.55:2.54))
   }else{
    name=p.speed<3?'Caminar':'Correr'
    speed=T.MathUtils.clamp(p.speed/(p.speed<3?1.6:6.5),.7,1.45)
   }
  }
  const next=actions.get(name)??actions.get('Reposo')
  if(next!==current){
   next.reset().setLoop(once?T.LoopOnce:T.LoopRepeat,once?1:Infinity)
   next.clampWhenFinished=once
   next.time=offset
   if(current){
    if(!once&&/^(Caminar|Correr|Carrera|Conducción)/.test(current.getClip().name)&&/^(Caminar|Correr|Carrera|Conducción)/.test(name)){
     next.time=current.time/current.getClip().duration*next.getClip().duration
    }
    next.crossFadeFrom(current,offset?.055:.17,false)
   }
   next.play()
   current=next
  }
  next.timeScale=speed
  mixer.update(dt)
  root.position.set(p.x,.012,p.z)
  const turn=Math.atan2(p.dx,p.dz)-root.rotation.y
  root.rotation.y+=Math.atan2(Math.sin(turn),Math.cos(turn))*(1-Math.exp(-20*dt))
  root.visible=true
 }
 function detail(camera){
  const near=root.position.distanceToSquared(camera.position)<144
  for(const {geo,high,low} of meshes)geo.index=near?high:low
 }
 return {root,animate,detail}
}

export async function loadSquad(progress){
 const squad=[]
 let cursor=0,done=0
 async function worker(){
  while(cursor<inventory.length){
   const i=cursor++
   squad[i]=await load(inventory[i])
   progress(++done)
  }
 }
 await Promise.all(Array.from({length:4},worker))
 return squad
}

// Copias independientes para que los colores de 1994 no afecten al partido.
export async function cinemaActor(id,role){
 const {root,actions,mixer}=await load(inventory[id],true)
 const keeper=role==='keeper',italy=role==='italy'
 const shirt=new T.Color(keeper?0x20252f:italy?0x1346bc:0xffcf12)
 const shorts=new T.Color(keeper?0x161926:italy?0xfffbee:0x183faf)
 const trim=new T.Color(keeper?0xb9bfc7:italy?0xfafaff:0x00874e)
 root.traverse(mesh=>{
  if(!mesh.isMesh||mesh.name==='Cabeza'||mesh.name.startsWith('Botin'))return
  const attr=mesh.geometry.attributes.color
  const bottom=mesh.name.startsWith('Muslo')||mesh.parent.name==='Pelvis'
  const sock=mesh.name.startsWith('Pierna')
  const forearm=mesh.name.startsWith('Antebrazo')
  if(forearm&&!keeper)return
  const c=new T.Color()
  for(let i=0;i<attr.count;i++){
   c.fromBufferAttribute(attr,i)
   const {r,g,b}=c
   const pale=b>.35&&g>.35&&r>.35
   const navy=b>r*1.4&&b>g
   const red=r>g*4&&r>b*3
   const lime=g>r*1.4&&g>b*3
   if(keeper){
    if(lime)c.copy(shirt).multiplyScalar(.55+g*.6)
   }else if(bottom){
    if(italy?navy:pale)c.copy(shorts).multiplyScalar(italy?Math.min(1.1,b*32):b*1.3)
   }else if(sock){
    if(italy?navy:red)c.copy(italy?shirt:trim).multiplyScalar(italy?b*2.2:r*2.2)
   }else if(italy?navy:red){
    c.copy(shirt).multiplyScalar(italy?(g>b*.4?.95:Math.min(b*20,1.2)):Math.min(r*2.25,1.2))
   }else if(!italy&&pale)c.copy(trim)
   attr.setXYZ(i,c.r,c.g,c.b)
  }
 })
 const clip=actions.get(keeper?'Atajada':italy?'Penal':'Festejo · Brazos al cielo')
 clip.setLoop(T.LoopOnce,1).play()
 clip.clampWhenFinished=true
 const pelvis=root.getObjectByName('Pelvis')
 const head=root.getObjectByName('Cabeza')
 const torso=root.getObjectByName('Torso')
 const baseHead=head.quaternion.clone(),baseTorso=torso.quaternion.clone()
 const baseHip=pelvis.position.clone()
 function sample(seconds){
  head.quaternion.copy(baseHead)
  torso.quaternion.copy(baseTorso)
  pelvis.position.copy(baseHip)
  clip.paused=false
  mixer.setTime(Math.max(0,Math.min(clip.getClip().duration-.001,seconds)))
  baseHead.copy(head.quaternion)
  baseTorso.copy(torso.quaternion)
  baseHip.copy(pelvis.position)
 }
 return {root,pelvis,head,torso,sample}
}
