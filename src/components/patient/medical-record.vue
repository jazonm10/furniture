<template>
  <div>
    <static-table :title="'Record'"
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
            Add Medical Record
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
              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.title" label="Name of Record" :class="error.title ? 'error-border' : ''" @update:model-value="clearError('title')" />
            </div>
            <div class="col-md-12 col-sm-12 col-xs-12 q-pa-xs">
              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.date_of_record" mask="date" label="Date of Record" :class="error.date_of_record ? 'error-border' : ''">
                <template v-slot:append>
                  <q-icon name="event" class="cursor-pointer">
                    <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                      <q-date v-model="form.date_of_record" >
                        <div class="row items-center justify-end">
                          <q-btn v-close-popup label="Select Date" color="primary" flat @click="clearError('date_of_record')" />
                        </div>
                      </q-date>
                    </q-popup-proxy>
                  </q-icon>
                </template>
              </q-input>
            </div>
            <div class="col-12">
              <div class="row">
                <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.head_size" label="Head Circumference" :class="error.head_size ? 'error-border' : ''" @update:model-value="clearError('head_size')" />
                </div>
                <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.age" label="Age" :class="error.age ? 'error-border' : ''" @update:model-value="clearError('age')" />
                </div>
              </div>
            </div>
            <div class="col-12">
              <div class="row">
                <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.height" label="Height" :class="error.height ? 'error-border' : ''" @update:model-value="clearError('height')" />
                </div>
                <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.weight" label="Weight" :class="error.weight ? 'error-border' : ''" @update:model-value="clearError('weight')" />
                </div>
              </div>
            </div>
            <div class="col-12">
              <div class="row">
                <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.body_temperature" label="Body Temperature" :class="error.body_temperature ? 'error-border' : ''" @update:model-value="clearError('body_temperature')" />
                </div>
                <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.heart_rate" label="Heart Rate" :class="error.heart_rate ? 'error-border' : ''" @update:model-value="clearError('heart_rate')" />
                </div>
              </div>
            </div>
            <div class="col-12">
              <div class="row">
                <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.respiratory_rate" label="Respiratory Temperature" :class="error.respiratory_rate ? 'error-border' : ''" @update:model-value="clearError('respiratory_rate')" />
                </div>
                <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.blood_pressure" label="Blood Pressure" :class="error.blood_pressure ? 'error-border' : ''" @update:model-value="clearError('blood_pressure')" />
                </div>
              </div>
            </div>
            <div class="col-12" style="padding: 3px;">
              <q-input type="textarea" outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.notes" label="Notes" :class="error.notes ? 'error-border' : ''" @update:model-value="clearError('notes')" />
            </div>
            <div v-if="mode === 'create'" class="col-12" style="padding: 3px;">
              <q-file :color="dark ? 'grey-4' : 'primary'" :dark="dark"
                v-model="files"
                label="Attach files"
                use-chips
                counter
                multiple
                clearable
                outlined
                append
                accept=".jpg, .pdf, image/*"
                hint="Accept only [.jpg, .pdf, image/*]"
                @update:model-value="selectedFile" 
              >
                <template v-slot:prepend>
                  <q-icon name="attach_file" />
                </template>
              </q-file>
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-9 col-sm-12">
            </div>
            <div class="col-xs-12 col-md-3 col-sm-4">
              <q-btn class="full-width button-theme"
              label="Save" @click="saveMedicalRecord()" />
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
    <div v-show="false">
      <file-management ref="fileManagementRef" @refresh="refresh"/>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useSearch } from 'src/composables/search'
import moment from 'moment'

import { useFunction } from 'src/composables/functions'
import { useTheme } from 'src/composables/themes'

import { useApi } from 'src/composables/useAPI'

import _ from 'lodash'

const {
  patientId
} = defineProps(['patientId'])

const {
  deleted
} = useApi()

const {
  search
} = useSearch()

const {
  dark
} = useTheme()

