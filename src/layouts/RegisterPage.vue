<template>
  <div>
    <div class="row flex flex-center" style="height: 100vh;">
      <!-- <div class="col-md-8">
        <div class="row flex flex-center" style="height: 100vh;">
          <div class="col-4 text-h5">
            <pre>
            </pre>
          </div>
        </div>
      </div> -->
      <div class="col-md-7 col-sm-12 col-xs-12 text-center shadow-5" style="border-radius: 20px; margin: 10px;">
        <div class="row" style="padding: 10px;">
          <div class="col-12">
            <q-scroll-area style="height: 70vh;">
              <div class="col-row">
                <q-tab-panels v-model="tab" animated>
                  <q-tab-panel name="personal">
                    <div class="text-h4 text-bold">Personal Details</div>
                    <div class="row">
                      <div class="col-12" style="padding-top: 30px;">
                        <div class="row">
                          <div class="col-md-4 col-sm-12 col-xs-12" style="padding: 5px;">
                            <q-input outlined v-model="user.first_name" label="First Name" :class="error.first_name ? 'error-border' : ''" @update:model-value="clearError('first_name')">

                              <template v-slot:hint>
                                Field hint
                              </template>
                            </q-input>
                          </div>
                          <div class="col-md-4 col-sm-12 col-xs-12" style="padding: 5px;">
                            <q-input outlined v-model="user.middle_name" label="Middle Name" :class="error.middle_name ? 'error-border' : ''" @update:model-value="clearError('middle_name')">

                              <template v-slot:hint>
                                Field hint
                              </template>
                            </q-input>
                          </div>
                          <div class="col-md-4 col-sm-12 col-xs-12" style="padding: 5px;">
                            <q-input outlined v-model="user.last_name" label="Last Name" :class="error.last_name ? 'error-border' : ''" @update:model-value="clearError('last_name')">

                              <template v-slot:hint>
                                Field hint
                              </template>
                            </q-input>
                          </div>
                        </div>
                      </div>
                      <div class="col-12">
                        <div class="row">
                          <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 5px;">
                            <q-select outlined v-model="user.gender" :options="['Male', 'Female']" label="Gender" :class="error.gender ? 'error-border' : ''" @update:model-value="clearError('gender')" />
                          </div>
                          <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 5px;">
                            <q-input outlined v-model="user.birth_date" mask="date" label="Birth Date" :class="error.birth_date ? 'error-border' : ''" @update:model-value="clearError('birth_date')">
                              <template v-slot:append>
                                <q-icon name="event" class="cursor-pointer">
                                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                                    <q-date v-model="user.birth_date">
                                      <div class="row items-center justify-end">
                                        <q-btn v-close-popup label="Select" color="primary" @click="clearError('birth_date')"/>
                                      </div>
                                    </q-date>
                                  </q-popup-proxy>
                                </q-icon>
                              </template>
                            </q-input>
                          </div>
                        </div>
                      </div>
                      <div class="col-12" style="padding: 5px;">
                        <q-input outlined v-model="user.contact_number" label="Contact Number" :class="error.contact_number ? 'error-border' : ''" @update:model-value="clearError('contact_number')">

                          <template v-slot:hint>
                            Field hint
                          </template>
                        </q-input>
                      </div>
                      <div class="col-12" style="padding: 5px;">
                        <q-input outlined v-model="user.permanent_address" label="Permanent Address" :class="error.permanent_address ? 'error-border' : ''" @update:model-value="clearError('permanent_address')">

                          <template v-slot:hint>
                            Field hint
                          </template>
                        </q-input>
                      </div>
                      <div class="col-12" style="padding: 5px;">
                        <q-input outlined v-model="user.present_address" label="Present Address" :class="error.present_address ? 'error-border' : ''" @update:model-value="clearError('present_address')">

                          <template v-slot:hint>
                            Field hint
                          </template>
                        </q-input>
                      </div>
                      <div class="col-12" style="padding-top: 20px;">
                        <q-btn size="lg" flat color="primary" label="Credentials" icon-right="arrow_forward" @click="next('user')" />
                      </div>
                    </div>
                  </q-tab-panel>

                  <q-tab-panel name="user">
                    <div class="text-h4 text-bold">Your Credentials</div>
                    <div class="row">
                      <div class="col-12" style="padding-top: 70px;">
                        <q-input outlined v-model="user.name" label="Username" :class="error.name ? 'error-border' : ''" @update:model-value="clearError('name')">
                          <template v-slot:prepend>
                            <q-icon name="person" />
                          </template>

                          <template v-slot:hint>
                            Field hint
                          </template>
                        </q-input>
                      </div>
                      <div class="col-12" style="padding-top: 10px;">
                        <q-input outlined v-model="user.email" label="Email Address" :class="error.email ? 'error-border' : ''" @update:model-value="clearError('email')">
                          <template v-slot:prepend>
                            <q-icon name="email" />
                          </template>

                          <template v-slot:hint>
                            Field hint
                          </template>
                        </q-input>
                      </div>
                      <div class="col-12" style="padding-top: 10px;">
                        <q-input outlined :type="isPwd ? 'password' : 'text'"  v-model="user.password" label="Password" :class="error.password ? 'error-border' : ''" @update:model-value="clearError('password')">
                          <template v-slot:prepend>
                            <q-icon name="vpn_key" />
                          </template>
                          <template v-slot:append>
                            <q-icon :name="isPwd ? 'visibility_off' : 'visibility'" @click="isPwd = !isPwd" class="cursor-pointer" />
                          </template>

                          <template v-slot:hint>
                            Field hint
                          </template>
                        </q-input>
                      </div>
                      <div class="col-12" style="padding-top: 10px;">
                        <q-input outlined :type="isPwd ? 'password' : 'text'" v-model="user.password_confirmation" label="Password Confirmation" :class="error.password ? 'error-border' : ''" @update:model-value="clearError('password')">
                          <template v-slot:prepend>
                            <q-icon name="vpn_key" />
                          </template>
                          <template v-slot:append>
                            <q-icon :name="isPwd ? 'visibility_off' : 'visibility'" @click="isPwd = !isPwd" class="cursor-pointer" />
                          </template>

                          <template v-slot:hint>
                            Field hint
                          </template>
                        </q-input>
                      </div>
                      <div class="col-12" style="padding-top: 20px;">
                        <div class="row flex flex-center">
                          <div class="col-6 text-left">
                            <q-btn flat color="primary" size="lg" icon="arrow_back" @click="next('personal')" label="Personal Details" />
                          </div>
                          <div class="col-6 text-right">
                            <q-btn style="border-radius: 20px; min-width: 200px;" color="positive" size="lg" label="Register" @click="register()" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </q-tab-panel>

                  <q-tab-panel name="finish">
                    <div class="text-h6">Movies</div>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  </q-tab-panel>
                </q-tab-panels>
              </div>
            </q-scroll-area>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Helper from 'src/helper/index'
import User from 'src/services/user/index'
import Setting from 'src/services/setting/index'
import { useSettingStore } from 'src/stores/settings'
import { useAuthStore } from 'src/stores/auth'
const settingStore = useSettingStore()
const authStore = useAuthStore()
export default {
  name: 'RegisterPage',
  data () {
    return {
      user: {
        email: '',
        name: '',
        password: '',
        password_confirmation: '',
        first_name: '',
        middle_name: '',
        last_name: '',
        gender: '',
        birth_date: '',
        contact_number: '',
        permanent_address: '',
        present_address: ''
      },
      isPwd: true,
      tab: 'personal',
      error: {}
    }
  },
  created () {
    this.setting()
  },
  methods: {
    async register () {
      User.register(this.user)
        .then((res) => {
          console.log('auth', res.data.token)
          console.log('auth', res.data.user)
          authStore.setToken(res.data.token)
        })
        .catch((err) => {
          console.log('err', err.response.data.errors)
          console.log('status', err.response.status)
          if (err.response.status === 422) {
            this.error = err.response.data.errors
            Helper.errrMessage('Some field is required.')
          }
        })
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
    next (params) {
      this.tab = params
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

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
</style>
