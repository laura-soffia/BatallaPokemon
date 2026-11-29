<script setup>
import FilaEquipo from './FilaEquipo.vue'

defineProps({
  ronda: { type: Number, required: true },
  vivosP1: { type: Number, required: true },
  vivosP2: { type: Number, required: true },
  equipoP1: { type: Array, required: true },
  equipoP2: { type: Array, required: true },
  idxP1: { type: Number, required: true },
  idxP2: { type: Number, required: true },
  eliminadosP1: { type: Array, required: true },
  eliminadosP2: { type: Array, required: true },
  animar: { type: Boolean, default: false },
})
defineEmits(['seleccionar'])
</script>

<template>
  <header class="encabezado">
    <div class="encabezado__barra">
      <span class="pastilla pastilla--primaria">Ronda {{ ronda }}</span>
      <h1 class="encabezado__titulo">Torneo Pokémon</h1>
      <span class="pastilla">Jugador 1: {{ vivosP1 }} vivos vs Jugador 2: {{ vivosP2 }} vivos</span>
    </div>

    <div class="encabezado__equipos">
      <FilaEquipo
        etiqueta="Jugador 1"
        :equipo="equipoP1"
        :idx-activo="idxP1"
        :eliminados="eliminadosP1"
        :animar="animar"
        @seleccionar="(p) => $emit('seleccionar', p)"
      />
      <FilaEquipo
        etiqueta="Jugador 2"
        :equipo="equipoP2"
        :idx-activo="idxP2"
        :eliminados="eliminadosP2"
        :animar="animar"
        alinear-derecha
        @seleccionar="(p) => $emit('seleccionar', p)"
      />
    </div>
  </header>
</template>

<style scoped>
.encabezado {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.encabezado__barra {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.pastilla {
  padding: 6px 16px;
  border-radius: 999px;
  background: rgba(8, 20, 14, 0.75);
  border: 1px solid var(--color-borde-vibrante);
  font-size: 0.85rem;
  white-space: nowrap;
}

.pastilla--primaria {
  background: var(--color-primario);
  color: var(--color-primario-texto);
  border: none;
  font-weight: 700;
  text-transform: uppercase;
}

.encabezado__titulo {
  margin: 0;
  padding: 6px 24px;
  border-radius: 999px;
  background: rgba(8, 20, 14, 0.8);
  color: var(--color-primario);
  font-family: var(--fuente-titulo);
  font-size: 1.3rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.encabezado__equipos {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
}

@media (min-width: 768px) {
  .encabezado__equipos {
    grid-template-columns: 1fr 1fr;
  }
  .encabezado__titulo {
    font-size: 1.6rem;
  }
}
</style>
