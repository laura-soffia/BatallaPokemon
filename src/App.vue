<script setup>
import { useBatalla } from './composables/useBatalla.js'
import EncabezadoBatalla from './components/EncabezadoBatalla.vue'
import InspectorPokemon from './components/InspectorPokemon.vue'
import Luchador from './components/Luchador.vue'
import PanelEstadisticas from './components/PanelEstadisticas.vue'
import PantallaFinal from './components/PantallaFinal.vue'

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
} = useBatalla()
</script>

<template>
  <div class="pagina">
    <div class="fondo" aria-hidden="true">
      <div class="fondo__velo-completo"></div>
      <div class="fondo__velo-arriba"></div>
      <div class="fondo__velo-abajo"></div>
      <span v-for="n in 14" :key="n" class="particula" :style="{
        left: (n * 7.3) % 100 + '%',
        animationDelay: -(n * 1.6) + 's',
        animationDuration: 9 + (n % 5) + 's',
      }"></span>
    </div>

    <div class="escenario" :class="{ 'escenario--sacudida': sacudida }">
      <main class="contenedor">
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
          :animar="animarReparto"
          @seleccionar="abrirInspector"
        />

        <InspectorPokemon :pokemon="pokemonInspeccionado" @cerrar="cerrarInspector" />

        <section v-if="!estadoP1.pokemon" class="arena arena--cargando">
          <p class="acciones__estado">{{ cargandoEquipos ? '🔄' : '' }} {{ estadoCombateTexto }}</p>
          <button
            v-if="!cargandoEquipos"
            type="button"
            class="boton boton--primario"
            @click="repartirEquipos(true)"
          >
            🔁 Reintentar
          </button>
        </section>

        <section v-else-if="vista === 'arena'" class="arena">
          <div class="duelo">
            <div v-if="mostrarChoque" class="destello" aria-hidden="true"></div>

            <Luchador
              lado="izquierda"
              :pokemon="estadoP1.pokemon"
              :resultado="estadoP1.resultado"
              :animacion="estadoP1.animacion"
              :anim-key="estadoP1.animKey"
            />
            <div class="duelo__centro">
              <span class="duelo__vs">VS</span>
              <button
                type="button"
                class="boton boton--primario boton--pelear"
                :disabled="peleando || cargandoEquipos"
                @click="pelear"
              >
                ¡Pelear!
              </button>
            </div>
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
              <button
                type="button"
                class="boton boton--secundario"
                :disabled="partidaIniciada || cargandoEquipos"
                @click="repartirEquipos(true)"
              >
                Repartir Pokémon
              </button>
            </div>
            <p v-if="estadoCombateTexto" :key="bannerKey" class="acciones__estado">{{ estadoCombateTexto }}</p>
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

        <PantallaFinal
          v-else
          :ganador-etiqueta="`Jugador ${ganador}`"
          :pokemon="campeon"
          @nueva-partida="repartirEquipos(true)"
        />
      </main>
    </div>
  </div>
</template>

<style scoped>
.pagina {
  position: relative;
  min-height: 100vh;
}

/* Solo esta capa se sacude, así el fondo no se mueve con ella */
.escenario {
  position: relative;
  min-height: 100vh;
  padding: 16px;
  transition: transform 0.05s linear;
  overflow: hidden;
}

.fondo {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  background-image: url('/images/fondo-pradera.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.fondo__velo-completo {
  position: absolute;
  inset: 0;
  background: rgba(7, 18, 12, 0.5);
}

.fondo__velo-arriba {
  position: absolute;
  inset-inline: 0;
  top: 0;
  height: 180px;
  background: linear-gradient(to bottom, rgba(8, 20, 14, 0.75), transparent);
}

.fondo__velo-abajo {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  height: 260px;
  background: linear-gradient(to top, rgba(8, 20, 14, 0.92), rgba(8, 20, 14, 0.35) 55%, transparent);
}

/* Partículas que flotan en el fondo */
.particula {
  position: absolute;
  bottom: -10px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--color-primario);
  box-shadow: 0 0 6px 2px rgba(245, 184, 46, 0.65);
  opacity: 0;
  animation: flotarParticula linear infinite;
}

.particula:nth-child(3n) {
  background: var(--color-borde-vibrante);
  box-shadow: 0 0 6px 2px rgba(110, 231, 183, 0.55);
  width: 3px;
  height: 3px;
}

