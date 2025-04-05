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
            File Upload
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
          >
            <template v-slot:prepend>
              <q-icon name="attach_file" />
            </template>
          </q-file>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-9 col-sm-12">
            </div>
            <div class="col-xs-12 col-md-3 col-sm-4">
              <q-btn class="full-width button-theme"
              label="Upload" @click="uploadFile()" />
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>


<script setup>
import { useCreateUpdate } from 'src/composables/create-update'
import { useTheme } from 'src/composables/themes'
import { useHelper } from 'src/composables/helper'
import { ref } from 'vue'
const {
  process,
  $q
} = useCreateUpdate()

const {
  dark
} = useTheme()

const {
  _
} = useHelper()

const emit = defineEmits(['refresh'])

const {
  api
} = defineProps(['api'])

const patientMedicalId = ref(0)

const files = ref([])
const dialog = ref(false)
const maximizedToggle = ref(false)

const uploadFile = async () => {
  const formData = new FormData()
  formData.append('patientMedicalId', patientMedicalId.value)
  _.each(files.value, (files) => {
    console.log('uploadFile', files)
    formData.append('files[]', files)
  })
  process(formData, api,
  { "Content-Type": "multipart/form-data" })
    .then((res) => {
      console.log('res', res.status)
      if (res.status === 201) {
        console.log('res', res.data)
        emit('refresh')
        dialog.value = false
        $q.loading.hide()
      }
    })
}

const addFile = async (params) => {
  console.log('addFile', params)
  files.value = []
  patientMedicalId.value = params
  dialog.value = true
}


defineOptions({
  inheritAttrs: false
})

defineExpose({
  addFile
})
</script>
