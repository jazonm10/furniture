<template>
  <div class="subcontent" >
    <!-- <navigation-bar @today="onToday" @prev="onPrev" @next="onNext" /> -->

    <!-- <div class="q-ma-sm row justify-center q-gutter-sm">
      <q-select
        v-model="dateAlign"
        label="date-align"
        outlined
        dense
        options-dense
        :options="['center', 'left', 'right']"
        style="min-width: 160px"
      />

      <q-select
        v-model="weekdayAlign"
        label="weekday-align"
        outlined
        dense
        options-dense
        :options="['center', 'left', 'right']"
        style="min-width: 160px"
      />
    </div> -->

    <div style="margin: 10px;">
      <q-card class="my-card full-width" >
        <div class="row component-header-theme" style="padding: 5px;">
          <div class="col-4 text-bold text-h4 q-pl-md  q-pt-xs">
            {{ monthDay }}
          </div>
          <div class="col-6 q-pt-xs">
            <q-select v-if="!defaultClinidId" class="bg-white"
              use-input dense
              hide-selected
              fill-input
              input-debounce="500"
              v-model="clinic"
              :options="clinicList"
              @filter="debounceSearchClinic"
              @update:model-value="selectClinic(clinic)"
              label="Select Clinic"
              outlined color="primary"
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
          <div class="col-2 text-right">
            <q-btn-group dense flat>
              <q-btn flat size="lg" dense icon="arrow_left" @click="onPrev" />
              <q-btn flat size="lg" dense icon="arrow_right" @click="onNext" />
            </q-btn-group>
          </div>
        </div>
        <q-calendar-month
          ref="calendarRef"
          v-model="selectedDate"
          animated
          bordered
          focusable
          hoverable
          no-active-date
          :day-min-height="60"
          :day-height="0"
          @change="onChange"
          @moved="onMoved"
          @click-date="onClickDate"
          @click-day="onClickDay"
          @click-workweek="onClickWorkweekdata"
          @click-head-workweek="onClickHeadWorkweek"
          @click-head-day="onClickHeadDay"
          >
          <template #day="{ scope: { timestamp } }">
            <div style="min-height: 70px;">
              <template v-for="event in eventsMap(timestamp.date)" :key="event.id">
                <div
                  :class="badgeClasses(event, 'day')"
                  class="row justify-start items-center no-wrap my-event"
                >
                  <q-icon v-if="event?.icon" :name="event.icon" class="q-mr-xs"></q-icon>
                  <div class="title q-calendar__ellipsis" style="font-size: 14px;" @click="viewAppointment(event)">
                    {{ event.title}}
                    <q-tooltip class="bg-white label-theme" style="min-width: 250px; border: 1px solid #000;">
                      <q-list>
                        <q-item clickable v-ripple >
                          <q-item-section avatar>
                            <q-avatar rounded>
                              <img :src="event.avatar">
                              <!-- <q-badge rounded :color="event.is_settled ? 'positive' : 'negative'" floating></q-badge> -->
                            </q-avatar>
                          </q-item-section>
                          <q-item-section>
                            <q-item-label style="font-size: 18px;">{{ event.full_name }}</q-item-label>
                            <q-item-label style="font-size: 18px;" caption>
                              {{ event.format_date_of_birth }} | <label class="text-primary">{{ event.format_age }}</label>
                            </q-item-label>
                          </q-item-section>
                        </q-item>
                        <q-item clickable v-ripple style="font-size: 18px;">
                          <q-item-section>
                            <q-item-label><b>{{ event.type_name }} | <label class="text-primary">{{ event.details }}</label></b></q-item-label>
                            <q-item-label><b>{{ event.clinic_name }}</b></q-item-label>
                          </q-item-section>
                        </q-item>
                      </q-list>
                    </q-tooltip>
                  </div>
                </div>
              </template>
            </div>
          </template>
        </q-calendar-month>
      </q-card>
      <div v-show="false">
       <appointment-view ref="appointmentViewRef" />
      </div>
    </div>
  </div>
</template>

<script setup>
import _ from 'lodash'

import { computed } from 'vue'

import {
  today
} from '@quasar/quasar-ui-qcalendar'
import '@quasar/quasar-ui-qcalendar/index.css'

import { useFormatter } from 'src/composables/formatter'
import { useSearch } from 'src/composables/search'

import { useAuthStore } from 'src/stores/auth'
const authStore = useAuthStore()

const defaultClinidId = computed(() => {
  return authStore.clinic
})

const {
  search,
  debounce
} = useSearch()

const {
  patientName,
  patientAge,
  patientGender,
  patientBirthdate
} = useFormatter('patient')

const emit = defineEmits(['appointmentTotal', 'viewAppointment'])

