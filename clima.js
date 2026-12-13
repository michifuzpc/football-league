import * as T from 'three'

// Cada segmento tiene dos vértices con la misma semilla. El viento desplaza
// la cola de la gota y el test de profundidad la oculta detrás de los modelos.
function lluvia(){
 const count=26000
 const positions=new Float32Array(count*6)
 for(let i=0;i<count;i++){
  const seed=[Math.random()*98-49,Math.random(),Math.random()*135-15]
  positions.set(seed,i*6)
  positions.set(seed,i*6+3)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.BufferAttribute(positions,3))
 const material=new T.ShaderMaterial({
  uniforms:{elapsed:{value:0},strength:{value:0}},
  transparent:true,depthWrite:false,
  vertexShader:`
   uniform float elapsed;
   varying float opacity;
   void main(){
    float tail=mod(float(gl_VertexID),2.);
    float speed=15.+4.*fract(position.x*5.32);
    float h=37.*fract(position.y-elapsed*speed/37.)+tail*.42;
    vec3 p=vec3(position.x-.24*h,h,position.z+.09*h);
    vec4 eye=modelViewMatrix*vec4(p,1.);
    float d=-eye.z;
    opacity=(1.-tail*.8)*smoothstep(2.,9.,d)*(1.-smoothstep(26.,52.,d));
    gl_Position=projectionMatrix*eye;
   }`,
  fragmentShader:`
   varying float opacity;
   uniform float strength;
   void main(){
    gl_FragColor=vec4(.86,.94,1.,opacity*strength*.61);
   }`
 })
 const rain=new T.LineSegments(geometry,material)
 rain.frustumCulled=false
 return rain
}

export function createWeather(scene,sun,shade,button){
 const rain=lluvia()
 scene.add(rain)
 const sky=scene.background.clone(),fog=scene.fog.color.clone(),light=sun.color.clone()
 const clouds=new T.Color(0x687e96),mist=new T.Color(0x8fa7bc),cool=new T.Color(0xc7dbff)
 const intensity=sun.intensity,density=scene.fog.density,opacity=shade.opacity
 let elapsed,level,target,manual
 function render(){
  const mix=T.MathUtils.smoothstep(level,0,1)
  scene.background.copy(sky).lerp(clouds,mix)
  scene.fog.color.copy(fog).lerp(mist,mix)
  scene.fog.density=density+.009*mix
  sun.intensity=intensity*(1-.74*mix)
  sun.color.copy(light).lerp(cool,mix)
  shade.opacity=opacity*(1-.65*mix)
  const strength=T.MathUtils.smoothstep(level,.27,1)
  rain.visible=strength>0
  rain.material.uniforms.elapsed.value=elapsed
  rain.material.uniforms.strength.value=strength
  const label=level===0?'☀ Sol':level===1?'☂ Lluvia':target?'Sol → Lluvia':'Lluvia → Sol'
  if(button.textContent!==label)button.textContent=label
  button.title=target?'Volver al sol (T)':'Activar lluvia (T)'
 }
 function reset(){
  elapsed=level=target=0
  manual=false
  render()
 }
 function toggle(){
  manual=true
  target=1-target
  render()
 }
 function update(dt){
  elapsed+=dt
  if(!manual&&elapsed>=10)target=1
  level=T.MathUtils.clamp(level+(target?dt:-dt)/4,0,1)
  render()
 }
 reset()
 return {reset,toggle,update,get raining(){return level>.35}}
}
