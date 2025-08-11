<template>
  <div>
    <server-table
      :title="'User'"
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
      <q-card style="margin: 0px; border-radius: 0px; min-width: 70vw;"
      :dark="dark"
      >
        <q-toolbar class="component-header-theme">
          <q-toolbar-title class="text-bold text-h5">
            User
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
        <q-separator :dark="dark"/>
        <q-card-section>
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
                  <q-btn-group class="button-theme">
                    <q-btn label="Camera" icon="camera"
                    :style="dark ? darkMode.button : buttonTheme"
                    @click="open_camera({ type: 'ticket' })"/>
                    <q-btn label="Attach File" icon="attach_file"
                    :style="dark ? darkMode.button : buttonTheme"
                    @click="file_picker"/>
                  </q-btn-group>
                </div>
              </div>
            </div>
            <div class="col-md-8 col-sm-12 col-xs-12">
              <div class="col-12" style="padding: 3px;">
                <q-input :readonly="!editProfile" outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.email" label="Email" :class="error.email ? 'error-border' : ''" @update:model-value="clearError('email')" />
              </div>
              <div class="col-12" style="padding: 3px;">
                <q-input :readonly="!editProfile" outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.name" label="Username" :class="error.name ? 'error-border' : ''" @update:model-value="clearError('name')" />
              </div>
              <div class="col-12">
                <div class="row">
                  <div class="col-md-4 col-sm-12 col-xs-12" style="padding: 3px;">
                    <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.first_name" label="First Name" :class="error.first_name ? 'error-border' : ''" @update:model-value="clearError('first_name')" />
                  </div>
                  <div class="col-md-4 col-sm-12 col-xs-12" style="padding: 3px;">
                    <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.middle_name" label="Middle Name" :class="error.middle_name ? 'error-border' : ''" @update:model-value="clearError('middle_name')" />
                  </div>
                  <div class="col-md-4 col-sm-12 col-xs-12" style="padding: 3px;">
                    <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.last_name" label="Last Name" :class="error.last_name ? 'error-border' : ''" @update:model-value="clearError('last_name')"/>
                  </div>
                </div>
              </div>
              <div class="col-12">
                <div class="row">
                  <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;">
                    <q-select outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.gender" :options="['Male', 'Female']" label="Gender" :class="error.gender ? 'error-border' : ''" @update:model-value="clearError('gender')" />
                  </div>
                  <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;">
                    <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.birth_date" mask="date" label="Birth Date" :class="error.birth_date ? 'error-border' : ''" @update:model-value="clearError('birth_date')">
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
                <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.job_title" label="Job Title" :class="error.job_title ? 'error-border' : ''" @update:model-value="clearError('job_title')" />
              </div>
              <div class="col-12" style="padding: 3px;">
                <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.contact_number" label="Contact Number" :class="error.contact_number ? 'error-border' : ''" @update:model-value="clearError('contact_number')" />
              </div>
              <div class="col-12" style="padding: 3px;">
                <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.permanent_address" label="Permanent Address" :class="error.permanent_address ? 'error-border' : ''" @update:model-value="clearError('permanent_address')" />
              </div>
              <div class="col-12" style="padding: 3px;">
                <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.present_address" label="Present Address" :class="error.present_address ? 'error-border' : ''" @update:model-value="clearError('present_address')" />
              </div>
              <div class="col-12" style="padding: 3px;">
                <q-select v-model="accessType"
                outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark"
                :options="accessTypeList"
                @update:model-value="selectAccessType(accessType)"
                label="User Type"  :readonly="!editProfile" />
              </div>
              
              <div class="col-12" style="padding: 3px;">
                <q-select v-model="warehouse"
                outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark"
                :options="wareHouseList"
                @update:model-value="selectWarehouse(warehouse)"
                label="Warehouse" />
              </div>
              
              <div class="col-12" style="padding: 3px;">
                <q-select v-model="showRoom"
                outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark"
                :options="showRoomList"
                @update:model-value="selectShowRoom(showRoom)"
                label="Show Room" />
              </div>
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-9 col-sm-12">
            </div>
            <div class="col-xs-12 col-md-3 col-sm-4">
              <q-btn class="full-width button-theme"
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
      <PermissionComponent ref="permissions" />
      <PasswordComponent ref="password" />
      <WebCam ref="webcam" @capture="capture" />
    </div>
  </div>
</template>

<script>
import API from 'src/pages/user/data'
import Helper from 'src/helper/index'

import PermissionComponent from 'src/pages/user/components/permission'
import PasswordComponent from 'src/pages/user/components/password'
import WebCam from 'src/components/web-cam/index'

import { useAuthStore } from 'src/stores/auth'
const authStore = useAuthStore()

import { useTheme } from 'src/composables/themes'
import { _ } from 'core-js'

