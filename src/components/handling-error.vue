<template>
  <div class="q-pa-xs">
    <q-dialog
      v-model="dialog"
      persistent
      transition-show="slide-left"
      transition-hide="slide-right"
      position="right"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 50vw;"
      >
        <q-toolbar class="header-theme">
          <q-toolbar-title class="text-bold text-h5">
            {{ title }}
          </q-toolbar-title>
          <q-btn dense flat icon="arrow_forward" v-close-popup>
            <q-tooltip content-class="bg-white text-primary">Hide</q-tooltip>
          </q-btn>
        </q-toolbar>
        <q-separator />
         <q-card>
          <div class="row q-pa-md text-bold text-h6 full-width">
            <div class="col-md-4 col-xs-12 col-sm-12">
              All Data: {{ details.all_rows }}
            </div>
            <div class="col-md-4 col-xs-12 col-sm-12 text-positive">
              Success: {{ details.inserted_count }}
            </div>
            <div class="col-md-4 col-xs-12 col-sm-12 text-negative">
              Failed: {{ details.errors_count }}
            </div>
          </div>
          <q-separator />
          <q-tabs
            v-model="tab"
            dense
            class="text-grey"
            active-color="primary"
            indicator-color="primary"
            align="justify"
            narrow-indicator
          >
            <q-tab name="list" label="Data Validated" @click="selectedStatus('')" />
            <q-tab name="success" label="Success" @click="selectedStatus('success')" />
            <q-tab name="error" label="Failed" @click="selectedStatus('failed')" />
          </q-tabs>

          <q-separator />

          <q-markup-table class="my-sticky-header-table">
            <thead>
              <tr>
                <th class="text-left">Row</th>
                <th class="text-left">Full Name</th>
                <th class="text-center">Status</th>
                <th class="text-center">More Details</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(n, index) in list" :key="index">
                <td class="text-left">{{ n.row }}</td>
                <td class="text-left">{{ n.first_name + ' ' + n.last_name }}</td>
                <td class="text-center">
                  <q-chip :style="'background-color: ' + (n.status === 'failed' ? 'red' : 'green')" text-color="white">
                    {{ n.status }}
                  </q-chip>
                </td>
                <td class="text-center">
                  <q-btn class="full-width button-theme"
                  label="Show Details" @click="showDetails(n)" >
                    <q-tooltip v-if="n.status === 'failed'" class="bg-white text-negative text-h6" style="border: red 1px solid;">
                      <pre>{{ n.errors }}</pre>
                    </q-tooltip>
                    <q-tooltip v-else class="bg-white text-positive text-h6" style="border: green 1px solid;">
                      <pre>{{ n }}</pre>
                    </q-tooltip>
                  </q-btn>
                </td>
              </tr>
            </tbody>
          </q-markup-table>
        </q-card>
        <q-card v-if="false" class="q-my-md">
          <q-card-section>
            <q-expansion-item
              v-for="(error, index) in errorsList"
              :key="index"
              expand-icon="warning"
              :label="`Row ${error.row}`"
              header-class="bg-red-1 text-red-10"
            >
              <ul class="q-pl-md">
                <li v-for="(msg, idx) in error.messages" :key="idx">
                  {{ msg }}
                </li>
              </ul>
            </q-expansion-item>
          </q-card-section>
        </q-card>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>

import { ref } from 'vue'

defineProps(['title'])

const dialog = ref(false)
const errorsList = ref([])

const tab = ref('list')

const details = ref({
  message: '',
  inserted: [],
  errors: [],
  inserted_count: 0,
  errors_count: 0,
  all_rows: 0,
  list: [],
})

const list = ref([])
const selectedStatus = (params) => {
  console.log('selectedStatus', params)
  list.value = details.value.list.filter((n) => n.status === params)
  if (params === '') return list.value = details.value.list
}

const showError = (errors) => {
  console.log('showError', errors.errors)
  errorsList.value = errors.errors
  dialog.value = true
}

const show = (params) => {
  console.log('show', params)
  details.value = params
  list.value = params.list
  dialog.value = true
}

const showDetails = (n) => {
  console.log('showDetails', n)
}

defineExpose({
  showError,
  show
})


defineOptions({
  inheritAttrs: false
})
</script>
