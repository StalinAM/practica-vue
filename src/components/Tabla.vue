<template>
  <table>
    <thead>
      <tr>
        <th>Titulo</th>
        <th>Nombre</th>
        <th>Apellido</th>
        <th>Atributo 5</th>
        <th>Atributo 6</th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="(
          { titulo, nombre, apellido, atributo5, atributo6 }, index
        ) in candidatos"
      >
        <td>{{ titulo }}</td>
        <td>{{ nombre }}</td>
        <td>{{ apellido }}</td>
        <td>{{ atributo5 }}</td>
        <td>{{ atributo6 }}</td>
      </tr>
    </tbody>
  </table>
</template>
<script>
export default {
  props: {
    candidatos: Array
  }
}
</script>
<style scoped></style>
