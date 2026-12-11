import { reactive, ref, computed, onUnmounted } from 'vue'
import { obtenerPokemonAlAzar } from '../data/pokeApi.js'

// Busca el valor de una estadística por su nombre
function obtenerStat(pokemon, nombre) {
  return pokemon.stats.find((s) => s.label === nombre).value
}

// Crea el estado inicial de un luchador
function estadoInicialLuchador(etiquetaJugador) {
  return {
    pokemon: null,
    hpActual: 0,
    hpPorcentaje: 100,
    resultado: 'normal', // 'normal' | 'ganador' | 'perdedor'
    animacion: 'normal', // 'normal' | 'entrada' | 'embestida'
    animKey: 0,
    badge: etiquetaJugador,
  }
}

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
  const vista = ref('arena') // 'arena' | 'final'
  const ganador = ref(null)
  const mostrarChoque = ref(false)
  const sacudida = ref(false)
  const animarReparto = ref(false)
  const pokemonInspeccionado = ref(null)
  const estadoCombateTexto = ref('Buscando Pokémon al azar en la Pokédex...')
  const bannerKey = ref(0)
  const cargandoEquipos = ref(false)

  const estadoP1 = reactive(estadoInicialLuchador('Jugador 1'))
  const estadoP2 = reactive(estadoInicialLuchador('Jugador 2'))

  let ultimosRepartidos = new Set()
  let temporizadores = []

  // Guarda un setTimeout para poder cancelarlo después
  function programar(fn, ms) {
    const id = setTimeout(fn, ms)
    temporizadores.push(id)
    return id
  }

  // Cancela todos los setTimeout guardados
  function limpiarTemporizadores() {
    temporizadores.forEach(clearTimeout)
    temporizadores = []
  }

  const vivosP1 = computed(() => 5 - p1Eliminados.value.length)
  const vivosP2 = computed(() => 5 - p2Eliminados.value.length)

  // Pokémon que ganó la última ronda
  const campeon = computed(() => {
    if (!ganador.value) return null
    return ganador.value === 1 ? estadoP1.pokemon : estadoP2.pokemon
  })

  // Pone al luchador en su estado normal, con el HP al máximo
  function restablecerVisual(estado, etiquetaJugador) {
    estado.hpActual = obtenerStat(estado.pokemon, 'HP')
    estado.hpPorcentaje = 100
    estado.resultado = 'normal'
    estado.badge = etiquetaJugador
  }

  // Cambia el Pokémon activo y hace la animación de entrada
  function sincronizarLuchador(estado, pokemon, etiquetaJugador) {
    estado.pokemon = pokemon
    restablecerVisual(estado, etiquetaJugador)
    estado.animacion = 'entrada'
    estado.animKey++
  }

  async function repartirEquipos(animar = true) {
    limpiarTemporizadores()
    peleando.value = false
    partidaIniciada.value = false
    const esPrimerReparto = !estadoP1.pokemon
    cargandoEquipos.value = true
    // Solo mostramos el mensaje de carga la primera vez
    estadoCombateTexto.value = esPrimerReparto ? 'Buscando 10 Pokémon al azar en la Pokédex...' : ''
    bannerKey.value++

    let equipo
    try {
      // Pide Pokémon al azar a la PokeAPI
      equipo = await obtenerPokemonAlAzar(10, ultimosRepartidos)
      ultimosRepartidos = new Set(equipo.map((p) => p.id))
    } catch (error) {
      console.error('No se pudo conectar con la PokeAPI:', error)
      cargandoEquipos.value = false
      estadoCombateTexto.value = '❌ No se pudo conectar con la PokeAPI. Revisa tu conexión e inténtalo de nuevo.'
      bannerKey.value++
      return
    }

    p1Team.value = equipo.slice(0, 5)
    p2Team.value = equipo.slice(5, 10)

    p1Idx.value = 0
    p2Idx.value = 0
    p1Eliminados.value = []
    p2Eliminados.value = []
    ronda.value = 1
    vista.value = 'arena'
    ganador.value = null
    mostrarChoque.value = false
    sacudida.value = false
    pokemonInspeccionado.value = null
    animarReparto.value = animar

    sincronizarLuchador(estadoP1, p1Team.value[0], 'Jugador 1')
    sincronizarLuchador(estadoP2, p2Team.value[0], 'Jugador 2')

    cargandoEquipos.value = false
    estadoCombateTexto.value = ''
    bannerKey.value++
  }

  function pelear() {
    if (peleando.value) return
    peleando.value = true
    if (!partidaIniciada.value) partidaIniciada.value = true
    limpiarTemporizadores()

    const p1 = p1Team.value[p1Idx.value]
    const p2 = p2Team.value[p2Idx.value]
    const p1Atk = obtenerStat(p1, 'Attack')
    const p2Def = obtenerStat(p2, 'Defense')
    const p2Atk = obtenerStat(p2, 'Attack')
    const p1Def = obtenerStat(p1, 'Defense')
    // Regla de combate: mayor Ataque contra la Defensa del rival.
    const p1Gana = p1Atk - p2Def >= p2Atk - p1Def
    const pokemonGanador = p1Gana ? p1 : p2

    // acercamiento / embestida de ambos luchadores
    estadoCombateTexto.value = `¡${p1.name} y ${p2.name} se lanzan al combate!`
    bannerKey.value++
    estadoP1.animacion = 'embestida'
    estadoP2.animacion = 'embestida'
    estadoP1.animKey++
    estadoP2.animKey++

    // choque de energía en el centro + sacudida de pantalla
    programar(() => {
      sacudida.value = true
      mostrarChoque.value = true
      estadoCombateTexto.value = '¡Choque de energía!'
      bannerKey.value++
    }, 700)

    // la barra de HP del perdedor baja
    programar(() => {
      const perdedorEstado = p1Gana ? estadoP2 : estadoP1
      perdedorEstado.hpPorcentaje = 12
      perdedorEstado.hpActual = Math.max(1, Math.round(obtenerStat(perdedorEstado.pokemon, 'HP') * 0.12))
      estadoCombateTexto.value = p1Gana
        ? `${p1.name} (Atq ${p1Atk}) supera la defensa de ${p2.name} (Def ${p2Def})`
        : `${p2.name} (Atq ${p2Atk}) supera la defensa de ${p1.name} (Def ${p1Def})`
      bannerKey.value++
    }, 1100)

    // se oculta el destello del choque
    programar(() => {
      mostrarChoque.value = false
      sacudida.value = false
    }, 1300)

    // el perdedor se tambalea, se desvanece y queda eliminado
    programar(() => {
      estadoP1.animacion = 'normal'
      estadoP2.animacion = 'normal'
      if (p1Gana) {
        estadoP2.resultado = 'perdedor'
        estadoP2.badge = 'Eliminado'
        p2Eliminados.value = [...p2Eliminados.value, p2Idx.value]
      } else {
        estadoP1.resultado = 'perdedor'
        estadoP1.badge = 'Eliminado'
        p1Eliminados.value = [...p1Eliminados.value, p1Idx.value]
      }
    }, 1600)

    // el ganador brilla y salta
    programar(() => {
      if (p1Gana) {
        estadoP1.resultado = 'ganador'
        estadoP1.badge = 'Ganador'
      } else {
        estadoP2.resultado = 'ganador'
        estadoP2.badge = 'Ganador'
      }
    }, 2800)

    // banner anunciando el ganador de la ronda
    programar(() => {
      estadoCombateTexto.value = `🏆 ¡${pokemonGanador.name} GANA LA RONDA ${ronda.value}!`
      bannerKey.value++
    }, 4200)

    // el perdedor manda otro Pokémon, o termina la partida si ya no le quedan
    programar(() => {
      peleando.value = false
      if (p1Gana) {
        p2Idx.value += 1
        if (p2Idx.value >= 5) {
          mostrarPantallaFinal(1)
          return
        }
        ronda.value += 1
        restablecerVisual(estadoP1, 'Jugador 1')
        sincronizarLuchador(estadoP2, p2Team.value[p2Idx.value], 'Jugador 2')
        estadoCombateTexto.value = `Ronda ${ronda.value}: ¡Jugador 2 envía a ${p2Team.value[p2Idx.value].name}!`
      } else {
        p1Idx.value += 1
        if (p1Idx.value >= 5) {
          mostrarPantallaFinal(2)
          return
        }
        ronda.value += 1
        restablecerVisual(estadoP2, 'Jugador 2')
        sincronizarLuchador(estadoP1, p1Team.value[p1Idx.value], 'Jugador 1')
        estadoCombateTexto.value = `Ronda ${ronda.value}: ¡Jugador 1 envía a ${p1Team.value[p1Idx.value].name}!`
      }
      bannerKey.value++
    }, 4800)
  }

  // Muestra la pantalla de resultado final
  function mostrarPantallaFinal(jugadorGanador) {
    ganador.value = jugadorGanador
    vista.value = 'final'
  }

  // Abre la ventana con las estadísticas del Pokémon
  function abrirInspector(pokemon) {
    pokemonInspeccionado.value = pokemon
  }

  // Cierra la ventana de estadísticas
  function cerrarInspector() {
    pokemonInspeccionado.value = null
  }

  onUnmounted(limpiarTemporizadores)

  // Reparte equipos apenas se carga la app
  repartirEquipos(false)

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
    vista,
    ganador,
    mostrarChoque,
    sacudida,
    animarReparto,
    pokemonInspeccionado,
    estadoCombateTexto,
    bannerKey,
    cargandoEquipos,
    estadoP1,
    estadoP2,
    vivosP1,
    vivosP2,
    campeon,
    repartirEquipos,
    pelear,
    abrirInspector,
    cerrarInspector,
  }
}
