<template>
  <div>
    <static-table :title="'Record'"
    :data="{
      rows: rows,
      columns: columns
    }"
    :messageHeader="'You Have No Medical Record'" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useSearch } from 'src/composables/search'

const {
  search
} = useSearch()

const rows = ref([])

const list = async () => {
  search({
    patient_id: 1,
    per_row: 100
  }, 'patient-medical-record')
    .then((r) => {
      console.log('list list list', r.data)
      rows.value = r.data
    })
}

const columns = ref([
  { name: 'title', label: 'Name of Record', field: 'title', align: 'left' },
  { name: 'date_of_record', label: 'Record Date', field: 'date_of_record', align: 'left' },
  { name: 'format_age', label: 'File', field: 'format_age', align: 'center' },
  { name: 'action', label: 'Action', field: 'action', align: 'center' }
])

onMounted(() => {
  list()
})

defineOptions({
  inheritAttrs: false
})
</script>

<style lang="css" scoped>
</style>
