<template>
  <div>
    <div class="row" style="height: 100vh;">
      <div class="col-md-8">
        <div class="row flex flex-center">
          <div class="col-4 text-h5">
            <pre>
              settings {{ getSettings }}
            </pre>
          </div>
        </div>
      </div>
      <div class="col-md-4 text-center shadow-5 bg-red" style="height: 60vh; border-radius: 20px; padding: 10px;">
        <div class="row" style="padding: 30px; margin: 10px;">
          <div class="col-12 text-h4">
            Login Page
          </div>
          <div class="col-12" style="padding-top: 70px;">
            <q-input v-model="login.email" label="Email Address" >
              <template v-slot:prepend>
                <q-icon name="email" />
              </template>

              <template v-slot:hint>
                Field hint
              </template>
            </q-input>
          </div>
          <div class="col-12" style="padding-top: 10px;">
            <q-input type="password" v-model="login.password" label="Password" >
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
          <div class="col-12" style="padding-top: 70px;">
            <div class="row flex flex-center">
              <div class="col-12">
                <q-btn class="full-width shadow-5" style="border-radius: 20px;" size="lg" color="primary" label="Login" @click="auth()" />
              </div>
              <div class="col-12">
                <q-btn class="full-width shadow-5" style="border-radius: 20px;" size="lg" color="primary" label="GET_SETTING" @click="get_setting()" />
              </div>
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
  name: 'LoginPage',
  data () {
    return {
      login: {
        email: '',
        password: ''
      },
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
      ]
    }
  },
  created () {
    this.setting()
  },
  methods: {
    async auth () {
      User.auth(this.login)
        .then((res) => {
          console.log('auth', res.data.token)
          console.log('auth', res.data.user)
          authStore.setToken(res.data.token)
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
    }
  },
  computed: {
    getSettings () {
      return settingStore.getSetting
    }
  }
}
</script>
