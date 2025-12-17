<template>
  <div>
    <picture>
      <img
        :src="imagen || 'https://placehold.co/200x200/000000/000000.png'"
        alt=""
      />
    </picture>
    <p v-if="!nombre">XXXXXXXX</p>
    <p v-if="nombre">{{ nombre }}</p>
  </div>
</template>
<script>
export default {
  props: {
    imagen: String,
    nombre: String
  }
}
</script>
<style>
picture {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 200px;
  height: 200px;
}
img {
  width: 100%;
  object-fit: contain;
}
</style>
