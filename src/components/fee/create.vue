<template>
  <div>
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
            Fee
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
            <div class="col-12">
              <div class="row">
                <!-- <pre>{{ form }}</pre> -->
                <div v-for="(value, index) in selected" :key="index" class="col-12" style="padding: 3px;">
                  <!-- <q-input :dark="dark" v-if="value.type === 'text'" outlined :color="dark ? 'grey-4' : 'primary'" v-model="form[value.field]" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field)" /> -->

                  <q-input :dark="dark" v-if="value.type === 'number'" outlined :color="dark ? 'grey-4' : 'primary'" v-model="form[value.field]" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field)" type="number" :readonly="value.readonly" />

                  <div v-if="value.type === 'raw'">
                    <!-- <div>
                      <q-btn class="button-theme full-width" icon="add" label="Payment" @click="addPaymentItem" />
                    </div> -->
                    <div>
                      <!-- <div>{{ selectedButton }}</div> -->
                      <div class="row no-wrap scroll-x q-pa-sm">
                        <q-btn style="height: 80px; min-width: 100px; max-width: 250px;"
                          v-for="(button, _index) in paymentTypeList"
                          :key="_index"
                          class="q-mr-sm button-theme"
                          :class="selectedButton.includes(button.id) ? 'bg-primary' : 'button-theme'"
                          :label="button.name" @click="addPaymentItem(button)"
                          :text-color="selectedButton.includes(button.id) ? 'white' : 'black'"
                          :flat="!selectedButton.includes(button.id)"
                          :unelevated="selectedButton.includes(button.id)"
                        />
                      </div>
                      <div class="row" v-for="(item, __index) in paymentItem" :key="__index">
                        <div class="col-12" style="padding-top: 4px;" v-if="[1].includes(item.payment_type_id)">
                          <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="item.amount" label="Cash" :class="error.amount ? 'error-border' : ''" @update:model-value="calculate()" />
                        </div>
                        <div class="col-12" style="padding-top: 4px;" v-if="[6].includes(item.payment_type_id)">
                          <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="item.amount" label="Free Charge" :class="error.amount ? 'error-border' : ''" @update:model-value="calculate()" />
                        </div>
                        <div class="col-12" style="padding-top: 4px;" v-if="[7].includes(item.payment_type_id)">
                          <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="item.amount" label="Serious MD/Now Serving" :class="error.amount ? 'error-border' : ''" @update:model-value="calculate()" />
                        </div>
                        <div class="col-12" style="padding-top: 4px;" v-if="[2].includes(item.payment_type_id)">
                          <div class="row">
                            <div class="col-6 q-pr-sm">
                              <q-select class="primary"
                                use-input
                                hide-selected
                                fill-input
                                input-debounce="500"
                                v-model="insurance"
                                :options="insuranceList"
                                @filter="searchInsurance"
                                @update:model-value="selectInsurance(insurance, __index)"
                                label="Insurance"
                                outlined
                              >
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
                                  >
                                    <q-item-section>
                                      <q-item-label class="">{{ scope.opt.label }}</q-item-label>
                                    </q-item-section>
                                  </q-item>
                                </template>
                              </q-select>
                            </div>
                            <div class="col-6">
                              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="item.reference_number" label="Reference Number" />
                            </div>
                            <div class="col-4" v-if="false">
                              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="item.amount" label="Amount" :class="error.amount ? 'error-border' : ''" @update:model-value="calculate()" />
                            </div>
                          </div>
                        </div>
                        <div class="col-12" style="padding-top: 4px;" v-if="[3, 4].includes(item.payment_type_id)">
                          <div class="row">
                            <div class="col-6 q-pr-sm">
                              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="item.reference_number" :label="'Reference Number (' + item.payment_type_name + ')'" />
                            </div>
                            <div class="col-6">
                              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="item.amount" label="Amount" :class="error.amount ? 'error-border' : ''" @update:model-value="calculate()" />
                            </div>
                          </div>
                        </div>
                        <div class="col-12" style="padding-top: 4px;" v-if="[5].includes(item.payment_type_id)">
                          <div class="row">
                            <div class="col-4 q-pr-sm">
                              <q-select class="primary"
                                use-input
                                hide-selected
                                fill-input
                                input-debounce="500"
                                v-model="bank"
                                :options="bankList"
                                @filter="searchBank"
                                @update:model-value="selectBank(bank, __index)"
                                label="Bank"
                                outlined
                              >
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
                                  >
                                    <q-item-section>
                                      <q-item-label class="">{{ scope.opt.label }}</q-item-label>
                                    </q-item-section>
                                  </q-item>
                                </template>
                              </q-select>
                            </div>
                            <div class="col-4 q-pr-sm">
                              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="item.reference_number" :label="'Reference Number (' + item.payment_type_name + ')'" />
                            </div>
                            <div class="col-4">
                              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="item.amount" label="Amount" :class="error.amount ? 'error-border' : ''" @update:model-value="calculate()" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <q-select class="primary" v-if="value.type === 'select' && value.show"
                    use-input
                    hide-selected
                    fill-input
                    input-debounce="500"
                    v-model="form[value.field]"
                    :options="value.option"
                    @filter="value.search"
                    @update:model-value="select(form[value.field], value.model), clearError(value.field)"
                    :label="value.label"
                    outlined
                    :class="error[value.field + '_id'] ? 'error-border' : ''" :readonly="value.readonly"
                  >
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
                      >
                        <q-item-section>
                          <q-item-label class="">{{ scope.opt.label }}</q-item-label>
                        </q-item-section>
                      </q-item>
                    </template>
                  </q-select>
                </div>
                <div class="col-md-12 col-sm-12 col-xs-12 q-pa-xs">
                </div>
              </div>
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row" v-if="!['view'].includes(__mode)">
            <div class="col-xs-12 col-md-12 col-sm-12 text-right">
              <q-btn class="button-theme" style="width: 200px;"
              label="Save" @click="savePayment" />
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
    <div v-show="false">
      <patient-list ref="patientListRef" @selectedPatient="selectedPatient" :isSelected="true" />
    </div>
  </div>
