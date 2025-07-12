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
            Hikvision Turnstile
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

              <q-input :dark="isDark" v-if="value.type === 'number'" outlined :color="isDark ? 'grey-4' : 'primary'" v-model="form[value.field]" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field)" type="number" />
              
              <q-select v-if="value.type === 'select'" outlined v-model="value.model" :options="value.options" @filter="value.search" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field), value.selected(value.model)" />

              <q-toggle v-if="value.type === 'toggle'" :color="isDark ? 'white' : 'primary'" :dark="isDark"
                v-model="form[value.field]" :true-value="1" :false-value="0"
                label="Active"
              />
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-4 col-sm-4">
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
  device_name: '',
  ip_address: '',
  port: '',
  user_name: '',
  password: '',
  device_uuid: '',
  door: '',
  is_active: 0
})


const fields = ref([
  { label: 'Device Name', field: 'device_name', type: 'text' },
  { label: 'IP Address', field: 'ip_address', type: 'text' },
  { label: 'Port', field: 'port', type: 'text' },
  { label: 'User Name', field: 'user_name', type: 'text' },
  { label: 'Password', field: 'password', type: 'text' },
  { label: 'Device UUID', field: 'device_uuid', type: 'text' },
  { label: 'Door', field: 'door', type: 'text' },
  { label: 'Active', field: 'is_active', type: 'toggle' }
])

const view = async () => {
  fetch({}, 'turnstile')
    .then((res) => {
      form.value = {
        id: res.data.id,
        device_name: res.data.device_name,
        ip_address: res.data.ip_address,
        port: res.data.port,
        user_name: res.data.user_name,
        password: res.data.password,
        device_uuid: res.data.device_uuid,
        door: res.data.door,
        is_active: res.data.is_active
      }
      dialog.value = true
      console.log(res)
    })
    .catch((err) => {
      console.log(err)
    })
}

const save = async () => {
  saved(form.value, 'turnstile')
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
