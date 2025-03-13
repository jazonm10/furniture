<template>
  <q-layout view="lHh Lpr lFf" :style="darkTheme? 'background: #242526;' : backgroundTheme">
    <q-header elevated :style="darkTheme ? 'border-bottom: solid grey 1px; background: #242526;' : 'background: rgb(255, 255, 255);'" :class="darkTheme ? 'text-white' : 'text-white'">
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          @click="toggleLeftDrawer"
          aria-label="Menu"
          icon="menu"
          :style="darkTheme ? '' : 'color: rgb(0, 40, 85);'"
        />

        <q-toolbar-title :style="darkTheme ? 'color: white;' : 'color: rgb(0, 40, 85);'">
          {{ getSettings.name }}
        </q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      :style="darkTheme ? 'border-right: solid grey 1px; background: #242526;' : menuTheme"
      :class="darkTheme ? '' : 'text-white'"
    >
    <q-list
      :class="darkTheme ? 'text-grey-4' : 'text-grey-8'"
      style="padding-top: 0px;"
      class="">
        <div
          v-for="(link, index) in menu.filter(col => col.name !== 'Dashboard')" :key="index"
        >
          <q-expansion-item v-if="link.item.length > 0"
            ref="expandTools"
            :icon="link.props.icon"
            :label="link.name"
            :class="isDark(darkTheme).darkModeMenuButtonClass + ( expandModel[link.name] ? ' shadow-10' : '')"
            :style="isDark(darkTheme).darkModeMenuButtonStyle + ( expandModel[link.name] ? ' border-radius: 10px;' + (darkTheme ? ' border: 2px black solid' : ' border: 2px white solid') : '')"
            :expand-icon-class="'text-white '"
            :caption="link.caption"
            :active-class="darkTheme ? 'my-menu-link' : 'text-white bg-white shadow-10'"
            :exact-active-class="'text-primary bg-primary'"
            expand-separator
            v-model="expandModel[link.name]"
            >
            <div style="padding-top: 5px; padding-bottom: 5px;">
              <template v-for="(child, k) in link.item">
                <q-item v-if="child.can" :to="child.link" :key="'item-' + k"
                :active-class="darkTheme ? 'my-menu-link' : 'text-green bg-white _menu-item shadow-10'"
                style="border-radius: 5px;" class="text-white">
                  <q-item-section avatar>
                    <q-icon :name="child.icon" />
                  </q-item-section>
                  <q-item-section class="text-thin">
                    <q-item-label>{{ child.name }}</q-item-label>
                    <q-item-label style="font-size:12px; font-weight:normal;" v-if="child.description">{{ child.description }}</q-item-label>
                  </q-item-section>
                </q-item>
              </template>
            </div>
          </q-expansion-item>
          <q-item v-else-if="!link.item.length > 0"
            :class="isDark(darkTheme).darkModeMenuButtonClass + ( expandModel[link.name] ? ' shadow-10' : '')"
            :style="isDark(darkTheme).darkModeMenuButtonStyle + ( expandModel[link.name] ? ' border-radius: 10px;' + (darkTheme ? ' border: 2px black solid' : ' border: 2px white solid') : '')"
            v-ripple
            clickable
            :to="link.props.link"
            :active-class="darkTheme ? 'my-menu-link' : 'text-white bg-white shadow-5 _menu-item'">
            <q-item-section avatar>
              <q-icon :name="link.props.icon" />
            </q-item-section>
            <q-item-section>
              <q-item-label>{{ link.name }}</q-item-label>
              <q-item-label caption v-if="link.description">{{ link.name }}</q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <q-item class="text-bold" @click="logout"
          v-ripple
          clickable
          :class="isDark(darkTheme).darkModeMenuButtonClass"
          :style="isDark(darkTheme).darkModeMenuButtonStyle">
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
      <Setting ref="settings" />
    </div>
  </q-layout>
</template>

<script>
import DrawerMenu from 'src/helper/drawer-menu'
import { useAuthStore } from 'src/stores/auth'
import { useSettingStore } from 'src/stores/settings'
import { ref } from 'vue'
import Setting from 'src/components/setting/index'

import Helper from 'src/helper/index'
const settingStore = useSettingStore()
const authStore = useAuthStore()
export default {
  name: 'MainPage',

  setup () {
    const leftDrawerOpen = ref(false)

    function toggleLeftDrawer () {
      leftDrawerOpen.value = !leftDrawerOpen.value
    }

    const setting = useSettingStore()

    return {
      leftDrawerOpen,
      toggleLeftDrawer,
      setting
    }
  },
  created () {
    Helper.setInputThemeColor(this.inputTheme)
    this.$socket.on('message', (msg) => {
      console.log('socket on', msg)
    })
  },
  data () {
    return {
      dark: false,
      expandModel: {}
    }
  },
  methods: {
    logout () {
      this.$q.dialog({
        title: 'Confirmation',
        message: 'Are you sure you want to logout?',
        persistent: true,
        cancel: true
      }).onOk(() => {
        this.$q.loading.show({
          message: 'Clearing ....!'
        })
        setTimeout(() => {
          this.$q.loading.hide()
          authStore.setClear()
          this.$router.replace('/')
        }, 1000)
      }).onCancel(() => {
        // console.log('Cancel')
      }).onDismiss(() => {
        // console.log('I am triggered on both OK and Cancel')
      })
    },
    isDark (params) {
      return Helper.isDarkMode(params)
    }
  },
  components: {
    Setting
  },
  watch: {
    dark (params) {
      authStore.setIsDark(params)
    },
    inputTheme (params) {
      Helper.setInputThemeColor(params)
    }
  },
  computed: {
    menu () {
      return DrawerMenu.drawer_menu()
    },
    getSettings () {
      return settingStore.getSetting
    },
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
    inputTheme () {
      return authStore.settings.theme_input
    },
    backgroundTheme () {
      return authStore.settings.theme_background
    }
  },
  mounted () {
    const self = this
    window.addEventListener('keydown', function (ev) {
      if (ev.ctrlKey === true && ev.keyCode === 66) {
        self.$refs.settings.show() // ctrl + b
      }
    })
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
  background-color: rgba(0,0,0, 0.2); /* Black w/opacity/see-through */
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
._menu-item {
  margin: 10px;
  font-size: 18px;
  color: #002855 !important;
}
</style>

<style lang="sass">
.my-menu-link
  color: white
  background: rgba(0, 0, 0, 0.3)

.GNL
  &__toolbar
    height: 64px
  &__toolbar-input
    width: 55%
  &__drawer-item
    line-height: 24px
    border-radius: 0 24px 24px 0
    margin-right: 12px
    .q-item__section--avatar
      .q-icon
        color: #5f6368
    .q-item__label
      color: #3c4043
      letter-spacing: .01785714em
      font-size: .875rem
      font-weight: 500
      line-height: 1.25rem
  &__drawer-footer-link
    color: inherit
    text-decoration: none
    font-weight: 500
    font-size: .75rem
    &:hover
      color: #000
</style>
