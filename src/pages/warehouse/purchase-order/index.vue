<template>
  <div>
    <po-table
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
      <q-card style="margin: 0px; border-radius: 0px; min-width: 70vw;"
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
            
            <div v-for="(value, index) in fields" :key="index" :class="value.col ? value.col : 'col-12'" style="padding: 3px;">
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

            <div class="col-12" style="padding: 5px;">
              <q-markup-table class="item-table">
                <thead>
                  <tr>
                    <th class="text-left"></th>
                    <th class="text-center">SKU</th>
                    <th class="text-center">Quantity</th>
                    <th class="text-center">Unit Cost</th>
                    <th class="text-right">Total Cost</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(value, index) in items" :key="index" :class="!value.is_selected ? 'bg-grey-2' : ''" @click="hideSelected(index)">
                    <td class="text-center" style="width: 100px;">
                      <q-btn v-if="value.product_id" flat icon="delete" color="negative" class="q-pa-md" @click="removeItem(index)"/>
                    </td>
                    <td class="text-right">
                      <div class="row">
                        <div class="col-2 q-pa-md text-right">
                          <q-btn v-if="!value.product_id" outline icon="add" color="primary" class="q-pa-md"/>
                          <q-avatar size="42px" v-else>
                            <img :src="value.url" alt="product image" />
                          </q-avatar>
                        </div>
                        <div class="col-10 q-pa-sm">
                          <div class="row text-left">
                            <div class="col-12" v-if="!value.is_selected">
                              <q-select use-input input-debounce="0" dense v-model="value.product" :options="value.product_list" @filter="(val, update) => debouncedFetch(val, update, index)" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field), selectedItem(value.product, index)" @blur="onClickOutside(index)" >
                                <template v-slot:no-option>
                                  <q-item>
                                    <q-item-section class="text-grey">
                                      No results
                                    </q-item-section>
                                  </q-item>
                                </template>
                                <template v-slot:option="scope">
                                  <q-item
                                    v-bind="scope.itemProps"
                                    v-on="scope.itemEvents"
                                  >
                                    <q-item-section avatar>
                                      <q-avatar size="42px">
                                        <img :src="scope.opt.url" alt="product image" />
                                      </q-avatar>
                                    </q-item-section>
                                    <q-item-section>
                                      <q-item-label class="">{{ scope.opt.label }}</q-item-label>
                                      <q-item-label class="">{{ scope.opt.sku }}</q-item-label>
                                    </q-item-section>
                                  </q-item>
                                </template>
                              </q-select>
                            </div>
                            <div class="col-12 text-bold line-clamp-2" style="font-size: 16px;" v-else @click="value.is_selected = false">
                              {{ value.product_name }}
                            </div>
                            <div class="col-12" style="font-size: 16px;">
                              SKU code: {{ value.sku }}
                            </div>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td class="text-center" style="width: 200px;">
                      <q-input dense v-model="value.quantity" flat input-class="text-center" @update:model-value="manageUnitPrice(index)" :readonly="!value.is_selected">
                        <template v-slot:prepend>
                          <q-icon @click="manageQuantity(index, 'decrease')" :class="value.quantity >= 1 ? 'bg-primary' : 'bg-grey'" name="remove" class="text-white q-pa-xs" />
                        </template>
                        <template v-slot:append>
                          <q-icon @click="manageQuantity(index, 'increase')" name="add" class="bg-primary text-white  q-pa-xs" />
                        </template>
                      </q-input>
                    </td>
                    <td class="text-center">
                      <q-input dense v-model="value.unit_price" outlined input-class="text-right" @update:model-value="manageUnitPrice(index)" :readonly="!value.is_selected">
                      </q-input>
                    </td>
                    <td class="text-right">
                      <q-input dense v-model="value.total_cost" outlined input-class="text-right" readonly>
                      </q-input>
                    </td>
                  </tr>
                </tbody>
              </q-markup-table>
            </div>

            <div class="col-12" style="padding: 5px;">
              <div class="row items-center">
                <div class="col-md-6 col-sm-12 col-xs-12">
                  <q-input v-model="form.remarks" outlined label="Remarks" type="textarea">
                  </q-input>
                </div>
                <div class="col-md-6 col-sm-12 col-xs-12 text-center text-h5">
                  <div style="min-width: 350px;">
                    <div class="row" >
                      <div class="col-3 text-right ">
                        <div class="" >Sub Total:</div>
                      </div>
                      <div class="col-9 text-center text-h3 text-bold text-right">
                        {{ subTotal }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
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
import { useHelper } from 'src/composables/helper'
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

const {
  formatMoney
} = useHelper()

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
        v.url = '/home.png'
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
  items.value[index].url = params.url
  

  if (!items.value[index + 1]) {
    addItem()
  }
}

