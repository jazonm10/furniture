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
      <div class="col-md-4 text-center shadow-5" style="min-height: 50vh; border-radius: 20px; padding: 10px;">
        <div class="row" style="padding: 30px; margin: 10px;">
          <div class="col-12">
            <div class="col-row">
              <q-tab-panels v-model="tab" animated>
                <q-tab-panel name="personal">
                  <div class="text-h4 text-bold">Personal Details</div>
                  <div class="row">
                    <div class="col-12" style="padding-top: 70px;">
                      <q-input outlined v-model="user.first_name" label="First Name" :class="error.first_name ? 'error-border' : ''" @update:model-value="clearError('first_name')">

                        <template v-slot:hint>
                          Field hint
                        </template>
                      </q-input>
                    </div>
                    <div class="col-12" style="padding-top: 10px;">
                      <q-input outlined v-model="user.middle_name" label="Middle Name" :class="error.middle_name ? 'error-border' : ''" @update:model-value="clearError('middle_name')">

                        <template v-slot:hint>
                          Field hint
                        </template>
                      </q-input>
                    </div>
                    <div class="col-12" style="padding-top: 10px;">
                      <q-input outlined v-model="user.last_name" label="Last Name" :class="error.last_name ? 'error-border' : ''" @update:model-value="clearError('last_name')">

                        <template v-slot:hint>
                          Field hint
                        </template>
                      </q-input>
                    </div>
                    <div class="col-12" style="padding-top: 10px;">
                      <q-select outlined v-model="user.gender" :options="['Male', 'Female']" label="Gender" :class="error.gender ? 'error-border' : ''" @update:model-value="clearError('gender')" />
                    </div>
                    <div class="col-12" style="padding-top: 70px;">
                      <div class="row flex flex-center">
                        <div class="col-12 text-right">
                          <q-btn size="lg" flat color="primary" label="Next Step" icon-right="arrow_forward" @click="next('user')" />
                        </div>
                      </div>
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
                      <q-input outlined :type="isPwd ? 'password' : 'text'" v-model="user.confirmation_password" label="Password Confirmation" :class="error.password ? 'error-border' : ''" @update:model-value="clearError('password')">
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
                    <div class="col-12" style="padding-top: 70px;">
                      <div class="row flex flex-center">
                        <div class="col-6 text-left">
                          <q-btn flat color="primary" size="lg" icon="arrow_back" @click="next('personal')" label="BACK" />
                        </div>
                        <div class="col-6 text-right">
                          <q-btn flat color="positive" size="lg" label="Register" @click="register()" />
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
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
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
        confirmation_password: '',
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
      columns: [
        {
          name: 'name',
          required: true,
          label: 'Dessert (100g serving)',
          align: 'left',
          field: row => row.name,
          format: val => `${val}`,
          sortable: true
        },
        { name: 'calories', align: 'center', label: 'Calories', field: 'calories', sortable: true },
        { name: 'fat', label: 'Fat (g)', field: 'fat', sortable: true },
        { name: 'carbs', label: 'Carbs (g)', field: 'carbs' },
        { name: 'protein', label: 'Protein (g)', field: 'protein' },
        { name: 'sodium', label: 'Sodium (mg)', field: 'sodium' },
        { name: 'calcium', label: 'Calcium (%)', field: 'calcium', sortable: true, sort: (a, b) => parseInt(a, 10) - parseInt(b, 10) },
        { name: 'iron', label: 'Iron (%)', field: 'iron', sortable: true, sort: (a, b) => parseInt(a, 10) - parseInt(b, 10) }
      ],
      data: [
        {
          name: 'Frozen Yogurt',
          calories: 159,
          fat: 6.0,
          carbs: 24,
          protein: 4.0,
          sodium: 87,
          calcium: '14%',
          iron: '1%'
        }
      ],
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
