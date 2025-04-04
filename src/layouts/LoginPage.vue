<template>
  <div style="">
    <div class="row flex flex-center" style="height: 100vh;">
      <!-- <div class="col-md-8">
        <div class="row flex flex-center">
          <div class="col-4 text-h5">
          </div>
        </div>
      </div> -->
      <div class="col-md-6 text-center shadow-5" style="border-radius: 20px; padding: 10px;">
        <div class="row flex flex-center" style="padding: 30px; margin: 10px;">
          <div class="col-12 text-h4 text-bold">
            Production Management System
          </div>
          <div class="col-12" style="padding-top: 70px;">
            <q-input outlined v-model="login.email" label="Email Address" :class="error.email ? 'error-border' : ''" @update:model-value="clearError('email')">
              <template v-slot:prepend>
                <q-icon name="email" />
              </template>

              <template v-slot:hint>
                Field hint
              </template>
            </q-input>
          </div>
          <div class="col-12" style="padding-top: 10px;">
            <q-input type="password" outlined v-model="login.password" label="Password" :class="error.password ? 'error-border' : ''" @update:model-value="clearError('password')">
              <template v-slot:prepend>
                <q-icon name="vpn_key" />
              </template>
              <template v-slot:append>
                <q-icon name="close" @click="text = ''" class="cursor-pointer" />
              </template>

              <template v-slot:hint>
                Field hint
              </template>
            </q-input>
          </div>
          <div class="col-12" style="padding-top: 20px;">
            <div class="row">
              <div class="col-12">
                <q-btn class="full-width shadow-5" style="border-radius: 20px;" size="lg" color="primary" label="Login" @click="auth()" />
              </div>
              <div class="col-12" style="padding-top: 10px;">
                <div class="text-primary cursor-pointer text-h6" @click="register" style="text-decoration: underline;">
                Don't have an account? Sign up
                </div>
              </div>
              <!-- <div class="col-12">
                <q-btn class="full-width shadow-5" style="border-radius: 20px;" size="lg" color="primary" label="GET_SETTING" @click="get_setting()" />
              </div> -->
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import _ from 'lodash'
import config from 'src/services/config'
import Helper from 'src/helper/index'
import User from 'src/services/user/index'
import Setting from 'src/services/setting/index'
import { useSettingStore } from 'src/stores/settings'
import { useAuthStore } from 'src/stores/auth'
const settingStore = useSettingStore()
const authStore = useAuthStore()
const url = config.domain + '/drive/profile/'

import { useTheme } from 'src/composables/themes'
const {
  defaultThemeColor
} = useTheme()

export default {
  name: 'LoginPage',
  setup () {
    return {
      settingStore,
      authStore,
      defaultThemeColor
    }
  },
  data () {
    return {
      login: {
        email: 'super_admin@btcpower.com',
        password: 'password'
      },
      error: {}
    }
  },
  created () {
    this.defaultThemeColor()
    this.setting()
  },
  methods: {
    register () {
      this.$router.replace('/register')
    },
    async auth () {
      User.auth(this.login)
        .then((res) => {
          console.log('auth', res.data.token)
          console.log('auth', res.data.user)
          authStore.setToken(res.data.token)
          authStore.setUser(this.formatUser(res.data.user))
          this.$router.replace('/dashboard')
          this.defaultThemeColor()
        })
        .catch((err) => {
          if (err.response.status === 422) {
            this.error = err.response.data.errors
            Helper.errMessage('Some field is required.')
          }
        })
    },
    formatUser (user) {
      var profile = user.profile
      user.full_name = profile.first_name + ' ' + profile.last_name
      user.format_url = {
        url: config.main_url + '/placeholder.jpg',
        id: 0,
        file_id: 0,
        data: {}
      }
      if (!_.isEmpty(profile.media)) {
        var m = profile.media[0]
        user.format_url = {
          url: url + m.id + '/' + m.file_name,
          id: profile.id,
          file_id: m.id,
          data: m
        }
      }
      return user
    },
    async setting () {
      Setting.get()
        .then((res) => {
          console.log('setting', res.data[0])
          settingStore.setSetting(res.data[0])
        })
    },
    get_setting () {
      console.log('setting', settingStore.settings)
    },
    clearError (index = '') {
      if (index) {
        delete this.error[index]
      } else {
        this.error = {}
      }
    }
  },
  computed: {
    getSettings () {
      return settingStore.getSetting
    }
  }
}
</script>
