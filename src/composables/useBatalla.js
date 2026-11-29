import { reactive, ref, computed, onUnmounted } from 'vue'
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
  const estadoCombateTexto = ref('Pulsa ¡Pelear! para iniciar la Ronda 1')
  const bannerKey = ref(0)

  const estadoP1 = reactive(estadoInicialLuchador('Jugador 1'))
  const estadoP2 = reactive(estadoInicialLuchador('Jugador 2'))

  let ultimosRepartidos = new Set()
  let temporizadores = []

  function programar(fn, ms) {
    const id = setTimeout(fn, ms)
    temporizadores.push(id)
    return id
  }

  function limpiarTemporizadores() {
    temporizadores.forEach(clearTimeout)
    temporizadores = []
  }

  const vivosP1 = computed(() => 5 - p1Eliminados.value.length)
  const vivosP2 = computed(() => 5 - p2Eliminados.value.length)

  const sobrevivientes = computed(() => {
    if (!ganador.value) return []
    const equipo = ganador.value === 1 ? p1Team.value : p2Team.value
    const eliminados = ganador.value === 1 ? p1Eliminados.value : p2Eliminados.value
    return equipo.filter((_, i) => !eliminados.includes(i))
  })

  // Deja el panel de un luchador en su estado "de reposo": HP al máximo,
  // sin resultado de ronda anterior y con el nombre del jugador en la insignia.
  function restablecerVisual(estado, etiquetaJugador) {
    estado.hpActual = obtenerStat(estado.pokemon, 'HP')
    estado.hpPorcentaje = 100
    estado.resultado = 'normal'
    estado.badge = etiquetaJugador
  }

  // Igual que restablecerVisual, pero además cambia el Pokémon activo
  // y dispara la animación de entrada (se usa al enviar un Pokémon nuevo).
  function sincronizarLuchador(estado, pokemon, etiquetaJugador) {
    estado.pokemon = pokemon
    restablecerVisual(estado, etiquetaJugador)
    estado.animacion = 'entrada'
    estado.animKey++
  }

  function repartirEquipos(animar = true, emparejamientoInicial = false) {
    limpiarTemporizadores()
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
    vista.value = 'arena'
    ganador.value = null
    mostrarChoque.value = false
    sacudida.value = false
    pokemonInspeccionado.value = null
    animarReparto.value = animar

    sincronizarLuchador(estadoP1, p1Team.value[0], 'Jugador 1')
    sincronizarLuchador(estadoP2, p2Team.value[0], 'Jugador 2')

    estadoCombateTexto.value = emparejamientoInicial
      ? 'Pulsa ¡Pelear! para iniciar la Ronda 1'
      : '¡Equipos repartidos al azar! Pulsa ¡Pelear! para iniciar la Ronda 1'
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

    // 0.0s: acercamiento / embestida de ambos luchadores
    estadoCombateTexto.value = `¡${p1.name} y ${p2.name} se lanzan al combate!`
    bannerKey.value++
    estadoP1.animacion = 'embestida'
    estadoP2.animacion = 'embestida'
    estadoP1.animKey++
    estadoP2.animKey++

    // 0.7s: choque de energía en el centro + sacudida de pantalla
    programar(() => {
      sacudida.value = true
      mostrarChoque.value = true
      estadoCombateTexto.value = '¡Choque de energía!'
      bannerKey.value++
    }, 700)

    // 1.1s: la barra de HP del perdedor baja
    programar(() => {
      const perdedorEstado = p1Gana ? estadoP2 : estadoP1
      perdedorEstado.hpPorcentaje = 12
      perdedorEstado.hpActual = Math.max(1, Math.round(obtenerStat(perdedorEstado.pokemon, 'HP') * 0.12))
      estadoCombateTexto.value = p1Gana
        ? `${p1.name} (Atq ${p1Atk}) supera la defensa de ${p2.name} (Def ${p2Def})`
        : `${p2.name} (Atq ${p2Atk}) supera la defensa de ${p1.name} (Def ${p1Def})`
      bannerKey.value++
    }, 1100)

    // 1.3s: se oculta el destello del choque
    programar(() => {
      mostrarChoque.value = false
      sacudida.value = false
    }, 1300)

    // 1.6s: el perdedor se tambalea, se desvanece y queda eliminado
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

    // 2.8s: el ganador brilla y salta
    programar(() => {
      if (p1Gana) {
        estadoP1.resultado = 'ganador'
        estadoP1.badge = 'Ganador'
      } else {
        estadoP2.resultado = 'ganador'
        estadoP2.badge = 'Ganador'
      }
    }, 2800)

    // 4.2s: banner anunciando el ganador de la ronda
    programar(() => {
      estadoCombateTexto.value = `🏆 ¡${pokemonGanador.name} GANA LA RONDA ${ronda.value}!`
      bannerKey.value++
    }, 4200)

    // 4.8s: el ganador se queda en el campo (reiniciado a su estado normal) y
    // el perdedor envía a su siguiente Pokémon, o termina la partida si ya no le quedan.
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

  function mostrarPantallaFinal(jugadorGanador) {
    ganador.value = jugadorGanador
    vista.value = 'final'
  }

  function abrirInspector(pokemon) {
    pokemonInspeccionado.value = pokemon
  }

  function cerrarInspector() {
    pokemonInspeccionado.value = null
  }

  onUnmounted(limpiarTemporizadores)

  // Primer reparto al cargar la app: emparejamiento de demostración (Dragonite vs Pikachu).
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
    vista,
    ganador,
    mostrarChoque,
    sacudida,
    animarReparto,
    pokemonInspeccionado,
    estadoCombateTexto,
    bannerKey,
    estadoP1,
    estadoP2,
    vivosP1,
    vivosP2,
    sobrevivientes,
    repartirEquipos,
    pelear,
    abrirInspector,
    cerrarInspector,
  }
}
