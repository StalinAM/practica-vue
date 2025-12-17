<template>
  <div>
    <p>
      Puntaje: <span>{{ puntos }}</span>
    </p>
    <p>
      Intento: <span>{{ intento }}</span>
    </p>
    <div v-for="poke in pokemons">
      <Card :nombre="poke.nombre || null" :imagen="poke.img || null" />
    </div>
    <button @click="buscarPokemon">Jugar</button>
  </div>
</template>
<script>
import Card from './Card.vue'
import { consumirAPIFacade } from '@/clients/pokeAPIClient'
export default {
  data() {
    return {
      puntos: 0,
      intento: 0,
      pokemons: [
        { nombre: null, img: null },
        { nombre: null, img: null },
        { nombre: null, img: null }
      ]
    }
  },
  methods: {
    async buscarPokemon() {
      const listaInfoPokemon = []
      const numerosRandom = this.numerosAleatorios()
      this.compararIguales(numerosRandom)
      for (let index = 0; index < 3; index++) {
        const pokemon = await consumirAPIFacade(numerosRandom[index])
        listaInfoPokemon.push({
          nombre: pokemon.name,
          img: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${numerosRandom[index]}.svg`
        })
      }
      this.pokemons = listaInfoPokemon
      console.log(listaInfoPokemon)
    },
    compararIguales(numerosRandom) {
      if (
        numerosRandom[0] === numerosRandom[1] &&
        numerosRandom[1] === numerosRandom[2]
      ) {
        this.puntos += 5
      } else if (
        numerosRandom[0] === numerosRandom[1] ||
        numerosRandom[0] === numerosRandom[2] ||
        numerosRandom[1] === numerosRandom[2]
      ) {
        this.puntos += 2
      }
    },
    numerosAleatorios() {
      const numeros = [1, 3, 5, 6]
      const resultados = []
      for (let i = 0; i < 3; i++) {
        const id = numeros[Math.floor(Math.random() * numeros.length)]
        resultados.push(id)
      }
      return resultados
    }
  },
  components: {
    Card
  }
}
</script>
<style></style>
