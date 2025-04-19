<template>
  <div>
    <q-dialog
      v-model="devices.dialog"
      persistent
      :maximized="devices.maximizedToggle"
      transition-show="slide-up"
      transition-hide="slide-down"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 70vw;"
      :dark="dark"
      >
        <q-toolbar class="component-header-theme">
          <q-toolbar-title class="text-bold text-h5">
            Devices
          </q-toolbar-title>
          <q-btn dense flat icon="minimize" @click="devices.maximizedToggle = false" :disable="!devices.maximizedToggle">
            <q-tooltip v-if="devices.maximizedToggle" content-class="bg-white label-theme">Minimize</q-tooltip>
          </q-btn>
          <q-btn dense flat icon="crop_square" @click="devices.maximizedToggle = true" :disable="devices.maximizedToggle">
            <q-tooltip v-if="!devices.maximizedToggle" content-class="bg-white label-theme">Maximize</q-tooltip>
          </q-btn>
          <q-btn dense flat icon="close" v-close-popup>
            <q-tooltip content-class="bg-white label-theme">Close</q-tooltip>
          </q-btn>
        </q-toolbar>
        <q-separator :dark="dark"/>
        <q-card-section>
          <div class="row">
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
            <static-table :title="'Devices'"
            :data="{
              rows: tableData.rows,
              columns: tableData.columns
            }"
            :messageHeader="''"
            @action="action" />
            <q-inner-loading
              :showing="loading"
              label="Please wait..."
              label-class="label-label"
              label-style="font-size: 1.1em"
            />
        </q-card-section>
      </q-card>
    </q-dialog>
    <q-dialog
      v-model="dialog"
      persistent
      :maximized="maximizedToggle"
      transition-show="slide-up"
      transition-hide="slide-down"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 30vw;"
      :dark="dark"
      >
        <q-toolbar class="component-header-theme">
          <q-toolbar-title class="text-bold text-h5">
            Device Information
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
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

import { useCreateUpdate } from 'src/composables/create-update'
import { useTheme } from 'src/composables/themes'

const {
  licenseId
} = defineProps(['licenseId'])

const devices = ref({
  dialog: false,
  maximizedToggle: false
})
const actionTable = ({ action, data }) => {
  if (action === 'generate_key') {
    console.log('generate key', data)
  }
}

const list = async (id) => {
  form.value.license_id = id
  loading.value = true
  fetch({
    license_id: id
  }, 'license-devices')
    .then((r) => {
      tableData.value.rows = r.data.map((v) => {
        v.format_activate_at = moment(v.activated_at).format('MM-DD-YYYY')
        v.button_mode = 2
        var button = []
        button.push({
          label: 'View',
          icon: 'visibility',
          color: 'primary',
          action: 'edit'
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
      devices.value.dialog = true
      $q.loading.hide()
    })
}
const refresh = () => {
  list(licenseId)
}

const {
  dialog,
  maximizedToggle,
  loading,
  tableData,
  moment,
  __default,
  fetch,
  __action: action,
  error,
  __clearError: clearError,
  form,
  $q
} = useCreateUpdate({
  moduleName: 'license-devices',
  actionTable
})

tableData.value.columns = ref([
  { name: 'device_uuid', label: 'Device UUID', field: 'device_uuid', align: 'left' },
  { name: 'format_activate_at', label: 'Activate At', field: 'format_activate_at', align: 'center' },
  { name: 'action', label: 'Action', field: 'action', align: 'center' }
])

const {
  dark
} = useTheme()

var fields = ref([
  { label: 'Device UUID', field: 'device_uuid', type: 'text' },
  { label: 'Activate At', field: 'activated_at', type: 'date', is_disabled: true }
])

onMounted(() => {
  __default({
    form: {
      id: null,
      license_id: null,
      device_uuid: '',
      activated_at: 1
    }
  })
})

defineOptions({
  inheritAttrs: false
})

defineExpose({
  list,
  refresh
})
</script>
<style lang="css" scoped>
</style>
