<script setup>
import TablaTruco from './TablaTruco.vue';

defineProps({
    id: String,
    columns:Array,
    columnNames:{},
    primary:String,
    data:{},
})
</script>
<template>
    <!-- Modal -->
    <div class="modal fade" :id="id" tabindex="-1" :aria-labelledby="id+'Label'" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title fs-5" :id="id+'Label'">Modal title</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
                </div>
                <div class="modal-body">
                    <TablaTruco
                    :columns="columns"
                    :column-names="columnNames"
                    :primary="primary"
                    :data="data"/>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" class="btn btn-primary">Save changes</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default Tabla
</script>