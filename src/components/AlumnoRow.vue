<script setup>
defineProps({
    numControl: Number,
    nombre: String,
    primerAp: String,
    segundoAp: String,
    edad: Number,
    semestre: Number,
    carrera: String,
    materias: {
        nombre: String,
        semestre: Number,
        creditos: Number,
        id: Number,
        especialidad: { type: String, default: 'Tronco común' },
    },
    extras: {
        nombre: String,
        id: Number,
        creditos: Number,
    },
});

const showModal = () => {
    
}
</script>
<template>
    <tr>
        <th scope="row">{{ numControl }}</th>
        <td>{{ nombre }}</td>
        <td>{{ primerAp }}</td>
        <td>{{ segundoAp }}</td>
        <td>{{ edad }}</td>
        <td>{{ semestre }}</td>
        <td>{{ carrera }}</td>
        <td><button class="btn btn-primary"><i class="bi bi-journal-bookmark text-white me-2"></i>Ver</button></td>
        <td><button class="btn btn-Secondary"><i class="bi bi-trophy text-white me-2"></i>Ver</button></td>
    </tr>
</template>
