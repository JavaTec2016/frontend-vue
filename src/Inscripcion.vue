<script setup>
const extras = {
  ISC: {
    1: {
      nombre: 'Extra ISC',
      creditos: 1,
    },
    2: {
      nombre: 'Extra ISC',
      creditos: 1,
    },
    3: {
      nombre: 'Extra ISC',
      creditos: 1,
    },
  },
  IM: {
    1: {
      nombre: 'Extra IM',
      creditos: 1,
    },
    2: {
      nombre: 'Extra IM',
      creditos: 1,
    },
    3: {
      nombre: 'Extra IM',
      creditos: 1,
    },
  },
  IIA: {
    1: {
      nombre: 'Extra IIA',
      creditos: 1,
    },
    2: {
      nombre: 'Extra IIA',
      creditos: 1,
    },
    3: {
      nombre: 'Extra IIA',
      creditos: 1,
    },
  },
  LAE: {
    1: {
      nombre: 'Extra LAE',
      creditos: 1,
    },
    2: {
      nombre: 'Extra LAE',
      creditos: 1,
    },
    3: {
      nombre: 'Extra LAE',
      creditos: 1,
    },
  },
}
const materias = {
  ISC: [
    {
      nombre: 'VUEB',
      creditos: 5,
      semestre: 8,
      id: 1,
      especialidad: 'Tecnologías Web',
    },
    {
      nombre: 'WEB',
      creditos: 5,
      semestre: 7,
      id: 2,
      especialidad: 'Tecnologías Web',
    },
    {
      nombre: 'POO',
      creditos: 5,
      semestre: 2,
      id: 3,
      especialidad: null,
    },
  ],
  IM: [
    {
      nombre: 'Meca 1',
      creditos: 5,
      semestre: 1,
      id: 1,
      especialidad: null,
    },
    {
      nombre: 'Meca 4',
      creditos: 5,
      semestre: 4,
      id: 2,
      especialidad: null,
    },
    {
      nombre: 'Meca 8',
      creditos: 5,
      semestre: 8,
      id: 3,
      especialidad: 'Especialidad',
    },
  ],
  IIA: [
    {
      nombre: 'Alimentos 1',
      creditos: 5,
      semestre: 1,
      id: 1,
      especialidad: null,
    },
    {
      nombre: 'Alimentos 4',
      creditos: 5,
      semestre: 4,
      id: 2,
      especialidad: null,
    },
    {
      nombre: 'Alimentos 8',
      creditos: 5,
      semestre: 8,
      id: 3,
      especialidad: 'Especialidad',
    },
  ],
  LAE: [
    {
      nombre: 'Recreo 1',
      creditos: 5,
      semestre: 1,
      id: 1,
      especialidad: null,
    },
    {
      nombre: 'Recreo 4',
      creditos: 5,
      semestre: 4,
      id: 2,
      especialidad: null,
    },
    {
      nombre: 'Recreo 8',
      creditos: 5,
      semestre: 8,
      id: 3,
      especialidad: 'Especialidad',
    },
  ],
}
import { ref } from 'vue'
import Asignatura from './components/Asignatura.vue'
import AsignaturasTabla from './components/AsignaturasTabla.vue'
import Extraescolar from './components/Extraescolar.vue'
import FormularioGeneral from './components/FormularioGeneral.vue'
import router from './router'
const datosGenerales = ref({
  carrera: null,
  materias: {},
  extraescolares: {},
})
/**
 * pasa los datos del form general a los datos generales
 */
const saveForm = (ev) => {
  ev.preventDefault()
  const data = Array.from(ev.target.elements)
  data.forEach((input) => {
    if (input.type == 'submit') return
    datosGenerales.value[input.id] = input.value
  })
  console.log(datosGenerales.value, data)
}
/**
 * copia los props del Extraescolar a una actividad (campo de datosGenerales)
 * @param {{id:Number, nombre:String, creditos:Number}} datos
 */
