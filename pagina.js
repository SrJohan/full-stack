// La página de Full Stack. Los textos y los dibujos vienen de datos.js, que sale del propio juego.
const $ = (s) => document.querySelector(s)
const crear = (etiqueta, clase, texto) => {
  const e = document.createElement(etiqueta)
  if (clase) e.className = clase
  if (texto) e.textContent = texto
  return e
}
/** Dibujo animado del juego: una tira de 32 cuadros que se ve de uno en uno. */
const tira = (tipo, id) => {
  const caja = crear('span', 'tira')
  const img = crear('img')
  img.src = `img/${tipo}/${id}.webp`
  img.alt = ''
  img.width = 3584
  img.height = tipo === 'cartas' ? 156 : 120
  caja.append(img)
  return caja
}
const naipe = (c, etiqueta = 'button') => {
  const b = crear(etiqueta, 'naipe')
  if (etiqueta === 'button') b.setAttribute('aria-label', `Carta ${c.titulo}`)
  b.append(tira('cartas', c.dibujo))
  return b
}
const alguna = (l) => l[(Math.random() * l.length) | 0]
const barajar = (l) =>
  l
    .map((x) => [Math.random(), x])
    .sort((a, b) => a[0] - b[0])
    .map((x) => x[1])

/* ---- Combate de la portada ---- */
const VIDA = 600
const jefe = $('#jefe')
const mesa = $('#mesa')
let vida, racha, estados

const decir = (t) => ($('#voz').textContent = t)
function pintarVida() {
  $('.barra i').style.width = (vida / VIDA) * 100 + '%'
  $('.barra span').textContent = vida
  $('.barra').setAttribute('aria-valuenow', vida)
}
function empezar() {
  vida = VIDA
  racha = 0
  estados = DATOS.mano.map(() => '')
  jefe.className = 'cuerpo'
  jefe.replaceChildren(tira('figuras', 'monolito'))
  pintarVida()
  decir(DATOS.voz.hola[0])
}
function boton(texto, alPulsar) {
  const b = crear('button', 'boton oro', texto)
  b.onclick = alPulsar
  return b
}
/** `foco`: tras una jugada, el teclado sigue en la mesa. */
function repartir(foco) {
  const quedan = estados.includes('')
  const caja = crear('div', 'reparto')
  const texto = crear('div')
  const mano = crear('div', 'mano')
  let seguir
  if (!vida) {
    texto.append(crear('h3', '', '¡Has tumbado al Monolito!'), crear('p', '', `En el juego te esperan ${DATOS.modulos.flatMap((m) => m.mundos).length - 1} jefes más.`))
    seguir = boton('Otra vez', () => (empezar(), repartir(true)))
  } else if (!quedan) {
    texto.append(crear('h3', '', 'El Monolito sigue en pie'), crear('p', '', 'Te has quedado sin cartas.'))
    seguir = boton('Barajar y volver', () => (empezar(), repartir(true)))
  } else {
    const p = racha ? `Racha de ${racha}. El próximo acierto hace ${100 * (racha + 1)} de daño.` : 'Tres aciertos seguidos y cae.'
    texto.append(crear('h3', '', 'Te toca: elige una carta'), crear('p', '', p))
  }
  if (seguir) {
    seguir.style.justifySelf = 'start'
    texto.append(seguir)
  }
  DATOS.mano.forEach((c, i) => {
    const b = naipe(c)
    b.disabled = !!estados[i] || !vida
    if (estados[i]) b.classList.add(estados[i])
    b.onclick = () => preguntar(i)
    mano.append(b)
  })
  caja.append(texto, mano)
  mesa.replaceChildren(caja)
  if (foco) (seguir ?? mano.querySelector('button:not(:disabled)')).focus({ preventScroll: true })
}
function preguntar(i) {
  const c = DATOS.mano[i]
  const caja = crear('div', 'pregunta')
  const h = crear('h2', '', c.pregunta)
  h.tabIndex = -1
  const lado = crear('div', 'opciones')
  // En los datos, la primera opción es la buena
  barajar(c.opciones).forEach((o, n) => {
    const b = crear('button', '', o)
    b.dataset.l = 'ABC'[n]
    b.onclick = () => resolver(i, o === c.opciones[0], b, lado)
    lado.append(b)
  })
  caja.append(naipe(c, 'div'), h, lado)
  mesa.replaceChildren(caja)
  h.focus({ preventScroll: true })
}
function resolver(i, bien, pulsado, lado) {
  const c = DATOS.mano[i]
  estados[i] = bien ? 'bien' : 'mal'
  pulsado.classList.add(estados[i])
  const explica = crear('div', 'explica')
  explica.append(crear('b', '', bien ? '¡Bien!' : `Era: ${c.opciones[0]}`), crear('p', '', c.explicacion))
  const seguir = boton('Seguir', () => repartir(true))
  explica.append(seguir)
  lado.replaceChildren(pulsado, explica)
  pulsado.disabled = true
  seguir.focus({ preventScroll: true })
  if (!bien) {
    racha = 0
    return decir(alguna(DATOS.voz.fallo))
  }
  racha++
  const dano = Math.min(vida, 100 * racha)
  vida -= dano
  pintarVida()
  const n = crear('span', 'golpe', '-' + dano)
  jefe.append(n)
  setTimeout(() => n.remove(), 1100)
  jefe.classList.remove('dado')
  void jefe.offsetWidth
  jefe.classList.add('dado')
  if (!vida) setTimeout(() => vida || jefe.classList.add('vencido'), 500)
  decir(vida ? alguna(DATOS.voz.golpe) : DATOS.voz.muere[0])
}
empezar()
repartir()

