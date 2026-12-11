<script setup>
defineProps({
  etiqueta: { type: String, required: true },
  equipo: { type: Array, required: true },
  idxActivo: { type: Number, required: true },
  eliminados: { type: Array, required: true },
  animar: { type: Boolean, default: false },
  alinearDerecha: { type: Boolean, default: false },
})
defineEmits(['seleccionar'])
</script>

<template>
  <div class="fila-equipo" :class="{ 'fila-equipo--derecha': alinearDerecha }">
    <span class="fila-equipo__titulo">{{ etiqueta }}</span>
    <div class="fila-equipo__lista">
      <button
        v-for="(p, i) in equipo"
        :key="p.name"
        type="button"
        class="miniatura"
        :class="{
          'miniatura--activa': i === idxActivo && !eliminados.includes(i),
          'miniatura--eliminada': eliminados.includes(i),
          'miniatura--entra': animar,
        }"
        :style="animar ? { animationDelay: i * 90 + 'ms' } : {}"
        @click="$emit('seleccionar', p)"
      >
        <img :src="p.img" :alt="p.name" class="miniatura__img" :class="{ 'miniatura__img--eliminada': eliminados.includes(i) }" />
        <span class="miniatura__nombre" :class="{ 'miniatura__nombre--eliminada': eliminados.includes(i) }">{{ p.name }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.fila-equipo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  padding: 10px 14px;
  border-radius: 12px;
  background: rgba(8, 20, 14, 0.6);
  border: 1px solid var(--color-borde);
}

.fila-equipo--derecha {
  align-items: flex-end;
}

.fila-equipo__titulo {
  font-family: var(--fuente-titulo);
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-primario);
}

.fila-equipo__lista {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.miniatura {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 7px;
  border: 1px solid var(--color-borde);
  background: rgba(8, 20, 14, 0.7);
  color: var(--color-texto);
  cursor: pointer;
  transition: transform 0.2s var(--ease-natural), border-color 0.2s ease, box-shadow 0.2s var(--ease-natural);
}

.miniatura:hover {
  transform: translateY(-2px) scale(1.03);
  border-color: var(--color-primario);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.3);
}

.miniatura--activa {
  border-color: var(--color-primario);
  box-shadow: 0 0 0 2px rgba(245, 184, 46, 0.5);
  background: rgba(245, 184, 46, 0.08);
}

.miniatura__img {
  width: 28px;
  height: 28px;
  object-fit: contain;
}

.miniatura__img--eliminada {
  filter: grayscale(1);
  opacity: 0.5;
}

.miniatura__nombre {
  font-size: 0.8rem;
  font-weight: 600;
}

.miniatura__nombre--eliminada {
  text-decoration: line-through;
  color: var(--color-texto-tenue);
}

.miniatura--entra {
  animation: aparecerMiniatura 0.4s ease-out both;
}

@keyframes aparecerMiniatura {
  from {
    opacity: 0;
    transform: scale(0.6) rotateY(90deg);
  }
  to {
    opacity: 1;
    transform: scale(1) rotateY(0deg);
  }
}
</style>
