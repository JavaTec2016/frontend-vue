<script setup>
defineProps({
    columns:Array,
    columnNames:{},
    primary:String,
    data:{},
})
</script>

<template>
    <table class="table table-hover">
        <thead>
            <tr>
                <th v-if="primary != null">{{ columnNames[primary] }}</th>
                <template v-for="(column, idx) in columns" :key="idx">
                    <th v-if="column != primary" scope="col"> {{ columnNames[column] }} </th>    
                </template>     
            </tr>
        </thead>

        <tbody>
            <tr v-for="(row, idx) in data" :key="idx">
                <th scope="row" v-if="primary != null"> {{ row[primary] }}</th>
                <!--Iterar sobre las columnas pa q se acomoden los datos bien-->
                <template v-for="(column, key) in columns" :key="key">
                    <td v-if="column != primary">{{ data[column] }}</td>
                </template>
            </tr>
        </tbody>
    </table>
</template>
<style scoped></style>