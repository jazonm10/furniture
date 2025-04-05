<template>
  <div>
    <q-dialog
      v-model="dialog"
      persistent
      :maximized="maximizedToggle"
      transition-show="slide-up"
      transition-hide="slide-down"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 50vw;"
      :dark="dark"
      >
        <q-toolbar class="component-header-theme">
          <q-toolbar-title class="text-bold text-h5">
            File Management
          </q-toolbar-title>
          <q-btn dense flat icon="minimize" @click="maximizedToggle = false" :disable="!maximizedToggle">
            <q-tooltip v-if="maximizedToggle" content-class="bg-white label-theme">Minimize</q-tooltip>
          </q-btn>
          <q-btn dense flat icon="crop_square" @click="maximizedToggle = true" :disable="maximizedToggle">
            <q-tooltip v-if="!maximizedToggle" content-class="bg-white label-theme">Maximize</q-tooltip>
          </q-btn>
          <q-btn dense flat icon="close" v-close-popup>
            <q-tooltip content-class="bg-white label-theme">Close</q-tooltip>
          </q-btn>
        </q-toolbar>
        <q-separator :dark="dark"/>
        <q-card-section>
          <file-table :title="'Record'"
          :data="{
            rows: tableData.rows,
            columns: tableData.columns,
            patientMedicalRecordId: patientMedicalRecordId
          }"
          :messageHeader="''"
          @action="action" />
          <q-inner-loading
            :showing="visible"
            label="Please wait..."
            label-class="label-label"
            label-style="font-size: 1.1em"
          />
        </q-card-section>
      </q-card>
    </q-dialog>
    <div v-show="false">
      <file-upload ref="fileUploadRef" :api="fileUploadApi" @refresh="refresh"/>
    </div>
  </div>
</template>


<script setup>
import { useSearch } from 'src/composables/search'
import { useFunction } from 'src/composables/functions'
import { useHelper } from 'src/composables/helper'
import { useTheme } from 'src/composables/themes'
import { ref } from 'vue'

const {
  tableData,
  dialog,
  maximizedToggle
} = useFunction('patient-medical-record')

const {
  dark
} = useTheme()

const {
  shortNumber,
  _
} = useHelper()

const {
  view
} = useSearch()

const emit = defineEmits(['refresh'])

const fileUploadApi = ref('patient-medical-record/add-file')

tableData.value.columns = [
  { name: 'name', label: 'Name', field: 'name', align: 'left' },
  { name: 'mime_type', label: 'Type', field: 'mime_type', align: 'center' },
  { name: 'format_size', label: 'Size', field: 'format_size', align: 'center' },
  { name: 'action', label: 'Action', field: 'action', align: 'center' }
]
const fileUploadRef = ref(null)
const action = (params) => {
  console.log('action', params)
  if (params.action === 'download') {
    var media = params.data
    const a = document.createElement('a')
    a.href = media.original_url
    a.download = media.file_name
    a.click()
  } else if (params.action === 'upload') {
    fileUploadRef.value.addFile(params.data)
  }
}

const patientMedicalRecordId = ref(null)
const viewFile = (props) => {
  console.log('viewFile', props)
  tableData.value.rows = []
  const temp = []
  patientMedicalRecordId.value = props.id
  _.each(props.media, (v) => {
    v.format_size = shortNumber(v.size)
    temp.push(v)
  })
  tableData.value.rows = temp
  dialog.value = true
}
const visible = ref(false)
const refresh = () => {
  visible.value = true
  view({
    patientMedicalId: patientMedicalRecordId.value
  }, 'patient-medical-record/view-file')
    .then((res) => {
      console.log('patient-medical-record/view-file', res.media)
      viewFile(res)
      emit('refresh')
      visible.value = false
    })
}

defineOptions({
  inheritAttrs: false
})

defineExpose({
  viewFile
})
</script>
