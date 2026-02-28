<script setup>
import AsignaturasTabla from './components/AsignaturasTabla.vue';
import router from './router';

const datosGenerales = JSON.parse(localStorage.getItem("datos"));
const camposNombres = JSON.parse(localStorage.getItem("nombres"));

</script>
<template>
    <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-12 col-lg-10">
        <div class="d-flex align-items-center mb-2">
          <div class="bg-primary rounded-3 p-2 me-3">
            <i class="bi bi-clipboard-data text-white fs-5"></i>
          </div>
          <div>
            <h2 class="fw-bold mb-0">Información Preliminar</h2>
            <p class="text-muted small mb-0">
              Revise que todos los datos sean correctos antes de continuar
            </p>
          </div>
        </div>

        <hr class="mb-4" />

        <div class="card border-0 shadow-sm rounded-4 mb-4">
          <div class="bg-primary rounded-top-4 px-4 py-3 d-flex align-items-center">
            <i class="bi bi-person-vcard text-white me-2"></i>
            <h5 class="text-white fw-semibold mb-0">Datos del Estudiante</h5>
          </div>

          <div class="card-body px-4 py-3">
            <div v-if="datosGenerales['numControl'] == null" class="text-center py-4 text-muted">
              <i class="bi bi-person fs-3 d-block mb-2"></i>
              <span class="small">No se han cargado datos del estudiante.</span>
            </div>
            <table v-else class="table table-hover mb-0">
              <thead class="table-light">
                <tr>
                  <th
                    class="ps-4 text-uppercase text-secondary small fw-semibold"
                    style="width: 35%"
                  >
                    Campo
                  </th>
                  <th class="text-uppercase text-secondary small fw-semibold">Valor</th>
                </tr>
              </thead>
              <tbody>
                <template v-for="(valor, dato) in datosGenerales" :key="dato">
                  <tr v-if="dato != 'extraescolares' && dato != 'materias' && valor != null">
                    <td class="ps-4 text-secondary fw-semibold small text-uppercase">
                      <i class="bi bi-dash-lg me-1 text-primary"></i
                      >{{ camposNombres[dato.toLocaleLowerCase()] }}
                    </td>
                    <td class="fw-medium">{{ valor }}</td>
                  </tr>
                </template>
              </tbody>
            </table>
          </div>
        </div>

        <div class="card border-0 shadow-sm rounded-4 mb-4">
          <div
            class="bg-primary rounded-top-4 px-4 py-3 d-flex align-items-center justify-content-between"
          >
            <div class="d-flex align-items-center">
              <i class="bi bi-journal-bookmark text-white me-2"></i>
              <h5 class="text-white fw-semibold mb-0">Carga Académica</h5>
            </div>
            <span class="badge bg-white text-primary fw-semibold">
              <i class="bi bi-layers me-1"></i>
              {{ Object.keys(datosGenerales.materias).length }} materias
            </span>
          </div>

          <div
            v-if="Object.keys(datosGenerales.materias).length === 0"
            class="text-center py-4 text-muted"
          >
            <i class="bi bi-inbox fs-3 d-block mb-2"></i>
            <span class="small">No se han cargado materias.</span>
          </div>

          <div v-else class="card-body px-4 py-3">
            <AsignaturasTabla :materias="datosGenerales.materias" />
          </div>
        </div>

        <div class="card border-0 shadow-sm rounded-4 mb-4">
          <div
            class="bg-success rounded-top-4 px-4 py-3 d-flex align-items-center justify-content-between"
          >
            <div class="d-flex align-items-center">
              <i class="bi bi-trophy text-white me-2"></i>
              <h5 class="text-white fw-semibold mb-0">Actividades Extraescolares</h5>
            </div>
            <span class="badge bg-white text-success fw-semibold">
              <i class="bi bi-list-check me-1"></i>
              {{ Object.keys(datosGenerales.extraescolares).length }} actividades
            </span>
          </div>

          <div class="card-body px-4 py-3">
            <div
              v-if="Object.keys(datosGenerales.extraescolares).length === 0"
              class="text-center py-4 text-muted"
            >
              <i class="bi bi-inbox fs-3 d-block mb-2"></i>
              <span class="small">No se han registrado actividades extraescolares.</span>
            </div>

            <ul v-else class="list-group list-group-flush">
              <li
                v-for="(extra, id) in datosGenerales.extraescolares"
                :key="id"
                class="list-group-item px-0 d-flex justify-content-between align-items-center border-bottom py-3"
              >
                <div class="d-flex align-items-center">
                  <div class="bg-success bg-opacity-10 rounded-3 p-2 me-3">
                    <i class="bi bi-star text-success"></i>
                  </div>
                  <span class="fw-medium">{{ extra.nombre }}</span>
                </div>
                <span class="badge bg-success rounded-pill"> {{ extra.creditos }} créditos </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <hr />
      <div class=" row row-cols-2">
        <button class="btn btn-secondary px-4, py-3 col" v-on:click="router.back()">VOLVER</button>
        <button class="btn btn-primary px-4, py-3 col" onclick="alert('Alumno registrado')">CONFIRMAR DATOS Y ENVIAR INSCRIPCIÓN</button>
      </div>
      
    </div>
  </div>
</template>