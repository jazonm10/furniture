<template>
  <div class="subcontent">
    <!-- <navigation-bar @today="onToday" @prev="onPrev" @next="onNext" /> -->

    <div class="q-ma-sm row justify-center q-gutter-sm">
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
    </div>

    <div class="row">
      <div class="col-8">
        <div class="full-width" style="display: flex;">
          <q-calendar-month
            ref="calendar"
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
            @click-workweek="onClickWorkweek"
            @click-head-workweek="onClickHeadWorkweek"
            @click-head-day="onClickHeadDay"
            >
            <template #day="{ scope: { timestamp } }">
              <!-- <pre>{{ timestamp.date }} dsadas</pre> -->
              <!-- <pre>{{ timestamp.date }}</pre> -->
              <template v-for="event in eventsMap[timestamp.date]" :key="event.id">
                <div style="height: 50px;"
                  :class="badgeClasses(event, 'day')"
                  :style="badgeStyles(event, 'day')"
                  class="row justify-start items-center no-wrap my-event"
                >
                  <q-icon v-if="event?.icon" :name="event.icon" class="q-mr-xs"></q-icon>
                  <div class="title q-calendar__ellipsis">
                    {{ event.title + (event.time ? ' - ' + event.time : '') }}
                    <q-tooltip>{{ event.details }}</q-tooltip>
                  </div>
                </div>
              </template>
            </template>
          </q-calendar-month>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import API from 'src/pages/user/data'
import Helper from 'src/helper/index'

import {
  QCalendarMonth, parseTimestamp, addToDate
} from '@quasar/quasar-ui-qcalendar'
import '@quasar/quasar-ui-qcalendar/index.css'

import { useAuthStore } from 'src/stores/auth'
const authStore = useAuthStore()

import moment from 'moment'

// import { computed } from 'vue'
const events = [
  {
    id: 1,
    title: '1st of the Month',
    details: 'Everything is funny as long as it is happening to someone else',
    date: getCurrentDay(1),
    bgcolor: 'orange',
  },
  {
    id: 2,
    title: 'Sisters Birthday',
    details: 'Buy a nice present',
    date: getCurrentDay(4),
    bgcolor: 'green',
    icon: 'fas fa-birthday-cake',
  },
  {
    id: 3,
    title: 'Meeting',
    details: 'Time to pitch my idea to the company',
    date: getCurrentDay(10),
    time: '10:00',
    duration: 120,
    bgcolor: 'red',
    icon: 'fas fa-handshake',
  },
  {
    id: 4,
    title: 'Lunch',
    details: 'Company is paying!',
    date: getCurrentDay(10),
    time: '11:30',
    duration: 90,
    bgcolor: 'teal',
    icon: 'fas fa-hamburger',
  },
  {
    id: 5,
    title: 'Visit mom',
    details: 'Always a nice chat with mom',
    date: getCurrentDay(20),
    time: '17:00',
    duration: 90,
    bgcolor: 'grey',
    icon: 'fas fa-car',
  },
  {
    id: 6,
    title: 'Conference',
    details: 'Teaching Javascript 101',
    date: getCurrentDay(22),
    time: '08:00',
    duration: 540,
    bgcolor: 'blue',
    icon: 'fas fa-chalkboard-teacher',
  },
  {
    id: 7,
    title: 'Girlfriend',
    details: 'Meet GF for dinner at Swanky Restaurant',
    date: getCurrentDay(22),
    time: '19:00',
    duration: 180,
    bgcolor: 'teal',
    icon: 'fas fa-utensils',
  },
  {
    id: 8,
    title: 'Rowing',
    details: 'Stay in shape!',
    date: getCurrentDay(27),
    bgcolor: 'purple',
    icon: 'rowing',
    days: 2,
  },
  {
    id: 9,
    title: 'Fishing',
    details: 'Time for some weekend R&R',
    date: getCurrentDay(27),
    bgcolor: 'purple',
    icon: 'fas fa-fish',
    days: 2,
  },
  {
    id: 10,
    title: 'Vacation',
    details: "Trails and hikes, going camping! Don't forget to bring bear spray!",
    date: getCurrentDay(29),
    bgcolor: 'purple',
    icon: 'fas fa-plane',
    days: 5,
  }
]

// const eventsMap = computed(() => {
//   const map = {}
//   if (events.length > 0) {
//     events.forEach(event => {
//       ;(map[event.date] = map[event.date] || []).push(event)
//       if (event.days !== undefined) {
//         let timestamp = parseTimestamp(event.date)
//         let days = event.days
//         // add a new event for each day, skip the first one which is already added
//         while (--days > 0) {
//           timestamp = addToDate(timestamp, { day: 1 })
//           if (!map[timestamp.date]) {
//             map[timestamp.date] = []
//           }
//           map[timestamp.date].push(event)
//         }
//       }
//     })
//   }
//   return map
// })

