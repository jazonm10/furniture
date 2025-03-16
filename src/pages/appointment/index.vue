<template>
  <div class="subcontent" style="padding: 10px;">
    <div>
      
    </div>
    <div class="row" style="padding: 10px 10px 0px 10px;">
      <div class="col-md-6 text-h5 text-primary">
        <i>You have no appointment today.</i>
      </div>
      <div class="col-md-6 text-right">
        <q-btn class="text-white"
        :style="darkTheme ? darkMode.button : buttonTheme"
        :loading="loading"
        label="Add Appointment" @click="validate()">
          <template v-slot:loading>
            <q-spinner-hourglass class="on-left"/>
            Loading...
          </template>
        </q-btn>
      </div>
    </div>
    <div class="row">
      <div class="col-md-8 col-xs-12 col-sm-12" style="padding: 5px 0px 5px 5px;">
        <Calendar />
      </div>
      <div class="col-md-4 col-xs-12 col-sm-12" style="padding: 5px 5px 5px 0px;">
        <q-card class="my-card" style="margin: 5px 5px 10px 0px;">
          <q-card-section class="bg-primary text-white">
            <div class="text-h5">Now Serving</div>
          </q-card-section>

          <q-separator />

          <q-card-actions align="right">
            <q-btn flat>Action 1</q-btn>
            <q-btn flat>Action 2</q-btn>
          </q-card-actions>
        </q-card>
        <q-card class="my-card" style="margin: 5px 5px 5px 0px;">
          <q-card-section class="bg-primary text-white">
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
  </div>
</template>

<script>
import API from 'src/pages/user/data'
import Helper from 'src/helper/index'

import { useAuthStore } from 'src/stores/auth'
const authStore = useAuthStore()

import Calendar from 'src/components/calendar/index'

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
    Calendar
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
    }
  }
}
</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
</style>
