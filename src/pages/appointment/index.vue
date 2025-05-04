<template>
  <div class="subcontent" style="padding: 10px;">
    <div class="row" style="padding: 10px 10px 0px 10px;">
      <div class="col-md-6 text-h5 header-label-theme">
        <i v-if="patientTotal > 0">You have {{ patientTotal }} appointment today.</i>
        <i v-else>You have no appointment today.</i>
      </div>
      <div class="col-md-6 text-right">
        <q-btn class="button-theme"
        label="Add Appointment" @click="createAppointment()">
        </q-btn>
      </div>
    </div>
    <div class="row">
      <div class="col-md-8 col-xs-12 col-sm-12" style="padding: 5px 0px 5px 5px;">
        <Calendar ref="calendarRef" @viewAppointment="viewAppointment" @appointmentTotal="appointmentTotal" />
      </div>
      <div class="col-md-4 col-xs-12 col-sm-12" style="padding: 5px 5px 5px 0px;">
        <q-card class="my-card" style="margin: 10px 5px 10px 0px;">
          <q-tabs
            v-model="appointmentServingTab"
            class="component-header-theme"
            align="left"
          >
            <q-tab name="now_serving" label="Now Serving" />
            <q-tab name="served" label="Served" />
            <q-tab name="cancelled" label="Cancelled" />
          </q-tabs>

          <q-tab-panels v-model="appointmentServingTab" animated>
            <q-tab-panel name="now_serving">
              <q-scroll-area style="height: 30vh;">
                <q-list separator>
                  <q-item v-for="(value, index) in patientToday.serving" :key="index" clickable v-ripple>
                    <q-item-section avatar  @click="viewAppointment(value)">
                      <q-avatar rounded>
                        <img :src="value.avatar">
                        <q-badge rounded :color="value.is_settled ? 'positive' : 'negative'" floating></q-badge>
                      </q-avatar>
                    </q-item-section>
                    <q-item-section  @click="viewAppointment(value)">
                      <q-item-label>{{ value.full_name }}</q-item-label>
                      <!-- <q-item-label caption>
                        {{ value.format_date_of_birth }} | <label class="text-primary">{{ value.format_age }}</label>
                      </q-item-label> -->
                      <q-item-label caption>
                        {{ value.type_name }} | <label class="text-primary">{{ value.details }}</label>
                      </q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-btn-group>
                        <q-btn icon="check" color="positive" @click="action('SERVED', value)" />
                        <q-btn icon="close" color="negative" @click="action('CANCELLED', value)" />
                      </q-btn-group>
                    </q-item-section>
                  </q-item>
                </q-list>
              </q-scroll-area>
            </q-tab-panel>

            <q-tab-panel name="served" class="">
              <q-scroll-area style="height: 30vh;">
                <q-list bordered>
                  <q-item v-for="(value, index) in patientToday.served" :key="index" clickable v-ripple>
                    <q-item-section avatar  @click="viewAppointment(value)">
                      <q-avatar rounded>
                        <img :src="value.avatar">
                        <q-badge rounded :color="value.is_settled ? 'positive' : 'negative'" floating></q-badge>
                      </q-avatar>
                    </q-item-section>
                    <q-item-section  @click="viewAppointment(value)">
                      <q-item-label>{{ value.full_name }}</q-item-label>
                      <!-- <q-item-label caption>
                        {{ value.format_date_of_birth }} | <label class="text-primary">{{ value.format_age }}</label>
                      </q-item-label> -->
                      <q-item-label caption>
                        {{ value.type_name }} | <label class="text-primary">{{ value.details }}</label>
                      </q-item-label>
                    </q-item-section>
                  </q-item>
                </q-list>
              </q-scroll-area>
            </q-tab-panel>

            <q-tab-panel name="cancelled" class="">
              <q-scroll-area style="height: 30vh;">
                <q-list bordered>
                  <q-item v-for="(value, index) in patientToday.cancelled" :key="index" clickable v-ripple>
                    <q-item-section avatar  @click="viewAppointment(value)">
                      <q-avatar rounded>
                        <img :src="value.avatar">
                        <q-badge rounded :color="value.is_settled ? 'positive' : 'negative'" floating></q-badge>
                      </q-avatar>
                    </q-item-section>
                    <q-item-section  @click="viewAppointment(value)">
                      <q-item-label>{{ value.full_name }}</q-item-label>
                      <!-- <q-item-label caption>
                        {{ value.format_date_of_birth }} | <label class="text-primary">{{ value.format_age }}</label>
                      </q-item-label> -->
                      <q-item-label caption>
                        {{ value.type_name }} | <label class="text-primary">{{ value.details }}</label>
                      </q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-btn-group>
                        <q-btn icon="check" color="positive" @click="action('SERVED', value)" />
                      </q-btn-group>
                    </q-item-section>
                  </q-item>
                </q-list>
              </q-scroll-area>
            </q-tab-panel>
          </q-tab-panels>
        </q-card>

        <q-card class="my-card" style="margin: 10px 5px 10px 0px;">
          <q-tabs
            v-model="appointmentTodayPatientTab"
            class="component-header-theme"
            align="left"
            :breakpoint="400"
          >
            <q-tab name="todays_patient" label="Todays Patient" />
          </q-tabs>

          <q-tab-panels v-model="appointmentTodayPatientTab" animated>
            <q-tab-panel name="todays_patient">
              <q-scroll-area style="height: 30vh;">
                <q-list separator>
                  <q-item v-for="(value, index) in patientToday.pending" :key="index">
                    <q-item-section avatar @click="viewAppointment(value)">
                      <q-avatar rounded >
                        <img :src="value.avatar">
                        <!-- <q-badge rounded :color="value.is_settled ? 'positive' : 'negative'" floating></q-badge> -->
                      </q-avatar>
                    </q-item-section>
                    <q-item-section @click="viewAppointment(value)">
                      <q-item-label>{{ value.full_name }}</q-item-label>
                      <!-- <q-item-label caption>
                        {{ value.format_date_of_birth }} | <label class="text-primary">{{ value.format_age }}</label>
                      </q-item-label> -->
                      <q-item-label caption>
                        {{ value.type_name }} | <label class="text-primary">{{ value.details }}</label>
                      </q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-btn-group>
                        <q-btn icon="check" color="positive" @click="action('SERVING', value)" />
                        <q-btn icon="close" color="negative" @click="action('CANCELLED', value)" />
                      </q-btn-group>
                    </q-item-section>
                  </q-item>
                </q-list>
              </q-scroll-area>
            </q-tab-panel>
          </q-tab-panels>
        </q-card>
      </div>
    </div>
    <div class="row" v-show="false">
      <appointment-view ref="appointmentViewRef" />
      <appointment-create ref="createAppointmentRef" @refresh="refreshAppointment"/>
    </div>
  </div>
