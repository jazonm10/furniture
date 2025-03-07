<template>
  <q-layout view="lHh Lpr lFf" class="bg-grey-9 text-white">
    <q-header elevated :style="getIsDark ? '' : 'background: rgb(0, 40, 85);'" :class="getIsDark ? 'bg-grey-6' : 'text-white'">
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          @click="toggleLeftDrawer"
          aria-label="Menu"
          icon="menu"
        />

        <q-toolbar-title>
          {{ getSettings.name }}
        </q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      :style="getIsDark ? '' : 'background: rgb(0, 40, 85);'"
      :class="getIsDark ? 'bg-grey-8' : 'text-white'"
    >
      <q-list :dark="getIsDark" class="text-white">
        <q-item-label class="text-white" header>Essential Links</q-item-label>
        <q-item class="text-white" clickable target="_blank" rel="noopener" href="https://quasar.dev">
          <q-item-section class="text-white" avatar>
            <q-icon name="school" />
          </q-item-section>
          <q-item-section class="text-white">
            <q-item-label class="text-white">Docs</q-item-label>
            <q-item-label>https://quasar.dev</q-item-label>
          </q-item-section>
        </q-item>
        <q-item clickable target="_blank" rel="noopener" href="https://github.quasar.dev">
          <q-item-section avatar>
            <q-icon name="code" />
          </q-item-section>
          <q-item-section>
            <q-item-label>GitHub</q-item-label>
            <q-item-label caption>github.com/quasarframework</q-item-label>
          </q-item-section>
        </q-item>
        <q-item clickable target="_blank" rel="noopener" href="http://chat.quasar.dev">
          <q-item-section avatar>
            <q-icon name="chat" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Discord Chat Channel</q-item-label>
            <q-item-label caption>https://chat.quasar.dev</q-item-label>
          </q-item-section>
        </q-item>
        <q-item clickable target="_blank" rel="noopener" href="https://forum.quasar.dev">
          <q-item-section avatar>
            <q-icon name="record_voice_over" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Forum</q-item-label>
            <q-item-label caption>https://forum.quasar.dev</q-item-label>
          </q-item-section>
        </q-item>
        <q-item clickable target="_blank" rel="noopener" href="https://twitter.quasar.dev">
          <q-item-section avatar>
            <q-icon name="rss_feed" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Twitter</q-item-label>
            <q-item-label caption>@quasarframework</q-item-label>
          </q-item-section>
        </q-item>
        <q-item clickable target="_blank" rel="noopener" href="https://facebook.quasar.dev">
          <q-item-section avatar>
            <q-icon name="public" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Facebook</q-item-label>
            <q-item-label caption>@QuasarFramework</q-item-label>
          </q-item-section>
        </q-item>
        <q-item clickable target="_blank" rel="noopener" href="https://facebook.quasar.dev">
          <q-item-section avatar>
            <q-icon name="public" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Dark Mode</q-item-label>
            <q-item-label>
              <q-toggle
                v-model="dark"
                :label="dark ? 'Enable': 'Disable'"
              />
            </q-item-label>
          </q-item-section>
        </q-item>
        <q-item clickable @click="logout()">
          <q-item-section avatar>
            <q-icon name="public" />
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
  </q-layout>
</template>

<script>
import { useAuthStore } from 'src/stores/auth'
import { useSettingStore } from 'src/stores/settings'
import { ref } from 'vue'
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
  data () {
    return {
      dark: false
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
        authStore.setClear()
        setTimeout(() => {
          this.$q.loading.hide()
          setTimeout(() => {
            this.$router.replace('/')
          }, 1000)
        }, 1000)
      }).onCancel(() => {
        // console.log('Cancel')
      }).onDismiss(() => {
        // console.log('I am triggered on both OK and Cancel')
      })
    }
  },
  watch: {
    dark (params) {
      authStore.setIsDark(params)
    }
  },
  computed: {
    getSettings () {
      return settingStore.getSetting
    },
    getIsDark () {
      return authStore.getIsDark
    }
  }
}
</script>