function getCurrentDay (day) {
  console.log('day', day)
  return moment().date(day).format('YYYY-MM-DD')
}
// const calendar = new QCalendarMonth
export default {
  name: 'appointmentPage',
  created () {
  },
  data () {
    return {
      dialog: false,
      maximizedToggle: false,
      data: {
        rows: [],
        columns: API.columns
      },
      form: {
        email: '',
        name: '',
        first_name: '',
        middle_name: '',
        last_name: '',
        gender: '',
        birth_date: '',
        contact_number: '',
        permanent_address: '',
        present_address: ''
      },
      filter: '',
      loading: false,
      mode: 'create',
      pagination: {
        page: 1,
        rowsPerPage: 7,
        rowsNumber: 100,
        descending: false,
        sortBy: null
      },
      error: {},
      selectedDate: null,
      dateAlign: null,
      weekdayAlign: null
    }
  },
  methods: {
    badgeClasses (event) {
      console.info('badgeClasses', event)
      return {
        'text-white': true,
        [`bg-${event.bgcolor}`]: true,
        'q-calendar__ellipsis': true,
      }
    },
    badgeStyles (_event, _type) {
      const s = {}
      console.log('_event', _event)
      console.log('_type', _type)
      // s.left = day.weekday === 0 ? 0 : (day.weekday * this.parsedCellWidth) + '%'
      // s.top = 0
      // s.bottom = 0
      // s.width = (event.days * this.parsedCellWidth) + '%'
      return s
    },
    onToday () {
      if (this.$refs.calendar.value) {
        this.$refs.calendar.value.moveToToday()
      }
    },
    onPrev () {
      if (this.$refs.calendar.value) {
        this.$refs.calendar.value.prev()
      }
    },
    onNext () {
      if (this.$refs.calendar.value) {
        this.$refs.calendar.value.next()
      }
    },
    onMoved (data) {
      console.info('onMoved', data)
    },
    onChange (data) {
      console.info('onChange', data)
    },
    onClickDate (data) {
      console.info('onClickDate', data)
    },
    onClickDay (data) {
      console.info('onClickDay', data)
    },
    onClickWorkweek (data) {
      console.info('onClickWorkweek', data)
    },
    onClickHeadDay (data) {
      console.info('onClickHeadDay', data)
    },
    onClickHeadWorkweek (data) {
      console.info('onClickHeadWorkweek', data)
    },
    submit () {
      this.$socket.emit('message', 'hello world')
    },
    refresh () {
      this.paginate({
        pagination: this.pagination,
        filter: this.filter
      })
    },
    async paginate (p) {
      this.loading = true
      var page = p.pagination
      var data = await API.get(page.page, page.rowsPerPage, p.filter)
      this.pagination = {
        page: data.pagination.current_page,
        rowsPerPage: data.pagination.per_page,
        rowsNumber: data.pagination.total,
        descending: false,
        sortBy: null
      }
      this.filter = p.filter
      this.data.rows = data.data
      this.loading = false
    },
    action (a) {
      console.log('branch action', a)
      this.mode = a.action
      if (a.action === 'create') {
        this.clear()
        this.dialog = true
      } else if (a.action === 'edit') {
        this.clear()
        this.form = a.data
        this.dialog = true
      }
    },
    validate () {
      var m = this.mode
      console.log('mode', m)
      if (m === 'create') {
        this.save()
      } else if (m === 'edit') {
        this.update()
      }
    },
    async save () {
      this.loading = true
      var d = this.form
      d.name = d.first_name.toLowerCase() + '_' + d.last_name.toLowerCase()
      var password = API.randomPassword(8)
      d.password = password
      d.password_confirmation = password
      API.create(d)
        .then((r) => {
          setTimeout(() => {
            this.refresh(r)
            this.loading = false
            this.clear()
            this.dialog = false
            Helper.succMessage('Successfully added!')
          }, 2000)
        })
        .catch((err) => {
          console.log('err', err.response.data.errors)
          console.log('status', err.response.status)
          if (err.response.status === 422) {
            this.error = err.response.data.errors
            this.loading = false
            Helper.errMessage('Some field is required.')
          }
        })
    },
    async update () {
      this.loading = true
      var d = this.b
      API.update(d, d.id)
        .then((r) => {
          console.log('tag 300', r)
          if (r.status === 400) {
            this.loading = false
            this.error = r.data
            return r.data
          }
          setTimeout(() => {
            this.refresh(r)
            this.loading = false
            Helper.successNotify('Success')
          }, 2000)
        })
    },
    clear () {
      this.form = {
        email: '',
        name: '',
        first_name: '',
        middle_name: '',
        last_name: '',
        gender: '',
        birth_date: '',
        contact_number: '',
        permanent_address: '',
        present_address: ''
      }
    },
    clearError (index = '') {
      if (index) {
        delete this.error[index]
      } else {
        this.error = {}
      }
    }
  },
  components: {
    QCalendarMonth
  },
  computed: {
    darkTheme () {
      return authStore.settings.is_dark
    },
    headerTheme () {
      return authStore.settings.theme_header
    },
    menuTheme () {
      return authStore.settings.theme_menu
    },
    buttonTheme () {
      return authStore.settings.theme_button
    },
    eventsMap () {
      const map = {}
      if (events.length > 0) {
        events.forEach(event => {
          ;(map[event.date] = map[event.date] || []).push(event)
          if (event.days !== undefined) {
            let timestamp = parseTimestamp(event.date)
            let days = event.days
            // add a new event for each day, skip the first one which is already added
            while (--days > 0) {
              timestamp = addToDate(timestamp, { day: 1 })
              if (!map[timestamp.date]) {
                map[timestamp.date] = []
              }
              map[timestamp.date].push(event)
            }
          }
        })
      }
      // console.info(map)
      return map
    }
  }
}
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
