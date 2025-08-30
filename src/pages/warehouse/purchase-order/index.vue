<template>
  <div>
    <server-table
      :title="'Purchase Order'"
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
            Purchase Order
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
              
              <q-select v-if="value.type === 'select'"  use-input outlined v-model="value.model" :options="value.option" @filter="value.search" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field), value.selected(value.model)" />

              <q-input v-if="value.type === 'date'" outlined  v-model="form[value.field]" mask="date" :label="value.label" :class="error[value.field] ? 'error-border' : ''">
                <template v-slot:append>
                  <q-icon name="event" class="cursor-pointer">
                    <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                      <q-date v-model="form[value.field]" >
                        <div class="row items-center justify-end">
                          <q-btn v-close-popup label="Select Date" color="primary" flat />
                        </div>
                      </q-date>
                    </q-popup-proxy>
                  </q-icon>
                </template>
              </q-input>
            </div>

            <div class="col-12"  style="padding: 5px;">
              <q-markup-table class="item-table">
                <thead>
                  <tr>
                    <th class="text-left"></th>
                    <th class="text-left">SKU</th>
                    <th class="text-center">Quantity</th>
                    <th class="text-center">Unit Cost</th>
                    <th class="text-right">Total Cost</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(value, index) in items" :key="index" :class="!value.is_selected ? 'bg-grey-2' : ''">
                    <td class="text-left">
                      <q-btn flat icon="delete" color="negative" class="q-pa-md" @click="removeItem(index)"/>
                    </td>
                    <td class="text-right">
                      <div class="row">
                        <div class="col-4 q-pa-md">
                          <q-btn outline icon="add" color="primary" class="q-pa-md"/>
                        </div>
                        <div class="col-8 q-pa-sm">
                          <div class="row text-left">
                            <div class="col-12" v-if="!value.is_selected" >
                              <q-select use-input input-debounce="0" dense v-model="value.product" :options="value.product_list" @filter="(val, update) => debouncedFetch(val, update, index)" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field), selectedItem(value.product, index)" @blur="onClickOutside(index)" />
                            </div>
                            <div class="col-12 text-bold line-clamp-2" style="font-size: 16px;" v-else @click="value.is_selected = false">
                              {{ value.product_name }}
                            </div>
                            <div class="col-12">
                              SKU code: {{ value.sku }}
                            </div>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td class="text-center">
                      <q-input dense v-model="value.quantity" flat input-class="text-center">
                        <template v-slot:prepend>
                          <q-icon @click="manageQuantity(index, 'decrease')" :class="value.quantity >= 1 ? 'bg-primary' : 'bg-grey'" name="remove" class="text-white q-pa-xs" />
                        </template>
                        <template v-slot:append>
                          <q-icon @click="manageQuantity(index, 'increase')" name="add" class="bg-primary text-white  q-pa-xs" />
                        </template>
                      </q-input>
                    </td>
                    <td class="text-center">
                      <q-input dense v-model="value.unit_price" outlined input-class="text-right" @update:model-value="manageUnitPrice(index)">
                      </q-input>
                    </td>
                    <td class="text-right">
                      <q-input dense v-model="value.total_cost" outlined input-class="text-right">
                      </q-input>
                    </td>
                  </tr>
                </tbody>
              </q-markup-table>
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
  url: 'purchase-orders',
})

import { useApi } from 'src/composables/api'

const {
  fetch,
  debounce,
  _
} = useApi()

const _____search = async (filter, ____url, _____index, enabledFields = true) => {
  return fetch({
    page: 1,
    per_row: 20,
    filter
  }, ____url)
    .then((r) => {
      console.log('r1111', r)
      var { data } = r.data
      if (enabledFields) {
        fields.value[_____index].option = data.map((v) => {
          v.label = v.name
          v.value = v.id
          return v
        })
      } else {
        return data.map((v) => {
          v.label = v.name
          v.value = v.id
          return v
        })
      }
      
    })
}

const items = ref([])

const fetchOptions = async (val, index, ____url) => {
  console.log('fetching with:', val, index)
  return fetch({
    page: 1,
    per_row: 20,
    filter: val
  }, ____url)
    .then((r) => {
      var { data } = r.data
      items.value[index].product_list = data.map((v) => {
        v.label = v.name
        v.value = v.id
        return v
      })
      console.log('items.value[index].product_list', items.value[index].product_list)
      return data
    })
  // call API or do filtering here
}

const debouncedFetch = _.debounce((val, update, index) => {
  fetchOptions(val, index, 'products')
    .then(() => update())
}, 500)

const selectedItem = (params, index) => {
  items.value[index].product_id = params.id
  items.value[index].product_name = params.name
  items.value[index].quantity = 1
  items.value[index].unit_price = 0
  items.value[index].total_cost = 0
  items.value[index].sku = params.sku
  items.value[index].is_selected = true
  

  if (!items.value[index + 1]) {
    addItem()
  }
}

