<template>
  <div>
    <server-table :title="'License Key'"
    :data="{
      rows: tableData.rows,
      columns: tableData.columns
    }"
    :messageHeader="''"
    :loading="loading"
    :pagination="pagination"
    @paginate="paginate"
    @action="__action"
    :moreFunction="moreFunction" />
    <!-- <q-inner-loading
      :showing="visible"
      label="Please wait..."
      label-class="label-label"
      label-style="font-size: 1.1em"
    /> -->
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
            License Key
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
              <q-input :readonly="value.is_disabled" v-if="value.type === 'text'" outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form[value.field]" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field)" />
              <!-- date -->
              <q-input :readonly="value.is_disabled" v-if="value.type === 'date'" outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form[value.field]" mask="date" :label="value.label" :class="error[value.field] ? 'error-border' : ''">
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
              <!-- year -->
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-9 col-sm-12">
            </div>
            <div class="col-xs-12 col-md-3 col-sm-4">
              <q-btn class="full-width button-theme"
              label="Save" @click="saveMedicalRecord()" />
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
    <div v-show="false">
      <GenerateSerialKey ref="generateSerialKeyRef" @refresh="refresh" />
      <Devices ref="devicesRef" @refresh="refresh" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

import { useCreateUpdate } from 'src/composables/create-update'
import { useTheme } from 'src/composables/themes'

import GenerateSerialKey from 'src/pages/license-key/generate-serial-key.vue'
import Devices from 'src/pages/license-key/devices.vue'

const formatTable = (res) => {
  console.log('formatTable', res)
  tableData.value.rows = res.map((v) => {
    v.status_name = v.is_active ? 'ACTIVE' : 'INACTIVE'
    v.status_color = v.is_active ? '#21BA45' : '#C10015'
    v.format_expire_at = moment(v.expires_at).format('LL')
    v.button_mode = 2
    var button = []
    button.push({
      label: 'View',
      icon: 'visibility',
      color: 'primary',
      action: 'edit'
    })
    button.push({
      label: 'Devices',
      icon: 'visibility',
      color: 'primary',
      action: 'view_device'
    })
    button.push({
      label: 'Print',
      icon: 'print',
      color: 'primary',
      action: 'print'
    })
    v.button = button
    return v
  })
  loading.value = false
}

const generateSerialKeyRef = ref(null)
const devicesRef = ref(null)
const actionTable = ({ action, data }) => {
  if (action === 'generate_key') {
    console.log('generate key', data)
    generateSerialKeyRef.value.open(data)
  } else if (action === 'view_device') {
    console.log('generate key', data)
    devicesRef.value.list(data.id)
  }
}


const moreFunction = ref([
  {
    label: 'Generate Key',
    icon: 'key',
    color: 'primary',
    action: 'generate_key'
  }
])

const {
  pagination,
  loading,
  tableData,
  paginate,
  refresh,
  moment,
  __default,
  __action,
  error,
  __clearError: clearError,
  dialog,
  maximizedToggle,
  form
} = useCreateUpdate({
  moduleName: 'license',
  formatTable,
  actionTable
})

tableData.value.columns = ref([
  { name: 'serial_key', label: 'License Key', field: 'serial_key', align: 'left' },
  { name: 'max_devices', label: 'Max Device', field: 'max_devices', align: 'center' },
  { name: 'status_name', label: 'Active', field: 'status_name', align: 'center' },
  { name: 'format_expire_at', label: 'Expires', field: 'format_expire_at', align: 'center' },
  { name: 'action', label: 'Action', field: 'action', align: 'center' }
])

const {
  dark
} = useTheme()

var fields = ref([
  { label: 'Serial Key', field: 'serial_key', type: 'text', is_disabled: true },
  { label: 'Max Devices', field: 'max_devices', type: 'date', is_disabled: true },
  { label: 'Expired At', field: 'expires_at', type: 'date', is_disabled: true }
])

onMounted(() => {
  __default({
    id: null,
    serial_key: '',
    max_devices: 1,
    expires_at: moment().add(1, 'year').format('YYYY-MM-DD'),
    is_active: true
  })
})

defineOptions({
  inheritAttrs: false
})

defineExpose({
})
</script>
<style lang="css" scoped>
</style>
