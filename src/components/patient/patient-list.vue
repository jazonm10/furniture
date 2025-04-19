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
            Patient Directory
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
            </div>
            <div class="col-12" style="margin-bottom: 10px;">
              <q-btn class="button-theme"
              label="Patient" icon="add" @click="patientAction({
                action: 'create',
                data: []
              })" />
            </div>
            <div class="col-12">
              <q-input label="Seach Patient" outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="filter" @update:model-value="debounceSearch" />
            </div>
            <div class="col-12">
              <q-scroll-area style="height: 60vh;">
                <q-list bordered>
                  <q-item v-for="(value, index) in patientList" :key="index" clickable v-ripple >
                    <q-item-section avatar @click="patientAction({
                          action: 'edit',
                          data: value
                      })">
                      <q-avatar rounded>
                        <img :src="value.avatar">
                      </q-avatar>
                    </q-item-section>
                    <q-item-section @click="patientAction({
                          action: 'edit',
                          data: value
                      })">
                      <q-item-label>{{ value.full_name }}</q-item-label>
                      <q-item-label caption>
                        {{ value.format_date_of_birth }} | <label class="text-primary">{{ value.format_age }}</label>
                      </q-item-label>
                    </q-item-section>
                    <q-item-section side v-if="isSelected">
                      <q-btn stlye="min-width: 100px;" class="button-theme"
                      label="Select" @click="selectedPatient(value)" />
                    </q-item-section>
                  </q-item>
                </q-list>
              </q-scroll-area>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
    <div v-show="false">
      <patient-create ref="patientCreateRef" @refresh="refreshList()" />
      <patient-view ref="patientViewRef" @refresh="refreshTable()" />
    </div>
  </div>
</template>

<script setup>

import { useFormatter } from 'src/composables/formatter'
import { useFunction } from 'src/composables/functions'
import { useTheme } from 'src/composables/themes'
import { useSearch } from 'src/composables/search'

import { ref, onMounted } from 'vue'

import { debounce } from 'lodash'

const emit = defineEmits(['selectedPatient'])

const {
  isSelected
} = defineProps(['isSelected'])

const {
  model,
  form,
  dialog,
  maximizedToggle
} = useFunction('patient')


const {
  dark
} = useTheme()

const {
  search
} = useSearch()

const {
  patientName,
  patientAge,
  patientGender,
  patientBirthdate,
  patientPicture
} = useFormatter('patient')

model.value = {
  id: null,
  patient_id: null,
  first_name: '',
  middle_name: '',
  last_name: '',
  gender: '',
  relation: 'Mother',
  place_of_birth: '',
  date_of_birth: '',
  contact_type: 'Mobile',
  contact_number: '',
  address: ''
}

form.value = {
  id: null,
  patient_id: null,
  nickname: '',
  first_name: '',
  middle_name: '',
  last_name: '',
  gender: '',
  place_of_birth: '',
  date_of_birth: '',
  contact_number: '',
  address: '',
  guardians: []
}

const filter = ref('')

const debounceSearch = debounce(() => {
  searchPatient(filter.value)
}, 200)

const refreshList = () => {
  searchPatient('')
}

const patientList = ref([])
const searchPatient = async (filter) => {
  search({
    page: 1,
    per_row: 20,
    filter
  }, 'patient')
    .then((r) => {
      // console.log('searchPatient', r.data)
      patientList.value = r.data.map((v) => {
        v = patientName(v)
        v = patientGender(v)
        v = patientAge(v)
        v = patientBirthdate(v)
        v = patientPicture(v)
        return v
      })
      // console.log('patientList', patientList)
    })
}

const patientCreateRef = ref(null)
const patientViewRef = ref(null)
const patientAction = (params) => {
  console.log('patient_action', params)
  if (params.action === 'create') {
    if (patientCreateRef.value) {
      patientCreateRef.value.createPatient()
    }
  } else if (params.action === 'edit') {
    if (patientViewRef.value) {
      patientViewRef.value.viewPatient(params.data)
    }
  }
}
const selectedPatient = (params) => {
  emit('selectedPatient', params)
  dialog.value = false
}

const openDialog = () => {
  dialog.value = true
}

onMounted(() => {
  searchPatient('')
})

defineExpose({
  openDialog
})

defineOptions({
  inheritAttrs: false
})
</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
</style>
