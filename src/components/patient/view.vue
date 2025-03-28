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
        <q-toolbar class="header-theme">
          <q-toolbar-title class="text-bold text-h5">
            Patient Data Sheet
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
          <q-card flat>
            <q-tabs
              v-model="tab"
              dense
              class="text-grey"
              active-color="primary"
              indicator-color="primary"
              align="justify"
              narrow-indicator
            >
              <q-tab name="patient" label="Patient Profile" />
              <q-tab name="medical_record" label="Medical Records" />
              <q-tab name="appointment" label="Appointment" />
              <q-tab name="form" label="Form" />
              <q-tab name="fees" label="Fees" />
            </q-tabs>

            <q-separator />

            <q-tab-panels v-model="tab" animated>
              <q-tab-panel name="patient">
                <div class="row">
                  <div class="col-md-6 col-sm-12 col-xs-12">
                    <div class="row">
                      <div class="col-md-6 col-sm-12 col-xs-12 flex flex-center">
                        <div class="profile cursor-pointer shadow-7" style="border-radius: 50%;" @click="filePicker" :style="url !== '' ? 'background-image: url(' + url + '); ' : 'background-color: grey;'"></div>
                      </div>
                      <div class="col-md-6 col-sm-12 col-xs-12 flex flex-center">
                        <QrCode ref="qrcode" />
                      </div>
                      <div class="col-md-12 col-sm-12 col-xs-12">
                        <div class="row">
                          <div class="col-12 text-primary" style="font-size: 22px; padding-top: 10px;">
                            Paient Information
                          </div>
                          <div class="col-12">
                            <div class="row">
                              <div class="col-6">
                                Name
                              </div>
                              <div class="col-6 text-primary">
                                {{ form.full_name }}
                              </div>
                            </div>
                            <div class="row">
                              <div class="col-6">
                                Gender
                              </div>
                              <div class="col-6 text-primary">
                                {{ form.gender }}
                              </div>
                            </div>
                            <div class="row">
                              <div class="col-6">
                                Date of Birth
                              </div>
                              <div class="col-6 text-primary">
                                {{ form.format_date_of_birth }}
                              </div>
                            </div>
                            <div class="row">
                              <div class="col-6">
                                Place of Birth
                              </div>
                              <div class="col-6 text-primary">
                                {{ form.place_of_birth }}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="row">
                      <div class="col-12 text-primary" style="font-size: 22px;">
                        Guardian Information
                      </div>
                      <div class="col-12">
                        <q-markup-table flat>
                          <thead>
                            <tr>
                              <th class="text-left">Name</th>
                              <th class="text-center">Relation</th>
                              <th class="text-center">Contact</th>
                              <th class="text-right">Address</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr v-for="(value, index) in guardians" :key="index">
                              <td class="text-left">{{ value.full_name }}</td>
                              <td class="text-center">{{ value.relation }}</td>
                              <td class="text-center">{{ value.contact_number }}</td>
                              <td class="text-right">{{ value.address }}</td>
                            </tr>
                          </tbody>
                        </q-markup-table>
                      </div>
                    </div>
                  </div>
                  <div v-if="false" class="col-md-4 col-sm-12 col-xs-12">
                    <div class="row">
                      <div class="col-12 flex flex-center">
                        <div class="profile cursor-pointer shadow-7" style="border-radius: 50%;" @click="filePicker" :style="url !== '' ? 'background-image: url(' + url + '); ' : 'background-color: grey;'">
                        <input
                          accept="image/*"
                          @change="pickFile"
                          class="file-picker"
                          type="file"
                          ref="myFiles"/>
                        </div>
                      </div>
                      <div class="col-12 flex flex-center" style="padding-top: 25px; padding-bottom: 25px;">
                        <q-btn-group class="button-theme">
                          <q-btn label="Camera" icon="camera"
                          @click="openCamera({ type: 'ticket' })"/>
                          <q-btn label="Attach File" icon="attach_file"
                          @click="filePicker"/>
                        </q-btn-group>
                      </div>
                    </div>
                  </div>
                  <div v-if="false" class="col-md-8 col-sm-12 col-xs-12">
                    <div class="col-12" style="padding: 3px;">
                      <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.nickname" label="Nickname" :class="error.nickname ? 'error-border' : ''" @update:model-value="clearError('nickname')" />
                    </div>
                    <div class="col-12">
                      <div class="row">
                        <div class="col-md-4 col-sm-12 col-xs-12" style="padding: 3px;">
                          <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.first_name" label="First Name" :class="error.first_name ? 'error-border' : ''" @update:model-value="clearError('first_name')" />
                        </div>
                        <div class="col-md-4 col-sm-12 col-xs-12" style="padding: 3px;">
                          <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.middle_name" label="Middle Name" :class="error.middle_name ? 'error-border' : ''" @update:model-value="clearError('middle_name')" />
                        </div>
                        <div class="col-md-4 col-sm-12 col-xs-12" style="padding: 3px;">
                          <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.last_name" label="Last Name" :class="error.last_name ? 'error-border' : ''" @update:model-value="clearError('last_name')"/>
                        </div>
                      </div>
                    </div>
                    <div class="col-12">
                      <div class="row">
                        <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;">
                          <q-select outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.gender" :options="['Male', 'Female']" label="Gender" :class="error.gender ? 'error-border' : ''" @update:model-value="clearError('gender')" />
                        </div>
                        <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;">
                          <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.date_of_birth" mask="date" label="Date of Birth" :class="error.date_of_birth ? 'error-border' : ''" @update:model-value="clearError('date_of_birth')">
                            <template v-slot:append>
                              <q-icon name="event" class="cursor-pointer">
                                <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                                  <q-date v-model="form.date_of_birth">
                                    <div class="row items-center justify-end">
                                      <q-btn v-close-popup label="Select" color="primary" @click="clearError('date_of_birth')"/>
                                    </div>
                                  </q-date>
                                </q-popup-proxy>
                              </q-icon>
                            </template>
                          </q-input>
                        </div>
                      </div>
                    </div>
                    <div class="col-12" style="padding: 3px;">
                      <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.place_of_birth" label="Place of Birth" :class="error.place_of_birth ? 'error-border' : ''" @update:model-value="clearError('place_of_birth')" />
                    </div>
                    <div class="col-12" style="padding: 3px;">
                      <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.contact_number" label="Contact Number" :class="error.contact_number ? 'error-border' : ''" @update:model-value="clearError('contact_number')" />
                    </div>
                    <div class="col-12" style="padding: 3px;">
                      <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.address" label="Address" :class="error.address ? 'error-border' : ''" @update:model-value="clearError('address')" />
                    </div>
                  </div>
                </div>
              </q-tab-panel>

              <q-tab-panel name="medical_record">
                <Guardian ref="guardian" />
              </q-tab-panel>

              <q-tab-panel name="appointment">
                <div class="text-h6">appointment</div>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </q-tab-panel>

              <q-tab-panel name="form">
                <div class="text-h6">form</div>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </q-tab-panel>

              <q-tab-panel name="fees">
                <div class="text-h6">fees</div>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </q-tab-panel>
            </q-tab-panels>
          </q-card>
        </q-card-section>
        <q-card-section class="q-pt-none text-left">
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
      <web-cam ref="webcam" @capture="capture" />
    </div>
  </div>
