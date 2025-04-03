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
import moment from 'moment'

const {
  search
} = useSearch()

const rows = ref([])

const list = async (id) => {
  search({
    patient_id: id,
    per_row: 100
  }, 'patient-medical-record')
    .then((r) => {
      console.log('list list list', r.data)
      rows.value = r.data.map((v) => {
        v.format_date_of_record = moment(v.date_of_record).format('LL')
        return v
      })
    })
}

const columns = ref([
  { name: 'title', label: 'Name of Record', field: 'title', align: 'left' },
  { name: 'format_date_of_record', label: 'Record Date', field: 'format_date_of_record', align: 'center' },
  { name: 'format_age', label: 'File', field: 'format_age', align: 'center' },
  { name: 'action', label: 'Action', field: 'action', align: 'center' }
])

onMounted(() => {
  // list(1)
})

defineOptions({
  inheritAttrs: false
})
defineExpose({
  list
})
</script>

<style lang="css" scoped>
</style>
