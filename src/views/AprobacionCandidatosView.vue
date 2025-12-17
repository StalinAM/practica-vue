<template>
  <Formulario :candidatos="arreglo" />
  <Tabla :candidatos="arreglo" />
</template>
<script>
import Formulario from '@/components/Formulario.vue'
import Tabla from '@/components/Tabla.vue'

export default {
  data() {
    return {
      arreglo: []
    }
  },
  components: {
    Formulario,
    Tabla
  }
}
</script>
<style></style>
