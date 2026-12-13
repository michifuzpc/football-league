// Rectángulos en píxeles de la lámina original, en orden de rotación.
window.createSponsors = function(sheet) {
const boards = [
  ['Pragmatic', 24, 150, 345, 120],
  ['Holistec', 475, 121, 177, 177],
  ['GPerú', 761, 118, 338, 182],
  ['PJG System', 27, 404, 338, 107],
  ['Imports King', 486, 380, 152, 156],
  ['Anthony Baldoceda', 760, 395, 338, 125]
]
const placements = {
  vallas: boards,
  anuncio: boards.slice(0, 2),
  tifo: [boards[5]],
  gol: [boards[3]],
  estadisticas: [['Benchips']]
}
const atlas = new Image()
atlas.src = sheet
const ready = atlas.decode()

// El mismo lienzo sirve para el HUD, la grabación o una textura del estadio.
function draw(ctx, [name, sx, sy, sw, sh], x, y, w, h) {
  ctx.save()
  ctx.fillStyle = 'white'
  ctx.fillRect(x, y, w, h)
  if (sw) {
    const scale = Math.min(w / sw, h / sh)
    ctx.drawImage(atlas, sx, sy, sw, sh, x+(w-sw*scale)/2, y+(h-sh*scale)/2, sw*scale, sh*scale)
  } else {
    ctx.fillStyle = '#12234a'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = 'bold ' + Math.min(w/5, h/2) + 'px sans-serif'
    ctx.fillText(name, x+w/2, y+h/2)
  }
  ctx.restore()
}
return {ready, placements, draw}
}
