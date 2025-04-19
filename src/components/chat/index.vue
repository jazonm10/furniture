<template>
  <div class="q-pa-xs">
    <q-dialog
      v-model="dialog"
      persistent
      transition-show="slide-left"
      transition-hide="slide-right"
      position="right"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 500px;"
      :dark="dark"
      >
        <q-toolbar class="header-theme">
          <q-toolbar-title class="text-bold text-h5">
            Contacts
          </q-toolbar-title>
          <q-btn dense flat icon="arrow_forward" v-close-popup>
            <q-tooltip content-class="bg-white text-primary">Hide</q-tooltip>
          </q-btn>
        </q-toolbar>
        <q-separator :dark="dark"/>
          <div v-if="modeType === 'list'">
            <div class="q-pa-sm">
              <q-toolbar class="bg-primary text-white rounded-borders">
                <q-btn @click="selectMode('list', [])" round dense flat icon="home" class="q-mr-xs" />
                <q-input style="padding-left: 10px;" dark class="full-width" dense standout label="Seach Contact" v-model="filter" @update:model-value="debounceSearch">
                  <template v-slot:append>
                    <q-icon name="search" color="white" />
                  </template>
                </q-input>
              </q-toolbar>
            </div>
            <q-scroll-area style="height: 50vh;">
              <q-list >
                <q-item v-for="contact in contacts" :key="contact.id" class="q-my-sm" clickable v-ripple @click="selectMode('select', contact)">
                  <q-item-section avatar>
                    <q-avatar color="primary" text-color="white">
                      <img src="https://cdn.quasar.dev/img/avatar2.jpg">
                    </q-avatar>
                  </q-item-section>

                  <q-item-section>
                    <q-item-label>{{ contact.full_name }}</q-item-label>
                    <q-item-label caption lines="2">
                      <span class="text-weight-bold">Janet</span>
                      -- I'll be in your neighborhood doing errands this
                      weekend. Do you want to grab brunch?
                    </q-item-label>
                  </q-item-section>

                  <q-item-section side top>
                    
                    <q-item-label>1 min ago</q-item-label>
                    <q-item-label style="padding-top: 5px;">
                      <span class="text-weight-bold" >
                        <q-icon size="xs" name="brightness_1" color="green" />
                      </span>
                    </q-item-label>
                    
                  </q-item-section>

                  <!-- <q-item-section side>
                    <q-icon name="brightness_1" color="green" />
                  </q-item-section> -->
                </q-item>
              </q-list>
            </q-scroll-area>
          </div>
          <div v-if="modeType === 'select'">
            <q-item class="shadow-5">
              <q-item-section avatar @click="selectMode('list', [])">
                <q-avatar class="cursor-pointer">
                  <q-icon size="sm" name="arrow_back" />
                </q-avatar>
              </q-item-section>
              <q-item-section avatar>
                <q-avatar>
                  <img src="https://cdn.quasar.dev/img/boy-avatar.png">
                </q-avatar>
              </q-item-section>
              <q-item-section>
                <q-item-label>{{ profile.full_name }}</q-item-label>
                <q-item-label>{{ profile.full_name }}</q-item-label>
              </q-item-section>
              <q-item-section side top>
                <q-item-label style="padding-top: 5px;">
                  <span class="text-weight-bold" >
                    <q-icon size="xs" name="brightness_1" color="green" />
                  </span>
                </q-item-label>
              </q-item-section>
            </q-item>
            <q-scroll-area style="height: 35vh; margin: 20px;" >
              <div class="q-pa-sm row justify-center">
                <div style="width: 100%">
                  <q-chat-message
                    name="me"
                    avatar="https://cdn.quasar.dev/img/avatar4.jpg"
                    :text="['hey, how are you?']"
                    sent
                    stamp="7 minutes ago"
                  />
                  <q-chat-message
                    name="Jane"
                    avatar="https://cdn.quasar.dev/img/avatar3.jpg"
                    :text="[`doing fine, how r you?`]"
                    stamp="4 minutes ago"
                  />
                  <q-chat-message
                    name="me"
                    avatar="https://cdn.quasar.dev/img/avatar4.jpg"
                    :text="['hey, how are you?']"
                    sent
                    stamp="7 minutes ago"
                  />
                  <q-chat-message
                    name="Jane"
                    avatar="https://cdn.quasar.dev/img/avatar3.jpg"
                    :text="[`doing fine, how r you?`]"
                    stamp="4 minutes ago"
                  />
                  <q-chat-message
                    name="me"
                    avatar="https://cdn.quasar.dev/img/avatar4.jpg"
                    :text="['hey, how are you?']"
                    sent
                    stamp="7 minutes ago"
                  />
                  <q-chat-message
                    name="Jane"
                    avatar="https://cdn.quasar.dev/img/avatar3.jpg"
                    :text="[`doing fine, how r you?`]"
                    stamp="4 minutes ago"
                  />
                </div>
              </div>
            </q-scroll-area>
            <div class="q-pa-sm">
              <q-input outlined v-model="text" placeholder="Type Something" :dense="dense">
                <template v-slot:after>
                  <q-btn round dense class="button-theme" icon="arrow_upward" />
                </template>
              </q-input>
            </div>
          </div>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>

import { useTheme } from 'src/composables/themes'
const {
  dark
} = useTheme()

import { useSearch } from 'src/composables/search'

const {
  search
} = useSearch()

import { useFormat } from 'src/composables/formatter'

const {
  fullName
} = useFormat()


import { debounce } from 'lodash'


import { ref, onMounted } from 'vue'

const contacts = ref([])

const dialog = ref(false)

const filter = ref('')

const modeType = ref('list')

const profile = ref({
  full_name: '',
  avatar: ''
})

const searchContact = async (filter) => {
  search({
    page: 1,
    per_row: 20,
    filter
  }, 'user')
    .then((r) => {
      // console.log('searchContact', r.data)
      contacts.value = r.data.map((v) => {
        v.full_name = ''
        if (v.profile) {
          v.full_name = fullName(v.profile)
        }
        return v
      })
    })
}

const debounceSearch = debounce(() => {
  searchContact(filter.value)
}, 200)

const openChat = () => {
  dialog.value = true
  modeType.value = 'list'
}

const selectMode = (mode, data) => {
  console.log('select mode', mode, data)
  profile.value = data
  modeType.value = mode
}

defineExpose({
  openChat
})

onMounted(() => {
  searchContact(filter.value)
})
</script>
