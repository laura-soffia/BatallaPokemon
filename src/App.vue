<script setup>
// AVANCE 2: ya están los componentes visuales y el reparto de equipos.
// El botón "¡Pelear!" todavía no resuelve el combate (ver useBatalla.js).
// Tampoco existe aún la pantalla final de victoria.
import { useBatalla } from './composables/useBatalla.js'
import EncabezadoBatalla from './components/EncabezadoBatalla.vue'
import InspectorPokemon from './components/InspectorPokemon.vue'
import Luchador from './components/Luchador.vue'
import PanelEstadisticas from './components/PanelEstadisticas.vue'

const {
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
} = useBatalla()
</script>

<template>
  <div class="escenario">
    <main class="contenedor">
      <p class="aviso">🚧 Proyecto en construcción — Avance 2: componentes y reparto de equipos.</p>

      <EncabezadoBatalla
        :ronda="ronda"
        :vivos-p1="vivosP1"
        :vivos-p2="vivosP2"
        :equipo-p1="p1Team"
        :equipo-p2="p2Team"
        :idx-p1="p1Idx"
        :idx-p2="p2Idx"
        :eliminados-p1="p1Eliminados"
        :eliminados-p2="p2Eliminados"
        :animar="false"
        @seleccionar="abrirInspector"
      />

      <InspectorPokemon :pokemon="pokemonInspeccionado" @cerrar="cerrarInspector" />

      <section class="arena">
        <div class="duelo">
          <Luchador
            lado="izquierda"
            :pokemon="estadoP1.pokemon"
            :resultado="estadoP1.resultado"
            :animacion="estadoP1.animacion"
            :anim-key="estadoP1.animKey"
          />
          <span class="duelo__vs">VS</span>
          <Luchador
            lado="derecha"
            :pokemon="estadoP2.pokemon"
            :resultado="estadoP2.resultado"
            :animacion="estadoP2.animacion"
            :anim-key="estadoP2.animKey"
          />
        </div>

        <div class="acciones">
          <div class="acciones__botones">
            <button type="button" class="boton boton--primario" :disabled="peleando" @click="pelear">
              ⚔️ ¡Pelear!
            </button>
            <button
              type="button"
              class="boton boton--secundario"
              :disabled="partidaIniciada"
              @click="repartirEquipos(true)"
            >
              🎲 Repartir Pokémon
            </button>
          </div>
          <p :key="bannerKey" class="acciones__estado">{{ estadoCombateTexto }}</p>
        </div>

        <div class="paneles">
          <PanelEstadisticas
            :pokemon="estadoP1.pokemon"
            :badge="estadoP1.badge"
            :resultado="estadoP1.resultado"
            :hp-actual="estadoP1.hpActual"
            :hp-porcentaje="estadoP1.hpPorcentaje"
          />
          <PanelEstadisticas
            :pokemon="estadoP2.pokemon"
            :badge="estadoP2.badge"
            :resultado="estadoP2.resultado"
            :hp-actual="estadoP2.hpActual"
            :hp-porcentaje="estadoP2.hpPorcentaje"
          />
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.escenario {
  position: relative;
  min-height: 100vh;
  padding: 16px;
}

.contenedor {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.aviso {
  margin: 0;
  padding: 8px 14px;
  border-radius: 10px;
  background: rgba(245, 184, 46, 0.12);
  border: 1px solid var(--color-primario);
  width: fit-content;
}

.arena {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.duelo {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: clamp(16px, 6vw, 56px);
  padding: 28px 10px 8px;
}

.duelo__vs {
  font-family: var(--fuente-titulo);
  font-style: italic;
  font-size: 2rem;
  text-transform: uppercase;
  text-shadow: 0 0 18px rgba(255, 107, 26, 0.8);
  align-self: center;
  padding-bottom: 36px;
}

.acciones {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.acciones__botones {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

.boton {
  padding: 14px 28px;
  border-radius: 999px;
  border: none;
  font-family: var(--fuente-titulo);
  font-size: 1.05rem;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform 0.15s ease, filter 0.15s ease, opacity 0.15s ease;
}

.boton:hover:not(:disabled) {
  transform: scale(1.04);
  filter: brightness(1.08);
}
.boton:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  filter: grayscale(0.4);
}

.boton--primario {
  background: linear-gradient(90deg, var(--color-primario), var(--color-acento));
  color: var(--color-primario-texto);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.4);
}

.boton--secundario {
  background: rgba(8, 20, 14, 0.8);
  border: 1px solid var(--color-borde-vibrante);
  color: var(--color-texto);
}

.acciones__estado {
  margin: 0;
  padding: 8px 20px;
  border-radius: 999px;
  background: rgba(8, 20, 14, 0.8);
  border: 1px solid rgba(110, 231, 183, 0.4);
  font-size: 0.9rem;
  text-align: center;
}

.paneles {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

@media (min-width: 768px) {
  .paneles {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
