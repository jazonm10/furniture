<template>
  <div>
    <fee-table
      :title="'Services'"
      :data="data"
      @paginate="paginate"
      @action="actionTable"
      :loading="loading"
      :pagination="pagination"
      :moreFunction="moreFunction"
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

              <q-input :dark="isDark" v-if="value.type === 'number'" outlined :color="isDark ? 'grey-4' : 'primary'" v-model="form[value.field]" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field)" type="number" />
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
    <div v-show="false">
      <patient-fee ref="feeRef" @isSettled="refresh" />
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useFunction } from 'src/composables/useFunction'
import { useFormatter } from 'src/composables/formatter'

const { formatName } = useFormatter()
const moreFunction = ref([
  {
    label: 'Generate Report',
    icon: 'print',
    color: 'primary',
    action: 'generate_report'
  }
])

const formatTable = (res) => {
  console.log('formatTable', res)
  data.value.rows = res.map((v) => {
    v.full_name = formatName(v.patient, ['last_name', 'first_name', 'middle_name'])
    v.format_date = moment(v.date).format('LL')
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
  handleError,
  moment
} = useFunction({
  url: 'payment',
  formatTable
})

data.value.columns = [
  { name: 'full_name', label: 'Name', field: 'full_name', align: 'left' },
  { name: 'clinic_name', label: 'Clinic', field: 'clinic_name', align: 'left' },
  { name: 'service_name', label: 'Service', field: 'service_name', align: 'center' },
  { name: 'amount', label: 'Total Amount', field: 'total_amount', align: 'center' },
  { name: 'format_date', label: 'Date', field: 'format_date', align: 'center' },
  { name: 'action', label: 'Action', field: 'action', align: 'center' }
]

var fields = ref([
  { label: 'Name', field: 'name', type: 'text' },
  { label: 'Amount', field: 'amount', type: 'number' }
])

const filterDate = ref({ from: moment().format('YYYY-MM-DD'), to: moment().add(1, 'day').format('YYYY-MM-DD') })

const refresh = () => {
  paginate({
    pagination: pagination.value,
    filter: filter.value,
    filter_date: JSON.stringify(filterDate.value)
  })
}

const save = () => {
  saved(form.value, 'services')
    .then(() => {
      refresh()
      clear()
      handleSuccess()
    })
    .catch((err) => {
      handleError(err)
    })

}

const feeRef = ref(null)
const processPayment = (params) => {
  console.log('process payment')
  feeRef.value.openFee(params, 'view')
}

const actionTable = ({ action, data }) => {
  console.log('action 141', action, data)
  clear()
  mode.value = action
  if (action === 'create') {
    dialog.value = true
  } else if (action === 'edit') {
    processPayment(data)
  } else if (action === 'filter_date') {
    filterDate.value = data
    refresh()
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
    url: 'services'
  })
})


</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
</style>
