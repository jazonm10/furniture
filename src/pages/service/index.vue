<template>
  <div>
    <server-table
      :title="'Service'"
      :data="data"
      @paginate="paginate"
      @action="action"
      :loading="loading"
      :pagination="pagination"
    />
    <q-dialog
      v-model="dialog"
      persistent
      :maximized="maximizedToggle"
      transition-show="slide-up"
      transition-hide="slide-down"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 50vw;"
      :dark="darkTheme"
      >
        <q-toolbar :style="darkTheme ? '' : headerTheme" :class="darkTheme ? 'text-grey-4' : 'text-white'" class="text-white">
          <q-toolbar-title class="text-bold text-h5">
            Service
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
        <q-separator :dark="darkTheme"/>
        <q-card-section>
          <div class="row">
            <div class="col-12" style="padding: 3px;">
              <q-input outlined :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme" v-model="form.name" label="name" :class="error.name ? 'error-border' : ''" @update:model-value="clearError('name')" />
            </div>
            <div class="col-12" style="padding: 3px;">
              <q-input outlined :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme" v-model="form.description" label="description" :class="error.description ? 'error-border' : ''" @update:model-value="clearError('description')" />
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-9 col-sm-12">
            </div>
            <div class="col-xs-12 col-md-3 col-sm-4">
              <q-btn class="full-width text-white"
              :style="darkTheme ? darkMode.button : buttonTheme"
              :loading="loading"
              label="Save" @click="validate()">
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
    <div>
      <patient-create ref="patient_create" />
    </div>
  </div>
</template>

<script>
import API from 'src/pages/user/data'
import Helper from 'src/helper/index'
import { ref } from 'vue'

import { useAuthStore } from 'src/stores/auth'
const authStore = useAuthStore()
export default {
  name: 'patientPage',
  setup () {
    const loading = ref(false)
    const dialog = ref(false)
    const form = ref({
      name: '',
      description: ''
    })
    const mode = ref('create')
    const pagination = ref({
      page: 1,
      rowsPerPage: 7,
      rowsNumber: 100,
      descending: false,
      sortBy: null
    })
    const filter = ref('')

    const tableData = ref({
      rows: [],
      columns: API.columns
    })


    const paginate = async (params) => {
      loading.value = true
      var page = params.pagination
      var data = await $crud.get({
        page: page.page,
        per_row: page.rowsPerPage,
        filter: params.filter
      }, 'service')
      pagination.value = {
        page: data.pagination.current_page,
        rowsPerPage: data.pagination.per_page,
        rowsNumber: data.pagination.total,
        descending: false,
        sortBy: null
      }
      filter.value = params.filter
      tableData.value.rows = data.data
      loading.value = false
    }

    const clear = () => {
      form.value = {
        name: '',
        description: ''
      }
    }

    const action = (a) => {
      console.log('branch action', a)
      mode.value = a.action
      if (a.action === 'create') {
        dialog.value = true
      } else if (a.action === 'edit') {
        clear()
        form.value = a.data
        dialog.value = true
      }
    }
    
    return {
      paginate,
      pagination,
      dialog,
      mode,
      action
    }
  },
  created () {
    console.log('ref', this.$crud)
  },
  data () {
    return {
      maximizedToggle: false,
      data: {
        rows: [],
        columns: API.columns
      },
      filter: '',
      loading: false,
      error: {}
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
    clearError (index = '') {
      if (index) {
        delete this.error[index]
      } else {
        this.error = {}
      }
    }
  },
  components: {},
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
    darkMode () {
      return Helper.darkMode()
    }
  }
}
</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
</style>
