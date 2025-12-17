<template>
  <div>
    <label for="image">
      <picture>
        <img :src="imagen" alt="" />
      </picture>
    </label>
    <div>
      <label for="">Titulo</label>
      <input v-model="titulo" type="text" />
    </div>
    <div>
      <label for="">Nombre</label>
      <input v-model="nombre" type="text" />
    </div>
    <div>
      <label for="">Apellido</label>
      <input v-model="apellido" type="text" />
    </div>
    <div>
      <label for="">Atributo 5</label>
      <input v-model="atributo5" type="text" />
    </div>
    <div>
      <label for="">Atributo 6</label>
      <input v-model="atributo6" type="text" />
    </div>
    <div>
      <button @click="buscarDatos">Buscar</button>
      <button @click="agregar">Agregar</button>
    </div>
  </div>
</template>
<script>
import { consumirAPIFacade } from '@/clients/randomUserClient'
export default {
  data() {
    return {
      imagen: null,
      titulo: null,
      nombre: null,
      apellido: null,
      atributo5: null,
      atributo6: null
    }
  },
  methods: {
    async buscarDatos() {
      const data = await consumirAPIFacade()
      const results = data.results[0]
      this.imagen = results.picture.large
      this.titulo = results.name.title
      this.nombre = results.name.first
      this.apellido = results.name.last
      this.atributo5 = results.location.city
      this.atributo6 = results.location.state
    },
    agregar() {
      this.candidatos.push({
        image: this.imagen,
        titulo: this.titulo,
        nombre: this.nombre,
        apellido: this.apellido,
        atributo5: this.atributo5,
        atributo6: this.atributo6
      })
    }
  },
  props: {
    candidatos: Array
  }
}
</script>
<style scoped></style>
