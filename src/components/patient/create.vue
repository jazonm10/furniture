<template>
  <div>
    <q-dialog
      v-model="dialog"
      persistent
      :maximized="maximizedToggle"
      transition-show="slide-up"
      transition-hide="slide-down"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 70vw;"
      :dark="darkTheme"
      >
        <q-toolbar :style="darkTheme ? '' : headerTheme" :class="darkTheme ? 'text-grey-4' : 'text-white'" class="text-white">
          <q-toolbar-title class="text-bold text-h5">
            Patient Data Sheet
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
        
          <q-stepper
            v-model="step"
            ref="stepper"
            color="primary"
            animated
          >
            <q-step
              :name="1"
              title="Patient Details"
              icon="person"
              :done="step > 1"
            >
              <div class="row">
                <div class="col-md-4 col-sm-12 col-xs-12">
                  <div class="row">
                    <div class="col-12 flex flex-center">
                      <div class="profile cursor-pointer shadow-7" style="border-radius: 50%;" @click="file_picker" :style="url !== '' ? 'background-image: url(' + url + '); ' : 'background-color: grey;'">
                      <input
                        accept="image/*"
                        @change="pickFile"
                        class="file-picker"
                        type="file"
                        ref="myFiles"/>
                      </div>
                    </div>
                    <div class="col-12 flex flex-center" style="padding-top: 25px; padding-bottom: 25px;">
                      <q-btn-group class="text-white">
                        <q-btn label="Camera" icon="camera"
                        :style="darkTheme ? darkMode.button : buttonTheme"
                        @click="open_camera({ type: 'ticket' })"/>
                        <q-btn label="Attach File" icon="attach_file"
                        :style="darkTheme ? darkMode.button : buttonTheme"
                        @click="file_picker"/>
                      </q-btn-group>
                    </div>
                  </div>
                </div>
                <div class="col-md-8 col-sm-12 col-xs-12">
                  <div class="col-12" style="padding: 3px;">
                    <q-input outlined :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme" v-model="form.nickname" label="Nickname" :class="error.nickname ? 'error-border' : ''" @update:model-value="clearError('nickname')" />
                  </div>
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
                        <q-input outlined :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme" v-model="form.date_of_birth" mask="date" label="Date of Birth" :class="error.date_of_birth ? 'error-border' : ''" @update:model-value="clearError('date_of_birth')">
                          <template v-slot:append>
                            <q-icon name="event" class="cursor-pointer">
                              <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                                <q-date v-model="form.date_of_birth">
                                  <div class="row items-center justify-end">
                                    <q-btn v-close-popup label="Select" color="primary" @click="clearError('date_of_birth')"/>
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
              </div>
            </q-step>

            <q-step
              :name="2"
              title="Guardian"
              icon="person"
              :done="step > 2"
            >
              <Guardian ref="guardian" />
            </q-step>

            <q-step
              :name="3"
              title="Ad template"
              icon="assignment"
              disable
            >
              This step won't show up because it is disabled.
            </q-step>

            <q-step
              :name="4"
              title="Create an ad"
              icon="add_comment"
            >
              Try out different ad text to see what brings in the most customers, and learn how to
              enhance your ads using features like ad extensions. If you run into any problems with
              your ads, find out how to tell if they're running and how to resolve approval issues.
            </q-step>

            <template v-slot:navigation>
              <q-stepper-navigation>
                <div class="row text-right">
                  <div class="col-12">
                    <q-btn @click="nextStep()" color="primary" :label="step === 4 ? 'Finish' : 'Continue'" />
                    <q-btn v-if="step > 1" flat color="primary" @click="$refs.stepper.previous()" label="Back" class="q-ml-sm" />
                  </div>
                </div>
              </q-stepper-navigation>
            </template>
          </q-stepper>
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
    <div v-show="false">
      <WebCam ref="webcam" @capture="capture" />
    </div>
  </div>
</template>

<script>
import API from 'src/components/patient/data'
import Helper from 'src/helper/index'

import Guardian from 'src/components/patient/guardian.vue'

import WebCam from 'src/components/web-cam/index'

import { useAuthStore } from 'src/stores/auth'
const authStore = useAuthStore()
export default {
  name: 'patientPage',
  created () {
  },
  data () {
    return {
      step: 1,
      dialog: false,
      maximizedToggle: false,
      data: {
        rows: [],
        columns: API.columns
      },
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
      url: ''
    }
  },
  methods: {
    open () {
      this.clear()
      this.dialog = true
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
    open_camera (props) {
      this.$refs.webcam.startCamera(props)
    },
    capture (props) {
      console.log(props)
      var convertFile = Helper.dataURLtoFile(props, 'captured-image.png')
      var u = URL.createObjectURL(convertFile)
      console.log(u)
      this.url = u
      this.file = convertFile
      console.log(convertFile)
      this.pictureType = 'camera'
    },
    pickFile (event) {
      const s = event.target.files[0].size
      const mb = 1000000 // 1 MB = 1,000,000 Bytes
      const sizeAllowed = mb * 10
      if (s > sizeAllowed) {
        this.$q.notify({
          type: 'negative',
          message: '10MB Max File Upload'
        })
      } else {
        var u = URL.createObjectURL(event.target.files[0])
        console.log('url', u)
        this.url = u
        this.file = event.target.files[0]
        this.pictureType = 'file'
      }
    },
    file_picker () {
      this.$refs.myFiles.click()
    },
    nextStep () {
      if (this.step === 1) {
        if (!this.checkFields()) {
          this.$refs.stepper.next()
        } else {
          Helper.errMessage('Some field is required.')
        }
      } else {
        this.$refs.stepper.next()
      }
    },
    checkFields () {
      var required = ['first_name', 'last_name', 'gender', 'date_of_birth']
      var err = Helper.checkFields(this.form, required)
      console.log('err', err)
      this.error = err.err
      return err.is_err
    }
  },
  components: {
    Guardian, WebCam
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

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
@media screen and (max-width: 600px) {
  /* For tablets: */
  .profile {
    height: 220px; width: 220px;
    margin: 0px;
  }

  .pick-button {
    display: none;
  }
}
@media screen and (max-width: 500px) {
  /* For tablets: */
  .profile {
    height: 220px; width: 220px;
    margin: 0px;
  }

  .pick-button {
    display: none;
  }
}
.profile {
  height: 300px; width: 300px;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.pick-button {
  padding: 10px 15px 0px 0px;
}

.file-picker {
  visibility:hidden;
  width:0;
  height:0;
}
</style>
