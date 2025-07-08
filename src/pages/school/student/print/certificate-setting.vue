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
      >
        <q-toolbar class="component-header-theme">
          <q-toolbar-title class="text-bold text-h5">
            Certificate Setting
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
        <q-separator :dark="isDark"/>
        <q-card-section>
          <div class="row">
            <div class="col-md-12">
              <div class="row">
                <div v-for="(value, index) in fields" :key="index" :class="value.col ?? 'col-12'" style="padding: 3px;">
                  <q-input v-if="value.type === 'text'" :dark="isDark"  outlined :color="isDark ? 'grey-4' : 'primary'" v-model="form[value.field]" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field)" />

                  <q-input v-if="value.type === 'number'" :dark="isDark"  outlined :color="isDark ? 'grey-4' : 'primary'" v-model="form[value.field]" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field)" type="number" />

                  <q-input v-if="value.type === 'date'" :readonly="value.is_disabled"  outlined :color="isDark ? 'grey-4' : 'primary'" :dark="isDark" v-model="form[value.field]" mask="date" :label="value.label" :class="error[value.field] ? 'error-border' : ''">
                    <template v-slot:append>
                      <q-icon name="event" class="cursor-pointer">
                        <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                          <q-date v-model="form[value.field]" >
                            <div class="row items-center justify-end">
                              <q-btn v-close-popup label="Select Date" color="primary" flat @click="clearError(value.field)" />
                            </div>
                          </q-date>
                        </q-popup-proxy>
                      </q-icon>
                    </template>
                  </q-input>
                  
                  <q-select v-if="value.type === 'select'" outlined v-model="value.model" :options="value.options" @filter="value.search" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field), value.selected(value.model)" />

                  <q-file v-if="value.type === 'file'" :disable="!value.is_disabled" outlined 
                    name="poster_file"
                    v-model="value.model"
                    :label="value.label"
                    @update:model-value="value.selected"
                  />

                  <q-checkbox v-if="value.type === 'checkbox'" v-model="value.model" :label="value.label" color="teal" @update:model-value="value.selected" />
                </div>
              </div>
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-right">
          <div class="row justify-end">
            <div class="col-xs-12 col-md-12 col-sm-12">
              <q-btn class="full-width button-theme"
              :loading="loading"
              icon="print" @click="print()" label="Print">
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
import { onMounted, ref } from 'vue'
import { useVariables } from 'src/composables/useAPI'

import { useCertificate } from 'src/pages/school/student/print/certificate.js'

import Helper from 'src/helper/index'

import { useSchoolStore } from 'src/stores/school'

// const {
//   _
// } = useApi()

const {
  dialog,
  maximizedToggle,
  loading,
  error,
  clearError,
  isDark,
  moment,
  $q
} = useVariables()

const form = ref({
  name: '',
  school_division_superintendent: '',
  principal: '',
  school_division: '',
  address: '',
  issue_date: moment(),
  lrn_number: '',
  fore_color: [0, 0, 0],
  background_color: [255, 255, 255],
  frame: '',
  is_frame: false
})

const student = ref([])

// const emit = defineEmits(['refresh'])

const open = () => {
  clear()
  clearError()
  dialog.value = true
}

const {
  multipleCertificate
} = useCertificate()

const selectForeColor = (params) => {
  if (params) {
    form.value.fore_color = params.value
  }
}

const selectBackgroundColor = (params) => {
  if (params) {
    form.value.background_color = params.value
  }
}

const selectFrame = (params) => {
  console.log('selectFrame', params)
  form.value.is_frame = params
  fields.value[8].is_disabled = params
}

const getDataUri = (file, callback) => {
  var reader = new FileReader()
  reader.onload = (function (theFile) {
    return function (e) {
      var span = document.createElement('span')
      span.innerHTML = ['<img class="thumb" src="', e.target.result, '" title="', escape(theFile.name), '"/>'].join('')
      callback(e.target.result)
    }
  })(file)
  reader.readAsDataURL(file)
}

const selectFile = (evt)  => {
  $q.loading.show()
  getDataUri(evt, function (dataUri) {
    // console.log('dataUri', dataUri)
    form.value.frame = dataUri
    setTimeout(() => {
      $q.notify({
        type: 'positive',
        message: 'Border Successfully Set!'
      })
      $q.loading.hide()
    }, 2000)
  })
}

var fields = ref([
  { label: 'School', field: 'name', type: 'text' },
  { label: 'School Division Superintendent', field: 'school_division_superintendent', type: 'text' },
  { label: 'Principal', field: 'principal', type: 'text' },
  { label: 'School Division', field: 'school_division', type: 'text' },
  { label: 'Address', field: 'address', type: 'text' },
  { label: 'Date', field: 'issue_date', type: 'date', is_disabled: true },
  // { label: 'LRN', field: 'lrn_number', type: 'text' },
  { label: 'Fore Color', field: 'fore_color', type: 'select', options: [
    { label: 'White', value: [255, 255, 255] },
    { label: 'Black', value: [0, 0, 0] },
    { label: 'Gold', value: [191, 142, 76] }
  ], model: { label: 'Black', value: [0, 0, 0] }, selected: selectForeColor, col: 'col-md-6 col-sm-12 col-xs-12' },
  { label: 'Background Color', field: 'background_color', type: 'select', options: [
    { label: 'White', value: [255, 255, 255] },
    { label: 'Gold', value: [191, 142, 76] }
  ], model: { label: 'White', value: [255, 255, 255] }, selected: selectBackgroundColor, col: 'col-md-6 col-sm-12 col-xs-12' },
  { label: 'is Frame', field: 'is_frame', type: 'checkbox', selected: selectFrame, model: false },
  { label: 'Select Frame', field: 'frame', type: 'file', selected: selectFile, is_disabled: false, model: null }
])

const clear = () => {
  const school = useSchoolStore().getSchool
  form.value = {
    name: school.name,
    school_division_superintendent: school.school_division_superintendent,
    principal: school.principal,
    school_division: school.school_division,
    address: school.address,
    issue_date: moment().format('YYYY-MM-DD'),
    lrn_number: '',
    fore_color: [0, 0, 0],
    background_color: [255, 255, 255],
    frame: null,
    is_frame: false
  }
}

const webcam = ref(null)

const url = ref('')
const file = ref(null)
const pictureType = ref('camera')

const capture = (props) => {
  var convertFile = Helper.dataURLtoFile(props, 'captured-image.png')
  url.value = URL.createObjectURL(convertFile)
  file.value = convertFile
  pictureType.value = 'camera'
}

const view = (params) => {
  console.log('params', params.format_name)
  clear()
  url.value = params.format_url.url
  student.value.certificate_name = params.format_name
  student.value.lrn_number = params.lrn_number || 'Not Available'
  form.value.lrn_number = params.lrn_number
  // fields.value[8].model = false
  // fields.value[9].is_disabled = false
  dialog.value = true
}

const multiple = (params) => {
  console.log('params', params)
  clear()
  // url.value = params.format_url.url
  // student.value.certificate_name = params.format_name
  // student.value.lrn_number = params.lrn_number || 'Not Available'
  // form.value.lrn_number = params.lrn_number
  // fields.value[8].model = false
  // fields.value[9].is_disabled = false
  student.value = params
  dialog.value = true
}

const print = () => {
  multipleCertificate({
    setting: form.value,
    student: student.value
  })
}

defineOptions({
  inheritAttrs: false
})

onMounted(() => {
})

defineExpose({
  open,
  view,
  multiple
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
