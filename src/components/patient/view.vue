<template>
  <div>
    <q-dialog
      v-model="dialog"
      persistent
      :maximized="maximizedToggle"
      transition-show="slide-up"
      transition-hide="slide-down"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 80vw;"
      :dark="dark"
      >
        <q-toolbar class="component-header-theme">
          <q-toolbar-title class="text-bold text-h5">
            Patient Data Sheet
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
          <q-card flat>
            <q-tabs
              :keep-alive="true"
              v-model="tab"
              dense
              class="label-theme"
              align="justify"
              narrow-indicator
            >
              <q-tab name="patient" label="Patient Profile" />
              <q-tab name="medical_record" label="Medical Records" v-if="$q.has_permission('menu patient medical record')" />
              <q-tab name="appointment" label="Appointment" />
              <q-tab name="form" label="Form" v-if="$q.has_permission([
                'menu medical certificate', 'menu prescription', 'menu laboratory request'
              ])" />
              <q-tab name="fees" label="Fees" v-if="$q.has_permission([
                'menu patient fee'
              ])"/>
            </q-tabs>

            <q-separator />

            <q-tab-panels v-model="tab" animated :keep-alive="true">
              <q-tab-panel name="patient">
                <div class="row">
                  <div class="col-md-6 col-sm-12 col-xs-12">
                    <div class="row">
                      <div class="col-md-6 col-sm-12 col-xs-12 flex flex-center">
                        <div class="profile cursor-pointer shadow-7" style="border-radius: 50%;"  :style="url !== '' ? 'background-image: url(' + url + '); ' : 'background-color: grey;'"></div>
                      </div>
                      <div class="col-md-6 col-sm-12 col-xs-12 flex flex-center">
                        <QrCode ref="qrcode" />
                      </div>
                      <div class="col-md-12 col-sm-12 col-xs-12" style="padding-top: 20px;">
                        <div class="row q-pb-sm">
                          <div class="col-12 label-theme text-bold" style="padding-top: 10px;">
                            <div class="row">
                              <div class="col-6 p-t label-theme">
                                Patient Information
                              </div>
                              <div class="col-6 text-right">
                                <q-btn class="button-theme" flat outlined
                                :loading="loading"
                                icon="edit" @click="editPatient(form)" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <q-separator />
                        <div class="row q-pt-sm">
                          <div class="col-12 p-l" style="">
                            <div class="row">
                              <div class="col-md-4 col-sm-12 col-xs-12">
                                Name
                              </div>
                              <div class="col-md-8 col-sm-12 col-xs-12 label-theme text-right">
                                {{ form.full_name }}
                              </div>
                            </div>
                            <div class="row">
                              <div class="col-md-4 col-sm-12 col-xs-12">
                                Gender
                              </div>
                              <div class="col-md-8 col-sm-12 col-xs-12 label-theme text-right">
                                {{ form.gender }}
                              </div>
                            </div>
                            <div class="row">
                              <div class="col-md-4 col-sm-12 col-xs-12">
                                Date of Birth
                              </div>
                              <div class="col-md-8 col-sm-12 col-xs-12 label-theme text-right">
                                {{ form.format_date_of_birth }}
                              </div>
                            </div>
                            <div class="row">
                              <div class="col-md-4 col-sm-12 col-xs-12">
                                Place of Birth
                              </div>
                              <div class="col-md-8 col-sm-12 col-xs-12 label-theme text-right">
                                {{ form.place_of_birth || 'None' }}
                              </div>
                            </div>
                            <div class="row">
                              <div class="col-md-4 col-sm-12 col-xs-12">
                                Address
                              </div>
                              <div class="col-md-8 col-sm-12 col-xs-12 label-theme text-right">
                                {{ form.address || 'None' }}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="col-md-6 col-sm-12 col-xs-12">
                    <div class="row q-pb-sm">
                      <div class="col-6 label-theme text-bold p-t label-theme">
                        Guardian Information
                      </div>
                      <div class="col-6 label-theme text-bold p-t text-right">
                        <q-btn class="button-theme"
                        :loading="loading" label="Guardian"
                        icon="add" @click="addGuardian()" />
                      </div>
                    </div>
                    <q-separator />
                    <div class="row q-pt-sm">
                      <div class="col-12">
                        <q-markup-table flat>
                          <thead>
                            <tr>
                              <th class="text-left p-table">Name</th>
                              <th class="text-center p-table">Relation</th>
                              <th class="text-center p-table">Contact</th>
                              <th class="text-right p-table">Email</th>
                              <th class="text-right p-table">Address</th>
                              <th class="text-right p-table">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr v-for="(value, index) in guardians" :key="index">
                              <td class="text-left p-table">{{ value.full_name }}</td>
                              <td class="text-center p-table">{{ value.relation }}</td>
                              <td class="text-center p-table">{{ value.contact_number }}</td>
                              <td class="text-right p-table">{{ value.email_address }}</td>
                              <td class="text-right p-table">{{ value.address }}</td>
                              <td class="text-right p-table">
                                <q-btn color="primary" flat
                                icon="edit" @click="viewGuardian(value)" />
                              </td>
                            </tr>
                          </tbody>
                        </q-markup-table>
                      </div>
                    </div>
                  </div>
                </div>
              </q-tab-panel>

              <q-tab-panel name="medical_record" v-if="$q.has_permission('menu patient medical record')">
                <MedicalRecord ref="medicalRecordRef" :patientId="form.id"  />
              </q-tab-panel>

              <q-tab-panel name="appointment">
                <Apppointment ref="appointmentRef" :patientId="form.id"  />
              </q-tab-panel>

              <q-tab-panel name="form" v-if="$q.has_permission([
                  'menu medical certificate', 'menu prescription', 'menu laboratory request'
                ])">
                <FormList ref="formList" @refresh="refreshGuardianInformation" :patientId="form.id" />
              </q-tab-panel>

              <q-tab-panel name="fees">
                <Fee ref="fee" @refresh="refreshGuardianInformation"  :patientId="form.id" />
              </q-tab-panel>
            </q-tab-panels>
          </q-card>
        </q-card-section>
        <q-card-section v-if="false" class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-9 col-sm-12">
            </div>
            <div class="col-xs-12 col-md-3 col-sm-4">
              <q-btn class="full-width button-theme"
              :loading="loading"
              label="Save" @click="savePatient()">
                <template v-slot:loading>
                  <q-spinner-hourglass class="on-left"/>
                  Loading...
                </template>
              </q-btn>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
    <div v-show="false">
      <Patient ref="patient" @refresh="refreshPatientInformation" />
      <Guardian ref="guardian" @refresh="refreshGuardianInformation" />
    </div>
  </div>
