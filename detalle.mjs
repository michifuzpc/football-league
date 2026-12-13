import fs from 'node:fs'
import z from 'node:zlib'
import {MeshoptSimplifier} from 'three/addons/libs/meshopt_simplifier.module.js'
await MeshoptSimplifier.ready
const dir='public/jugadores/'
for(const file of fs.readdirSync(dir).filter(f=>f.endsWith('.glb.gz'))){
 const b=z.gunzipSync(fs.readFileSync(dir+file))
 const n=b.readUInt32LE(12),g=JSON.parse(b.toString('utf8',20,20+n))
 function read(id){
  const a=g.accessors[id],v=g.bufferViews[a.bufferView]
  const Type=({5123:Uint16Array,5125:Uint32Array,5126:Float32Array})[a.componentType]
  return new Type(b.buffer,b.byteOffset+28+n+(v.byteOffset||0)+(a.byteOffset||0),a.count*(a.type==='VEC3'?3:1))
 }
 const parts=[]
 for(const m of g.meshes){
  const p=m.primitives[0],indices=read(p.indices)
  const [lod]=MeshoptSimplifier.simplify(indices,read(p.attributes.POSITION),3,3*Math.floor(indices.length*.04),.03)
  parts.push(Buffer.from(new Uint32Array([lod.length]).buffer),Buffer.from(new Uint32Array(lod).buffer))
 }
 fs.writeFileSync(dir+file.replace('.glb.gz','.lod'),Buffer.concat(parts))
}