</template>

<script setup>
// import API from 'src/pages/user/data'
// import Helper from 'src/helper/index'

// import { useAuthStore } from 'src/stores/auth'
// const authStore = useAuthStore()

import Calendar from 'src/components/calendar/index'
import { useCreateUpdate } from 'src/composables/create-update'

const {
  process,
  $q,
  _
} = useCreateUpdate()

import { onMounted, ref } from 'vue'

const createAppointmentRef = ref(null)

const appointmentServingTab = ref('now_serving')
const appointmentTodayPatientTab = ref('todays_patient')


const createAppointment = () => {
  createAppointmentRef.value.openDialog()
}

const patientTotal = ref(0)
const patientToday = ref({
  pending: [],
  serving: [],
  served: [],
  cancelled: [] 
})
const appointmentTotal = (params) => {
  console.log('appointmentTotal', params)
  patientTotal.value = params.total
  patientToday.value = {
    pending: [],
    serving: [],
    served: [],
    cancelled: [] 
  }
  _.each(params.patient, (value) => {
    if (value.status.name === 'PENDING') {
      patientToday.value.pending.push(value)
    } else if (value.status.name === 'SERVING') {
      patientToday.value.serving.push(value)
    } else if (value.status.name === 'SERVED') {
      patientToday.value.served.push(value)
    } else if (value.status.name === 'CANCELLED') {
      patientToday.value.cancelled.push(value)
    }
  })
}

const appointmentViewRef = ref(null)
const viewAppointment = (params) => {
  console.log('view apppointment', params)
  appointmentViewRef.value.viewAppointment(params)
}

const calendarRef = ref(null)
const refreshAppointment = () => {
  calendarRef.value.refresh()
}

const action = (mode, data) => {
  console.log(mode, data.id)
  if (mode === 'SERVING') {
    process({
      id: data.id,
      status: mode
    }, 'appointment/process')
      .then(() => {
        refreshAppointment()
        $q.loading.hide()
      })
  } if (mode === 'SERVED') {
    process({
      id: data.id,
      status: mode
    }, 'appointment/process')
      .then(() => {
        refreshAppointment()
        $q.loading.hide()
      })
  } else if (mode === 'CANCELLED') {
    $q.dialog({
      title: 'Confirmation!',
      message: 'Are you sure you want to cancel this appointment?',
      prompt: {
        model: '',  // Initial value
        type: 'textarea', // Use textarea for multi-line input
        isValid: val => val.length > 10 // Optional validation
      },
      ok: {
        label: 'Confirm',
        flat: true
      },
      cancel: {
        label: 'Cancel',
        flat: true
      },
      persistent: true,
      validate: (val) => {
        console.log('validate', val)
        if (!val) return 'Remarks is required'
        if (val.length < 10) return 'Must be at least 10 characters'
        return true
      }
    }).onOk((remarks) => {
      process({
        id: data.id,
        status: mode,
        remarks
      }, 'appointment/process')
        .then(() => {
          refreshAppointment()
          $q.loading.hide()
        })
    })
  }
  
}

onMounted(async () => {
})
</script>

<style lang="css" scoped>
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
.q-tab-panel {
  padding: 0px !important;
}
</style>