const hideSelected = (___index) => {
  items.value.forEach((v, index) => {
    if (___index !== index) {
      if (v.product_id) {
        items.value[index].is_selected = true
      }
    }
  })
}

const removeItem = (index) => {
  if (items.value[index].is_selected) {
    items.value.splice(index, 1)
  }
  totalCost()
}

const onClickOutside = (index) => {
  console.log('clicked outside', index)
  if (items.value[index].product_id) {
    items.value[index].is_selected = true
  }
}

const manageQuantity = (index, operation) => {
  if (!items.value[index].product_id) return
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
  totalCost()
}

const subTotal = ref('0.00')

const totalCost = () => {
  let total = 0
  items.value.forEach((v) => {
    total += v.total_cost
  })
  subTotal.value = formatMoney(total),
  form.value.total_amount = total
}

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
    is_selected: false,
    url: ''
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
    is_selected: false,
    url: ''
  })
}

data.value.columns = [
  { name: 'po_number', label: 'PO#', field: 'po_number', align: 'left' },
  { name: 'supplier_name', label: 'Supplier', field: 'supplier_name', align: 'left' },
  { name: 'branch_name', label: 'Warehouse', field: 'branch_name', align: 'center' },
  { name: 'format_expected_date', label: 'Expected Date', field: 'format_expected_date', align: 'center' },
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
  console.log('save', form.value)
  console.log('save item', items.value)
  form.value.items = items.value
  saved(form.value, 'purchase-orders')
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
  { label: 'Supplier', field: 'supplier_id', type: 'select', search: searchSupplier, selected: selectSupplier, option: [], model: '', col: 'col-6' },
  { label: 'Warehouse', field: 'warehouse_id', type: 'select', search: searchWarehouse, selected: selectWarehouse, option: [], model: '', col: 'col-6' },
  { label: 'Expected Date', field: 'expected_date', type: 'date' }
])

const clearFields = () => {
  fields.value[1].model = ''
  fields.value[2].model = ''
  subTotal.value = '0.00'
}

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
          var {
            id: supplier_id,
            name: supplier_name,
            address,
            contact_number
          } = v.supplier ? v.supplier : {
            id: null,
            name: '',
            address: '',
            contact_number: ''
          }
          v.supplier_id = supplier_id
          v.supplier_name = supplier_name
          v.supplier_address = address
          v.supplier_contact = contact_number
          var {
            id: branch_id,
            name: branch_name
          } = v.warehouse ? v.warehouse : {
            id: null,
            name: ''
          }
          v.branch_id = branch_id
          v.branch_name = branch_name
          v.format_expected_date = moment(v.expected_date).format('LL')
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
            label: 'Container Details',
            icon: 'local_shipping',
            color: 'primary',
            action: 'view container'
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
    defaultItem()
    clearFields()
    dialog.value = true
  } else if (action === 'edit') {
    view(data)
    dialog.value = true
  } else if (action === 'print') {
    generatePurchaseOrderPdf(data)
  }
}

const view = (params) => {
  form.value = {
    id: params.id,
    po_number: params.po_number,
    supplier_id: params.supplier_id,
    supplier_name: params.supplier_name,
    branch_id: params.branch_id,
    branch_name: params.branch_name,
    expected_date: params.expected_date,
    total_amount: formatMoney(params.total_amount),
    remarks: params.remarks
  }
  fields.value[1].model = { ...params.supplier, label: params.supplier_name, value: params.supplier_id }
  fields.value[2].model = { ...params.warehouse, label: params.branch_name, value: params.branch_id }
  subTotal.value = formatMoney(params.total_amount)
  items.value = params.items.map((v) => {
    var {
      id: product_id,
      name: product_name,
      sku,
    } = v.product ? v.product : {
      product_id: null,
      product_name: '',
      sku: ''
    }
    v.label = 'Write & Search for SKU'
    v.product = { ...v.product, label: v.product_name, value: v.product_id }
    v.sku = sku
    v.product_list = []
    v.product_id = product_id
    v.product_name = product_name
    v.unit_price = v.price
    v.total_cost = v.total
    v.is_selected = true
    v.url = '/home.png'
    return v
  })
}

defineOptions({
  inheritAttrs: false
})

onMounted(() => {
  _default({
    form: {
      id: null,
      po_number: '',
      supplier_id: null,
      supplier_name: '',
      branch_id: null,
      branch_name: '',
      expected_date: '',
      total_amount: 0,
      remarks: ''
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
