<script setup>
import { computed } from 'vue'
import { colorDeTipo } from '../utils/colores.js'

const props = defineProps({
  etiqueta: { type: String, required: true },
})

const estiloColor = computed(() => {
  const c = colorDeTipo(props.etiqueta)
  return {
    backgroundColor: c.fondo,
    borderColor: c.borde,
    color: c.texto,
  }
})
</script>

<template>
  <span class="pildora" :style="estiloColor">{{ etiqueta }}</span>
</template>

<style scoped>
.pildora {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid transparent;
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
}
</style>