</template>

<script setup>
import { useFunction } from 'src/composables/functions'
import { useTheme } from 'src/composables/themes'
import { useSearch } from 'src/composables/search'
import { useFormatter } from 'src/composables/formatter'
import { useCreateUpdate } from 'src/composables/create-update'

import { ref, onMounted } from 'vue'

const emit = defineEmits(['refresh', 'isSettled'])

const {
  model,
  maximizedToggle,
  form,
  dialog,
  error,
  clear,
  clearError
} = useFunction('appointment')

const {
  saved,
  $q,
  _
} = useCreateUpdate()

const {
  dark
} = useTheme()

const {
  search,
  debounce
} = useSearch()

const patientResult = ref('')

const {
  patientName
} = useFormatter('patient')

model.value = {
  patient_id: '',
  payment_status_id: '',
  clinic: '',
  clinic_id: '',
  clinic_name: '',
  service: '',
  service_id: '',
  service_name: '',
  appointment: '',
  appointment_id: '',
  paid_amount: 0.00,
  total_amount: 0.00
}

form.value = {
  patient_id: '',
  payment_status_id: '',
  clinic: '',
  clinic_id: '',
  clinic_name: '',
  service: '',
  service_id: '',
  service_name: '',
  appointment: '',
  appointment_id: '',
  paid_amount: 0.00,
  total_amount: 0.00
}

const paymentItem = ref([])
const paymentTypeList = ref([])
const selectedButton = ref([])
const insurance = ref('')
const insuranceList = ref([])
const bank = ref('')
const bankList = ref([])

const __mode = ref('create')

import Decimal from 'decimal.js'
const calculate = () => {
  // form.value.paid_amount = paymentItem.value.reduce((sum, p) => {
  //   const val = parseFloat(p.amount)
  //   return isNaN(val) ? sum : sum + val
  // }, 0)

  const total = paymentItem.value.reduce((sum, p) => {
    const val = new Decimal(p.amount || 0)
    return val.isNaN() ? sum : sum.plus(val)
  }, new Decimal(0))

  form.value.paid_amount = total.toFixed(2)
}

const searchInsurance = debounce((val, update) => {
  update(() => {
    search({
      page: 1,
      per_row: 20,
      filter: val
    }, 'insurance')
      .then((r) => {
        insuranceList.value = r.data.map((v) => {
          v.label = v.name
          v.value = v.id
          return v
        })
      })
  })
}, 500)

const selectInsurance = (val, index) => {
  console.log('selectInsurance', val, index)
  paymentItem.value[index].insurance_id = val.id
  paymentItem.value[index].insurance_name = val.name
}