</template>

<script setup>

import Guardian from 'src/components/patient/guardian.vue'
import Patient from 'src/components/patient/patient.vue'
import MedicalRecord from 'src/components/patient/medical-record.vue'
import Apppointment from 'src/components/patient/appointment-list.vue'
import FormList from 'src/components/patient/form-list.vue'
import Fee from 'src/components/patient/fee.vue'

import { useFunction } from 'src/composables/functions'
import { useTheme } from 'src/composables/themes'

import { ref } from 'vue'

import QrCode from 'src/components/qrcode/index.vue'

const emit = defineEmits(['refresh'])

const {
  model,
  form,
  dialog,
  maximizedToggle,
  saveWithFile,
  loading,
  patientGender
} = useFunction('patient')

const {
  dark
} = useTheme()

model.value = {
  id: null,
  nickname: '',
  first_name: '',
  middle_name: '',
  last_name: '',
  gender: '',
  place_of_birth: '',
  date_of_birth: '',
  contact_number: '',
  address: '',
  guardians: [],
  format_date_of_birth: '',
  full_name: '',
  format_url: {
    url: '',
    id: 0,
    file_id: 0,
    data: {}
  }
}

form.value = {
  id: null,
  nickname: '',
  first_name: '',
  middle_name: '',
  last_name: '',
  gender: '',
  place_of_birth: '',
  date_of_birth: '',
  contact_number: '',
  address: '',
  guardians: [],
  format_date_of_birth: '',
  full_name: '',
  format_url: {
    url: '',
    id: 0,
    file_id: 0,
    data: {}
  }
}

const tab = ref('patient')

const url = ref('')
const file = ref('')

const refreshPatientInformation = (params) => {
  console.log('refreshPatientInformation', params)
  tab.value = 'patient'
  form.value = params
  dialog.value = true
  url.value = params.format_url.url ? params.format_url.url : patientGender(params).avatar
}

const refreshGuardianInformation = (params) => {
  console.log('refreshGuardianInformation', params)
  guardians.value = params
}

const savePatient = async () => {
  form.value.file = file.value
  saveWithFile({ "Content-Type": "multipart/form-data" }, true)
    .then((res) => {
      console.log('res', res.status)
      if (res.status === 201) {
        emit('refresh')
      }
    })
}

// const medicalRecordRef = ref(null)
// const getMedicalRecord = () => {
//   setTimeout(() => {
//     medicalRecordRef.value.list(form.value.id)
//   }, 100)
// }

const guardian = ref(null)

const addGuardian = () => {
  guardian.value.createGuardian({
    mode: 'create',
    api: true,
    id: form.value.id
  })
}

const viewGuardian = (params) => {
  guardian.value.viewGuardian({
    mode: 'edit',
    api: true,
    id: form.value.id,
    data: params
  })
}

// const checkFields = () => {
//   var required = ['first_name', 'last_name', 'gender', 'date_of_birth']
//   var err = Helper.checkFields(form.value, required)
 
//   console.log('err', err)
//   error.value = err.err
//   return err.is_err
// }

const createPatient = () => {
  tab.value = 'patient'
  dialog.value = true
}

const guardians = ref(null)
const patient = ref(null)

const editPatient = (params) => {
  patient.value.viewPatient(params)
}

const qrcode = ref(null)
const viewPatient = (params) => {
  console.log('params', params)
  tab.value = 'patient'
  form.value = params
  dialog.value = true
  url.value = params.format_url.url ? params.format_url.url : params.avatar
  guardians.value = params.guardians.map((v) => {
    v.full_name = v.first_name + ' ' + v.last_name
    return v
  })
  setTimeout(() => {
    if (qrcode.value) {
      qrcode.value.set(params)
    }
  }, 500)
}


defineExpose({
  createPatient, viewPatient
})

defineOptions({
  inheritAttrs: false
})
</script>

<style lang="css" scoped>
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
@media screen and (max-width: 600px) {
  /* For tablets: */
  .profile {
    height: 220px; width: 220px;
    margin: 0px;
  }

  .pick-button {
    display: none;
  }
}
@media screen and (max-width: 500px) {
  /* For tablets: */
  .profile {
    height: 220px; width: 220px;
    margin: 0px;
  }

  .pick-button {
    display: none;
  }
}
.profile {
  height: 250px; width: 250px;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.pick-button {
  padding: 10px 15px 0px 0px;
}

.file-picker {
  visibility:hidden;
  width:0;
  height:0;
}
</style>
