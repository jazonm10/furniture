<template>
  <div>
    <q-dialog
      v-model="dialogNote"
      persistent
      :maximized="maximizedToggleNote"
      transition-show="slide-up"
      transition-hide="slide-down"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 50vw;"
        :dark="dark"
        >
        <q-toolbar class="component-header-theme">
          <q-toolbar-title class="text-bold text-h5">
            Notes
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
          <patient-view-table :title="'Notes'"
          :data="{
            rows: rows,
            columns: columns
          }"
          :patientInfo="patientInfo"
          @action="action" />
        </q-card-section>
      </q-card>
    </q-dialog>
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
      <q-card style="margin: 0px; border-radius: 0px; min-width: 40vw;"
      :dark="dark"
      >
        <q-toolbar class="component-header-theme">
          <q-toolbar-title class="text-bold text-h5">
            Note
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
              <q-input type="textarea" outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.notes" label="Notes" :class="error.notes ? 'error-border' : ''" @update:model-value="clearError('notes')" />
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-9 col-sm-12">
            </div>
            <div class="col-xs-12 col-md-3 col-sm-4">
              <q-btn class="full-width button-theme"
              label="Save" @click="create()" />
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
import moment from 'moment'
import { ref, onMounted } from 'vue'
import { useSearch } from 'src/composables/search'

import { useFunction } from 'src/composables/functions'
import { useCreateUpdate } from 'src/composables/create-update'
import { useTheme } from 'src/composables/themes'

import { usePrecription } from 'src/components/patient/form/precription'

const dialogNote = ref(false)
const maximizedToggleNote = ref(false)

const patientId = ref(null)

const {
  search
} = useSearch()

const {
  dark
} = useTheme()

const {
  prescription
} = usePrecription()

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
} = useFunction('patient-prescription')

const rows = ref([])

model.value = {
  id: null,
  patient_id: null,
  notes: ''
}

form.value = {
  id: null,
  patient_id: null,
  notes: ''
}

const patientInfo = ref({
  avatar: '',
  full_name: '',
  gender: '',
  format_age: '',
  format_date_of_birth: ''
})

const mode = ref('create')
const visible = ref(false)
const list = async ({ data = {}, id = null }) => {
  viewPatient(data)
  console.log('patient_id', id)
  form.value.patient_id = id
  model.value.patient_id = id
  patientId.value = id
  visible.value = true
  search({
    patient_id: id,
    per_row: 100
  }, 'patient-notes')
    .then((r) => {
      rows.value = r.map((v) => {
        v.format_created_at = moment(v.created_at).format('LL')
        v.button_mode = 2
        var button = []
        button.push({
          label: 'View',
          icon: 'visibility',
          color: 'primary',
          action: 'view'
        })
        v.button = button
        return v
      })
      visible.value = false
      dialogNote.value = true
      console.log('rows', rows.value)
    })
}

const viewPatient = (data) => {
  console.log('data', data)
  patientInfo.value = {
    avatar: data.avatar,
    full_name: data.full_name,
    gender: data.gender,
    format_age: data.format_age,
    format_date_of_birth: data.format_date_of_birth
  }
}

const refresh = () => {
  list(patientId.value)
}

const create = async () => {
  const b = {}
  b.id = form.value.id
  b.patient_id = form.value.patient_id
  b.notes = form.value.notes
  console.log('create', b)
  saved(b, 'patient-notes')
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
  { name: 'notes', label: 'Note', field: 'notes', align: 'left' },
  { name: 'format_created_at', label: 'Date Created', field: 'format_created_at', align: 'right' },
  { name: 'action', label: 'Action', field: 'action', align: 'center' }
])

const action = ({ action, data, ...params }) => {
  console.log('action', action)
  clear()
  mode.value = action
  if (action === 'create') {
    dialog.value = true
  } else if (action === 'view') {
    form.value = {
      id: data.id,
      notes: data.notes
    }
    dialog.value = true
  } else if (action === 'print') {
    prescription(params.data)
  }
}

onMounted(() => {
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
