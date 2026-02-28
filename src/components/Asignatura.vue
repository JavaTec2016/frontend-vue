<script setup>
const props = defineProps({
  nombre: String,
  semestre: Number,
  creditos: Number,
  id: Number,
  especialidad: { type: String, default: 'Tronco común' },
})
</script>
<template>
  <div class="card border-0 shadow-sm rounded-4 h-100 d-flex flex-column">
    <div
      class="bg-primary rounded-top-4 px-3 py-2 d-flex justify-content-between align-items-center"
    >
      <span class="badge bg-white text-primary fw-semibold small">
        <i class="bi bi-calendar3 me-1"></i>Semestre {{ semestre }}
      </span>
      <span class="badge bg-white text-primary fw-semibold small">
        <i class="bi bi-star me-1"></i>{{ creditos }} créditos
      </span>
    </div>
    <div class="card-body d-flex flex-column px-3 pt-3 pb-2">
      <h6 class="fw-bold text-dark mb-2 lh-sm">{{ nombre }}</h6>
      <div class="mt-auto">
        <span class="badge rounded-pill text-bg-light text-secondary border small fw-normal">
          <i class="bi bi-tag me-1"></i>{{ especialidad || 'Tronco común' }}
        </span>
      </div>
    </div>
    <div class="card-footer bg-transparent border-0 px-3 pb-3 pt-1">
      <div class="d-grid">
        <button
          @click="$emit('cargarMateria', props)"
          class="btn btn-primary btn-sm rounded-3 fw-semibold"
        >
          <i class="bi bi-plus-circle me-1"></i>Cargar materia
        </button>
      </div>
    </div>
  </div>
</template>
