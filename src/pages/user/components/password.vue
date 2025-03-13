<template>
  <div>
    <q-dialog
      v-model="dialog"
      persistent
      :maximized="maximizedToggle"
      transition-show="slide-up"
      transition-hide="slide-down"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 30vw;"
      :dark="darkTheme"
      >
        <q-toolbar :style="darkTheme ? '' : headerTheme" :class="darkTheme ? 'text-grey-4' : 'text-white'" class="text-white">
          <q-toolbar-title class="text-bold text-h5">
            Password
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
              <q-input outlined :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme" v-model="form.password" label="Password" :class="error.password ? 'error-border' : ''" @update:model-value="clearError('password')" />
            </div>
            <div class="col-12" style="padding: 3px;">
              <q-input outlined :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme" v-model="form.password_confirmation" label="Confirm Password" :class="error.password ? 'error-border' : ''" @update:model-value="clearError('password')" />
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-4 col-sm-4">
              <q-btn class="full-width text-white"
              :style="darkTheme ? darkMode.button : buttonTheme"
              :loading="loading"
              label="Update" @click="update()">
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

<script>
import API from 'src/pages/user/data'
import Helper from 'src/helper/index'

import { useAuthStore } from 'src/stores/auth'
const authStore = useAuthStore()
export default {
  name: 'userPage',
  created () {
  },
  data () {
    return {
      loading: false,
      dialog: false,
      maximizedToggle: false,
      form: {
        id: null,
        password: '',
        password_confirmation: ''
      },
      error: {}
    }
  },
  methods: {
    show (params) {
      this.form.id = params.id
      this.dialog = true
    },
    async update () {
      this.loading = true
      var d = this.form
      API.updatePassword({
        password: d.password,
        password_confirmation: d.password_confirmation
      }, d.id)
        .then(() => {
          setTimeout(() => {
            this.loading = false
            Helper.successMessage('Password Successfully Updated!')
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
    clearError (index = '') {
      if (index) {
        delete this.error[index]
      } else {
        this.error = {}
      }
    }
  },
  components: {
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
