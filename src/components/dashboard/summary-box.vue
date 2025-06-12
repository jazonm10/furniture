<template>
  <div class="">
    <div class="row">
      <div v-for="(n, index) in box" :key="index" class="q-pa-sm col-md-3 col-sm-12 col-xs-12">
        <div class="row summary-box-theme text-black">
          <div class="col-3 text-center">
            <q-icon class="summary-box-theme-color" style="padding: 25px 20px 20px 20px;" size="lg" :name="n.box_icon" />
          </div>
          <div class="col-9" :style="{ 'background-color': n.color }">
            <div class="row summary-box-theme-color">
              <div class="col-9">
                <div style="padding: 10px;">
                  <q-item-label class="text-bold text-h4">
                    {{ n.value }}
                  </q-item-label>
                  <q-item-label style="font-size: 18px;">
                    {{ n.label }}
                  </q-item-label>
                </div>
              </div>
              <div class="col-3 text-right">
                <div style="padding-top: 10px; padding-right: 10px;">
                  <q-btn round class="button-theme" icon="add" @click="action({
                    action: n.action
                  })" />
                </div>
              </div>
            </div>
            <!-- <div style="padding: 10px;">
              <q-icon style="padding: 15px 10px 10px 10px;" size="md" color="primary" name="add" />
            </div> -->
          </div>
        </div>
      </div>
    </div>
    <div v-show="false">
      <patient-create ref="createPatientRef" @refresh="list()"/>
      <appointment-create ref="createAppointmentRef" @refresh="list()"/>
    </div>
  </div>
</template>


<script setup>
import { ref, onMounted } from 'vue'
import { useSearch } from 'src/composables/search'

const {
  search
} = useSearch()

const list = async () => {
  search({}, 'dashboard')
    .then((r) => {
      console.log('list', r)
      box.value[0].value = r.patient
      box.value[1].value = r.appointment
      box.value[3].value = r.fee
    })
}

const box = ref([
  {
    label: 'Patient',
    value: '0',
    is_create: true,
    icon: 'add',
    box_icon: 'group',
    color: '#80cac4',
    action: 'create_patient'
  },
  {
    label: 'Appointment',
    value: '0',
    is_create: true,
    icon: 'add',
    box_icon: 'calendar_month',
    color: '#a4d6a9',
    action: 'create_appointment'
  },
  {
    label: 'Form',
    value: '0',
    is_create: true,
    icon: 'add',
    box_icon: 'folder',
    color: '#a1a7d8'
  },
  {
    label: 'Fee',
    value: '0',
    is_create: true,
    icon: 'add',
    box_icon: 'receipt_long',
    color: '#feba59'
  }
])

const createPatientRef = ref(null)
const createAppointmentRef = ref(null)

const action = (params) => {
  console.log('patient_action', createAppointmentRef)
  if (params.action === 'create_patient') {
    if (createPatientRef.value) {
      createPatientRef.value.createPatient()
    }
  } else if (params.action === 'create_appointment') {
    if (createAppointmentRef.value) {
      createAppointmentRef.value.createAppointment()
    }
  }
}
onMounted(() => {
  list()
})

defineOptions({
  inheritAttrs: false
})
</script>

<style scoped>
</style>