const searchBank = debounce((val, update) => {
  update(() => {
    search({
      page: 1,
      per_row: 20,
      filter: val
    }, 'bank')
      .then((r) => {
        bankList.value = r.data.map((v) => {
          v.label = v.name
          v.value = v.id
          return v
        })
      })
  })
}, 500)

const selectBank = (val, index) => {
  console.log('selectBank', val, index)
  paymentItem.value[index].bank_id = val.id
  paymentItem.value[index].bank_name = val.name
}

const addPaymentItem = (params) => {
  const index = selectedButton.value.indexOf(params.id)
  if (index === -1) {
    selectedButton.value.push(params.id)
    paymentItem.value.push({
      payment_type_id: params.id,
      payment_type_name: params.name,
      reference_number: '',
      insurance_id: '',
      insurance_name: '',
      bank_id: '',
      bank_name: '',
      amount: 0
    })
  } else {
    selectedButton.value.splice(index, 1)
    paymentItem.value.splice(index, 1)
  }
}

// const removePaymentItem = (index) => {
//   paymentItem.value.splice(index, 1)
// }

const openDialog = () => {
  console.log('openDialog')
  service.value = ''
  clinic.value = ''
  patientResult.value = ''
  clear()
  dialog.value = true
}

const savePayment = async () => {
  const hasInvalidAmount = paymentItem.value.some(p => {
    return !p.amount && p.amount !== 0
  })
  if (hasInvalidAmount) {
    $q.notify({
      color: 'negative',
      message: 'Please enter amount paid for each payment type.',
      icon: 'warning',
      position: 'bottom-left'
    });
    return
  } else {
    const b = {}
    b.patient_id = form.value.patient_id
    b.payment_status_id = 2
    b.payment_item = paymentItem.value
    b.appointment_id = form.value.appointment_id
    b.clinic_id = form.value.clinic_id
    b.clinic_name = form.value.clinic_name
    b.service_id = form.value.service_id
    b.service_name = form.value.service_name
    b.paid_amount = form.value.paid_amount
    b.total_amount = form.value.total_amount
    console.log('create', b)
    saved(b, 'payment')
      .then((res) => {
        console.log('res', res.status)
        if (res.status === 201) {
          console.log('res', res.data)
          clear()
          emit('isSettled')
          dialog.value = false
          $q.notify({
            color: 'positive',
            message: 'Successfully saved.',
            icon: 'check',
            position: 'bottom-left'
          });
          $q.loading.hide()
        }
      })
  }
}

const selectedPatient = (params) => {
  console.log('selectedPatient', params)
  patientResult.value = params.full_name
  form.value.patient_id = params.id
  clearError('patient_id')
}

const patientListRef = ref(null)

const service = ref('')
const clinic = ref('')

const searchClinic = debounce((val, update) => {
  update(() => {
    _____search(val, 'clinic', 1)
  })
}, 500)

const searchService = debounce((val, update) => {
  update(() => {
    _____search(val, 'services', 2)
  })
}, 500)

const searchAppointment = debounce((val, update) => {
  update(() => {
    _____search(val, 'appointment', 0)
  })
}, 500)

const paymentType = async () => {
  search({
    page: 1,
    per_row: 20
  }, 'payment-type')
    .then((r) => {
      paymentTypeList.value = r.data
    })
}
const format = (params) => {
  params.label = params.name
  params.value = params.id
  return params
}
const select = (params, index) => {
  console.log('select', params, index)
  if (index === 'appointment') {

    var patient = params.patient
    form.value.patient_id = patient.id
  
    var service = params.service
    form.value.service_id = service.id
    form.value.service_name = service.name

    var clinic = params.clinic
    form.value.clinic_id = clinic.id
    form.value.clinic_name = clinic.name

    form.value.total_amount = parseFloat(service.amount).toFixed(2)
    
    form.value.clinic = format(params.clinic)
    form.value.service = format(params.service)
    editable('appointment')
  } else {
    form.value[index + '_id'] = params.value
    form.value[index + '_name'] = params.label
    const accept = ['service']
    if (accept) {
      form.value.total_amount = parseFloat(params.amount).toFixed(2)
      calculate()
    }
  }
}

