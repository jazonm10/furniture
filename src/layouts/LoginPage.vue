<template>
  <div style="">
    <div class="row" style="height: 100vh;">
      <!-- <div class="col-md-8">
        <div class="row flex flex-center">
          <div class="col-4 text-h5">
          </div>
        </div>
      </div> -->
      <div class="col-md-8 col-sm-12 col-xs-12 text-center bg-red" style="padding: 10px;">
      </div>
      <div class="col-md-4 col-sm-12 col-xs-12 text-center flex flex-center" style="padding: 10px; background-color: #ffd1dc; height: 100vh;">
        <div class="row shadow-5" style="padding: 30px; margin: 10px; background-color: #ffffff; border-radius: 10px; color: #fc6c85;">
          <div class="col-12 text-h4 text-bold">
            {{ getSetting.name }}
          </div>
          <div class="col-12" style="padding-top: 70px;">
            <q-input color="pink-3" outlined v-model="login.email" label="Email Address" :class="error.email ? 'error-border' : ''" @update:model-value="clearError('email')">
              <template v-slot:prepend>
                <q-icon color="pink-3" name="email" />
              </template>

              <template v-slot:hint>
                Field hint
              </template>
            </q-input>
          </div>
          <div class="col-12" style="padding-top: 10px;">
            <q-input type="password" color="pink-3" outlined v-model="login.password" label="Password" :class="error.password ? 'error-border' : ''" @update:model-value="clearError('password')">
              <template v-slot:prepend>
                <q-icon color="pink-3" name="vpn_key" />
              </template>
              <template v-slot:append>
                <q-icon color="pink-3" name="close" @click="text = ''" class="cursor-pointer" />
              </template>

              <template v-slot:hint>
                Field hint
              </template>
            </q-input>
          </div>
          <div class="col-12" style="padding-top: 20px;">
            <div class="row">
              <div class="col-12">
                <q-btn class="full-width" style="background-color: #ffd1dc; color: #002855;" label="Login" @click="authentication()" />
              </div>
              <div class="col-12" style="padding-top: 10px; color: #002855;"  v-if="false">
                <div class="cursor-pointer text-h6" @click="register" style="text-decoration: underline;">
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

<script setup>
import { useAuthStore } from 'src/stores/auth'
import { useCreateUpdate } from 'src/composables/create-update'
import { ref } from 'vue'

import { useSettingStore } from 'src/stores/settings'
const { getSetting } = useSettingStore()

import { useTheme } from 'src/composables/themes'
const {
  defaultThemeColor
} = useTheme()

const {
  auth,
  router,
  message: _____message,
  _,
  url: ____url,
  $q
} = useCreateUpdate()

const login = ref({
  email: '',
  password: ''
})

let error = ref({})

const {
  setToken,
  setUser,
  setClinic,
  setClinicDetails
} = useAuthStore()

const authentication = () => {
  auth(login.value, 'login')
    .then((res) => {
      setToken(res.data.token)
      setUser(formatUser(res.data.user))
      setClinic(res.data.user)
      setClinicDetails(res.data.user)
      router.replace('/dashboard')
      _____message('success')
      $q.loading.hide()
      defaultThemeColor()
    })
    .catch((err) => {
      // console.log('err', err)
      if (err.response.status === 422) {
        error.value = err.response.data.message
        _____message('err')
      }
      $q.loading.hide()
    })
}

const register = () => {
  router.replace('/register')
}

const formatUser = (params) => {

  // var url = ____url.asset + '/drive/profile/' 
  var profile = params.profile
  params.full_name = profile.first_name + ' ' + profile.last_name
  params.format_url = {
    url: ____url.domain + '/placeholder.jpg',
    id: 0,
    file_id: 0,
    data: {}
  }
  if (!_.isEmpty(profile.media)) {
    var m = profile.media[0]
    params.format_url = {
      url: m.original_url,
      id: profile.id,
      file_id: m.id,
      data: m
    }
  }
  return params
}

const clearError = (index = '') => {
  if (index) {
    delete error.value[index]
  } else {
    error.value = {}
  }
}

</script>
