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
        <q-toolbar class="header-theme">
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
                <div class="col-md-4 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-select class="primary"
                    use-input
                    hide-selected
                    fill-input
                    input-debounce="0"
                    v-model="patient"
                    :options="patientList"
                    @filter="searchPatient"
                    @update:model-value="selectPatient(patient)"
                    label="Search Patient"
                    outlined
                    :class="error.vessel_id ? 'error-border' : ''"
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
                        v-on="scope.itemEvents"
                      >
                        <q-item-section>
                          <q-item-label class="">{{ scope.opt.label }}</q-item-label>
                        </q-item-section>
                      </q-item>
                    </template>
                    <template v-slot:prepend>
                      <q-icon name="place" />
                    </template>
                    <template v-slot:append>
                      <q-icon name="favorite" />
                    </template>
                  </q-select>
                </div>
              </div>
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-9 col-sm-12">
            </div>
            <div class="col-xs-12 col-md-3 col-sm-4">
              <!-- <q-btn v-if="api" class="full-width button-theme"
              :label="mode === 'create' ? 'Save' : 'Update'" @click="addGuardian()" />
              <q-btn v-if="!api" class="full-width button-theme"
              label="Add" @click="addGuardian()" /> -->
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
// import API from 'src/pages/user/data'
// import Helper from 'src/helper/index'

// import { useAuthStore } from 'src/stores/auth'
// const authStore = useAuthStore()
import { useSearch } from 'src/composables/search'
import { useFunction } from 'src/composables/functions'
import { useTheme } from 'src/composables/themes'
// import { useFormatter } from 'src/composables/formatter'

import { ref } from 'vue'

// const emit = defineEmits(['refresh'])
const {
  search
} = useSearch()

const {
  model,
  form,
  dialog,
  maximizedToggle,
  error,
} = useFunction('patient')

const {
  dark
} = useTheme()

// const {
//   patientName
// } = useFormatter('patient')

model.value = {
  nickname: '',
  first_name: '',
  middle_name: '',
  last_name: '',
  gender: '',
  place_of_birth: '',
  date_of_birth: '',
  contact_number: '',
  address: ''
}

form.value = {
  nickname: '',
  first_name: '',
  middle_name: '',
  last_name: '',
  gender: '',
  place_of_birth: '',
  date_of_birth: '',
  contact_number: '',
  address: '',
}



const selectPatient = (params) => {
  form.value.patient_id = params.value
}

const patientList = ref([])
const patient = ref('')

const searchPatient = async (filter, update) => {
  if (!filter) {
      patientList.value = []
    }
    setTimeout(() => {
      update(() => {
        search({
          page: 1,
          per_row: 7,
          filter
        }, 'patient')
          .then((r) => {
            // console.log('searchPatient', r.data)
            patientList.value = r.data.map((v) => {
              v.label = v.first_name + ' ' + v.last_name
              v.value = v.id
              return v
            })
          })
      })
    }, 1000)
}

const openDialog = () => {
  dialog.value = true
}

defineExpose({
  openDialog
})

</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
</style>
