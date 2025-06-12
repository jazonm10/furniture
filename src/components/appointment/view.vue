<template>
  <div>
    <q-dialog
        v-model="dialog"
        persistent
        :maximized="maximizedToggle"
        transition-show="slide-right"
        transition-hide="slide-left"
        position="left"
      >
        <q-card style="margin: 0px; border-radius: 0px; min-width: 30vw;"
        >
          <q-toolbar class="header-theme">
            <q-toolbar-title class="text-bold text-h5">
              <q-item class="shadow-5 cursor-pointer">
                <!-- <q-item-section avatar>
                  <q-avatar class="cursor-pointer">
                    <q-icon size="sm" name="arrow_back" />
                  </q-avatar>
                </q-item-section> -->
                <q-item-section avatar>
                  <q-avatar>
                    <img src="https://cdn.quasar.dev/img/boy-avatar.png">
                  </q-avatar>
                </q-item-section>
                <q-item-section @click="viewPatient">
                  <q-item-label style="font-size: 18px;">{{ form.full_name }}</q-item-label>
                  <q-item-label style="font-size: 14px;" caption>
                    {{ form.format_date_of_birth }} | <label class="text-primary">{{ form.format_age }}</label>
                  </q-item-label>
                </q-item-section>
                <q-item-section side >
                  <q-btn round dense class="button-theme" icon="arrow_back" v-close-popup />
                </q-item-section>
              </q-item>
            </q-toolbar-title>
          </q-toolbar>
          <q-card-section>
            <div class="row" style="font-size: 16px;">
              <div class="col-12">
                <div class="row" >
                  <div class="col-4">
                    Appointment Status
                  </div>
                  <div class="col-8 text-right">
                    <q-chip text-color="white" :style="'background-color: ' + form.status_color">
                      {{ form.status_name }}
                    </q-chip>
                  </div>
                </div>
                <div class="row">
                  <div class="col-3">
                    Transaction
                  </div>
                  <div class="col-9 text-bold label-theme text-right">
                    {{ form.transaction_name }}
                  </div>
                </div>
                <div class="row">
                  <div class="col-4">
                    Clinic
                  </div>
                  <div class="col-8 text-bold label-theme text-right">
                    {{ form.clinic_name }}
                  </div>
                </div>
                <div class="row">
                  <div class="col-4">
                    Name of Guardian
                  </div>
                  <div class="col-8 text-bold label-theme text-right">
                    {{ form.name_of_guardian }}
                  </div>
                </div>
                <div class="row">
                  <div class="col-4">
                    Relation
                  </div>
                  <div class="col-8 text-bold label-theme text-right">
                    {{ form.relation }}
                  </div>
                </div>
                <div class="row">
                  <div class="col-4">
                    Mobile
                  </div>
                  <div class="col-8 text-bold label-theme text-right">
                    {{ form.mobile }}
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>
          <q-separator />
          <q-card-section v-if="!form.status_name.includes(['PENDING', 'CANCELLED'])">
            <div class="row" style="font-size: 16px;">
              <div class="col-12">
                <div class="row">
                  <div class="col-12 text-bold" style="font-size: 22px;">
                    Payment Status
                  </div>
                </div>
                <div class="row">
                  <div class="col-4">
                    Paid
                  </div>
                  <div class="col-8 text-bold label-theme text-right">
                    <q-chip text-color="white" :style="'background-color: ' + (form.is_settled ? '#21BA45' : '#C10015')">
                      {{ form.is_settled ? 'YES' : 'NO' }}
                    </q-chip>
                  </div>
                </div>
                <div class="row q-mt-md" v-if="$q.has_permission([
                    'menu fee'
                  ])">
                  <div class="col-12">
                    <q-btn class="button-theme full-width"
                    v-if="!form.is_settled" label="Proceed Payment" @click="processPayment(form)" />
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </q-dialog>
      <div v-show="false">
        <patient-view ref="patientViewRef" @refresh="refreshTable()" />
        <patient-fee ref="feeRef" @isSettled="isSettled()" />
      </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

import { useFormat, useFormatter } from 'src/composables/formatter'

const {
  fullName,
  _
} = useFormat()

const {
  patientName,
  patientAge,
  patientGender,
  patientBirthdate,
  patientPicture
} = useFormatter()

const dialog = ref(false)
const maximizedToggle = ref(false)

const form = ref({
  appointment_id: null,
  patient_id: null,
  full_name: '',
  format_date_of_birth: '',
  format_age: '',
  status_name: '',
  status_color: '',
  transaction_name: '',
  clinic_name: '',
  name_of_guardian: '',
  relation: '',
  mobile: '',
  is_settled: 0,
  service: {},
  clinic: {},
  appointment: {}
})

const isSettled = () => {
  form.value.is_settled = 1
}

const selectPatient = ref({})

const viewAppointment = (params) => {
  console.log('view apppointment', params)
  form.value.appointment_id = params.id
  form.value.patient_id = params.patient_id
  form.value.full_name = params.full_name
  form.value.format_date_of_birth = params.format_date_of_birth
  form.value.format_age = params.format_age
  form.value.status_name = params.status ? params.status.name : ''
  form.value.status_color = params.status ? params.status.color : ''
  form.value.transaction_name = params.service ? params.service.name : ''
  form.value.clinic_name = params.clinic_name
  form.value.is_settled = params.is_settled

  form.value.name_of_guardian = ''
  form.value.relation = ''
  form.value.mobile = ''
  form.value.service = params.service
  form.value.clinic = params.clinic

  form.value.appointment = {
    id: params.id,
    label: params.full_name,
    value: params.id
  }
  
  var patient = params.patient
  var guardian = patient.guardians

  if (!_.isEmpty(guardian)) {
    guardian = guardian[0]
    form.value.name_of_guardian = fullName(guardian)
    form.value.relation = guardian.relation
    form.value.mobile = guardian.contact_number
  }
  selectPatient.value = patient
  
  dialog.value = true
}

const patientViewRef = ref(null)
const viewPatient = () => {
  var patient = selectPatient.value
  patient = patientName(patient)
  patient = patientGender(patient)
  patient = patientAge(patient)
  patient = patientBirthdate(patient)
  patient = patientPicture(patient)
  patientViewRef.value.viewPatient(patient)
}

const feeRef = ref(null)
const processPayment = (params) => {
  console.log('process payment')
  feeRef.value.openFee(params, 'direct')
}

defineExpose({
  viewAppointment
})

defineOptions({
  inheritAttrs: false
})

</script>
