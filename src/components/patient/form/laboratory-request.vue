<template>
  <div>
    <static-table :title="'Laboratory Request'"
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
      <q-card style="margin: 0px; border-radius: 0px; min-width: 50vw;"
      :dark="dark"
      >
        <q-toolbar class="component-header-theme">
          <q-toolbar-title class="text-bold text-h5">
            Create Laboratory Request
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
            <div class="col-12">
              <div class="row" v-for="(value, index) in laboratoryRequestList" :key="index" :style="isBordered(value)">
                <div class="col-md-12 col-sm-12 col-xs-12">
                  <q-checkbox v-model="value.value" :label="value.label" />
                </div>
                <div class="col-md-12 col-sm-12 col-xs-12" style="" v-if="value.label === 'Chest X-ray' && value.value">
                  <div class="row" style="">
                    <div class="col-md-6 col-sm-12 col-xs-12">
                      <q-checkbox v-model="value.pal_view.value" :label="value.pal_view.label" />
                    </div>
                    <div class="col-md-6 col-sm-12 col-xs-12">
                      <q-checkbox v-model="value.apl_view.value" :label="value.apl_view.label" />
                    </div>
                  </div>
                </div>
                <div class="col-md-12 col-sm-12 col-xs-12" style="padding: 15px;" v-if="value.label === 'Others' && value.value">
                  <q-input type="textarea" outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="value.remarks" label="Others" :class="error.notes ? 'error-border' : ''" @update:model-value="clearError('notes')" />
                </div>
              </div>
            </div>
            <div class="col-md-12 col-sm-12 col-xs-12" style="padding: 3px;">
              <q-input type="textarea" outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.notes" label="Notes" :class="error.notes ? 'error-border' : ''" @update:model-value="clearError('notes')" />
            </div>
            <!-- <div class="col-12" style="padding: 3px;" v-if="other.length > 0">
              <q-input type="textarea" outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.notes" label="Notes" :class="error.notes ? 'error-border' : ''" @update:model-value="clearError('notes')" />
            </div> -->
          </div>
        </q-card-section>
        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-9 col-sm-12">
            </div>
            <div class="col-xs-12 col-md-3 col-sm-4">
              <q-btn class="full-width button-theme"
              label="Save" @click="createLaboratoryRequest()" />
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

import { useLaboratoryRequest } from 'src/components/patient/form/laboratory-request'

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
  laboratoryRequest
} = useLaboratoryRequest()

const {
  saved,
  $q
} = useCreateUpdate()

const laboratoryRequestList = ref([
  { label: 'CBC', value: false },
  { label: 'Urinalysis', value: false },
  { label: 'Stool Exam', value: false },
  { label: 'Chest X-ray', value: false, pal_view: { label: 'PAL View', value: false }, apl_view: { label: 'APL View', value: false } },
  { label: 'Others', value: false, remarks: '' }
])

const isBordered = (params) => {
  var isAccept = ['Chest X-ray', 'Others']
  return (isAccept.includes(params.label) && params.value) ? 'border: 1px solid gray; margin-bottom: 25px;' : ''
}

// const other = computed(() => {
//   return laboratoryRequestList.value.filter((res) => {
//     return (res.label === 'Other' && res.value)
//   })
// })

const {
  model,
  form,
  dialog,
  maximizedToggle,
  error,
  clear,
  clearError
} = useFunction('patient-laboratory-request')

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
  request: [],
  notes: ''
}

form.value = {
  id: null,
  patient_id: null,
  request: [],
  notes: ''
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
  }, 'patient-laboratory-request')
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
        v.request = JSON.parse(v.request)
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

const createLaboratoryRequest = async () => {
  const b = {}
  b.id = form.value.id
  b.patient_id = form.value.patient_id
  b.notes = form.value.notes
  b.request = JSON.stringify(laboratoryRequestList.value)
  saved(b, 'patient-laboratory-request')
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

const defaultLaboratoryRequest = () => {
  laboratoryRequestList.value = [
    { label: 'CBC', value: false },
    { label: 'Urinalysis', value: false },
    { label: 'Stool Exam', value: false },
    { label: 'Chest X-ray', value: false, pal_view: { label: 'PAL View', value: false }, apl_view: { label: 'APL View', value: false } },
    { label: 'Others', value: false, remarks: '' }
  ]
}

const action = (params) => {
  console.log('action', params.action)
  clear()
  mode.value = params.action
  if (params.action === 'create') {
    defaultLaboratoryRequest()
    dialog.value = true
  } else if (params.action === 'view') {
    viewLaboratoryRequest(params.data)
  } else if (params.action === 'print') {
    laboratoryRequest(params.data)
  }
}

const viewLaboratoryRequest = (params) => {
  form.value.id = params.id
  form.value.notes = params.notes
  if (params.request) {
    laboratoryRequestList.value = params.request
  }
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
