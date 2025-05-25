<template>
  <div>
    <q-dialog
      v-model="dialog"
      persistent
      :maximized="maximizedToggle"
      transition-show="slide-up"
      transition-hide="slide-down"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 30vw;"
      :dark="dark"
      >
        <q-toolbar class="component-header-theme">
          <q-toolbar-title class="text-bold text-h5">
            Create Appointment
          </q-toolbar-title>
          <q-btn dense flat icon="minimize" @click="maximizedToggle = false" :disable="!maximizedToggle">
            <q-tooltip v-if="maximizedToggle" content-class="bg-white text-primary">Minimize</q-tooltip>
          </q-btn>
          <q-btn dense flat icon="crop_square" @click="maximizedToggle = true" :disable="maximizedToggle">
            <q-tooltip v-if="!maximizedToggle" content-class="bg-white text-primary">Maximize</q-tooltip>
          </q-btn>
          <q-btn dense flat icon="close" v-close-popup>
            <q-tooltip content-class="bg-white text-primary">Close</q-tooltip>
          </q-btn>
        </q-toolbar>
        <q-separator :dark="dark"/>
        <q-card-section>
          <div class="row">
            <div class="col-12">
              <div class="row">
                <div v-if="!isPatient" class="col-md-12 col-sm-12 col-xs-12 q-pa-xs">
                  <q-input readonly outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="patientResult" label="Choose Patient" @click="choosePatient" :class="error.patient_id ? 'error-border' : ''" />
                </div>
                <div class="col-md-12 col-sm-12 col-xs-12 q-pa-xs">
                  <q-select class="primary"
                    use-input
                    hide-selected
                    fill-input
                    input-debounce="500"
                    v-model="service"
                    :options="serviceList"
                    @filter="debounceSearchService"
                    @update:model-value="selectService(service), clearError('service_id')"
                    label="Select Service"
                    outlined
                    :class="error.service_id ? 'error-border' : ''"
                  >
                    <template v-slot:no-option>
                      <q-item>
                        <q-item-section class="text-grey">
                          No results
                        </q-item-section>
                      </q-item>
                    </template>
                    <template v-slot:option="scope">
                      <q-item
                        v-bind="scope.itemProps"
                      >
                        <q-item-section>
                          <q-item-label class="">{{ scope.opt.label }}</q-item-label>
                        </q-item-section>
                      </q-item>
                    </template>
                  </q-select>
                </div>
                <div class="col-md-12 col-sm-12 col-xs-12 q-pa-xs">
                  <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.appointment_date" mask="date" label="Appointment Date" :class="error.appointment_date ? 'error-border' : ''">
                    <template v-slot:append>
                      <q-icon name="event" class="cursor-pointer">
                        <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                          <q-date v-model="form.appointment_date" :options="disablePastDates">
                            <div class="row items-center justify-end">
                              <q-btn v-close-popup label="Select Date" color="primary" flat @click="clearError('appointment_date')" />
                            </div>
                          </q-date>
                        </q-popup-proxy>
                      </q-icon>
                    </template>
                  </q-input>
                </div>
                <div class="col-md-12 col-sm-12 col-xs-12 q-pa-xs">
                  <div class="">
                    <div class="text-h6">
                      Appointment Type
                    </div>
                    <div class="q-gutter-sm">
                      <q-radio v-model="form.appointment_type_id" checked-icon="task_alt" unchecked-icon="panorama_fish_eye" :val="1" label="Walkin" />
                      <q-radio v-model="form.appointment_type_id" checked-icon="task_alt" unchecked-icon="panorama_fish_eye" :val="2" label="Online" />
                    </div>
                  </div>
                </div>
                <div class="col-md-12 col-sm-12 col-xs-12 q-pa-xs">
                  <q-select class="primary" v-if="!defaultClinidId"
                    use-input
                    hide-selected
                    fill-input
                    input-debounce="500"
                    v-model="clinic"
                    :options="clinicList"
                    @filter="debounceSearchClinic"
                    @update:model-value="selectClinic(clinic), clearError('clinic_id')"
                    label="Select Clinic"
                    outlined
                    :class="error.clinic_id ? 'error-border' : ''"
                  >
                    <template v-slot:no-option>
                      <q-item>
                        <q-item-section class="text-grey">
                          No results
                        </q-item-section>
                      </q-item>
                    </template>
                    <template v-slot:option="scope">
                      <q-item
                        v-bind="scope.itemProps"
                      >
                        <q-item-section>
                          <q-item-label class="">{{ scope.opt.label }}</q-item-label>
                        </q-item-section>
                      </q-item>
                    </template>
                  </q-select>
                </div>
                <div class="col-md-12 col-sm-12 col-xs-12 q-pa-xs">
                  <q-input type="textarea" outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.remarks" label="Request / Remarks" :class="error.remarks ? 'error-border' : ''" @update:model-value="clearError('remarks')" />
                </div>
              </div>
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-12 col-sm-12 text-right">
              <q-btn class="button-theme" style="width: 200px;"
              label="Save" @click="saveAppointment" />
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
    <div v-show="false">
      <patient-list ref="patientListRef" @selectedPatient="selectedPatient" :isSelected="true" />
    </div>
  </div>
