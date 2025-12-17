<template>
  <div>
    <p>
      Puntaje: <span>{{ puntos }}</span>
    </p>
    <p>
      Intento: <span>{{ intento }}</span>
    </p>
    <div v-for="poke in pokemons">
      <Card :nombre="poke.nombre" :imagen="poke.img" />
    </div>
    <button @click="buscarPokemon">Jugar</button>
    <Mensaje v-if="finJuego" :puntos="puntos" :resultado="resultado" />
  </div>
</template>
<script>
import Card from './Card.vue'
import Mensaje from './Mensaje.vue'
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
      ],
      finJuego: false,
      resultado: null
    }
  },
  methods: {
    async buscarPokemon() {
      if (this.finJuego) return
      this.intento++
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
      if (this.intento === 5 && this.puntos < 10) {
        this.resultado = 'derrota'
        console.log('perdio')
        this.finJuego = true
      }
      if (this.puntos >= 10) {
        this.resultado = 'victoria'
        this.finJuego = true
        console.log('ganaste')
      }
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
    Card,
    Mensaje
  }
}
</script>
<style></style>
