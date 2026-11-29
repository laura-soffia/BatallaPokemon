<script setup>
// AVANCE 1: todavía no hay componentes ni lógica de batalla.
// Por ahora solo se confirma que Vue puede leer los datos de pokemon.js
// y mostrarlos en pantalla. Esto es la base para las siguientes entregas.
import { POKEMON_POOL } from './data/pokemon.js'
</script>

<template>
  <main class="contenedor">
    <h1 class="titulo">Torneo Pokémon</h1>
    <p class="aviso">🚧 Proyecto en construcción — Avance 1: carga de datos.</p>

    <ul class="lista-pendientes">
      <li>✅ Estructura del proyecto con Vite + Vue</li>
      <li>✅ Base de datos de Pokémon (<code>src/data/pokemon.js</code>)</li>
      <li>⬜ Dividir la interfaz en componentes</li>
      <li>⬜ Repartir equipos de 5 Pokémon por jugador</li>
      <li>⬜ Lógica de combate</li>
      <li>⬜ Pantalla final con el ganador</li>
    </ul>

    <section class="grid">
      <article v-for="p in POKEMON_POOL" :key="p.name" class="tarjeta">
        <img :src="p.img" :alt="p.name" class="tarjeta__img" />
        <h2 class="tarjeta__nombre">{{ p.name }}</h2>
        <p class="tarjeta__tipos">{{ p.types.join(' • ') }}</p>
      </article>
    </section>
  </main>
</template>

<style scoped>
.contenedor {
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.titulo {
  margin: 0;
  font-family: var(--fuente-titulo);
  font-size: 2rem;
  color: var(--color-primario);
}

.aviso {
  margin: 0;
  padding: 8px 14px;
  border-radius: 10px;
  background: rgba(245, 184, 46, 0.12);
  border: 1px solid var(--color-primario);
  width: fit-content;
}

.lista-pendientes {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.9rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 14px;
  margin-top: 10px;
}

.tarjeta {
  background: var(--color-superficie-vidrio);
  border: 1px solid var(--color-borde);
  border-radius: 12px;
  padding: 10px;
  text-align: center;
}

.tarjeta__img {
  width: 72px;
  height: 72px;
  object-fit: contain;
}

.tarjeta__nombre {
  margin: 4px 0 2px;
  font-size: 0.95rem;
}

.tarjeta__tipos {
  margin: 0;
  font-size: 0.72rem;
  color: var(--color-texto-tenue);
}
</style>
