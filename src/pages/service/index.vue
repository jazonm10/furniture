<template>
  <div>
    <server-table
      :title="'Service'"
      :data="{
        rows: tableData.rows,
        columns: tableData.columns
      }"
      @paginate="tablePaginate"
      @action="tableAction"
      :loading="loading"
      :pagination="pagination"
    />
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
            Service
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
          <div class="row">
            <div class="col-12" style="padding: 3px;">
              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.name" label="Name" :class="error.name ? 'error-border' : ''" @update:model-value="clearError('name')" />
            </div>
            <div class="col-12" style="padding: 3px;">
              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.description" label="Description" :class="error.description ? 'error-border' : ''" @update:model-value="clearError('description')" />
            </div>
            <div class="col-12" style="padding: 3px;">
              <q-input type="number" outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.amount" label="Amount" :class="error.description ? 'error-border' : ''" @update:model-value="clearError('amount')" />
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-9 col-sm-12">
            </div>
            <div class="col-xs-12 col-md-3 col-sm-4">
              <!-- <q-btn class="full-width text-white"
              :style="dark ? '' : themes.button"
              :class="dark ? 'dark-button' : ''"
              :loading="loading"
              label="Save" @click="save()">
                <template v-slot:loading>
                  <q-spinner-hourglass class="on-left"/>
                  Loading...
                </template>
              </q-btn> -->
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
// import API from 'src/pages/service/data'
// import Helper from 'src/helper/index'

import { useFunction } from 'src/composables/functions'
import { useTheme } from 'src/composables/themes'

const {
  model,
  form,
  dialog,
  maximizedToggle,
  pagination,
  tableData,
  tableButton,
  loading,
  error,
  save,
  tableAction,
  tablePaginate,
  clearError
} = useFunction('services')

const {
  dark
} = useTheme()

model.value = {
  name: '',
  description: '',
  amount: ''
}

form.value = {
  name: '',
  description: '',
  amount: ''
}

tableData.value.columns = [
  { name: 'name', label: 'Name', field: 'name', align: 'left' },
  { name: 'amount', label: 'Amount', field: 'amount', align: 'center' },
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

</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
</style>
