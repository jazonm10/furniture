<template>
  <div>
    <server-table
      :title="'Payment Type'"
      :data="data"
      @paginate="paginate"
      @action="actionTable"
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
      >
        <q-toolbar class="component-header-theme">
          <q-toolbar-title class="text-bold text-h5">
            Services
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
import { useFunction } from 'src/composables/useFunction'

const formatTable = (res) => {
  console.log('formatTable', res)
  data.value.rows = res.map((v) => {
    v.button_mode = 2
    var button = []
    button.push({
      label: 'View',
      icon: 'visibility',
      color: 'primary',
      action: 'edit'
    })
    v.button = button
    return v
  })
  loading.value = false
}

const {
  loading,
  data,
  pagination,
  _default,
  paginate,
  saved,
  clear,
  clearError,
  error,
  mode,
  dialog,
  maximizedToggle,
  form,
  filter,
  isDark,
  handleSuccess,
  handleError
} = useFunction({
  url: 'payment-type',
  formatTable
})

data.value.columns = [
  { name: 'name', label: 'Name', field: 'name', align: 'left' },
  { name: 'description', label: 'Description', field: 'description', align: 'center' },
  { name: 'action', label: 'Action', field: 'action', align: 'center' }
]

var fields = ref([
  { label: 'Name', field: 'name', type: 'text' },
  { label: 'Description', field: 'description', type: 'textarea' }
])

const refresh = () => {
  paginate({
    pagination: pagination.value,
    filter: filter.value
  })
}

const save = () => {
  saved(form.value, 'payment-type')
    .then(() => {
      refresh()
      clear()
      handleSuccess()
    })
    .catch((err) => {
      handleError(err)
    })

}

const actionTable = ({ action, data }) => {
  console.log('action 141', action, data)
  clear()
  mode.value = action
  if (action === 'create') {
    dialog.value = true
  } else if (action === 'edit') {
    form.value = {
      id: data.id,
      name: data.name,
      description: data.description
    }
    dialog.value = true
  }
}

defineOptions({
  inheritAttrs: false
})

onMounted(() => {
  _default({
    form: {
      name: '',
      amount: 0
    },
    url: 'payment-type'
  })
})


</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
</style>