const {
  model,
  form,
  dialog,
  maximizedToggle,
  error,
  clear,
  clearError,
  saveWithFile,
  save,
  $q
} = useFunction('patient-medical-record')

const rows = ref([])

model.value = {
  id: null,
  patient_id: null,
  title: '',
  date_of_record: '',
  notes: '',
  height: '',
  weight: '',
  body_temperature: '',
  heart_rate: '',
  respiratory_rate: '',
  blood_pressure: '',
  head_size: '',
  age: '',
  files: []
}

form.value = {
  id: null,
  patient_id: null,
  title: '',
  date_of_record: '',
  notes: '',
  height: '',
  weight: '',
  body_temperature: '',
  heart_rate: '',
  respiratory_rate: '',
  blood_pressure: '',
  head_size: '',
  age: '',
  files: []
}

const files = ref([])

const selectedFile = (d) => {
  form.value.files = []
  _.each(d, (v) => {
    console.log('file', v)
    form.value.files.push(v)
  })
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
  }, 'patient-medical-record')
    .then((r) => {
      console.log('list list list', r)
      rows.value = r.map((v) => {
        v.format_date_of_record = moment(v.date_of_record).format('MM-DD-YYYY')
        v.filter_date = moment(v.date_of_record).format('YYYY-MM-DD')
        v.file_count = _.size(v.media) ? _.size(v.media) : 'N/A'
        v.button_mode = 2
        var button = []
        button.push({
          label: 'View',
          icon: 'visibility',
          color: 'primary',
          action: 'view'
        })
        button.push({
          label: 'View File',
          icon: 'folder',
          color: 'primary',
          action: 'view-file'
        })
        button.push({
          label: 'Delete',
          icon: 'delete',
          color: 'primary',
          action: 'delete'
        })
        v.button = button
        return v
      })
      visible.value = false
    })
}

const refresh = () => {
  list(patientId)
}

const saveMedicalRecord = async () => {
  if (mode.value === 'create') {
    saveWithFile(true, false)
      .then((res) => {
        $q.loading.hide()
        console.log('res', res.status)
        if (res.status === 201) {
          console.log('res', res.data)
          refresh()
        }
      })
  } else {
    updateMedicalRecord()
  }
}

const updateMedicalRecord = async () => {
  save(false)
    .then((res) => {
      console.log('res', res.status)
      if (res.status === 201) {
        console.log('res', res.data)
        refresh()
      }
    })
}

const columns = ref([
  { name: 'title', label: 'Name of Record', field: 'title', align: 'left' },
  { name: 'format_date_of_record', label: 'Record Date', field: 'format_date_of_record', align: 'center' },
  { name: 'file_count', label: 'File', field: 'file_count', align: 'center' },
  { name: 'action', label: 'Action', field: 'action', align: 'center' }
])

const fileManagementRef = ref(null)

const action = (params) => {
  console.log('action', params.action)
  clear()
  mode.value = params.action
  if (params.action === 'create') {
    dialog.value = true
  } else if (params.action === 'view') {
    form.value = params.data
    dialog.value = true
  } else if (params.action === 'view-file') {
    fileManagementRef.value.viewFile(params.data)
  } else if (params.action === 'delete') {
    $q.dialog({
      title: 'Are you sure?',
      message: 'This action cannot be undone. Do you really want to delete this record?',
      persistent: true,
      ok: {
        label: 'Delete',
        color: 'negative'
      },
      cancel: {
        label: 'Cancel',
        flat: true
      }
    }).onOk(() => {
      // Proceed with deletion
      deleteMedicalRecord(params.data.id)
    }).onCancel(() => {
      // Optional: handle cancel
    })
  }
}

const deleteMedicalRecord = async (id) => {
  deleted(id , 'patient-medical-record')
    .then(() => {
      refresh()
      $q.notify({
        type: 'positive',
        message: 'Successfully deleted!',
        position: 'bottom-left'
      })
      $q.loading.hide()
    })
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