var selected = ref([
  // { label: 'Status', field: 'status', type: 'select' },
  { label: 'Appointment', field: 'appointment', model: 'appointment', type: 'select', search: searchAppointment, select, option: [], readonly: false, show: true },
  { label: 'Clinic', field: 'clinic', model: 'clinic', type: 'select', search: searchClinic, select, option: [], readonly: false, show: true },
  { label: 'Service', field: 'service', model: 'service', type: 'select', search: searchService, select, option: [], readonly: false, show: true },
  { label: 'Payment Method', type: 'raw', readonly: false, show: true },
  { label: 'Amount Paid', field: 'paid_amount', type: 'number', readonly: false, show: true },
  { label: 'Total Amount', field: 'total_amount', type: 'number', readonly: false, show: true }
])

const _____search = async (filter, ____url, _____index) => {
  search({
    page: 1,
    per_row: 20,
    filter,
    is_settled: _____index === 0
  }, ____url)
    .then((r) => {
      if (_____index === 0) {
        selected.value[_____index].option = r.map((v) => {
          v.label = patientName(v.patient).full_name
          v.value = v.id
          return v
        })
      } else {
        console.log('filter', r.data, _____index)
        selected.value[_____index].option = r.data.map((v) => {
          v.label = v.name
          v.value = v.id
          return v
        })
      }
    })
}

const openFee = (params, mode = 'direct') => {
  console.log('openFee', params)
  // service.value = ''
  // clinic.value = ''
  // patientResult.value = ''
  clear()
  paymentItem.value = []
  selectedButton.value = []
  insurance.value = ''
  insuranceList.value = []

  form.value.appointment_id = params.appointment_id
  form.value.appointment = params.appointment
  
  form.value.patient_id = params.patient_id
  editable(mode)
  const direct = ['direct']
  if (direct.includes(mode)) {
    var service = params.service
    form.value.service_id = service.id
    form.value.service_name = service.name

    var clinic = params.clinic
    form.value.clinic_id = clinic.id
    form.value.clinic_name = clinic.name

    form.value.total_amount = parseFloat(service.amount)

    form.value.clinic = format(params.clinic)
    form.value.service = format(params.service)
  }
  const view = ['view']
  if (view.includes(mode)) {
    form.value.service_id = params.service_id
    form.value.service_name = params.service_name

    form.value.clinic_id = params.clinic_id
    form.value.clinic_name = params.clinic_name

    form.value.total_amount = parseFloat(params.total_amount)

    form.value.clinic = {
      label: params.clinic_name,
      value: params.clinic_id
    }
    form.value.service = {
      label: params.service_name,
      value: params.service_id
    }
    
    selected.value[0].show = false
    // form.value.paid_amount = params.paid_amount.map((v) => {
    //   v.insurance
    //   return v
    // })

    const insuranceFilter = _.chain(params.payment_item)
      .filter(p => p.payment_type_id === 2)
      .map(p => ({
        label: p.insurance_name,
        value: p.insurance_id
      }))
      .value()

    const bankFilter = _.chain(params.payment_item)
      .filter(p => p.payment_type_id === 5)
      .map(p => ({
        label: p.bank_name,
        value: p.bank_id
      }))
      .value()

    insurance.value = insuranceFilter.length ? insuranceFilter[0] : null
    bank.value = bankFilter.length ? bankFilter[0] : null
    paymentItem.value = params.payment_item
    calculate()

    selectedButton.value = params.payment_item.map((v) => v.payment_type_id)
  }
  __mode.value = mode
  console.log('form', form.value)
  dialog.value = true
}

const editable = (params) => {
  if (params === 'direct') {
    selected.value[0].show = true
    selected.value[0].readonly = true
    selected.value[1].readonly = true
    selected.value[2].readonly = true
    selected.value[4].readonly = true
  }
  if (params === 'appointment') {
    selected.value[1].readonly = true
    selected.value[2].readonly = true
    selected.value[4].readonly = true
  }
  if (params === 'indirect') {
    selected.value[0].show = false
    selected.value[0].readonly = true
    selected.value[1].readonly = false
    selected.value[2].readonly = false
    selected.value[4].readonly = true
  }
  if (params === 'view') {
    selected.value[0].readonly = true
    selected.value[1].readonly = true
    selected.value[2].readonly = true
    selected.value[3].readonly = true
    selected.value[4].readonly = true
  }
}

onMounted(() => {
  paymentType()
})

defineExpose({
  openDialog,
  openFee
})

defineOptions({
  inheritAttrs: false
})

</script>
