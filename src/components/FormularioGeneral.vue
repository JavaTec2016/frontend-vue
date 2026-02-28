<script setup>
defineProps({
  submit: Function,
})
</script>
<template>
  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-12 col-md-8 col-lg-6">
        <div class="card shadow-lg border-0 rounded-4">
          <div class="card-header bg-primary text-white text-center rounded-top-4 py-4">
            <h2 class="mb-0 fw-bold"><i class="bi bi-journal-plus me-2"></i>Carga de Materias</h2>
            <p class="mb-0 mt-1 opacity-75 small">Formulario de inscripción</p>
          </div>

          <div class="card-body p-4 p-md-5">
            <form id="formInscripcion" v-on:submit.prevent="submit">
              <div class="mb-4">
                <label
                  class="form-label fw-semibold text-secondary small text-uppercase tracking-wide"
                  for="numControl"
                >
                  Número de Control
                </label>
                <div class="input-group">
                  <span class="input-group-text bg-light border-end-0">
                    <i class="bi bi-hash text-primary"></i>
                  </span>
                  <input
                    v-model="numControl"
                    type="text"
                    id="numControl"
                    class="form-control border-start-0 ps-0"
                    required
                    placeholder="Ej. 21400123"
                  />
                </div>
              </div>

              <div class="mb-4">
                <label
                  class="form-label fw-semibold text-secondary small text-uppercase"
                  for="nombre"
                >
                  Nombre(s)
                </label>
                <div class="input-group">
                  <span class="input-group-text bg-light border-end-0">
                    <i class="bi bi-person text-primary"></i>
                  </span>
                  <input
                    v-model="nombre"
                    type="text"
                    id="nombre"
                    class="form-control border-start-0 ps-0"
                    required
                    placeholder="Tus nombres"
                  />
                </div>
              </div>

              <div class="row g-3 mb-4">
                <div class="col-6">
                  <label
                    class="form-label fw-semibold text-secondary small text-uppercase"
                    for="primerAp"
                  >
                    Primer Apellido
                  </label>
                  <input
                    v-model="primerAp"
                    type="text"
                    id="primerAp"
                    class="form-control"
                    required
                    placeholder="Apellido paterno"
                  />
                </div>
                <div class="col-6">
                  <label
                    class="form-label fw-semibold text-secondary small text-uppercase"
                    for="segundoAp"
                  >
                    Segundo Apellido
                  </label>
                  <input
                    v-model="segundoAp"
                    type="text"
                    id="segundoAp"
                    class="form-control"
                    required
                    placeholder="Apellido materno"
                  />
                </div>
              </div>

              <div class="row g-3 mb-4">
                <div class="col-6">
                  <label
                    class="form-label fw-semibold text-secondary small text-uppercase"
                    for="edad"
                  >
                    Edad
                  </label>
                  <input
                    v-model="edad"
                    type="number"
                    id="edad"
                    class="form-control"
                    placeholder="Ej. 20"
                  />
                </div>
                <div class="col-6">
                  <label
                    class="form-label fw-semibold text-secondary small text-uppercase"
                    for="semestre"
                  >
                    Semestre
                  </label>
                  <input
                    v-model="semestre"
                    type="number"
                    id="semestre"
                    class="form-control"
                    placeholder="Ej. 3"
                    min="1"
                  />
                </div>
              </div>

              <div class="mb-4">
                <label
                  class="form-label fw-semibold text-secondary small text-uppercase"
                  for="carrera"
                >
                  Carrera
                </label>
                <select v-model="carrera" id="carrera" name="carrera" class="form-select">
                  <option selected disabled value="">Seleccionar carrera...</option>
                  <option value="ISC">Ingeniería en Sistemas Computacionales</option>
                  <option value="IIA">Ingeniería en Industrias Alimentarias</option>
                  <option value="IM">Ingeniería Mecatrónica</option>
                  <option value="LAE">Licenciatura en Administración de Empresas</option>
                </select>
              </div>

              <div class="d-grid mt-4">
                <button
                  onclick="location.href = '#materias'"
                  type="submit"
                  class="btn btn-primary btn-lg rounded-3 fw-semibold py-3"
                >
                  <i class="bi bi-check-circle me-2"></i>Confirmar Información
                </button>
              </div>
            </form>
          </div>

          <!-- Footer de la tarjeta -->
          <div class="card-footer bg-light text-center text-muted small rounded-bottom-4 py-3">
            Confirme los datos para proceder a la carga de materias.
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
