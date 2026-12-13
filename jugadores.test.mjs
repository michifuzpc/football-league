import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const read=name=>readFileSync(new URL('./public/jugadores/'+name,import.meta.url))
test('plantilla completa, clips del partido e índices de detalle válidos',async()=>{
 const roster=JSON.parse(read('inventario.json'))
 assert.equal(roster.length,22)
 for(const [i,entry] of roster.entries()){
  const id=(i<11?'local':'rival')+String(i%11+1).padStart(2,'0')
  assert.equal(entry.archivo,'modelos/'+id+'.glb')
  const bytes=gunzipSync(read(id+'.glb.gz'))
  const data=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
  const clips=new Set(data.animations.map(a=>a.name))
  for(const name of ['Reposo','Caminar','Correr','Conducción corta','Carrera con balón','Pase','Tiro','Levantada con empeine','Festejo · Baile','Festejo · A dormir','Festejo · Manos a las orejas','Festejo · Brazos al cielo',...(i%11?[]:['Despeje en carrera','Atajada'])])assert.ok(clips.has(name),id+' '+name)
  const b=read(id+'.lod'),indices=new Uint32Array(b.buffer,b.byteOffset,b.byteLength/4)
  let offset=0
  for(const mesh of data.parser.json.meshes){
   const size=indices[offset++]
   const count=data.parser.json.accessors[mesh.primitives[0].attributes.POSITION].count
   assert.ok(size>0&&size%3===0)
   assert.ok(indices.subarray(offset,offset+size).every(n=>n<count))
   offset+=size
  }
  assert.equal(offset,indices.length)
 }
})