</template>

<script setup>
// import API from 'src/pages/user/data'
// import Helper from 'src/helper/index'

// import { useAuthStore } from 'src/stores/auth'
// const authStore = useAuthStore()
// import { useSearch } from 'src/composables/search'
import { useFunction } from 'src/composables/functions'
import { useTheme } from 'src/composables/themes'
import { useSearch } from 'src/composables/search'
// import { useFormatter } from 'src/composables/formatter'

import { ref, onMounted, computed } from 'vue'

import { date } from 'quasar'

const emit = defineEmits(['refresh'])

import { useAuthStore } from 'src/stores/auth'
const authStore = useAuthStore()

const defaultClinidId = computed(() => {
  return authStore.clinic
})

// const {
//   search
// } = useSearch()

const {
  model,
  maximizedToggle,
  form,
  dialog,
  error,
  clear,
  clearError,
  save,
  moment
} = useFunction('appointment')

const {
  dark
} = useTheme()

const {
  search,
  debounce
} = useSearch()

const patientResult = ref('')

// const {
//   patientName
// } = useFormatter('patient')

model.value = {
  patient_id: '',
  service_id: '',
  appointment_date: moment().format('YYYY/MM/DD'),
  appointment_type_id: 2,
  appointment_status_id: 1,
  remarks: '',
  clinic_id: defaultClinidId.value ? defaultClinidId.value : ''
}

form.value = {
  patient_id: '',
  service_id: '',
  appointment_date: moment().format('YYYY/MM/DD'),
  appointment_type_id: 2,
  appointment_status_id: 1,
  remarks: '',
  clinic_id: defaultClinidId.value ? defaultClinidId.value : ''
}

const disablePastDates = (dateString) => {
  const today = date.formatDate(new Date(), 'YYYY/MM/DD')
  return dateString >= today // Only allow future dates
}

const isPatient = ref(false)
const openDialog = () => {
  console.log('openDialog')
  service.value = ''
  clinic.value = ''
  patientResult.value = ''
  clear()
  dialog.value = true
}

const openPatientAppointmentCreate = (patientId) => {
  console.log('openDialog')
  service.value = ''
  clinic.value = ''
  patientResult.value = ''
  clear()
  form.value.patient_id = patientId
  isPatient.value = true
  dialog.value = true
}

const createAppointment = () => {
  console.log('openDialog')
  service.value = ''
  clinic.value = ''
  patientResult.value = ''
  clear()
  dialog.value = true
}

const saveAppointment = () => {
  save()
    .then(() => {
      emit('refresh')
    })
}

const selectedPatient = (params) => {
  console.log('selectedPatient', params)
  patientResult.value = params.full_name
  form.value.patient_id = params.id
  clearError('patient_id')
}

const patientListRef = ref(null)
const choosePatient = () => {
  patientListRef.value.openDialog()
}

const serviceList = ref([])
const service = ref('')

const debounceSearchService = debounce((val, update) => {
  update(() => {
    searchService(val)
  })
}, 500)

const searchService = async (filter) => {
  search({
    page: 1,
    per_row: 20,
    filter
  }, 'services')
    .then((r) => {
      serviceList.value = r.data.map((v) => {
        v.label = v.name
        v.value = v.id
        return v
      })
    })
}

const selectService = (params) => {
  console.log('selectService', params)
  form.value.service_id = params.value
}

const clinicList = ref([])
const clinic = ref('')

const debounceSearchClinic = debounce((val, update) => {
  update(() => {
    searchClinic(val)
  })
}, 500)

const searchClinic = async (filter) => {
  search({
    page: 1,
    per_row: 20,
    filter
  }, 'clinic')
    .then((r) => {
      clinicList.value = r.data.map((v) => {
        v.label = v.name
        v.value = v.id
        return v
      })
    })
}

const selectClinic = (params) => {
  console.log('selectClinic', params)
  form.value.clinic_id = params.value
}

onMounted(() => {
})

defineExpose({
  openDialog,
  debounceSearchService,
  disablePastDates,
  createAppointment,
  openPatientAppointmentCreate
})

defineOptions({
  inheritAttrs: false
})

</script>
