<template>
  <div v-if="resultado === 'victoria'">
    <p>
      Puntaje: #<span>{{ puntos }}</span>
    </p>
    <p>Felicitaciones has ganado un premio de $10.000,00</p>
  </div>
  <div v-if="resultado === 'derrota'">
    <p>Ha utilizado tus 5 intentos</p>
    <p>El juego a terminado, inténtelo otra vez.</p>
  </div>
</template>
<script>
export default {
  props: {
    puntos: Number,
    resultado: String
  }
}
</script>