@keyframes flotarParticula {
  0% {
    opacity: 0;
    transform: translate(0, 0);
  }
  10% {
    opacity: 0.8;
  }
  50% {
    transform: translate(18px, -52vh) scale(1.2);
  }
  90% {
    opacity: 0.5;
  }
  100% {
    opacity: 0;
    transform: translate(-12px, -100vh) scale(0.8);
  }
}

@media (prefers-reduced-motion: reduce) {
  .particula {
    display: none;
  }
}

.contenedor {
  position: relative;
  z-index: 1;
}

.escenario--sacudida {
  animation: sacudirPantalla 0.5s var(--ease-natural);
}

@keyframes sacudirPantalla {
  0%,
  100% {
    transform: translate(0, 0) rotate(0);
  }
  20% {
    transform: translate(-5px, 3px) rotate(-0.3deg);
  }
  40% {
    transform: translate(5px, -4px) rotate(0.3deg);
  }
  60% {
    transform: translate(-4px, -2px) rotate(-0.2deg);
  }
  80% {
    transform: translate(3px, 2px) rotate(0.2deg);
  }
}

.contenedor {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.arena {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.arena--cargando {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 60px 0;
}

.duelo {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: clamp(16px, 6vw, 56px);
  padding: 28px 10px 8px;
}

.duelo__centro {
  display: flex;
  flex-direction: column;
  align-items: center;
  align-self: center;
  gap: 14px;
}

.duelo__vs {
  font-family: var(--fuente-titulo);
  font-style: italic;
  font-size: 2rem;
  text-transform: uppercase;
  animation: respirarVs 2.4s ease-in-out infinite;
}

@keyframes respirarVs {
  0%,
  100% {
    text-shadow: 0 0 14px rgba(255, 107, 26, 0.65);
    transform: scale(1);
  }
  50% {
    text-shadow: 0 0 24px rgba(255, 107, 26, 0.95);
    transform: scale(1.05);
  }
}

@media (prefers-reduced-motion: reduce) {
  .duelo__vs {
    animation: none;
    text-shadow: 0 0 18px rgba(255, 107, 26, 0.8);
  }
}

.destello {
  position: absolute;
  top: 40%;
  left: 50%;
  width: 150px;
  height: 150px;
  margin: -75px 0 0 -75px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--color-primario), var(--color-acento), transparent 70%);
  filter: blur(6px);
  animation: destelloChoque 0.6s ease-in-out forwards;
  pointer-events: none;
}

@keyframes destelloChoque {
  0% {
    opacity: 0;
    transform: scale(0.3);
  }
  35% {
    opacity: 1;
    transform: scale(1.5);
  }
  100% {
    opacity: 0;
    transform: scale(2.1);
  }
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
  border-radius: 7px;
  border: none;
  font-family: var(--fuente-titulo);
  font-size: 1.05rem;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform 0.2s var(--ease-natural), filter 0.2s ease, box-shadow 0.2s var(--ease-natural), opacity 0.15s ease;
}

.boton:hover:not(:disabled) {
  transform: translateY(-3px) scale(1.03);
  filter: brightness(1.08);
}
.boton:active:not(:disabled) {
  transform: translateY(0) scale(0.97);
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

.boton--primario:hover:not(:disabled) {
  box-shadow: 0 16px 30px rgba(0, 0, 0, 0.45);
}

.boton--pelear {
  padding: 10px 18px;
  font-size: 0.9rem;
  white-space: nowrap;
}

@media (min-width: 768px) {
  .boton--pelear {
    padding: 12px 24px;
    font-size: 1rem;
  }
}

.boton--secundario {
  background: rgba(8, 20, 14, 0.8);
  border: 1px solid var(--color-borde);
  color: var(--color-texto);
}

.boton--secundario:hover:not(:disabled) {
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.35);
}

.acciones__estado {
  margin: 0;
  padding: 8px 20px;
  border-radius: 999px;
  background: rgba(8, 20, 14, 0.8);
  border: 1px solid var(--color-borde);
  font-size: 0.9rem;
  text-align: center;
  animation: aparecerBanner 0.4s ease-out both;
}

@keyframes aparecerBanner {
  from {
    opacity: 0;
    transform: translateY(6px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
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
