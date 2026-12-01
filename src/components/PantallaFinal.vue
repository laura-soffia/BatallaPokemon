<script setup>
defineProps({ // posible cambio defineProps
  ganadorEtiqueta: { type: String, required: true },
  sobrevivientes: { type: Array, required: true },
})
defineEmits(['nueva-partida']) // posible cambio defineProps
</script>
<template>
  <section class="final">
    <div class="final__confeti" aria-hidden="true">
      <span v-for="n in 8" :key="n" class="confeti" :style="{ left: n * 11 + '%', animationDelay: n * 0.25 + 's' }"></span>
    </div>

    <div class="final__titulo-caja">
      <h2 class="final__titulo">🏆 ¡{{ ganadorEtiqueta.toUpperCase() }} GANA!</h2>
    </div>

    <p class="final__subtitulo">Pokémon sobrevivientes</p>

    <div class="final__sobrevivientes">
      <div v-for="(p, i) in sobrevivientes" :key="p.name" class="sobreviviente">
        <span v-if="i === 0" class="sobreviviente__corona" aria-label="Campeón">👑</span>
        <img :src="p.img" :alt="p.name" class="sobreviviente__img" :class="{ 'sobreviviente__img--campeon': i === 0 }" />
        <span class="sobreviviente__nombre">{{ p.name }}</span>
      </div>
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

.final__titulo-caja {
  padding: 10px 28px;
  border-radius: 999px;
  background: rgba(8, 20, 14, 0.85);
  border: 1px solid var(--color-primario);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

.final__titulo {
  margin: 0;
  color: var(--color-primario);
  font-family: var(--fuente-titulo);
  font-size: 1.6rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.final__subtitulo {
  margin: 0;
  padding: 4px 16px;
  border-radius: 999px;
  background: rgba(8, 20, 14, 0.7);
  border: 1px solid var(--color-borde-vibrante);
  font-size: 0.8rem;
  color: var(--color-texto-tenue);
}

.final__sobrevivientes {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-end;
  gap: 22px;
  z-index: 1;
}

.sobreviviente {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.sobreviviente__corona {
  font-size: 1.6rem;
}

.sobreviviente__img {
  width: 90px;
  height: 90px;
  object-fit: contain;
  filter: drop-shadow(0 10px 14px rgba(0, 0, 0, 0.5));
}

.sobreviviente__img--campeon {
  width: 150px;
  height: 150px;
  filter: drop-shadow(0 0 24px var(--color-primario));
}

.sobreviviente__nombre {
  padding: 3px 14px;
  border-radius: 999px;
  background: rgba(8, 20, 14, 0.75);
  border: 1px solid var(--color-borde);
  font-size: 0.85rem;
}

.boton {
  padding: 14px 32px;
  border-radius: 999px;
  border: none;
  background: linear-gradient(90deg, var(--color-primario), var(--color-acento));
  color: var(--color-primario-texto);
  font-family: var(--fuente-titulo);
  font-size: 1.05rem;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.4);
  transition: transform 0.15s ease, filter 0.15s ease;
}

.boton:hover {
  transform: scale(1.04);
  filter: brightness(1.08);
}

.boton:active{
    transform: scale(0.97);
}

</style>