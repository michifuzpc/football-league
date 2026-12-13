const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}

export function celebrate(game,squad,shot){
 const {hero,style,sign}=game.goal
 const model=squad[game.players.indexOf(hero)]
 const {root}=model
 const t=(1.65-game.wait)*2
 const pose=smooth((t-.72)/.65)
 const run=1-smooth(t/1.2)
 const forward=hero.x<0?1:-1
 const travel=3.2*(1-run)
 const x=hero.x+forward*travel,z=hero.z-sign*travel*.42
 root.position.set(x,.02,z)
 root.rotation.y=Math.atan2(forward,-sign*.42)
 // Travelling frontal que se cierra sobre el gesto.
 const angle=root.rotation.y+Math.PI+.28-.17*t
 const distance=3.9-(style===0?1.05:2.12)*smooth(t/2.3)
 const cx=x-Math.sin(angle)*distance,cz=z-Math.cos(angle)*distance
 shot(cx,1.18+.35*pose,cz,x,1.02+(style===0?.1:.37)*pose,z,36)
 for(const other of squad){
  if(other===model)continue
  const dx=other.root.position.x-x,dz=other.root.position.z-z
  const depth=(dx*(cx-x)+dz*(cz-z))/distance
  if(depth>-.3&&depth<distance&&Math.abs(dx*(cz-z)-dz*(cx-x))<distance*.85)other.root.visible=false
 }
}
