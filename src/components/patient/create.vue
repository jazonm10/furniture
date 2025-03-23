<template>
  <div>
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
          <q-stepper
            :keep-alive="true"
            v-model="step"
            ref="stepper"
            color="primary"
            animated
          >
            <q-step
              :name="1"
              title="Patient Details"
              icon="person"
              :done="step > 1"
            >
              <div class="row">
                <div class="col-md-4 col-sm-12 col-xs-12">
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
                <div class="col-md-8 col-sm-12 col-xs-12">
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
            </q-step>

            <q-step
              :name="2"
              title="Guardian"
              icon="person"
              :done="step > 2"
            >
              <Guardian ref="guardian" />
            </q-step>

            <q-step
              :name="3"
              title="Ad template"
              icon="assignment"
              disable
            >
              This step won't show up because it is disabled.
            </q-step>

            <q-step
              :name="4"
              title="Create an ad"
              icon="add_comment"
            >
              Try out different ad text to see what brings in the most customers, and learn how to
              enhance your ads using features like ad extensions. If you run into any problems with
              your ads, find out how to tell if they're running and how to resolve approval issues.
            </q-step>

            <template v-slot:navigation>
              <q-stepper-navigation>
                <div class="row text-right">
                  <div class="col-12">
                    <q-btn @click="nextStep()" :label="step === 4 ? 'Finish' : 'Continue'"  class="button-theme" />
                    <q-btn v-if="step > 1" flat @click="$refs.stepper.previous()" label="Back" class="q-ml-sm button-theme" />
                  </div>
                </div>
              </q-stepper-navigation>
            </template>
          </q-stepper>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-9 col-sm-12">
            </div>
            <div class="col-xs-12 col-md-3 col-sm-4">
              <q-btn class="full-width button-theme"
              :loading="loading"
              label="Save" @click="save()">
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

const $q = useQuasar()

const {
  model,
  form,
  dialog,
  maximizedToggle,
  tableData,
  tableButton,
  loading,
  error,
  save,
  saveWithFile,
  clearError
} = useFunction('patient')

const {
  dark
} = useTheme()

model.value = {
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
  guardians: []
}

tableData.value.columns = [
  { name: 'name', label: 'Name', field: 'name', align: 'left' },
  { name: 'action', label: 'Action', field: 'action', align: 'center' }
]

tableButton.value = [
  {
    has_permission: true,
    permission: 'view service',
    label: 'View',
    action: 'edit',
    icon: 'visibility',
    color: 'primary'
  },
  {
    has_permission: false,
    permission: 'view service',
    label: 'View',
    action: 'edit',
    icon: 'visibility',
    color: 'primary'
  }
]

const step = ref(1)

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

const stepper = ref(null)
const guardian = ref(null)

const nextStep = () => {
  if (step.value === 1) {
    if (!checkFields()) {
      stepper.value.next()
    } else {
      Helper.errMessage('Some field is required.')
    }
  } else if (step.value === 2) {
    savePatient()
  } else {
    stepper.value.next()
  }
}

const savePatient = async () => {
  form.value.file = file.value
  form.value.guardians = JSON.stringify(guardian.value.getGuardian())
  saveWithFile({ "Content-Type": "multipart/form-data" }, false)
    .then((res) => {
      console.log('res', res)
      // stepper.value.next()
    })
}

const checkFields = () => {
  var required = ['first_name', 'last_name', 'gender', 'date_of_birth']
  var err = Helper.checkFields(form.value, required)
 
  console.log('err', err)
  error.value = err.err
  return err.is_err
}

const openCreate = () => {
  dialog.value = true
}

defineExpose({
  openCreate
})

defineOptions({
  inheritAttrs: false
})

</script>

<style lang="css">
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
  height: 300px; width: 300px;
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
