<template>
  <div style="padding: 10px;">
    <q-table flat
      :dark="dark"
      :rows="data.rows"
      :columns="data.columns"
      :loading="loading"
      :filter="filterText"
      :pagination="pagination"
      row-key="id"
      binary-state-sort
      class="static-header-table"
    >
      <template v-slot:top>
        <div class="row full-width">
          <div class="col-md-9 col-sm-12 col-xs-12" style="padding: 3px;" >
            <q-input outlined dense debounce="300" :dark="dark" v-model="filterText">
              <template v-slot:append>
                <q-icon name="search" />
              </template>
              <template v-slot:prepend>
              </template>
            </q-input>
          </div>
          <div class="col-md-3 col-sm-12 col-xs-12" style="padding: 3px;" >
            <q-btn icon="file_upload" label="Upload" class="button-theme full-width" @click="action('upload',   data.patientMedicalRecordId)" />
          </div>
        </div>
      </template>
      <template v-slot:body="props">
        <q-tr :props="props" :key="`m_${props.row.index}`">
          <q-td
            v-for="col in props.cols.filter(col => col.name !== 'action')"
            :key="col.name"
            :props="props"
          >
            {{ col.value }}
          </q-td>
          <q-td auto-width
          style="text-align: center;">
            <q-btn icon="file_download" class="button-theme" @click="action('download', props.row)" />
          </q-td>
        </q-tr>
      </template>
    </q-table>
  </div>
</template>

<script setup>
import { ref} from 'vue'

const emit = defineEmits(['action'])

import { useTheme } from 'src/composables/themes'

const filterText = ref('')

const {
  dark
} = useTheme()

const {
  data,
  loading
} = defineProps(['data', 'loading'])

const pagination = ref({
  page: 1,
  rowsPerPage: 7,
  descending: false,
  sortBy: null
})

const action = (a, b) => {
  emit('action', {
    action: a,
    data: b
  })
}

defineOptions({
  inheritAttrs: false
})

</script>
