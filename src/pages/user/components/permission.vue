<template>
  <div>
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
            Permissions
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
          <q-scroll-area
          :color="darkTHeme ? 'grey-4' : 'primary'"
          style="height: 70vh;"
          :thumb-style="{
            right: '4px',
            borderRadius: '0px',
            width: '10px',
            opacity: 1
          }"
          :content-style="{
          }">
            <q-item >
              <q-item-section >
                <div v-for="(p, index) in currentPermission" :key="index">
                  <div class="row">
                    <div class="col-12 text-bold" style="margin: 0x;">
                      {{ index }}
                    </div>
                  </div>

                  <div class="row">
                    <div class="col-12">
                      <q-checkbox :color="darkTheme ? 'black' : 'primary'" :dark="darkTheme" 
                        style="padding: 10px;"
                        v-model="selectAllPermission[index]"
                        label="Select All"
                        @update:model-value="managePermissions(selectAllPermission[index], p, index)"
                      />
                    </div>
                  </div>

                  <div class="row">
                    <div class="col-12"></div>
                    <div class="col-xs-5 col-md-3 col-sm-3"
                    style="margin: 10px;" v-for="(v, i) in p" :key="i">
                      <q-checkbox :color="darkTheme ? 'black' : 'primary'" :dark="darkTheme" 
                        v-model="selectPermission"
                        :val="v"
                        :label="v"
                        @update:model-value="singlePermission(v, index)"
                      />
                    </div>
                  </div>

                  <q-separator class="q-my-sm" :dark="darkTheme" />
                </div>
              </q-item-section>
            </q-item>
          </q-scroll-area>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-4 col-sm-4">
              <q-btn class="full-width text-white"
              :style="darkTheme ? darkMode.button : buttonTheme"
              :loading="loading"
              label="Update" @click="updatePermission()">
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
import Permission from 'src/helper/permission'

import _ from 'lodash'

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
      expanded: false,
      accessTypeMode: '',
      permissionToUpdate: [],
      selectPermission: [],
      selectAllPermission: {},
      currentPermission: [],
      form: {}
    }
  },
  methods: {
    show (params) {
      this.viewAccesType(params)
      this.dialog = true
    },
    singlePermission (v, index) {
      var single = _.filter(this.permissionToUpdate, function (n) {
        return n === v
      })
      if (_.isEmpty(single)) {
        this.permissionToUpdate.push(v)
      } else {
        _.each(this.permissionToUpdate, (n, i) => {
          if (n === v) {
            this.permissionToUpdate.splice(i, 1)
          }
        })
      }
      this.selectAllPermission[index] = Permission.select_header_permission_select(this.currentPermission[index], this.selectPermission)
    },
    managePermissions (v, m) {
      console.log('manage', v)
      if (!v) {
        _.remove(this.permissionToUpdate, function (remove) {
          return !_.isEmpty(_.filter(m, (filter) => {
            return remove === filter
          }))
        })
      }

      _.each(m, (p) => {
        var update = _.filter(this.permissionToUpdate, function (n) {
          return n === p
        })
        if (_.isEmpty(update)) {
          this.permissionToUpdate.push(p)
        } else {
          _.remove(this.permissionToUpdate, function (n) {
            return n === p
          })
        }
      })

      var sp = _.clone(this.selectPermission)
      if (!v) {
        _.each(m, (v) => {
          _.remove(sp, (remove) => {
            return v === remove
          })
        })
      }
      if (v) {
        _.each(m, (v) => {
          sp.push(v)
        })
      }
      this.selectPermission = sp
    },
    updatePermissionGivePermission () {
      var p = Permission.update_permission_give_permission(this.selectPermission, this.permissionToUpdate)
      console.log('permission', p)
    },
    async viewAccesType (d) {
      this.permissionToUpdate = []
      var r = d.roles[0]
      var data = await API.role({
        id: r.id,
        permissions: true
      })
      var curr = Permission.current_permission(data[0].data.permissions)
      this.currentPermission = curr
      this.selectAllPermission = Permission.header_permission_select(curr, d.permissions)
      this.selectPermission = Permission.populate_permission(d.permissions)
      this.selectAllPermissionIndex = Permission.populate_permission(d.permissions)
      this.form = d
    },
    async updatePermission () {
      this.loading = true
      var d = this.form
      var permission = Permission.update_permission_give_permission(this.selectPermission, this.permissionToUpdate)
      API.updatePermission({
        permission
      }, d.id)
        .then(() => {
          setTimeout(() => {
            this.loading = false
            Helper.successMessage('Permission Successfully Updated!')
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
