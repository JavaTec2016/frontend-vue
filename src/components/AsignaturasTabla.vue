<script setup>
defineProps({
  materias: Object,
})
</script>
<template>
  <table class="table table-hover">
    <thead>
      <tr>
        <th scope="col">ID</th>
        <th scope="col">Nombre</th>
        <th scope="col">Semestre</th>
        <th scope="col">Créditos</th>
        <th scope="col">Especialidad</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="{ id, nombre, semestre, creditos, especialidad } in materias" :key="id">
        <th scope="row">{{ id }}</th>
        <td>{{ nombre }}</td>
        <td>{{ semestre }}</td>
        <td>{{ creditos }}</td>
        <td>{{ especialidad || 'Tronco común' }}</td>
      </tr>
    </tbody>
  </table>
</template>
<style scoped></style>
