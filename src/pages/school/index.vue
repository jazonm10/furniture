<template>
  <div>
    <q-dialog v-model="dialog" persistent :maximized="maximizedToggle" transition-show="slide-left"
      transition-hide="slide-right" position="right">
      <q-card style="margin: 0px; border-radius: 0px; min-width: 25vw;">
        <q-toolbar class="component-header-theme">
          <q-toolbar-title class="text-bold text-h5">
            Configuration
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
        <q-separator :dark="isDark" />
        <q-card-section>
          <div class="row">
            <div class="col-md-12 col-sm-12 col-xs-12">
              <div class="row">
                <div class="col-12 flex flex-center">
                  <div class="profile cursor-pointer shadow-7" style="border-radius: 50%;" @click="filePicker"
                    :style="url !== '' ? 'background-image: url(' + url + '); ' : 'background-color: grey;'">
                    <input accept="image/*" @change="pickFile" class="file-picker" type="file" ref="myFiles" />
                  </div>
                </div>
                <div class="col-12 flex flex-center" style="padding-top: 25px; padding-bottom: 25px;">
                  <q-btn-group class="button-theme">
                    <q-btn label="Camera" icon="camera" @click="openCamera({ type: 'ticket' })" />
                    <q-btn label="Attach File" icon="attach_file" @click="filePicker" />
                  </q-btn-group>
                </div>
              </div>
            </div>
            <div class="col-md-12">
              <div class="row">
                <div v-for="(value, index) in fields" :key="index" :class="value.col ?? 'col-12'" style="padding: 3px;">
                  <q-input :dark="isDark" v-if="value.type === 'text'" outlined :color="isDark ? 'grey-4' : 'primary'"
                    v-model="form[value.field]" :label="value.label" :class="error[value.field] ? 'error-border' : ''"
                    @update:model-value="clearError(value.field)" />

                  <q-input :dark="isDark" v-if="value.type === 'number'" outlined :color="isDark ? 'grey-4' : 'primary'"
                    v-model="form[value.field]" :label="value.label" :class="error[value.field] ? 'error-border' : ''"
                    @update:model-value="clearError(value.field)" type="number" />

                  <q-input :readonly="value.is_disabled" v-if="value.type === 'date'" outlined
                    :color="isDark ? 'grey-4' : 'primary'" :dark="isDark" v-model="form[value.field]" mask="date"
                    :label="value.label" :class="error[value.field] ? 'error-border' : ''">
                    <template v-slot:append>
                      <q-icon name="event" class="cursor-pointer">
                        <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                          <q-date v-model="form[value.field]">
                            <div class="row items-center justify-end">
                              <q-btn v-close-popup label="Select Date" color="primary" flat
                                @click="clearError(value.field)" />
                            </div>
                          </q-date>
                        </q-popup-proxy>
                      </q-icon>
                    </template>
                  </q-input>
                </div>
              </div>
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-right">
          <div class="row justify-end">
            <div class="col-xs-12 col-md-4 col-sm-4">
              <q-btn class="full-width button-theme" :loading="loading" label="Save" @click="save()">
                <template v-slot:loading>
                  <q-spinner-hourglass class="on-left" />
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
import { onMounted, ref } from 'vue'
import { useApi, useVariables, useHelper } from 'src/composables/useAPI'
import { useSchoolStore } from 'src/stores/school'

import Helper from 'src/helper/index'

const {
  savedForm,
  $q
} = useApi()

const {
  dialog,
  maximizedToggle,
  loading,
  error,
  clearError,
  handleError,
  handleSuccess,
  isDark
} = useVariables()

const form = ref({
  id: null,
  name: '',
  student_id: '',
  school_id: '',
  school_division_superintendent: '',
  school_division: '',
  principal: '',
  address: '',
  contact_number: '',
  email: ''
})

const emit = defineEmits(['refresh'])

const {
  setSchool
} = useSchoolStore()

const {
  imageFormatter
} = useHelper()

const open = () => {
  form.value = useSchoolStore().getSchool
  console.log('getSchool', useSchoolStore().getSchool)
  url.value = imageFormatter(useSchoolStore().getSchool, 'school').url
  console.log('url', url.value)
  dialog.value = true
}

const save = () => {
  form.value.file = file.value
  savedForm(form.value, 'school', {
    "Content-Type": "multipart/form-data"
  })
    .then((res) => {
      console.log('res', res.data)
      setSchool(res.data)
      emit('refresh')
      handleSuccess()
      clear()
      dialog.value = false
    })
    .catch((err) => {
      handleError(err)
    })

}

var fields = ref([
  { label: 'Name', field: 'name', type: 'text' },
  { label: 'School ID', field: 'school_id', type: 'text' },
  { label: 'School Division Superintendent', field: 'school_division_superintendent', type: 'text' },
  { label: 'School Division', field: 'school_division', type: 'text' },
  { label: 'Principal', field: 'principal', type: 'text' },
  { label: 'Address', field: 'address', type: 'text' },
  { label: 'Contact Number', field: 'contact_number', type: 'text' },
  { label: 'Email', field: 'email', type: 'text' }
])

const clear = () => {
  form.value = {
    id: null,
    name: '',
    student_id: '',
    school_id: '',
    school_division_superintendent: '',
    school_division: '',
    principal: '',
    address: '',
    contact_number: '',
    email: ''
  }
}

const webcam = ref(null)

const url = ref('')
const file = ref(null)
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

const myFiles = ref(null)

const filePicker = () => {
  myFiles.value.click()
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

defineOptions({
  inheritAttrs: false
})

onMounted(() => {
})

defineExpose({
  open
})


</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}

@media screen and (max-width: 600px) {

  /* For tablets: */
  .profile {
    height: 220px;
    width: 220px;
    margin: 0px;
  }

  .pick-button {
    display: none;
  }
}

@media screen and (max-width: 500px) {

  /* For tablets: */
  .profile {
    height: 220px;
    width: 220px;
    margin: 0px;
  }

  .pick-button {
    display: none;
  }
}

.profile {
  height: 300px;
  width: 300px;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}

.pick-button {
  padding: 10px 15px 0px 0px;
}

.file-picker {
  visibility: hidden;
  width: 0;
  height: 0;
}
</style>