const appointmentMonth = async (appointmentDate) => {
  search(appointmentDate, 'appointment')
    .then((r) => {
      var color = ['', 'green', 'teal', 'blue', 'indigo-10']
      var temp = []
      _.each(r, (value) => {
        var patient = value.patient
        var service = value.service
        var clinic = value.clinic
        var type = value.type
        value.full_name = patientName(patient).full_name
        value.avatar = patientGender(patient).avatar
        value.format_age = patientAge(patient).format_age
        value.format_date_of_birth = patientBirthdate(patient).format_date_of_birth
        value.title = patientName(patient).full_name
        value.details = service ? service.name : ''
        value.date = moment(value.appointment_date).format('YYYY-MM-DD')
        value.bgcolor = clinic ? color[clinic.id] : ''
        value.clinic_name = clinic ? clinic.name : ''
        value.type_name = type ? type.name : ''
        temp.push(value)
      })
      events.value = temp
    })
}
const appointmentToday = async () => {
  search({
    today: moment().format('YYYY-MM-DD'),
    clinic_id: defaultClinidId.value ? defaultClinidId.value : clinicId.value
  }, 'appointment')
    .then((r) => {
      console.log('appointmentToday', r)
      console.log('appointmentToday', r.length)
      var color = ['', 'green', 'teal', 'blue', 'indigo-10']
      var temp = []
      _.each(r, (value) => {
        var patient = value.patient
        var service = value.service
        var clinic = value.clinic
        var type = value.type
        value.full_name = patientName(patient).full_name
        value.avatar = patientGender(patient).avatar
        value.format_age = patientAge(patient).format_age
        value.format_date_of_birth = patientBirthdate(patient).format_date_of_birth
        value.title = patientName(patient).full_name
        value.details = service ? service.name : ''
        value.date = moment(value.appointment_date).format('YYYY-MM-DD')
        value.bgcolor = clinic ? color[clinic.id] : ''
        value.clinic_name = clinic ? clinic.name : ''
        value.type_name = type ? type.name : ''
        temp.push(value)
      })
      emit('appointmentTotal', {
        total: r.length,
        patient: temp
      })
    })
}

import moment from 'moment'

const selectedDate = ref(today())
const filterDate = ref({
  start: null,
  end: null
})
import { ref, onMounted } from 'vue'

const events = ref([])
const eventsMap = (param) => {
  const map = []
  if (param) {
    events.value.forEach((event) => {
      if (event.date === param) {
        map.push(event)
      }
    })
  }
  return map
}

function badgeClasses(event) {
  // console.info('event', event)
  var color = moment(event.date).isBefore(moment(), 'day') ? 'grey-3' : event.bgcolor;
  var textColor = moment(event.date).isBefore(moment(), 'day') ? 'black' : 'white';
  return {
    [`text-${textColor}`]: true,
    [`bg-${color}`]: true,
    'q-calendar__ellipsis': true,
  }
}

const appointmentViewRef = ref(null)
const viewAppointment = (params) => {
  emit('viewAppointment', params)
}

const calendarRef = ref(null)
const monthDay = ref(moment().format('MMMM YYYY'))
function onPrev() {
  if (calendarRef.value) {
    calendarRef.value.prev()
  }
}
function onNext() {
  if (calendarRef.value) {
    calendarRef.value.next()
  }
}
function onMoved(data) {
  // console.info('onMoved', data)
  monthDay.value = ref(moment(data.date).format('MMMM YYYY'))
}
function onChange(data) {
  // console.info('onChange', data)
  appointmentMonth({
    filter_date: {
      start: moment(data.start).format('YYYY-MM-DD'),
      end: moment(data.end).format('YYYY-MM-DD')
    },
    clinic_id: defaultClinidId.value ? defaultClinidId.value : clinicId.value
  })
  filterDate.value = data
}
function onClickDate(data) {
  console.info('onClickDate', data)
}
function onClickDay(data) {
  console.info('onClickDay', data)
}
function onClickWorkweekdata(data) {
  console.info('onClickWorkweek', data)
}
function onClickHeadDay(data) {
  console.info('onClickHeadDay', data)
}
function onClickHeadWorkweek(data) {
  console.info('onClickHeadWorkweek', data)
}

onMounted(() => {
  appointmentToday()
})

const refresh = () => {
  appointmentMonth({
    filter_date: {
      start: moment(filterDate.value.start).format('YYYY-MM-DD'),
      end: moment(filterDate.value.end).format('YYYY-MM-DD')
    },
    clinic_id: defaultClinidId.value ? defaultClinidId.value : clinicId.value
  })
  appointmentToday()
}

const clinicList = ref([])
const clinic = ref('All Clinic')
const clinicId = ref(null)

const debounceSearchClinic = debounce((val, update) => {
  update(() => {
    searchClinic(val)
  })
}, 500)

const searchClinic = async (filter) => {
  search({
    page: 1,
    per_row: 20,
    filter
  }, 'clinic')
    .then((r) => {
      var c = r.data.map((v) => {
        v.label = v.name
        v.value = v.id
        return v
      })
      c.unshift({
        label: 'All Clinic',
        value: null
      })
      clinicList.value = c
    })
}

const selectClinic = (params) => {
  console.log('selectClinic', params)
  clinicId.value = params.id
  refresh()
}

defineExpose({
  refresh
})
</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
</style>

<style lang="scss" scoped>
.my-event {
  position: relative;
  font-size: 12px;
  width: 100%;
  max-width: 100%;
  margin: 1px 0 0 0;
  padding: 0 2px;
  justify-content: start;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
  cursor: pointer;
}

.title {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  max-width: 100%;
}

.text-white {
  color: white;
}

.bg-blue {
  background: blue;
}

.bg-green {
  background: green;
}

.bg-orange {
  background: orange;
}

.bg-red {
  background: red;
}

.bg-teal {
  background: teal;
}

.bg-grey {
  background: grey;
}

.bg-purple {
  background: purple;
}

.rounded-border {
  border-radius: 2px;
}
</style>
