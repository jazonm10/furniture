<template>
  <div class="subcontent" style="padding: 10px;">
    <div class="row" style="padding: 10px 10px 0px 10px;">
      <div class="col-md-6 text-h5 text-primary">
        <i v-if="total > 0">You have {{ total }} appointment today.</i>
        <i v-else>You have no appointment today.</i>
      </div>
      <div class="col-md-6 text-right">
        <q-btn class="text-white button-theme"
        label="Add Appointment" @click="createAppointment()">
        </q-btn>
      </div>
    </div>
    <div class="row">
      <div class="col-md-8 col-xs-12 col-sm-12" style="padding: 5px 0px 5px 5px;">
        <Calendar ref="calendarRef" @appointmentTotal="appointmentTotal" />
      </div>
      <div class="col-md-4 col-xs-12 col-sm-12" style="padding: 5px 5px 5px 0px;">
        <q-card class="my-card " style="margin: 10px 5px 10px 0px;">
          <q-card-section class="header-theme text-white">
            <div class="text-h5">Now Serving</div>
          </q-card-section>

          <q-separator />

          <q-card-actions align="right">
            <q-btn flat>Action 1</q-btn>
            <q-btn flat>Action 2</q-btn>
          </q-card-actions>
        </q-card>
        <q-card class="my-card" style="margin: 5px 5px 5px 0px;">
          <q-card-section class="header-theme text-white">
            <div class="text-h5">Todays Patient</div>
          </q-card-section>

          <q-separator />

          <q-card-actions align="right">
            <q-btn flat>Action 1</q-btn>
            <q-btn flat>Action 2</q-btn>
          </q-card-actions>
        </q-card>
      </div>
    </div>
    <div class="row" v-show="false">
      <CreateAppointment ref="createAppointmentRef" @refresh="refreshAppointment" />
    </div>
  </div>
</template>

<script setup>
// import API from 'src/pages/user/data'
// import Helper from 'src/helper/index'

// import { useAuthStore } from 'src/stores/auth'
// const authStore = useAuthStore()

import Calendar from 'src/components/calendar/index'
import CreateAppointment from 'src/pages/appointment/create'

import { ref } from 'vue'

const createAppointmentRef = ref(null)

const createAppointment = () => {
  createAppointmentRef.value.openDialog()
}

const total = ref(0)
const appointmentTotal = (params) => {
  total.value = params
}

const calendarRef = ref(null)
const refreshAppointment = () => {
  calendarRef.value.refresh()
}
</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
</style>
