<template>
  <q-layout view="lHh Lpr lFf" class="background-theme">
    <q-header elevated class="header-theme">
      <q-toolbar>
        <q-btn flat dense round @click="toggleLeftDrawer" aria-label="Menu" icon="menu" />

        <q-toolbar-title class="text-bold">
          {{ getSettings.name }}
        </q-toolbar-title>
        <q-input v-if="false" style="min-width: 300px; margin-right: 10px;" dense class="bg-white" color="primary"
          label-color="primary" outlined v-model="searchPatient" label="Search Patient" @click="viewPatient()">
          <template v-slot:append>
            <q-icon name="search" color="primary" />
          </template>
        </q-input>
        <q-btn flat round icon="qr_code" @click="openScanner" />
        <q-btn v-if="false" flat round icon="settings" @click="openSetting" />
        <q-btn v-if="false" flat round icon="notifications" />
        <q-btn v-if="false" flat round icon="chat" @click="openChat" />
        <!-- <q-btn flat round icon="notifications" @click="toggleRightDrawer" /> -->
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above class="menu-theme">
      <q-list style="padding-top: 0px;" class="">
        <div class="row header-label-theme" style="height: 260px; padding-top: 20px;">
          <div class="col-12 text-center" style="padding-bottom: 0px;">
            <q-avatar size="180px" class="shadow-10">
              <img :src="user.format_url.url">
            </q-avatar>
          </div>
          <div @click="openProfile" class="col-12 text-center text-bold cursor-pointer"
            style="font-size: 18px; padding-top: 10px;">
            <u class="">{{ user.full_name }}</u>
          </div>
          <div class="col-12 text-center" style="font-size: 15px;">
            <!-- {{ user.formatJobTitle }} -->
          </div>
        </div>
        <q-separator dark />

        <div v-for="(link, index) in menu.filter(col => col.name !== 'Dashboard')" :key="index">
          <q-expansion-item v-if="link.item.length > 0" ref="expandTools" :icon="link.props.icon" :label="link.name"
            class="menu-button-theme" expand-icon-class="menu-active-theme" :caption="link.caption"
            active-class="menu-active-theme shadow-3" exact-active-class="menu-active-theme" expand-separator
            v-model="expandModel[link.name]">
            <div style="padding-top: 5px; padding-bottom: 5px;">
              <template v-for="(child, k) in link.item">
                <q-item v-if="child.can" :to="child.link" :key="'item-' + k" active-class="_menu-item shadow-10"
                  class="menu-menu-button-theme">
                  <q-item-section avatar>
                    <q-icon :name="child.icon" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>{{ child.name }}</q-item-label>
                    <q-item-label style="font-size:12px; font-weight:normal;" v-if="child.description">{{
                      child.description }}</q-item-label>
                  </q-item-section>
                </q-item>
              </template>
            </div>
          </q-expansion-item>
          <q-item v-else-if="!link.item.length > 0" class="menu-button-theme" v-ripple clickable :to="link.props.link"
            active-class="_menu-item shadow-3">
            <q-item-section avatar>
              <q-icon :name="link.props.icon" />
            </q-item-section>
            <q-item-section>
              <q-item-label>{{ link.name }}</q-item-label>
              <q-item-label caption v-if="link.description">{{ link.name }}</q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <q-item @click="logout" v-ripple clickable class="menu-button-theme">
          <q-item-section avatar>
            <q-icon name="exit_to_app" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Logout</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
    <div v-show="false">
      <setting ref="settings" />
      <chat-message ref="chat" />
      <school ref="school" />
      <patient-list ref="patientListRef" :isSelected="false" />
      <qr-code-scanner ref="scannerRef" />
    </div>
  </q-layout>
</template>

<script>
import DrawerMenu from 'src/helper/drawer-menu'
import { useAuthStore } from 'src/stores/auth'
import { useSchoolStore } from 'src/stores/school'
import { useSettingStore } from 'src/stores/settings'
import { ref, onMounted } from 'vue'
import { useCreateUpdate } from 'src/composables/create-update'
import Setting from 'src/components/setting/index'

import Helper from 'src/helper/index'
const settingStore = useSettingStore()
export default {
  name: 'MainPage',

  setup() {
    const leftDrawerOpen = ref(false)

    function toggleLeftDrawer() {
      leftDrawerOpen.value = !leftDrawerOpen.value
    }

    const {
      setClear,
      user,
      settings
    } = useAuthStore()

    const {
      process
    } = useCreateUpdate()

    const setting = useSettingStore()

    const searchPatient = ref('')

    onMounted(async () => {
      Helper.setInputThemeColor(settings.theme_input)
    })

    return {
      leftDrawerOpen,
      toggleLeftDrawer,
      setting,
      searchPatient,
      setClear,
      user,
      process
    }
  },
  created() {
    // Helper.setInputThemeColor(settings.theme_input)
    // this.$socket.on('message', (msg) => {
    //   console.log('socket on', msg)
    // })
  },
  data() {
    return {
      dark: false,
      expandModel: {}
    }
  },
  methods: {
    viewPatient() {
      this.$refs.patientListRef.openDialog()
    },
    logout() {
      this.$q.dialog({
        title: 'Confirmation',
        message: 'Are you sure you want to logout?',
        persistent: true,
        cancel: true
      }).onOk(() => {
        this.process({}, 'logout')
          .then(() => {
            this.$q.loading.show({
              message: 'Clearing ....!'
            })
            this.$socket.emit('disconnected', {
              id: this.getUserDetails.id,
              full_name: this.getUserDetails.full_name
            })
            setTimeout(() => {
              this.$q.loading.hide()
              this.setClear()
              this.$router.replace('/')
            }, 1000)
          })

      }).onCancel(() => {
        // console.log('Cancel')
      }).onDismiss(() => {
        // console.log('I am triggered on both OK and Cancel')
      })
    },
    isDark(params) {
      return Helper.isDarkMode(params)
    },
    openChat() {
      this.$refs.chat.openChat()
    },
    openSetting() {
      this.$refs.school.open()
    },
    openScanner() {
      this.$refs.scannerRef.open()
    }
  },
  components: {
    Setting
  },
  watch: {
  },
  computed: {
    menu() {
      return DrawerMenu.drawer_menu()
    },
    getSettings() {
      return settingStore.getSetting
    },
    getClinicDetails() {
      return useAuthStore().getClinicDetails
    },
    schoolDetails() {
      return useSchoolStore().getSchool
    },
    getUserDetails() {
      return useAuthStore().user
    }
  }
}
</script>

<style scoped>
._profile {
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  filter: blur(4px);
  height: 100%;
}

._body {
  background-color: rgba(0, 0, 0, 0.2);
  /* Black w/opacity/see-through */
  color: white;
  font-weight: bold;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 2;
  width: 100%;
  padding: 20px;
  text-align: center;
  border-radius: 10px;
}
</style>
