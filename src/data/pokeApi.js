// Pide Pokémon al azar a la PokeAPI (https://pokeapi.co)

const NUM_POKEMON_DEX = 1025 // Pokédex nacional completa

const TRADUCCION_TIPOS = {
  normal: { es: 'Normal', emoji: '⭐' },
  fire: { es: 'Fuego', emoji: '🔥' },
  water: { es: 'Agua', emoji: '💧' },
  electric: { es: 'Eléctrico', emoji: '⚡' },
  grass: { es: 'Planta', emoji: '🌿' },
  ice: { es: 'Hielo', emoji: '❄️' },
  fighting: { es: 'Lucha', emoji: '🥊' },
  poison: { es: 'Veneno', emoji: '☠️' },
  ground: { es: 'Tierra', emoji: '🏜️' },
  flying: { es: 'Volador', emoji: '🕊️' },
  psychic: { es: 'Psíquico', emoji: '🔮' },
  bug: { es: 'Bicho', emoji: '🐛' },
  rock: { es: 'Roca', emoji: '🪨' },
  ghost: { es: 'Fantasma', emoji: '👻' },
  dragon: { es: 'Dragón', emoji: '🐉' },
  dark: { es: 'Siniestro', emoji: '🌑' },
  steel: { es: 'Acero', emoji: '🛡️' },
  fairy: { es: 'Hada', emoji: '🧚' },
}

const ETIQUETAS_STAT = [
  { clave: 'hp', label: 'HP' },
  { clave: 'attack', label: 'Attack' },
  { clave: 'defense', label: 'Defense' },
  { clave: 'special-attack', label: 'Special-attack' },
  { clave: 'special-defense', label: 'Special-defense' },
  { clave: 'speed', label: 'Speed' },
]

// Nombres especiales que se escriben distinto
const NOMBRES_ESPECIALES = {
  'mr-mime': 'Mr. Mime',
  'mr-rime': 'Mr. Rime',
  'mime-jr': 'Mime Jr.',
  'ho-oh': 'Ho-Oh',
  'porygon-z': 'Porygon-Z',
  'jangmo-o': 'Jangmo-o',
  'hakamo-o': 'Hakamo-o',
  'kommo-o': 'Kommo-o',
  'type-null': 'Type: Null',
  'tapu-koko': 'Tapu Koko',
  'tapu-lele': 'Tapu Lele',
  'tapu-bulu': 'Tapu Bulu',
  'tapu-fini': 'Tapu Fini',
  'nidoran-f': 'Nidoran♀',
  'nidoran-m': 'Nidoran♂',
}

// Pone en mayúscula la primera letra de cada palabra del nombre
function formatearNombre(nombreApi) {
  if (NOMBRES_ESPECIALES[nombreApi]) return NOMBRES_ESPECIALES[nombreApi]
  return nombreApi
    .split('-')
    .map((parte) => parte.charAt(0).toUpperCase() + parte.slice(1))
    .join(' ')
}

// Junta el emoji con el nombre del tipo en español
function etiquetaTipo(nombreIngles) {
  const t = TRADUCCION_TIPOS[nombreIngles]
  return t ? `${t.emoji} ${t.es}` : nombreIngles
}

// Guarda los tipos en caché para no pedirlos de nuevo
const cacheRelacionesTipo = new Map()

async function obtenerRelacionesTipo(nombreIngles) {
  if (cacheRelacionesTipo.has(nombreIngles)) return cacheRelacionesTipo.get(nombreIngles)
  // Guardamos la promesa para que no se pida dos veces el mismo tipo
  const promesa = fetch(`https://pokeapi.co/api/v2/type/${nombreIngles}`)
    .then((resp) => {
      if (!resp.ok) throw new Error(`No se pudo obtener el tipo "${nombreIngles}"`)
      return resp.json()
    })
    .then((data) => data.damage_relations)
  cacheRelacionesTipo.set(nombreIngles, promesa)
  return promesa
}

// Junta los tipos del Pokémon para saber sus debilidades
async function calcularDebilidades(tiposIngles) {
  const relacionesPorTipo = await Promise.all(tiposIngles.map(obtenerRelacionesTipo))
  const multiplicador = new Map()
  for (const relaciones of relacionesPorTipo) {
    relaciones.double_damage_from.forEach((t) => multiplicador.set(t.name, (multiplicador.get(t.name) ?? 1) * 2))
    relaciones.half_damage_from.forEach((t) => multiplicador.set(t.name, (multiplicador.get(t.name) ?? 1) * 0.5))
    relaciones.no_damage_from.forEach((t) => multiplicador.set(t.name, 0))
  }
  return [...multiplicador.entries()].filter(([, mult]) => mult > 1).map(([tipo]) => etiquetaTipo(tipo))
}

// Pide un Pokémon a la PokeAPI y lo deja listo para usar en la app
async function obtenerPokemonPorId(id) {
  const resp = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
  if (!resp.ok) throw new Error(`No se pudo obtener el Pokémon #${id}`)
  const data = await resp.json()

  const tiposIngles = [...data.types].sort((a, b) => a.slot - b.slot).map((t) => t.type.name)
  const [types, weaknesses] = await Promise.all([
    tiposIngles.map(etiquetaTipo),
    calcularDebilidades(tiposIngles),
  ])

  const stats = ETIQUETAS_STAT.map(({ clave, label }) => ({
    label,
    value: data.stats.find((s) => s.stat.name === clave)?.base_stat ?? 0,
    max: 255, // tope real de una estadística base
  }))

  const sprites = data.sprites
  const img =
    sprites?.other?.home?.front_default ||
    sprites?.other?.['official-artwork']?.front_default ||
    sprites?.front_default

  return {
    id: data.id,
    name: formatearNombre(data.name),
    img,
    types,
    weaknesses,
    gradient: TRADUCCION_TIPOS[tiposIngles[0]]?.es ?? 'Normal',
    stats,
  }
}

// Elige números de Pokémon al azar sin repetir
function idsAlAzar(cantidad, excluir) {
  const ids = new Set()
  while (ids.size < cantidad) {
    const candidato = 1 + Math.floor(Math.random() * NUM_POKEMON_DEX)
    if (!excluir.has(candidato)) ids.add(candidato)
  }
  return [...ids]
}

// Trae varios Pokémon al azar sin repetir los del reparto anterior
export async function obtenerPokemonAlAzar(cantidad, excluirIds = new Set()) {
  const ids = idsAlAzar(cantidad, excluirIds)
  return Promise.all(ids.map(obtenerPokemonPorId))
}