export default {
  name: 'userPage',
  setup () {
    const {
      dark
    } = useTheme()
    return {
      dark
    }
  },
  created () {
    this.getWarehouse()
    this.getAcessType()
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
        warehouse_id: '',
        show_room_id: '',
        user_type: 'secretary',
        user_type_label: 'Secretary',
        email: '',
        name: '',
        first_name: '',
        middle_name: '',
        last_name: '',
        gender: '',
        birth_date: '',
        contact_number: '',
        job_title: '',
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
      file: null,
      pictureType: '',
      url: '',
      accessType: {
        value: 'secretary',
        label: 'secretary'
      },
      accessTypeList: [],
      warehouse: '',
      wareHouseList: [],
      showRoom: '',
      showRoomList: [],
      editProfile: true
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
    async paginate (params) {
      this.loading = true
      var page = params.pagination
      var data = await API.get(page.page, page.rowsPerPage, params.filter)
      this.pagination = {
        page: data.pagination.current_page,
        rowsPerPage: data.pagination.per_page,
        rowsNumber: data.pagination.total,
        descending: false,
        sortBy: null
      }
      this.filter = params.filter
      this.data.rows = data.data
      this.loading = false
    },
    action (a) {
      console.log('branch action', a)
      this.mode = a.action
      this.editProfile = true
      if (a.action === 'create') {
        this.clear()
        this.dialog = true
      } else if (a.action === 'edit') {
        this.clear()
        this.editProfile = false
        this.view(a.data)
      } else if (a.action === 'manage_permission') {
        this.$refs.permissions.show(a.data)
      } else if (a.action === 'manage_password') {
        this.$refs.password.show(a.data)
      }
    },
    view (params) {
      var profile = params.profile
      this.form.email = params.email
      this.form.name = params.name
      this.form.warehouse_id = params.warehouse_id
      this.form.show_room_id = params.show_room_id
      if (profile) {
        this.form.first_name = profile.first_name
        this.form.middle_name = profile.middle_name
        this.form.last_name = profile.last_name
        this.form.gender = profile.gender
        this.form.birth_date = profile.birth_date
        this.form.job_title = profile.job_title
        this.form.contact_number = profile.contact_number
        this.form.permanent_address = profile.permanent_address
        this.form.present_address = profile.present_address
      }
      if (!_.isEmpty(params.roles)) {
        this.viewRole(params.roles[0])
      }
      if (!_.isEmpty(params.warehouse)) {
        this.warehouse = {
          value: params.warehouse.id,
          label: params.warehouse.name
        }
      }
      if (!_.isEmpty(params.show_room)) {
        this.showRoom = {
          value: params.show_room.id,
          label: params.show_room.name
        }
      }
      this.form.id = params.id
      this.url = params.format_url.url
      this.dialog = true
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
    viewRole (r) {
      this.accessType = {
        value: r.id,
        label: r.name
      }
    },
    async getAcessType () {
      this.accessTypeList = await API.role()
    },
    selectAccessType (d) {
      console.log('select access type', d)
      this.form.user_type = d.value
      this.form.user_type_label = d.label
    },
    async getWarehouse () {
      this.showRoomList = []
      this.wareHouseList = []
      this.wareHouseList = await API.getWarehouse()
    },
    async selectWarehouse (d) {
      this.form.warehouse_id = d.value
      this.showRoomList = []
      this.showRoom = ''
      this.showRoomList = d.show_rooms.map((a) => ({ value: a.id, label: a.name }))
    },
    async selectShowRoom (d) {
      this.form.show_room_id = d.value
    },
    async save () {
      this.loading = true
      var d = this.form
      d.name = d.first_name.toLowerCase() + '_' + d.last_name.toLowerCase()
      d.file = this.file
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
            Helper.successMessage('Successfully added!')
          }, 2000)
        })
        .catch((err) => {
          console.log('err', err.response.data.errors)
          console.log('status', err.response.status)
          if (err.response.status === 422) {
            this.error = err.response.data.errors
            this.loading = false
            Helper.errMessage(err.response.data.message)
          }
        })
    },
    async update () {
      console.log('----> update')
      this.loading = true
      var d = this.form
      d.file = this.file
      API.update(d, d.id)
        .then((r) => {
          setTimeout(() => {
            this.refresh(r)
            this.loading = false
            Helper.successMessage('Successfully updated!')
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
    clear () {
      this.form = {
        warehouse_id: '',
        show_room_id: '',
        user_type: 'secretary',
        user_type_label: 'secretary',
        email: '',
        name: '',
        first_name: '',
        middle_name: '',
        last_name: '',
        gender: 'Female',
        birth_date: '1990/01/22',
        job_title: '',
        contact_number: '',
        permanent_address: 'Cebu City',
        present_address: 'Cebu City'
      }
      this.accessType = {
        value: 'secretary',
        label: 'secretary'
      }
      this.showRoom = ''
      this.warehouse = ''
      this.url = ''
      this.error = {}
      this.file = null
      this.pictureType = ''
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
  },
  components: {
    PermissionComponent, PasswordComponent, WebCam
  },
  computed: {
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
