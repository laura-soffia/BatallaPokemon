// Datos de los Pokémon disponibles para el torneo.
// Cada entrada se construye con mkPoke(id, nombre, tipos, debilidades, gradiente, [hp, atk, def, spa, spd, spe])
function mkPoke(id, name, types, weaknesses, gradient, [hp, atk, def, spa, spd, spe]) {
  return {
    name,
    img: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${id}.png`,
    types,
    weaknesses,
    gradient,
    stats: [
      { label: 'HP', value: hp, max: 200 },
      { label: 'Attack', value: atk, max: 200 },
      { label: 'Defense', value: def, max: 200 },
      { label: 'Special-attack', value: spa, max: 200 },
      { label: 'Special-defense', value: spd, max: 200 },
      { label: 'Speed', value: spe, max: 200 },
    ],
  }
}

export const POKEMON_POOL = [
  // Iniciales y clásicos Gen 1
  mkPoke(1, 'Bulbasaur', ['🌿 Planta', '☠️ Veneno'], ['🔥 Fuego', '❄️ Hielo', '🕊️ Volador', '🔮 Psíquico'], 'grass', [120, 92, 92, 115, 115, 85]),
  mkPoke(3, 'Venusaur', ['🌿 Planta', '☠️ Veneno'], ['🔥 Fuego', '❄️ Hielo', '🕊️ Volador', '🔮 Psíquico'], 'grass', [160, 112, 115, 135, 130, 100]),
  mkPoke(6, 'Charizard', ['🔥 Fuego', '🕊️ Volador'], ['💧 Agua', '⚡ Eléctrico', '🪨 Roca'], 'fire', [158, 134, 98, 149, 105, 130]),
  mkPoke(7, 'Squirtle', ['💧 Agua'], ['🌿 Planta', '⚡ Eléctrico'], 'water', [118, 90, 105, 95, 104, 83]),
  mkPoke(9, 'Blastoise', ['💧 Agua'], ['🌿 Planta', '⚡ Eléctrico'], 'water', [156, 115, 130, 120, 135, 98]),
  mkPoke(25, 'Pikachu', ['⚡ Eléctrico'], ['🏜️ Tierra'], 'electric', [115, 112, 70, 108, 80, 165]),
  mkPoke(59, 'Arcanine', ['🔥 Fuego'], ['💧 Agua', '🏜️ Tierra', '🪨 Roca'], 'fire', [162, 140, 102, 130, 102, 125]),
  mkPoke(65, 'Alakazam', ['🔮 Psíquico'], ['🐛 Bicho', '👻 Fantasma', '🌑 Siniestro'], 'dragon', [125, 80, 75, 175, 125, 155]),
  mkPoke(68, 'Machamp', ['🥊 Lucha'], ['🕊️ Volador', '🔮 Psíquico', '🧚 Hada'], 'fire', [162, 160, 110, 95, 110, 88]),
  mkPoke(94, 'Gengar', ['👻 Fantasma', '☠️ Veneno'], ['🏜️ Tierra', '🔮 Psíquico', '👻 Fantasma', '🌑 Siniestro'], 'dragon', [135, 105, 82, 155, 95, 140]),
  mkPoke(130, 'Gyarados', ['💧 Agua', '🕊️ Volador'], ['⚡ Eléctrico', '🪨 Roca'], 'water', [165, 152, 104, 90, 125, 108]),
  mkPoke(131, 'Lapras', ['💧 Agua', '❄️ Hielo'], ['🌿 Planta', '⚡ Eléctrico', '🥊 Lucha', '🪨 Roca'], 'water', [180, 115, 110, 118, 125, 92]),
  mkPoke(143, 'Snorlax', ['⭐ Normal'], ['🥊 Lucha'], 'electric', [195, 138, 96, 85, 135, 55]),
  mkPoke(144, 'Articuno', ['❄️ Hielo', '🕊️ Volador'], ['🔥 Fuego', '⚡ Eléctrico', '🪨 Roca', '🛡️ Acero'], 'water', [162, 115, 130, 130, 150, 115]),
  mkPoke(145, 'Zapdos', ['⚡ Eléctrico', '🕊️ Volador'], ['❄️ Hielo', '🪨 Roca'], 'electric', [162, 122, 115, 155, 120, 135]),
  mkPoke(149, 'Dragonite', ['🐉 Dragón', '🕊️ Volador'], ['❄️ Hielo', '🪨 Roca', '🐉 Dragón', '🧚 Hada'], 'dragon', [170, 158, 118, 130, 125, 110]),
  mkPoke(150, 'Mewtwo', ['🔮 Psíquico'], ['🐛 Bicho', '👻 Fantasma', '🌑 Siniestro'], 'dragon', [180, 142, 110, 185, 115, 160]),

  // Gen 2 - 4 (Iniciales, bichos, fantasmas, hielo, dragones, legendarios)
  mkPoke(197, 'Umbreon', ['🌑 Siniestro'], ['🥊 Lucha', '🐛 Bicho', '🧚 Hada'], 'dragon', [168, 98, 140, 95, 155, 98]),
  mkPoke(212, 'Scizor', ['🐛 Bicho', '🛡️ Acero'], ['🔥 Fuego'], 'grass', [145, 156, 132, 85, 110, 96]),
  mkPoke(214, 'Heracross', ['🐛 Bicho', '🥊 Lucha'], ['🔥 Fuego', '🕊️ Volador', '🔮 Psíquico', '🧚 Hada'], 'grass', [150, 154, 105, 75, 125, 115]),
  mkPoke(248, 'Tyranitar', ['🪨 Roca', '🌑 Siniestro'], ['💧 Agua', '🌿 Planta', '🥊 Lucha', '🏜️ Tierra', '🐛 Bicho', '🛡️ Acero', '🧚 Hada'], 'grass', [175, 160, 136, 118, 126, 82]),
  mkPoke(249, 'Lugia', ['🔮 Psíquico', '🕊️ Volador'], ['⚡ Eléctrico', '❄️ Hielo', '🪨 Roca', '👻 Fantasma', '🌑 Siniestro'], 'water', [182, 120, 155, 125, 175, 138]),
  mkPoke(254, 'Sceptile', ['🌿 Planta'], ['🔥 Fuego', '❄️ Hielo', '☠️ Veneno', '🕊️ Volador', '🐛 Bicho'], 'grass', [145, 118, 95, 140, 115, 150]),
  mkPoke(257, 'Blaziken', ['🔥 Fuego', '🥊 Lucha'], ['💧 Agua', '🏜️ Tierra', '🕊️ Volador', '🔮 Psíquico'], 'fire', [152, 155, 100, 142, 100, 118]),
  mkPoke(260, 'Swampert', ['💧 Agua', '🏜️ Tierra'], ['🌿 Planta'], 'water', [172, 142, 122, 118, 122, 90]),
  mkPoke(282, 'Gardevoir', ['🔮 Psíquico', '🧚 Hada'], ['☠️ Veneno', '👻 Fantasma', '🛡️ Acero'], 'dragon', [142, 95, 95, 158, 145, 115]),
  mkPoke(373, 'Salamence', ['🐉 Dragón', '🕊️ Volador'], ['❄️ Hielo', '🪨 Roca', '🐉 Dragón', '🧚 Hada'], 'dragon', [168, 162, 110, 142, 110, 132]),
  mkPoke(384, 'Rayquaza', ['🐉 Dragón', '🕊️ Volador'], ['❄️ Hielo', '🪨 Roca', '🐉 Dragón', '🧚 Hada'], 'grass', [180, 178, 120, 175, 120, 130]),
  mkPoke(392, 'Infernape', ['🔥 Fuego', '🥊 Lucha'], ['💧 Agua', '🏜️ Tierra', '🕊️ Volador', '🔮 Psíquico'], 'fire', [148, 138, 102, 138, 102, 142]),
  mkPoke(445, 'Garchomp', ['🐉 Dragón', '🏜️ Tierra'], ['❄️ Hielo', '🐉 Dragón', '🧚 Hada'], 'dragon', [178, 160, 125, 115, 115, 136]),
  mkPoke(448, 'Lucario', ['🥊 Lucha', '🛡️ Acero'], ['🔥 Fuego', '🥊 Lucha', '🏜️ Tierra'], 'fire', [140, 145, 92, 148, 92, 120]),
  mkPoke(461, 'Weavile', ['🌑 Siniestro', '❄️ Hielo'], ['🔥 Fuego', '🥊 Lucha', '🐛 Bicho', '🪨 Roca', '🛡️ Acero', '🧚 Hada'], 'water', [140, 152, 95, 75, 112, 156]),
  mkPoke(471, 'Glaceon', ['❄️ Hielo'], ['🔥 Fuego', '🥊 Lucha', '🪨 Roca', '🛡️ Acero'], 'water', [138, 90, 135, 158, 125, 98]),
  mkPoke(477, 'Dusknoir', ['👻 Fantasma'], ['👻 Fantasma', '🌑 Siniestro'], 'dragon', [128, 132, 160, 95, 160, 72]),

  // Gen 5 - 9 (Bichos, fantasmas, agua, hielo, dragones, iniciales, legendarios)
  mkPoke(609, 'Chandelure', ['👻 Fantasma', '🔥 Fuego'], ['💧 Agua', '🏜️ Tierra', '🪨 Roca', '👻 Fantasma', '🌑 Siniestro'], 'fire', [132, 85, 118, 172, 118, 112]),
  mkPoke(635, 'Hydreigon', ['🌑 Siniestro', '🐉 Dragón'], ['❄️ Hielo', '🥊 Lucha', '🐛 Bicho', '🐉 Dragón', '🧚 Hada'], 'dragon', [164, 136, 118, 156, 118, 128]),
  mkPoke(637, 'Volcarona', ['🐛 Bicho', '🔥 Fuego'], ['💧 Agua', '🕊️ Volador', '🪨 Roca'], 'fire', [155, 90, 95, 165, 135, 132]),
  mkPoke(658, 'Greninja', ['💧 Agua', '🌑 Siniestro'], ['🌿 Planta', '⚡ Eléctrico', '🥊 Lucha', '🐛 Bicho', '🧚 Hada'], 'water', [138, 126, 88, 136, 94, 158]),
  mkPoke(700, 'Sylveon', ['🧚 Hada'], ['☠️ Veneno', '🛡️ Acero'], 'dragon', [165, 95, 95, 140, 158, 92]),
  mkPoke(724, 'Decidueye', ['🌿 Planta', '👻 Fantasma'], ['🔥 Fuego', '❄️ Hielo', '🕊️ Volador', '👻 Fantasma', '🌑 Siniestro'], 'grass', [148, 138, 105, 130, 130, 102]),
  mkPoke(778, 'Mimikyu', ['👻 Fantasma', '🧚 Hada'], ['👻 Fantasma', '🛡️ Acero'], 'electric', [128, 126, 110, 80, 135, 126]),
  mkPoke(815, 'Cinderace', ['🔥 Fuego'], ['💧 Agua', '🏜️ Tierra', '🪨 Roca'], 'fire', [150, 148, 105, 95, 105, 148]),
  mkPoke(887, 'Dragapult', ['🐉 Dragón', '👻 Fantasma'], ['❄️ Hielo', '👻 Fantasma', '🐉 Dragón', '🌑 Siniestro', '🧚 Hada'], 'dragon', [158, 148, 105, 130, 105, 172]),
  mkPoke(908, 'Meowscarada', ['🌿 Planta', '🌑 Siniestro'], ['🔥 Fuego', '❄️ Hielo', '🥊 Lucha', '☠️ Veneno', '🕊️ Volador', '🐛 Bicho', '🧚 Hada'], 'grass', [146, 142, 100, 112, 100, 152]),
]
