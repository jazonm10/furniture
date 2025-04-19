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
            Generate Serial Key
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
            <div v-for="(value, index) in fields" :key="index" class="col-12" style="padding: 3px;">
              <!-- text -->
              <q-input v-if="value.type === 'text'" outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form[value.field]" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field)" />
              <!-- date -->
              <q-input v-if="value.type === 'date'" outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form[value.field]" mask="date" :label="value.label" :class="error[value.field] ? 'error-border' : ''">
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
              <!-- select -->
              <q-select v-if="value.type === 'select'" outlined v-model="form[value.field]" :options="value.options" :label="value.label" :class="error.gender ? 'error-border' : ''" @update:model-value="clearError(value.field), selectType({
                field: value.field,
                value: form[value.field]
              })" />
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-9 col-sm-12">
            </div>
            <div class="col-xs-12 col-md-3 col-sm-4">
              <q-btn class="full-width button-theme"
              label="Generate License Key" @click="generateLicenseKey()" />
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'

import { useCreateUpdate } from 'src/composables/create-update'
import { useTheme } from 'src/composables/themes'

const emit = defineEmits(['refresh'])

const {
  form,
  process,
  dialog,
  maximizedToggle,
  moment,
  __default,
  error,
  __clearError: clearError,
  __clear: clear,
  $q
} = useCreateUpdate()

const {
  dark
} = useTheme()

var fields = ref([
  { label: 'Max Devices', field: 'max_devices', type: 'text' },
  { label: 'Expiration', field: 'expires_at', type: 'date' },
  { label: 'Year', field: 'yearly', type: 'select', options: [1, 2, 3, 4, 5] }
])

const generateLicenseKey = async () => {
  return process({
    max_devices: form.value.max_devices,
    expires_at: form.value.expires_at
  }, 'license/generate-license')
    .then(() => {
      emit('refresh')
      dialog.value = false
      $q.loading.hide()
    })
}

const open = () => {
  clear()
  dialog.value = true
}

const selectType = ({ field, value }) => {
  console.log(field, value)
  form.value.expires_at = moment().add(value, 'year').format('YYYY-MM-DD')
}

// const renew = (params) => {
//   form.value.max_devices = 1
//   form.value.expires_at = 1
//   clear()
//   dialog.value = true
// }

onMounted(() => {
  __default({
    form: {
      id: null,
      serial_key: '',
      max_devices: 1,
      expires_at: moment().add(1, 'year').format('YYYY-MM-DD'),
      yearly: 1,
      is_active: true
    }
  })
})

defineOptions({
  inheritAttrs: false
})

defineExpose({
  open
})
</script>
<style lang="css" scoped>
</style>