const cargarExtra = (datos) => {
  let extra = (datosGenerales.value.extraescolares[datos.id] = {})
  for (const field in datos) {
    extra[field] = datos[field]
  }
}
/**
 * copia los props de la Asignatura a una materia (campo de datosGenerales)
 * @param {
        {
        nombre: String,
        semestre: Number,
        creditos: Number,
        id:Number,
        especialidad: String
        }
    } datos
 */
const cargarMateria = (datos) => {
  let materia = (datosGenerales.value.materias[datos.id] = {})
  for (const field in datos) {
    materia[field] = datos[field]
  }
}
const camposNombres = {
  carrera: 'Carrera',
  numcontrol: 'Número de Control',
  nombre: 'Nombre(s)',
  primerap: 'Primer Apellido',
  segundoap: 'Segundo Apellido',
  edad: 'Edad',
  semestre: 'Semestre',
}
const enviar = () =>{
  localStorage.setItem("datos", JSON.stringify(datosGenerales.value));
  localStorage.setItem("nombres", JSON.stringify(camposNombres));
  router.push({
    path: "/revision"
  })
}
</script>

<template>
  <FormularioGeneral :submit="saveForm" />
  <hr />

  <div class="container py-5" id="materias">
    <div class="row justify-content-center">
      <div class="col-12 col-lg-10">
        <div class="d-flex align-items-center mb-2">
          <div class="bg-primary rounded-3 p-2 me-3">
            <i class="bi bi-book text-white fs-5"></i>
          </div>
          <div>
            <h2 class="fw-bold mb-0" id="cargaMaterias">Carga de Materias</h2>
            <p class="text-muted small mb-0">Materias disponibles</p>
          </div>
        </div>

        <hr class="mb-4" />

        <div
          v-if="datosGenerales.carrera == null"
          class="card border-0 shadow-sm rounded-4 text-center py-5"
        >
          <div class="card-body">
            <i class="bi bi-mortarboard text-secondary" style="font-size: 3rem"></i>
            <h5 class="mt-3 text-secondary fw-semibold">Ninguna carrera seleccionada</h5>
            <p class="text-muted small mb-0">
              Completa el formulario de arriba para ver las materias disponibles.
            </p>
          </div>
        </div>

        <div
          v-if="datosGenerales.carrera != null"
          class="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4"
        >
          <div class="col" v-for="(materia, idx) in materias[datosGenerales.carrera]" :key="idx">
            <Asignatura
              :nombre="materia.nombre"
              :creditos="materia.creditos"
              :semestre="materia.semestre"
              :id="materia.id"
              :especialidad="materia.especialidad"
              @cargarMateria="cargarMateria"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
  <hr />

  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-12 col-lg-10">
        <div class="d-flex align-items-center mb-2">
          <div class="bg-success rounded-3 p-2 me-3">
            <i class="bi bi-book text-white fs-5"></i>
          </div>
          <div>
            <h2 class="fw-bold mb-0" id="cargaExtras">Actividades Extraescolares</h2>
            <p class="text-muted small mb-0">Actividades disponibles</p>
          </div>
        </div>

        <hr class="mb-4" />

        <div
          v-if="datosGenerales.carrera == null"
          class="card border-0 shadow-sm rounded-4 text-center py-5"
        >
          <div class="card-body">
            <i class="bi bi-mortarboard text-secondary" style="font-size: 3rem"></i>
            <h5 class="mt-3 text-secondary fw-semibold">Ninguna carrera seleccionada</h5>
            <p class="text-muted small mb-0">
              Complete el formulario de arriba para ver las actividades disponibles.
            </p>
          </div>
        </div>

        <div
          v-if="datosGenerales.carrera != null"
          class="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4"
        >
          <div class="col" v-for="(extra, key) in extras[datosGenerales.carrera]" :key="key">
            <Extraescolar
              :nombre="extra.nombre"
              :creditos="extra.creditos"
              :id="key"
              @cargarExtra="cargarExtra"
            >
            </Extraescolar>
          </div>
        </div>
      </div>
    </div>
  </div>
  <hr />

  <div class="container py-5">
    <div class="row justify-content-center">
      
      <hr />
      
      <button class="btn btn-primary px-4, py-3" v-on:click="enviar">REVISAR DATOS</button>
    </div>
  </div>
</template>

<style scoped></style>
