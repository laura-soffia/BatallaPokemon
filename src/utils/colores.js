// Colores para cada tipo de Pokémon
const COLORES_TIPO = {
  Agua: { fondo: '#0ea5e9', borde: '#7dd3fc', texto: '#ffffff' },
  Fuego: { fondo: '#ea580c', borde: '#fdba74', texto: '#ffffff' },
  Planta: { fondo: '#16a34a', borde: '#86efac', texto: '#ffffff' },
  Eléctrico: { fondo: '#eab308', borde: '#fde68a', texto: '#1a1400' },
  Hielo: { fondo: '#0891b2', borde: '#a5f3fc', texto: '#ffffff' },
  Lucha: { fondo: '#b91c1c', borde: '#fca5a5', texto: '#ffffff' },
  Veneno: { fondo: '#7e22ce', borde: '#d8b4fe', texto: '#ffffff' },
  Tierra: { fondo: '#92400e', borde: '#fcd34d', texto: '#ffffff' },
  Volador: { fondo: '#4f46e5', borde: '#a5b4fc', texto: '#ffffff' },
  Psíquico: { fondo: '#be185d', borde: '#f9a8d4', texto: '#ffffff' },
  Bicho: { fondo: '#4d7c0f', borde: '#bef264', texto: '#ffffff' },
  Roca: { fondo: '#78716c', borde: '#d6d3d1', texto: '#ffffff' },
  Fantasma: { fondo: '#6d28d9', borde: '#c4b5fd', texto: '#ffffff' },
  Dragón: { fondo: '#4338ca', borde: '#a5b4fc', texto: '#ffffff' },
  Siniestro: { fondo: '#27272a', borde: '#a1a1aa', texto: '#ffffff' },
  Acero: { fondo: '#475569', borde: '#cbd5e1', texto: '#ffffff' },
  Hada: { fondo: '#e11d48', borde: '#fda4af', texto: '#ffffff' },
  Normal: { fondo: '#78716c', borde: '#d6d3d1', texto: '#ffffff' },
}

const COLOR_POR_DEFECTO = { fondo: '#334155', borde: '#94a3b8', texto: '#ffffff' }

function nombreTipo(etiqueta) {
  return etiqueta.split(' ').slice(1).join(' ')
}

// Da el color de un tipo para pintar texto o íconos
export function colorDeTipo(etiqueta) {
  return COLORES_TIPO[nombreTipo(etiqueta)] || COLOR_POR_DEFECTO
}

// Colores para las barras de estadísticas
const GRADIENTES_ESTADISTICA = {
  fire: 'linear-gradient(90deg, #ff5722, #ffb300)',
  electric: 'linear-gradient(90deg, #facc15, #fef08a)',
  grass: 'linear-gradient(90deg, #22c55e, #86efac)',
  water: 'linear-gradient(90deg, #0ea5e9, #7dd3fc)',
  dragon: 'linear-gradient(90deg, #8b5cf6, #f472b6)',
}

// Da el degradado de color según el tipo del Pokémon
export function gradienteCss(clave) {
  const colorTipo = COLORES_TIPO[clave]
  if (colorTipo) return `linear-gradient(90deg, ${colorTipo.fondo}, ${colorTipo.borde})`
  return GRADIENTES_ESTADISTICA[clave] || GRADIENTES_ESTADISTICA.fire
}
