<script setup>
defineProps({
  etiqueta: { type: String, required: true },
  valor: { type: [Number, String], required: true },
  porcentaje: { type: Number, default: 100 },
  colorGradiente: { type: String, default: 'linear-gradient(90deg, #f5b82e, #ff6b1a)' },
  drenando: { type: Boolean, default: false },
  retraso: { type: Number, default: 0 },
})
</script>

<template>
  <div class="fila-stat">
    <span class="fila-stat__etiqueta">{{ etiqueta }}</span>
    <div class="fila-stat__pista">
      <div
        class="fila-stat__relleno"
        :style="{
          width: porcentaje + '%',
          background: drenando ? 'var(--color-error)' : colorGradiente,
          animationDelay: retraso + 'ms',
        }"
      ></div>
    </div>
    <span class="fila-stat__valor">{{ valor }}</span>
  </div>
</template>

<style scoped>
.fila-stat {
  display: grid;
  grid-template-columns: 112px 1fr 44px;
  align-items: center;
  gap: 10px;
}

.fila-stat__etiqueta {
  font-size: 0.78rem;
  color: var(--color-texto-tenue);
  white-space: nowrap;
}

.fila-stat__pista {
  height: 13px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid var(--color-borde);
  overflow: hidden;
}

.fila-stat__relleno {
  position: relative;
  height: 100%;
  border-radius: 999px;
  transform-origin: left center;
  transition: width 1.1s var(--ease-natural), background-color 0.6s ease-in-out;
  animation: crecer 0.6s var(--ease-natural) both;
  overflow: hidden;
}

.fila-stat__relleno::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg, transparent 30%, rgba(255, 255, 255, 0.55) 48%, transparent 66%);
  transform: translateX(-120%);
  animation: destelloBarra 1.4s ease-out both;
  animation-delay: inherit;
}

@keyframes crecer {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

@keyframes destelloBarra {
  0% {
    transform: translateX(-120%);
  }
  60%,
  100% {
    transform: translateX(120%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .fila-stat__relleno,
  .fila-stat__relleno::after {
    animation: none;
  }
}

.fila-stat__valor {
  text-align: right;
  font-family: var(--fuente-stat);
  font-weight: 700;
  font-size: 0.82rem;
}
</style>
