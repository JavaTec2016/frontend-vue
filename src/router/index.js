import Informacion from "@/Informacion.vue";
import Inscripcion from "@/Inscripcion.vue";
import { createRouter, createWebHistory } from "vue-router";
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'inscribir',
            component: Inscripcion,
        },
        {
            path:'/revision',
            name:'revision',
            component: Informacion
        },
        {
            path: '/alumnos',
            name: 'alumnos',
            component:()=>import('../Alumnos.vue'),
        },
    ],
})

export default router;