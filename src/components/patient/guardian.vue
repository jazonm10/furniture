<template>
  <div>
    <div class="row">
      <div class="col-12" style="margin-bottom: 10px;">
        <q-btn class="text-white"
        :style="darkTheme ? darkMode.button : buttonTheme"
        label="Guadian" icon="add" @click="createNew()" />
      </div>
      <div class="col-12">
        <q-markup-table>
          <thead>
            <tr>
              <th class="text-left">Name</th>
              <th class="text-right">Gender</th>
              <th class="text-right">Relation</th>
              <th class="text-right">Place of Birth</th>
              <th class="text-right">Date of Birth</th>
              <th class="text-right">Contact</th>
              <th class="text-right">Address</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(value, index) in guardians" :key="index">
              <td class="text-left">{{ value.first_name + ' ' + value.last_name }}</td>
              <td class="text-right">{{ value.gender }}</td>
              <td class="text-right">{{ value.relation }}</td>
              <td class="text-right">{{ value.place_of_birth }}</td>
              <td class="text-right">{{ value.date_of_birth }}</td>
              <td class="text-right">{{ value.contact_number }}</td>
              <td class="text-right">{{ value.address }}</td>
            </tr>
          </tbody>
        </q-markup-table>
      </div>
    </div>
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
            Patient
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
            <div class="col-12">
              <div class="row">
                <div class="col-md-4 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-input outlined :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme" v-model="form.first_name" label="First Name" :class="error.first_name ? 'error-border' : ''" @update:model-value="clearError('first_name')" />
                </div>
                <div class="col-md-4 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-input outlined :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme" v-model="form.middle_name" label="Middle Name" :class="error.middle_name ? 'error-border' : ''" @update:model-value="clearError('middle_name')" />
                </div>
                <div class="col-md-4 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-input outlined :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme" v-model="form.last_name" label="Last Name" :class="error.last_name ? 'error-border' : ''" @update:model-value="clearError('last_name')"/>
                </div>
              </div>
            </div>
            <div class="col-12">
              <div class="row">
                <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-select outlined :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme" v-model="form.gender" :options="['Male', 'Female']" label="Gender" :class="error.gender ? 'error-border' : ''" @update:model-value="clearError('gender')" />
                </div>
                <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-input outlined :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme" v-model="form.birth_date" mask="date" label="Date of Birth" :class="error.birth_date ? 'error-border' : ''" @update:model-value="clearError('birth_date')">
                    <template v-slot:append>
                      <q-icon name="event" class="cursor-pointer">
                        <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                          <q-date v-model="form.birth_date">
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
            <div class="col-12" style="padding: 3px;">
              <q-input outlined :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme" v-model="form.place_of_birth" label="Place of Birth" :class="error.place_of_birth ? 'error-border' : ''" @update:model-value="clearError('place_of_birth')" />
            </div>
            <div class="col-12" style="padding: 3px;">
              <q-input outlined :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme" v-model="form.contact_number" label="Contact Number" :class="error.contact_number ? 'error-border' : ''" @update:model-value="clearError('contact_number')" />
            </div>
            <div class="col-12" style="padding: 3px;">
              <q-input outlined :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme" v-model="form.address" label="Address" :class="error.address ? 'error-border' : ''" @update:model-value="clearError('address')" />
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
              label="Add" @click="addGuardian()" />
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
import Helper from 'src/helper/index'

import { useAuthStore } from 'src/stores/auth'
const authStore = useAuthStore()
export default {
  name: 'patientPage',
  created () {
  },
  data () {
    return {
      dialog: false,
      maximizedToggle: false,
      guardians: [],
      error: {},
      form: {
        nickname: '',
        first_name: '',
        middle_name: '',
        last_name: '',
        gender: '',
        place_of_birth: '',
        date_of_birth: '',
        contact_number: '',
        address: ''
      }
    }
  },
  methods: {
    addGuardian () {
      if (!this.checkFields()) {
        this.guardians.push(this.form)
        this.dialog = false
      } else {
        Helper.errMessage('Some field is required.')
      }
    },
    createNew () {
      this.clear()
      this.dialog = true
    },
    clear () {
      this.form = {
        nickname: '',
        first_name: '',
        middle_name: '',
        last_name: '',
        gender: '',
        place_of_birth: '',
        date_of_birth: '',
        contact_number: '',
        address: ''
      }
    },
    clearError (index = '') {
      if (index) {
        delete this.error[index]
      } else {
        this.error = {}
      }
    },
    checkFields () {
      var required = ['first_name', 'last_name', 'gender', 'contact_number']
      var err = Helper.checkFields(this.form, required)
      console.log('err', err)
      this.error = err.err
      return err.is_err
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
