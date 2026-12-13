const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export const repertoire={
 easy:'Pases sencillos y remates cercanos.',
 normal:'Añade paredes y cambios de ritmo. Anticipa tras 3 repeticiones.',
 hard:'Añade triangulaciones y tiros con efecto. Anticipa tras 2 repeticiones.'
}

// Cada partido conserva sus propias observaciones, incluso después de un gol.
export function tactics(level,players){
 const hard=level==='hard',basic=level==='easy'
 const threshold=hard?2:3
 const passes=new Map(),shots=[]
 let chain=[],receiver=null,runner=null
 function record(history,value){
  history.push(value)
  if(history.length>4)history.shift()
 }
 function predict(history=[]){
  if(basic||history.length<threshold)return null
  const last=history.at(-1)
  return history.filter(v=>v===last).length>=threshold?last:null
 }
 function reset(){
  chain=[];receiver=null;runner=null
 }
 function receive(p){
  if(p!==receiver)reset()
  receiver=null
 }
 function observePass(from,to){
  if(basic)return
  if(!passes.has(from))passes.set(from,[])
  record(passes.get(from),to)
 }
 function cover(owner,pressing){
  if(!owner||owner.team)return null
  const target=predict(passes.get(owner))
  if(!target)return null
  const x=target.x*.75+owner.x*.25,z=target.z*.75+owner.z*.25
  const marker=players.filter(p=>p.team&&p.slot&&p!==pressing)
   .sort((a,b)=>distance(a,{x,z})-distance(b,{x,z}))[0]
  return {marker,x,z}
 }
 function attack(p,hold,remaining){
  const range=Math.hypot(p.x,remaining)
  if(range<17)return {type:'shoot',curve:0}
  if(basic)return {type:'run'}
  if(hard&&range<25&&remaining>12)return {type:'shoot',curve:p.x<0?-1:1}
  const rivals=players.filter(q=>!q.team)
  const blocked=rivals.some(q=>q.z>=p.z&&q.z-p.z<7&&Math.abs(q.x-p.x)<3)
  const delay=chain.length?(hard?.14:.31):(hard?.55:1.05)
  if(hold>=delay&&chain.length<(hard?3:2)&&(blocked||chain.length||hold>1.65)){
   const options=players.filter(q=>q.team&&q.slot&&q!==p&&distance(q,p)>3&&distance(q,p)<21&&q.z>p.z-6)
   const score=q=>{
    const d=distance(q,p)
    const cutting=rivals.some(r=>{
     const t=((r.x-p.x)*(q.x-p.x)+(r.z-p.z)*(q.z-p.z))/(d*d)
     return t>.08&&t<1.08&&Math.hypot(r.x-p.x-t*(q.x-p.x),r.z-p.z-t*(q.z-p.z))<1.35
    })
    if(cutting)return -Infinity
    const bonus=q===chain[0]?(hard&&chain.length===1?-10:14):0
    return bonus+q.z-p.z-.48*d
   }
   const target=options.sort((a,b)=>score(b)-score(a))[0]
   if(target&&Number.isFinite(score(target))){
    chain.push(p);runner=p;receiver=target
    return {type:'pass',target}
   }
  }
  return {type:'run',burst:!blocked&&hold<1.45}
 }
 return {reset,receive,observePass,cover,attack,
  observeShot:aim=>record(shots,Math.sign(aim)),
  keeperBias:()=> (predict(shots)??0)*(hard?1.05:.65),
  get receiver(){return receiver},get runner(){return runner}}
}