</template>

<script setup>
import { useQuasar } from 'quasar'

import Helper from 'src/helper/index'

import Guardian from 'src/components/patient/guardian.vue'

import { useFunction } from 'src/composables/functions'
import { useTheme } from 'src/composables/themes'

import { ref } from 'vue'

import QrCode from 'src/components/qrcode/index.vue'

const $q = useQuasar()

const emit = defineEmits(['refresh'])

const {
  model,
  form,
  dialog,
  maximizedToggle,
  error,
  saveWithFile,
  clearError,
  loading
} = useFunction('patient')

const {
  dark
} = useTheme()

maximizedToggle.value = true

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

const webcam = ref(null)

const url = ref('')
const file = ref('')
const pictureType = ref('camera')

const openCamera = (props) => {
  webcam.value.startCamera(props)
}

const capture = (props) => {
  var convertFile = Helper.dataURLtoFile(props, 'captured-image.png')
  url.value = URL.createObjectURL(convertFile)
  file.value = convertFile
  pictureType.value = 'camera'
}

const pickFile = (event) => {
  const s = event.target.files[0].size
  const mb = 1000000 // 1 MB = 1,000,000 Bytes
  const sizeAllowed = mb * 10
  if (s > sizeAllowed) {
    $q.notify({
      type: 'negative',
      message: '10MB Max File Upload'
    })
  } else {
    url.value = URL.createObjectURL(event.target.files[0])
    file.value = event.target.files[0]
    pictureType.value = 'file'
  }
}

const myFiles = ref(null)

const filePicker = () => {
  myFiles.value.click()
}

const guardian = ref(null)

const savePatient = async () => {
  form.value.file = file.value
  form.value.guardians = JSON.stringify(guardian.value)
  saveWithFile({ "Content-Type": "multipart/form-data" }, true)
    .then((res) => {
      console.log('res', res.status)
      if (res.status === 201) {
        emit('refresh')
      }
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

const qrcode = ref(null)
const viewPatient = (params) => {
  console.log('params', params)
  tab.value = 'patient'
  form.value = params
  dialog.value = true
  url.value = params.format_url.url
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
