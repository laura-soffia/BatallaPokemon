<script setup>
import { computed } from 'vue'
import BarraEstadistica from './BarraEstadistica.vue'
import { gradienteCss } from '../utils/colores.js'

const props = defineProps({
  pokemon: { type: Object, default: null },
})
defineEmits(['cerrar'])

const gradiente = computed(() => (props.pokemon ? gradienteCss(props.pokemon.gradient) : ''))

// Pasa el valor a porcentaje para la barra
function porcentajeDe(stat) {
  return Math.min(100, Math.round((stat.value / stat.max) * 100))
}
</script>

<template>
  <div v-if="pokemon" class="inspector-fondo" @click.self="$emit('cerrar')">
    <div class="inspector">
      <header class="inspector__header">
        <div class="inspector__id">
          <img :src="pokemon.img" :alt="pokemon.name" class="inspector__img" />
          <div>
            <h3>{{ pokemon.name }}</h3>
            <p class="inspector__tipos-texto">{{ pokemon.types.join(' • ') }}</p>
          </div>
        </div>
        <button class="inspector__cerrar" type="button" aria-label="Cerrar estadísticas" @click="$emit('cerrar')">✕</button>
      </header>

      <div class="inspector__stats">
        <BarraEstadistica
          v-for="s in pokemon.stats"
          :key="s.label"
          :etiqueta="s.label"
          :valor="s.value"
          :porcentaje="porcentajeDe(s)"
          :color-gradiente="gradiente"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.inspector-fondo {
  position: fixed;
  inset: 0;
  background: rgba(5, 15, 10, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 50;
}

.inspector {
  width: 100%;
  max-width: 420px;
  background: #0f2419;
  border: 1px solid var(--color-primario);
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
  animation: aparecer 0.25s ease-out both;
}

@keyframes aparecer {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.inspector__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  border-bottom: 1px solid var(--color-borde);
  padding-bottom: 10px;
  margin-bottom: 14px;
}

.inspector__id {
  display: flex;
  align-items: center;
  gap: 10px;
}

.inspector__img {
  width: 48px;
  height: 48px;
  object-fit: contain;
}

.inspector__id h3 {
  margin: 0;
  color: var(--color-primario);
  font-family: var(--fuente-titulo);
  font-size: 1.3rem;
}

.inspector__tipos-texto {
  margin: 2px 0 0;
  font-size: 0.8rem;
  color: var(--color-texto-tenue);
}

.inspector__cerrar {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid var(--color-borde);
  color: var(--color-texto);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  cursor: pointer;
}

.inspector__cerrar:hover {
  border-color: var(--color-primario);
  color: var(--color-primario);
}

.inspector__stats {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
