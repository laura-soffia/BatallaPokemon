<script setup>
import { computed } from 'vue'
import { colorDeTipo } from '../utils/colores.js'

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

// Da el color del tipo para pintar el texto
function colorTexto(etiqueta) {
  return colorDeTipo(etiqueta).borde
}
</script>

<template>
  <div class="luchador">
    <h2 class="luchador__nombre">{{ pokemon.name }}</h2>
    <div :key="animKey" class="luchador__cuerpo" :class="claseCuerpo">
      <img :src="pokemon.img" :alt="pokemon.name" class="luchador__sprite" :class="claseSprite" />
      <div class="luchador__sombra"></div>
    </div>
    <ul class="luchador__lista">
      <li v-for="t in pokemon.types" :key="t" :style="{ color: colorTexto(t) }">{{ t }}</li>
    </ul>
    <ul class="luchador__lista">
      <li v-for="d in pokemon.weaknesses" :key="d" :style="{ color: colorTexto(d) }">{{ d }}</li>
    </ul>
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
  animation: respirarSombra 3s var(--ease-natural) infinite;
}

/* La sombra se achica cuando el Pokémon sube */
@keyframes respirarSombra {
  0%,
  100% {
    transform: scale(1);
    opacity: 0.9;
  }
  50% {
    transform: scale(0.78);
    opacity: 0.55;
  }
}

.luchador__nombre {
  margin: 0;
  padding: 4px 18px;
  border-radius: 999px;
  background: rgba(8, 20, 14, 0.75);
  font-family: var(--fuente-titulo);
  font-size: 1.4rem;
  white-space: nowrap;
}

.luchador__lista {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0 8px;
  max-width: 260px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.8rem;
  font-weight: 700;
}

.luchador__lista li {
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.7);
}

.luchador__lista li:not(:last-child)::after {
  content: '•';
  margin-left: 8px;
  color: var(--color-texto-tenue);
  font-weight: 400;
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

/* Animaciones que se reproducen una sola vez */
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
  animation: entrarIzquierda 0.65s var(--ease-rebote) both;
}
.entra-derecha {
  animation: entrarDerecha 0.65s var(--ease-rebote) both;
}
.embiste-izquierda {
  animation: embestirIzquierda 1.3s ease-in-out;
}
.embiste-derecha {
  animation: embestirDerecha 1.3s ease-in-out;
}

/* Animaciones que se repiten mientras dura la ronda */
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
  animation: flotar 3s var(--ease-natural) infinite;
}
.ganador {
  animation: saltoGanador 0.8s var(--ease-natural) infinite, brillarGanador 1.6s ease-in-out infinite;
}
.perdedor {
  animation: tambaleoPerdedor 1.1s var(--ease-natural) forwards;
  filter: grayscale(1) brightness(0.65);
}

@keyframes brillarGanador {
  0%,
  100% {
    filter: drop-shadow(0 0 16px var(--color-primario));
  }
  50% {
    filter: drop-shadow(0 0 28px var(--color-primario));
  }
}

@media (prefers-reduced-motion: reduce) {
  .reposo,
  .ganador,
  .luchador__sombra {
    animation: none;
  }
}
</style>
