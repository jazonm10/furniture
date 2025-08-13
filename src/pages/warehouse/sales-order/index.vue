<template>
  <div>
    <server-table
      :title="'Sales Order'"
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
            Sales Order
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
// import { useFormatter } from 'src/composables/formatter'
// const { formatName } = useFormatter()
const moreFunction = ref([
  {
    label: 'Generate Report',
    icon: 'print',
    color: 'primary',
    action: 'generate_report'
  }
])

const {
  loading,
  data,
  pagination,
  _default,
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
  url: 'sales-orders'
})

data.value.columns = [
  { name: 'so_number', label: 'SO#', field: 'so_number', align: 'left' },
  { name: 'format_customer', label: 'Customer', field: 'format_customer', align: 'left' },
  { name: 'format_show_room', label: 'Show Room', field: 'format_show_room', align: 'center' },
  { name: 'total_amount', label: 'Total', field: 'total_amount', align: 'center' },
  { name: 'status_name', label: 'Status', field: 'status_name', align: 'center' },
  { name: 'format_date', label: 'Order Date', field: 'format_date', align: 'right' },
  { name: 'action', label: 'Action', field: 'action', align: 'center' }
]

const filterDate = ref({ from: moment().format('YYYY-MM-DD'), to: moment().add(1, 'day').format('YYYY-MM-DD') })
const filterClinic = ref('')
const refresh = () => {
  paginate({
    pagination: pagination.value,
    filter: filter.value
  })
}

const save = () => {
  saved(form.value, 'sales-orders')
    .then(() => {
      refresh()
      clear()
      handleSuccess()
    })
    .catch((err) => {
      handleError(err)
    })

}

import { useApi } from 'src/composables/api'

const {
  fetch
} = useApi()

var fields = ref([
  { label: 'Name', field: 'name', type: 'text' },
  { label: 'Location', field: 'location', type: 'text' }
])

const statusColors = {
  draft: '#969696',      // gray
  confirmed: '#0066CC',  // blue
  shipped: '#FF8C00',    // orange
  completed: '#009933',  // green
  cancelled: '#CC0000'   // red
}

const paginate = async ({
  pagination: _pagination,
  filter: _filter
}) => {
  loading.value = true
  var page = _pagination
  return fetch({
      page: page.page,
      per_row: page.rowsPerPage,
      filter: _filter,
      filter_date: JSON.stringify(filterDate.value),
      clinic_id: filterClinic.value,
      type: 'inbound'
    }, 'sales-orders')
      .then((res) => {
        const { data: _data, current_page, per_page, total } = res.data
        pagination.value = {
          page: current_page,
          rowsPerPage: per_page,
          rowsNumber: total,
          descending: false,
          sortBy: null
        }
        data.value.rows = _data.map((v) => {
          v.format_customer = v.customer ? v.customer.name : ''
          v.format_show_room = v.show_room ? v.show_room.name : ''
          // v.full_name = formatName(v.patient, ['last_name', 'first_name', 'middle_name'])
          v.format_date = moment(v.created_at).format('LL')
          v.status_name = v.status.toUpperCase()
          v.status_color = statusColors[v.status]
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
        // console.log('pagination', pagination.value, _data)
        filter.value = _filter
        loading.value = false
        return _data
      })
}

import { useSalesOrderPdf } from 'src/pages/warehouse/sales-order/print.js'
const { generateSalesOrderPdf } = useSalesOrderPdf()

const actionTable = ({ action, data }) => {
  console.log('action 141', action, data)
  clear()
  mode.value = action
  if (action === 'create') {
    dialog.value = true
  } else if (action === 'edit') {
    form.value = {
      id: data.id,
      name: data.name
    }
    dialog.value = true
  } else if (action === 'print') {
    generateSalesOrderPdf(data)
  }
}

defineOptions({
  inheritAttrs: false
})

onMounted(() => {
  _default({
    form: {
      id: null,
      name: ''
    },
    url: 'sales-orders'
  })
})


</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
</style>
