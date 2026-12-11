<script setup>
import { colorDeTipo } from '../utils/colores.js'

defineProps({
  ganadorEtiqueta: { type: String, required: true },
  pokemon: { type: Object, default: null },
})
defineEmits(['nueva-partida'])

// Da el color del tipo para pintar el texto
function colorTexto(etiqueta) {
  return colorDeTipo(etiqueta).borde
}
</script>
<template>
  <section class="final">
    <div class="final__confeti" aria-hidden="true">
      <span v-for="n in 8" :key="n" class="confeti" :style="{ left: n * 11 + '%', animationDelay: n * 0.25 + 's' }"></span>
    </div>

    <h2 class="final__titulo">¡{{ ganadorEtiqueta.toUpperCase() }} GANA!</h2>

    <div v-if="pokemon" class="final__campeon">
      <h3 class="final__campeon-nombre">{{ pokemon.name }}</h3>
      <img :src="pokemon.img" :alt="pokemon.name" class="final__campeon-img" />
      <ul class="final__campeon-tipos">
        <li v-for="t in pokemon.types" :key="t" :style="{ color: colorTexto(t) }">{{ t }}</li>
      </ul>
    </div>

    <button type="button" class="boton boton--primario" @click="$emit('nueva-partida')">Nueva partida</button>
  </section>
</template>

<style scoped>
.final {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  padding: 32px 16px;
  text-align: center;
  overflow: hidden;
}

.final__confeti {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.confeti {
  position: absolute;
  top: -10px;
  width: 10px;
  height: 10px;
  background: var(--color-primario);
  border-radius: 2px;
  animation: caerConfeti 2.4s linear infinite;
}

.confeti:nth-child(2n) {
  background: var(--color-acento);
  border-radius: 50%;
}

.confeti:nth-child(3n) {
  background: var(--color-exito);
}

@keyframes caerConfeti {
  0% {
    opacity: 0;
    transform: translateY(0) rotate(0deg);
  }
  15% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translateY(420px) rotate(360deg);
  }
}

.final__titulo {
  margin: 0;
  color: var(--color-primario);
  font-family: var(--fuente-titulo);
  font-size: 2.2rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  text-shadow: 0 2px 18px rgba(245, 184, 46, 0.45);
  z-index: 1;
}

@media (prefers-reduced-motion: reduce) {
  .confeti {
    animation: none;
  }
}

.final__campeon {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  z-index: 1;
}

.final__campeon-nombre {
  margin: 0;
  font-family: var(--fuente-titulo);
  font-size: 1.4rem;
  white-space: nowrap;
}

.final__campeon-img {
  width: 150px;
  height: 150px;
  object-fit: contain;
  animation: flotarCampeon 2.6s var(--ease-natural) infinite;
}

@keyframes flotarCampeon {
  0%,
  100% {
    transform: translateY(0);
    filter: drop-shadow(0 0 18px var(--color-primario));
  }
  50% {
    transform: translateY(-10px);
    filter: drop-shadow(0 0 28px var(--color-primario));
  }
}

@media (prefers-reduced-motion: reduce) {
  .final__campeon-img {
    animation: none;
  }
}

.final__campeon-tipos {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0 8px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.85rem;
  font-weight: 700;
}

.final__campeon-tipos li {
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.7);
}

.final__campeon-tipos li:not(:last-child)::after {
  content: '•';
  margin-left: 8px;
  color: var(--color-texto-tenue);
  font-weight: 400;
}

.boton {
  padding: 14px 32px;
  border-radius: 7px;
  border: none;
  background: linear-gradient(90deg, var(--color-primario), var(--color-acento));
  color: var(--color-primario-texto);
  font-family: var(--fuente-titulo);
  font-size: 1.05rem;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.4);
  transition: transform 0.2s var(--ease-natural), filter 0.2s ease, box-shadow 0.2s var(--ease-natural);
}

.boton:hover {
  transform: translateY(-3px) scale(1.03);
  filter: brightness(1.08);
  box-shadow: 0 16px 30px rgba(0, 0, 0, 0.45);
}

.boton:active{
    transform: translateY(0) scale(0.97);
}

</style>