/* ---- Vídeos de la partida ---- */
const calma = matchMedia('(prefers-reduced-motion: reduce)').matches
let quieto = calma
const videos = [...document.querySelectorAll('.movil')].map((caja) => {
  const v = crear('video')
  Object.assign(v, {
    src: `video/${caja.dataset.video}.mp4`,
    poster: `video/${caja.dataset.video}.jpg`,
    muted: true,
    loop: true,
    playsInline: true,
    preload: 'none',
  })
  v.setAttribute('playsinline', '')
  caja.append(v)
  const nombre = caja.getAttribute('aria-label').split(': ')[1]
  const estado = { v, parado: quieto, visto: false }
  estado.poner = () => {
    caja.classList.toggle('parado', estado.parado)
    caja.setAttribute('aria-label', `${estado.parado ? 'Ver' : 'Parar'} el vídeo: ${nombre}`)
    if (estado.visto && !estado.parado) v.play().catch(() => {})
    else v.pause()
  }
  caja.onclick = () => ((estado.parado = !estado.parado), estado.poner())
  new IntersectionObserver(([e]) => ((estado.visto = e.isIntersecting), estado.poner()), { threshold: 0.35 }).observe(caja)
  return estado
})

/* El camino de puntos va de parada en parada por el hueco del centro */
function trazar() {
  const svg = $('.camino')
  const o = svg.getBoundingClientRect()
  const nodos = [...document.querySelectorAll('.nodo')].map((n) => n.getBoundingClientRect())
  const medio = o.width / 2
  let d = ''
  if (innerWidth > 900)
    nodos.slice(1).forEach((b, i) => {
      const a = nodos[i]
      const y = (r) => Math.round(r.top + r.height / 2 - o.top)
      const x = (r) => Math.round((r.left - o.left < medio ? r.right : r.left) - o.left)
      d += `M${x(a)} ${y(a)}H${medio}V${y(b)}H${x(b)}`
    })
  svg.firstElementChild.setAttribute('d', d)
}
new ResizeObserver(trazar).observe($('.ruta'))

/* ---- Mundos ---- */
const marcar = (caja, n) => [...caja.children].forEach((b, i) => b.setAttribute('aria-pressed', i === n))
function verMundo(m, n) {
  const w = DATOS.modulos[m].mundos[n]
  $('#mundo').style.backgroundImage = `url(img/escenas/${w.dibujo}.webp)`
  $('#mundo-jefe').replaceChildren(tira('figuras', w.dibujo))
  $('#mundo-quien').textContent = w.jefe
  $('#mundo-frase').textContent = w.frase
  $('#mundo-nombre').textContent = w.nombre
  marcar($('#paradas'), n)
}
function verModulo(m) {
  marcar($('#modulos'), m)
  $('#paradas').replaceChildren(
    ...DATOS.modulos[m].mundos.map((w, n) => {
      const b = crear('button', '', String(n + 1))
      b.setAttribute('aria-label', w.nombre)
      b.onclick = () => verMundo(m, n)
      return b
    }),
  )
  verMundo(m, 0)
}
$('#modulos').replaceChildren(
  ...DATOS.modulos.map((m, i) => {
    const b = crear('button', '', m.nombre)
    b.onclick = () => {
      verModulo(i)
      $('#mundo').scrollIntoView({ behavior: calma ? 'auto' : 'smooth', block: 'start' })
    }
    return b
  }),
)
verModulo(1)

/* ---- Cartas ---- */
function verCarta(i) {
  const c = DATOS.cartas[i]
  $('#grande').replaceChildren(naipe(c, 'div'))
  $('#carta-quien').textContent = c.titulo
  $('#carta-texto').textContent = c.texto
  $('#carta-codigo').textContent = c.codigo ?? ''
  $('#carta-codigo').hidden = !c.codigo
  marcar($('#mazo'), i)
}
DATOS.cartas.forEach((c, i) => {
  const b = naipe(c)
  b.onclick = () => {
    verCarta(i)
    // En el móvil, la carta grande queda más arriba
    if ($('.ficha').getBoundingClientRect().top < 0) $('.ficha').scrollIntoView({ block: 'start' })
  }
  $('#mazo').append(b)
})
verCarta(0)

$('#hoguera').append(tira('figuras', 'bit'), tira('figuras', 'fuego'), tira('figuras', 'punto'))

/* Lo que no se ve no se anima */
const mirar = new IntersectionObserver((l) => l.forEach((e) => e.target.classList.toggle('lejos', !e.isIntersecting)))
document.querySelectorAll('header, main > section, footer').forEach((s) => mirar.observe(s))
const ponerQuieto = () => {
  document.body.classList.toggle('quieto', quieto)
  $('#quieto').setAttribute('aria-pressed', quieto)
  videos.forEach((v) => ((v.parado = quieto), v.poner()))
}
$('#quieto').onclick = () => ((quieto = !quieto), ponerQuieto())
if (calma) $('#quieto').hidden = true
