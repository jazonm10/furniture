<template>
  <div>
    <q-dialog
      v-model="dialog"
      persistent
      :maximized="maximizedToggle"
      transition-show="slide-left"
      transition-hide="slide-right"
      position="right"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 30vw;"
      >
        <q-toolbar class="component-header-theme">
          <q-toolbar-title class="text-bold text-h5">
            SMS Setup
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
            <div v-for="(value, index) in fields" :key="index" class="col-12" style="padding: 3px;">
              <q-input :dark="isDark" v-if="value.type === 'text'" outlined :color="isDark ? 'grey-4' : 'primary'" v-model="form[value.field]" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field)" />

              <q-input :dark="isDark" v-if="value.type === 'textarea'" outlined :color="isDark ? 'grey-4' : 'primary'" v-model="form[value.field]" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field)" type="textarea" />

              <q-input :dark="isDark" v-if="value.type === 'number'" outlined :color="isDark ? 'grey-4' : 'primary'" v-model="form[value.field]" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field)" type="number" />
              
              <q-select v-if="value.type === 'select'" outlined v-model="value.model" :options="value.options" @filter="value.search" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field), value.selected(value.model)" />
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-4 col-sm-4">
              <q-btn class="full-width button-theme"
              :loading="loading"
              label="Update" @click="save()">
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
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'

import { useApi, useVariables } from 'src/composables/useAPI'
const {
  fetch,
  saved
} = useApi()

const {
  dialog,
  maximizedToggle,
  isDark,
  loading,
  error,
  clearError,
  $q
} = useVariables()

const form = ref({
  id: null,
  name: '',
  comp_port: '',
  baud_rate: '',
  data_bits: '',
  parity: '',
  stop_bits: '',
  message_format: ''
})

const fields = ref([
  { label: 'Name', field: 'name', type: 'text' },
  { label: 'Port', field: 'comp_port', type: 'text' },
  { label: 'Baud Rate', field: 'baud_rate', type: 'text' },
  { label: 'Data Bits', field: 'data_bits', type: 'text' },
  { label: 'Parity', field: 'parity', type: 'text' },
  { label: 'Stop Bits', field: 'stop_bits', type: 'text' },
  { label: 'Message Format', field: 'message_format', type: 'textarea' }
])

const view = async () => {
  fetch({}, 'gsm')
    .then((res) => {
      const { data } = res
      form.value = {
        id: data.id,
        name: data.name,
        comp_port: data.comp_port,
        baud_rate: data.baud_rate,
        data_bits: data.data_bits,
        parity: data.parity,
        stop_bits: data.stop_bits,
        message_format: data.message_format
      }
      dialog.value = true
      console.log(res)
    })
    .catch((err) => {
      console.log(err)
    })
}

const save = async () => {
  saved(form.value, 'grades')
    .then((res) => {
      console.log(res)
      $q.notify({
        color: 'positive',
        message: 'Successfully updated',
        icon: 'done',
        position: 'bottom-left'
      })
      $q.loading.hide()
    })
    .catch((err) => {
      console.log(err)
      $q.loading.hide()
    })
}

defineExpose({
  view
})


defineOptions({
  inheritAttrs: false
})

onMounted(() => {
})


</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
</style>
