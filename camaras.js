// Coordenadas del campo en metros. El eje Z apunta desde el arco al lanzador.
export const cameras = [
  ['Transmisión', () => [23,12,17, 0,1,7.6, 32]],
  ['Táctica aérea', () => [0,29,10, 0,0,7.5, 43]],
  ['Tras el lanzador', ({x,z}) => [x+1.9,2.25,z+4.5, 0,1,5, 44]],
  ['Desde el arco', () => [2.9,1.65,.24, -.45,1.35,11, 61]],
  ['Lateral', () => [-18,2.5,8, 0,1.35,8, 34]],
  ['A ras de césped', () => [2.1,.31,18.5, -.3,1.45,5, 61]],
  ['Grúa orbital', ({time}) => {
    const angle = (time/13-.5)*Math.PI*1.22
    return [19*Math.sin(angle),7,7+19*Math.cos(angle), 0,1,7, 39]
  }],
  ['Estadio',()=>[226,183,-116,0,12,55,39]],
  ['Portería',()=>[9,1.68,-4.25,1.65,1.29,-.7,34]]
]
