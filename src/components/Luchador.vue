<script setup>
import { computed } from 'vue'
import PildoraTipo from './PildoraTipo.vue'

const props = defineProps({
  pokemon: { type: Object, required: true },
  lado: { type: String, default: 'izquierda' }, // 'izquierda' | 'derecha'
  resultado: { type: String, default: 'normal' }, // 'normal' | 'ganador' | 'perdedor'
  animacion: { type: String, default: 'normal' }, // 'normal' | 'entrada' | 'embestida'
  animKey: { type: Number, default: 0 },
})

const claseCuerpo = computed(() => {
  if (props.animacion === 'entrada') return props.lado === 'izquierda' ? 'entra-izquierda' : 'entra-derecha'
  if (props.animacion === 'embestida') return props.lado === 'izquierda' ? 'embiste-izquierda' : 'embiste-derecha'
  return ''
})

const claseSprite = computed(() => {
  if (props.resultado === 'ganador') return 'ganador'
  if (props.resultado === 'perdedor') return 'perdedor'
  return 'reposo'
})
</script>

<template>
  <div class="luchador">
    <div :key="animKey" class="luchador__cuerpo" :class="claseCuerpo">
      <img :src="pokemon.img" :alt="pokemon.name" class="luchador__sprite" :class="claseSprite" />
      <div class="luchador__sombra"></div>
    </div>
    <h2 class="luchador__nombre">{{ pokemon.name }}</h2>
    <div class="luchador__pildoras">
      <PildoraTipo v-for="t in pokemon.types" :key="t" :etiqueta="t" />
    </div>
    <div class="luchador__pildoras">
      <PildoraTipo v-for="d in pokemon.weaknesses" :key="d" :etiqueta="d" />
    </div>
  </div>
</template>

<style scoped>
.luchador {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.luchador__cuerpo {
  position: relative;
  display: flex;
  justify-content: center;
}

.luchador__sprite {
  width: 150px;
  height: 150px;
  object-fit: contain;
  position: relative;
  z-index: 1;
  filter: drop-shadow(0 14px 16px rgba(0, 0, 0, 0.5));
  transition: filter 0.6s ease-in-out;
}

.luchador__sombra {
  position: absolute;
  bottom: -4px;
  width: 65%;
  height: 20px;
  border-radius: 999px;
  background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.55) 0%, transparent 75%);
  z-index: 0;
}

.luchador__nombre {
  margin: 2px 0 0;
  padding: 4px 18px;
  border-radius: 999px;
  background: rgba(8, 20, 14, 0.75);
  font-family: var(--fuente-titulo);
  font-size: 1.4rem;
  white-space: nowrap;
}

.luchador__pildoras {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 5px;
  max-width: 260px;
}

@media (min-width: 768px) {
  .luchador__sprite {
    width: 210px;
    height: 210px;
  }
  .luchador__nombre {
    font-size: 2rem;
  }
}

/* Animaciones de un solo uso, controladas desde el composable con :key */
@keyframes entrarIzquierda {
  from {
    opacity: 0;
    transform: translateX(-60px) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
}
@keyframes entrarDerecha {
  from {
    opacity: 0;
    transform: translateX(60px) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
}
@keyframes embestirIzquierda {
  0%,
  100% {
    transform: translateX(0) scale(1);
  }
  50% {
    transform: translateX(55px) scale(1.06);
  }
}
@keyframes embestirDerecha {
  0%,
  100% {
    transform: translateX(0) scale(1);
  }
  50% {
    transform: translateX(-55px) scale(1.06);
  }
}

.entra-izquierda {
  animation: entrarIzquierda 0.6s ease-out both;
}
.entra-derecha {
  animation: entrarDerecha 0.6s ease-out both;
}
.embiste-izquierda {
  animation: embestirIzquierda 1.3s ease-in-out;
}
.embiste-derecha {
  animation: embestirDerecha 1.3s ease-in-out;
}

/* Animaciones continuas según el resultado de la ronda */
@keyframes flotar {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}
@keyframes saltoGanador {
  0%,
  100% {
    transform: translateY(0) scale(1.04);
  }
  50% {
    transform: translateY(-14px) scale(1.08);
  }
}
@keyframes tambaleoPerdedor {
  0% {
    transform: rotate(0) translateX(0);
    opacity: 1;
  }
  30% {
    transform: rotate(-5deg) translateX(-6px);
    opacity: 0.7;
  }
  60% {
    transform: rotate(4deg) translateX(5px);
    opacity: 0.4;
  }
  100% {
    transform: rotate(0) translateX(0);
    opacity: 0.15;
  }
}

.reposo {
  animation: flotar 3s ease-in-out infinite;
}
.ganador {
  animation: saltoGanador 0.8s ease-in-out infinite;
  filter: drop-shadow(0 0 22px var(--color-primario));
}
.perdedor {
  animation: tambaleoPerdedor 1.1s ease-in-out forwards;
  filter: grayscale(1) brightness(0.65);
}
</style>
