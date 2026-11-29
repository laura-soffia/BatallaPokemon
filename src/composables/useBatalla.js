import { reactive, ref, computed } from 'vue'
import { POKEMON_POOL } from '../data/pokemon.js'

function barajar(lista) {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

function obtenerStat(pokemon, nombre) {
  return pokemon.stats.find((s) => s.label === nombre).value
}

function estadoInicialLuchador(etiquetaJugador) {
  return {
    pokemon: null,
    hpActual: 0,
    hpPorcentaje: 100,
    resultado: 'normal',
    animacion: 'normal',
    animKey: 0,
    badge: etiquetaJugador,
  }
}

// AVANCE 2: ya se reparten los equipos y se pueden inspeccionar los Pokémon,
// pero la función pelear() todavía NO resuelve el combate (eso queda para
// la siguiente entrega). Por ahora solo avisa que está en desarrollo.
export function useBatalla() {
  const p1Team = ref([])
  const p2Team = ref([])
  const p1Idx = ref(0)
  const p2Idx = ref(0)
  const p1Eliminados = ref([])
  const p2Eliminados = ref([])
  const ronda = ref(1)
  const peleando = ref(false)
  const partidaIniciada = ref(false)
  const pokemonInspeccionado = ref(null)
  const estadoCombateTexto = ref('Pulsa ¡Pelear! para iniciar la Ronda 1')
  const bannerKey = ref(0)

  const estadoP1 = reactive(estadoInicialLuchador('Jugador 1'))
  const estadoP2 = reactive(estadoInicialLuchador('Jugador 2'))

  let ultimosRepartidos = new Set()

  const vivosP1 = computed(() => 5 - p1Eliminados.value.length)
  const vivosP2 = computed(() => 5 - p2Eliminados.value.length)

  function restablecerVisual(estado, etiquetaJugador) {
    estado.hpActual = obtenerStat(estado.pokemon, 'HP')
    estado.hpPorcentaje = 100
    estado.resultado = 'normal'
    estado.badge = etiquetaJugador
  }

  function sincronizarLuchador(estado, pokemon, etiquetaJugador) {
    estado.pokemon = pokemon
    restablecerVisual(estado, etiquetaJugador)
    estado.animacion = 'entrada'
    estado.animKey++
  }

  function repartirEquipos(animar = true, emparejamientoInicial = false) {
    peleando.value = false
    partidaIniciada.value = false

    if (emparejamientoInicial) {
      const dragonite = POKEMON_POOL.find((p) => p.name === 'Dragonite')
      const pikachu = POKEMON_POOL.find((p) => p.name === 'Pikachu')
      const resto = barajar(POKEMON_POOL.filter((p) => p.name !== 'Dragonite' && p.name !== 'Pikachu'))
      p1Team.value = [dragonite, ...resto.slice(0, 4)]
      p2Team.value = [pikachu, ...resto.slice(4, 8)]
    } else {
      const disponibles = POKEMON_POOL.filter((p) => !ultimosRepartidos.has(p.name))
      const fuente = disponibles.length >= 10 ? disponibles : POKEMON_POOL
      const mezclados = barajar(fuente)
      p1Team.value = mezclados.slice(0, 5)
      p2Team.value = mezclados.slice(5, 10)
    }
    ultimosRepartidos = new Set([...p1Team.value, ...p2Team.value].map((p) => p.name))

    p1Idx.value = 0
    p2Idx.value = 0
    p1Eliminados.value = []
    p2Eliminados.value = []
    ronda.value = 1
    pokemonInspeccionado.value = null

    sincronizarLuchador(estadoP1, p1Team.value[0], 'Jugador 1')
    sincronizarLuchador(estadoP2, p2Team.value[0], 'Jugador 2')

    estadoCombateTexto.value = emparejamientoInicial
      ? 'Pulsa ¡Pelear! para iniciar la Ronda 1'
      : '¡Equipos repartidos al azar!'
    bannerKey.value++
  }

  // TODO (próxima entrega): aquí va toda la secuencia de combate
  // (ataque, defensa, HP, eliminación y ronda siguiente).
  function pelear() {
    if (peleando.value) return
    partidaIniciada.value = true
    estadoCombateTexto.value = '⚠️ El combate todavía está en desarrollo (próxima entrega)'
    bannerKey.value++
  }

  function abrirInspector(pokemon) {
    pokemonInspeccionado.value = pokemon
  }

  function cerrarInspector() {
    pokemonInspeccionado.value = null
  }

  repartirEquipos(false, true)

  return {
    p1Team,
    p2Team,
    p1Idx,
    p2Idx,
    p1Eliminados,
    p2Eliminados,
    ronda,
    peleando,
    partidaIniciada,
    pokemonInspeccionado,
    estadoCombateTexto,
    bannerKey,
    estadoP1,
    estadoP2,
    vivosP1,
    vivosP2,
    repartirEquipos,
    pelear,
    abrirInspector,
    cerrarInspector,
  }
}
