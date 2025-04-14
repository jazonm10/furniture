<template>
  <div>
    <static-table :title="'Medical Certificate'"
    :data="{
      rows: rows,
      columns: columns
    }"
    :messageHeader="'You Have No Medical Record'"
    @action="action" />
    <q-inner-loading
      :showing="visible"
      label="Please wait..."
      label-class="label-label"
      label-style="font-size: 1.1em"
    />
    <q-dialog
      v-model="dialog"
      persistent
      :maximized="maximizedToggle"
      transition-show="slide-up"
      transition-hide="slide-down"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 70vw;"
      :dark="dark"
      >
        <q-toolbar class="component-header-theme">
          <q-toolbar-title class="text-bold text-h5">
            Create Medical Certificate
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
          <div class="row">
            <div class="col-12" style="padding: 3px;">
              <q-input type="textarea" outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.diagnosis" label="Diagnosis" :class="error.diagnosis ? 'error-border' : ''" @update:model-value="clearError('diagnosis')" />
            </div>
            <div class="col-12" style="padding: 3px;">
              <q-input type="textarea" outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.remarks" label="Remarks" :class="error.remarks ? 'error-border' : ''" @update:model-value="clearError('remarks')" />
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-9 col-sm-12">
            </div>
            <div class="col-xs-12 col-md-3 col-sm-4">
              <q-btn class="full-width button-theme"
              label="Save" @click="createMedicalCertificate()" />
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useSearch } from 'src/composables/search'
import moment from 'moment'

import { useFunction } from 'src/composables/functions'
import { useCreateUpdate } from 'src/composables/create-update'
import { useTheme } from 'src/composables/themes'

import { useMedicalCertificate } from 'src/components/patient/form/medical-certificate'

import { useFormatter } from 'src/composables/formatter'

const {
  patientId
} = defineProps(['patientId'])

const {
  search
} = useSearch()

const {
  dark
} = useTheme()

const {
  medicalCertificate
} = useMedicalCertificate()

const {
  saved,
  $q
} = useCreateUpdate()

const {
  model,
  form,
  dialog,
  maximizedToggle,
  error,
  clear,
  clearError
} = useFunction('patient-medical-certificate')

const {
  patientName,
  patientGender,
  patientBirthdate,
  getFormattedAge
} = useFormatter('patient')

const rows = ref([])

model.value = {
  id: null,
  patient_id: null,
  diagnosis: '',
  remarks: ''
}

form.value = {
  id: null,
  patient_id: null,
  diagnosis: '',
  remarks: ''
}

const mode = ref('create')
const visible = ref(false)
const list = async (id) => {
  form.value.patient_id = id
  model.value.patient_id = id
  visible.value = true
  search({
    patient_id: id,
    per_row: 100
  }, 'patient-medical-certificate')
    .then((r) => {
      rows.value = r.map((v) => {
        var patient = v.patient
        v.full_name = patientName(patient).full_name
        v.avatar = patientGender(patient).avatar
        v.format_age = getFormattedAge(patient.date_of_birth).toString()
        v.format_date_of_birth = patientBirthdate(patient).format_date_of_birth
        v.gender = patient.gender
        v.address = patient.address
        v.format_created_at = moment(v.created_at).format('MM-DD-YYYY')
        v.button_mode = 2
        var button = []
        button.push({
          label: 'View',
          icon: 'visibility',
          color: 'primary',
          action: 'view'
        })
        button.push({
          label: 'Print',
          icon: 'print',
          color: 'primary',
          action: 'print'
        })
        v.button = button
        return v
      })
      visible.value = false
      console.log('rows', rows.value)
    })
}

const refresh = () => {
  list(patientId)
}

const createMedicalCertificate = async () => {
  const b = {}
  b.id = form.value.id
  b.patient_id = form.value.patient_id
  b.diagnosis = form.value.diagnosis
  b.remarks = form.value.remarks
  saved(b, 'patient-medical-certificate')
    .then((res) => {
      console.log('res', res.status)
      if (res.status === 201) {
        console.log('res', res.data)
        clear()
        refresh()
        dialog.value = false
        $q.loading.hide()
      }
    })
}

const columns = ref([
  { name: 'format_created_at', label: 'Date Created', field: 'format_created_at', align: 'left' },
  { name: 'action', label: 'Action', field: 'action', align: 'center' }
])

const action = (params) => {
  console.log('action', params.action)
  clear()
  mode.value = params.action
  if (params.action === 'create') {
    dialog.value = true
  } else if (params.action === 'view') {
    viewMedicalCertificate(params.data)
  } else if (params.action === 'print') {
    medicalCertificate(params.data)
  }
}

const viewMedicalCertificate = (params) => {
  form.value.id = params.id
  form.value.diagnosis = params.diagnosis
  form.value.remarks = params.remarks
  dialog.value = true
}

onMounted(() => {
  list(patientId)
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