const removeItem = (index) => {
  if (items.value[index].is_selected) {
    items.value.splice(index, 1)
  }
}

const onClickOutside = (index) => {
  console.log('clicked outside')
  if (items.value[index].product_id) {
    items.value[index].is_selected = true
  }
}

const manageQuantity = (index, operation) => {
  if (operation === 'increase') {
    items.value[index].quantity++
  }
  if (operation === 'decrease') {
    if (items.value[index].quantity >= 1) {
      items.value[index].quantity--
    }
  }
  manageUnitPrice(index)
}

const manageUnitPrice = (index) => {
  items.value[index].total_cost = items.value[index].quantity * items.value[index].unit_price
}

// const totalCost = () => {
//   let total = 0
//   items.value.forEach((v) => {
//     total += v.total_cost
//   })
//   return total
// }

const defaultItem = () => {
  items.value = []
  items.value.push({
    label: 'Write & Search for SKU',
    product: '',
    sku: '00000000',
    product_list: [],
    product_id: '',
    product_name: '',
    quantity: 0,
    unit_price: 0,
    total_cost: 0,
    is_selected: false
  })
}

const addItem = () => {
  items.value.push({
    label: 'Write & Search for SKU',
    product: '',
    sku: '00000000',
    product_list: [],
    product_id: '',
    product_name: '',
    quantity: 0,
    unit_price: 0,
    total_cost: 0,
    is_selected: false
  })
}

data.value.columns = [
  { name: 'po_number', label: 'PO#', field: 'po_number', align: 'left' },
  { name: 'format_supplier', label: 'Supplier', field: 'format_supplier', align: 'left' },
  { name: 'format_warehouse', label: 'Warehouse', field: 'format_warehouse', align: 'center' },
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
  saved(form.value, 'purchase-orders',)
    .then(() => {
      refresh()
      clear()
      handleSuccess()
    })
    .catch((err) => {
      handleError(err)
    })

}

const searchSupplier = debounce((val, update) => {
  update(() => {
    _____search(val, 'suppliers', 1)
  })
}, 500)

const searchWarehouse = debounce((val, update) => {
  update(() => {
    _____search(val, 'branches', 2)
  })
}, 500)

const selectSupplier = (val) => {
  console.log('selectSupplier', val)
  form.value.supplier_id = val.id
  form.value.supplier_name = val.name
}

const selectWarehouse = (val) => {
  console.log('branch', val)
  form.value.branch_id = val.id
  form.value.branch_name = val.name
}


var fields = ref([
  { label: 'PO#', field: 'po_number', type: 'text' },
  { label: 'Supplier', field: 'supplier_id', type: 'select', search: searchSupplier, selected: selectSupplier, option: [] },
  { label: 'Warehouse', field: 'warehouse_id', type: 'select', search: searchWarehouse, selected: selectWarehouse, option: [] },
  { label: 'Expected Date', field: 'expected_date', type: 'date' }
])

const statusColors = {
  draft: '#969696',     // gray
  pending: '#0066CC',   // blue
  received: '#009933',  // green
  cancelled: '#CC0000'  // red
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
    }, 'purchase-orders',)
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
          v.format_supplier = v.supplier ? v.supplier.name : ''
          v.format_warehouse = v.warehouse ? v.warehouse.name : ''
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

import { usePurchaseOrderPdf } from 'src/pages/warehouse/purchase-order/print.js'
const { generatePurchaseOrderPdf } = usePurchaseOrderPdf()

const actionTable = ({ action, data }) => {
  console.log('action 141', action, data)
  clear()
  mode.value = action
  if (action === 'create') {
    dialog.value = true
    defaultItem()
  } else if (action === 'edit') {
    form.value = {
      id: data.id,
      name: data.name
    }
    dialog.value = true
  } else if (action === 'print') {
    generatePurchaseOrderPdf(data)
  }
}

defineOptions({
  inheritAttrs: false
})

onMounted(() => {
  _default({
    form: {
      id: null,
      name: '',
      supplier_id: null,
      supplier_name: '',
      branch_id: null,
      branch_name: '',
      expected_date: ''
    },
    url: 'purchase-orders',
  })
})


</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: normal;
  word-break: break-word;
}
</style>

<style lang="sass">
.item-table
  /* height or max-height is important */
  height: 40vh

  .q-table__top,
  .q-table__bottom,
  thead tr:first-child th
    /* bg color is important for th; just specify one */
    background-color: #ffffff

  thead tr th
    position: sticky
    z-index: 1
  thead tr:first-child th
    top: 0

  /* this is when the loading indicator appears */
  &.q-table--loading thead tr:last-child th
    /* height of all previous header rows */
    top: 48px

  /* prevent scrolling behind sticky top row on focus */
  tbody
    /* height of all previous header rows */
    scroll-margin-top: 48px
</style>
