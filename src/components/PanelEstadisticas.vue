<script setup>
import { computed } from 'vue'
import BarraEstadistica from './BarraEstadistica.vue'
import PildoraTipo from './PildoraTipo.vue'
import { gradienteCss } from '../utils/colores.js'

const props = defineProps({
  pokemon: { type: Object, required: true },
  badge: { type: String, required: true },
  resultado: { type: String, default: 'normal' },
  hpActual: { type: Number, required: true },
  hpPorcentaje: { type: Number, required: true },
})

const gradiente = computed(() => gradienteCss(props.pokemon.gradient))

function porcentajeDe(stat) {
  return Math.min(100, Math.round((stat.value / stat.max) * 100))
}
</script>

<template>
  <article class="panel">
    <header class="panel__header">
      <span class="panel__titulo">{{ pokemon.name }}</span>
      <span
        class="panel__badge"
        :class="{ 'panel__badge--ganador': resultado === 'ganador', 'panel__badge--perdedor': resultado === 'perdedor' }"
      >
        {{ badge }}
      </span>
    </header>

    <div class="panel__stats">
      <BarraEstadistica
        v-for="(s, i) in pokemon.stats"
        :key="s.label"
        :etiqueta="s.label"
        :valor="s.label === 'HP' ? hpActual : s.value"
        :porcentaje="s.label === 'HP' ? hpPorcentaje : porcentajeDe(s)"
        :drenando="s.label === 'HP' && hpPorcentaje < 100"
        :color-gradiente="gradiente"
        :retraso="i * 60"
      />
    </div>

    <div class="panel__debilidades">
      <span class="panel__debilidades-etiqueta">Debilidades:</span>
      <PildoraTipo v-for="d in pokemon.weaknesses" :key="d" :etiqueta="d" />
    </div>
  </article>
</template>

<style scoped>
.panel {
  background: var(--color-superficie-vidrio);
  backdrop-filter: blur(6px);
  border: 1px solid var(--color-borde-vibrante);
  border-radius: 16px;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
}

.panel__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  border-bottom: 1px solid rgba(110, 231, 183, 0.25);
  padding-bottom: 8px;
}

.panel__titulo {
  font-family: var(--fuente-titulo);
  font-size: 1.25rem;
}

.panel__badge {
  padding: 4px 12px;
  border-radius: 999px;
  background: var(--color-secundario);
  font-family: var(--fuente-stat);
  font-size: 0.75rem;
  white-space: nowrap;
  transition: background-color 0.4s ease, color 0.4s ease;
}

.panel__badge--ganador {
  background: var(--color-primario);
  color: var(--color-primario-texto);
}

.panel__badge--perdedor {
  background: var(--color-error);
  color: #fff;
}

.panel__stats {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.panel__debilidades {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  border-top: 1px solid rgba(110, 231, 183, 0.2);
  padding-top: 8px;
}

.panel__debilidades-etiqueta {
  font-size: 0.78rem;
  color: var(--color-texto-tenue);
  margin-right: 2px;
}
</style>
