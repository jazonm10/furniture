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
            Chat
          </q-toolbar-title>
          <q-btn dense flat icon="arrow_forward" v-close-popup>
            <q-tooltip content-class="bg-white text-primary">Hide</q-tooltip>
          </q-btn>
        </q-toolbar>
        <q-separator :dark="dark"/>
          <div v-if="modeType === 'list'">
            <div class="q-pa-sm" v-if="false">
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
              <!-- <div><pre>{{ usersWithOnlineStatus }}</pre></div> -->
              <q-list >
                <q-item v-for="other in otherConversation" :key="other.conversation_id" class="q-my-sm" clickable v-ripple @click="selectMode('select', other)">
                  <q-item-section avatar>
                    <!-- <q-avatar color="primary" text-color="white">
                      <img src="https://cdn.quasar.dev/img/avatar2.jpg">
                    </q-avatar> -->
                    <q-avatar :color="other.color" text-color="white">
                      {{ capitalizeFirst(other.label) }}
                    </q-avatar>
                  </q-item-section>

                  <q-item-section>
                    <q-item-label>{{ other.label }}</q-item-label>
                    <q-item-label caption lines="2">
                      <!-- {{ contact.latest_message || 'No Message Yet' }} -->
                      <!-- <span class="text-weight-bold">Janet</span>
                      -- I'll be in your neighborhood doing errands this
                      weekend. Do you want to grab brunch? -->
                    </q-item-label>
                  </q-item-section>

                  <q-item-section side >
                    
                    <!-- <q-item-label>Date</q-item-label> -->
                    <q-item-label style="padding-top: 5px;">
                      <span class="text-weight-bold" >
                        <q-icon size="xs" name="brightness_1" :color="other.color" />
                      </span>
                    </q-item-label>
                    
                  </q-item-section>

                  <!-- <q-item-section side>
                    <q-icon name="brightness_1" color="green" />
                  </q-item-section> -->
                </q-item>
                <q-separator />
                <q-item v-for="contact in usersWithOnlineStatus" :key="contact.id" class="q-my-sm" clickable v-ripple @click="selectMode('select', contact)">
                  <q-item-section avatar>
                    <!-- <q-avatar color="primary" text-color="white">
                      <img src="https://cdn.quasar.dev/img/avatar2.jpg">
                    </q-avatar> -->
                    <q-avatar color="primary" text-color="white">
                      {{ capitalizeFirst(contact.user.full_name) }}
                    </q-avatar>
                  </q-item-section>

                  <q-item-section>
                    <q-item-label>{{ contact.user.full_name }}</q-item-label>
                    <q-item-label caption lines="2">
                      {{ contact.user.clinic_name || '' }}
                      <!-- <span class="text-weight-bold">Janet</span>
                      -- I'll be in your neighborhood doing errands this
                      weekend. Do you want to grab brunch? -->
                    </q-item-label>
                  </q-item-section>

                  <q-item-section side top>
                    
                    <q-item-label>{{ contact.sent_date ? formatTimeAgo(contact.sent_date) : '' }}</q-item-label>
                    <q-item-label style="padding-top: 5px;">
                      <span class="text-weight-bold" >
                        <q-icon size="xs" name="brightness_1" :color="contact.is_online ? 'green' : 'negative'" />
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
                <!-- <q-avatar>
                  <img src="https://cdn.quasar.dev/img/boy-avatar.png">
                </q-avatar> -->
                <q-avatar color="primary" text-color="white">{{ capitalizeFirst(userDetails.full_name) }}</q-avatar>
              </q-item-section>
              <q-item-section>
                <q-item-label>{{ userDetails.full_name }}</q-item-label>
                <!-- <q-item-label>{{ profile.full_name }}</q-item-label> -->
              </q-item-section>
              <q-item-section side top>
                <q-item-label style="padding-top: 5px;">
                  <span class="text-weight-bold" >
                    <q-icon size="xs" name="brightness_1" :color="userDetails.is_online ? 'green' : 'negative'" />
                  </span>
                </q-item-label>
              </q-item-section>
            </q-item>
            <div class="q-pa-sm row justify-center">
              <div ref="chatContainer" class="q-pa-md scroll" style="height: 50vh; width: 100%; overflow-y: auto;">
                <q-infinite-scroll @load="onLoad" reverse>
                  <template v-slot:loading>
                    <div class="row justify-center q-my-md">
                      <q-spinner color="primary" name="dots" size="40px" />
                    </div>
                  </template>
                  <q-chat-message v-for="(data , index) in messages" :key="index"
                    :text="[data.message]"
                    :sent="data.is_me"
                    :stamp="formatTimeAgo(data.created_at)"
                  >
                    <template v-slot:name>{{ data.is_me ? 'Me' : data.full_name }}</template>
                    <template v-slot:avatar>
                        <q-avatar style="font-size: 40px; margin-left: 10px; margin-right: 10px;" color="primary" text-color="white">{{ capitalizeFirst(data.full_name) }}</q-avatar>
                    </template>
                  </q-chat-message>
                </q-infinite-scroll>
              </div>
            </div>
            <div class="q-pa-sm">
              <q-input outlined v-model="textMessage" placeholder="Type Something" >
                <template v-slot:after>
                  <q-btn @click="sendMessage(textMessage)" round dense class="button-theme" icon="arrow_upward" />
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

import moment from 'moment'

function formatTimeAgo(date) {
  return moment(date).fromNow()
}

const {
  search,
  fetch,
  process
} = useSearch()

// import { useFormat } from 'src/composables/formatter'

// const {
//   fullName
// } = useFormat()


import { debounce } from 'lodash'


import { ref, onMounted, onUnmounted, computed  } from 'vue'

const contacts = ref([])

const dialog = ref(false)

const filter = ref('')

const modeType = ref('list')

const textMessage = ref('')

import { socket } from 'boot/socket'

import _ from 'lodash'

const profile = ref({
  full_name: '',
  avatar: ''
})

const searchContact = async (filter) => {
  search({
    page: 1,
    per_row: 20,
    filter
  }, 'conversations')
    .then((r) => {
      console.log('searchContact', r)
      contacts.value = r.map((v) => {
        v.is_online = false
        return v
      })
      // setTimeout(() => {
      //   setUserOnline()
      // }, 100)
    })
}

const messages = ref([])
const conversationSelectedId = ref(null)
// const page = ref(2)
const totalPage = ref(0)

function capitalizeFirst (str) {
  return str.charAt(0).toUpperCase()
}

const formatParticipant = (data) => {
  if (_.isEmpty(data)) return []
  return data.map((v) => {
    const profile = v.sender.profile
    const clinic = v.sender.clinic || { name: '' }
    v.is_me = v.sender.id === userId.value
    v.full_name = profile.first_name + ' ' + profile.last_name
    v.clinic_name = clinic.name
    return v
  })
}
const conversation = async (conversationId) => {
  console.log('conversation', conversationId)
  fetch({}, 'conversations/' + conversationId + '/messages')
    .then((r) => {
      const clean = formatParticipant(r.messages.data)
      console.log('conversation clean', clean)
      messages.value = _.isEmpty(clean) ? [] : _.reverse([...clean])
      conversationSelectedId.value = conversationId
      totalPage.value = r.messages.last_page
      setTimeout(() => {
        scrollToBottom()
      }, 100)
    })
}

const hasMoreConversation = async (_index) => {
  if (conversationSelectedId.value) {
    return fetch({
      page: _index
    }, 'conversations/' + conversationSelectedId.value + '/messages')
      .then((r) => {
        console.log('conversation', r)
        const moreMessages = formatParticipant(r.messages.data)
        // const moreMessages = r.messages.data
        moreMessages.forEach((v) => {
          messages.value.unshift(v)
        })
        totalPage.value = r.messages.last_page
        return r
      })
  }
}

const fetchOrCreate = async (userId) => {
  process({
    user_id: userId
  }, 'conversations/fetch-or-create')
    .then((r) => {
      console.log('fetchOrCreate', r)
      conversationId.value = r.conversation_id
      return conversation(r.conversation_id)
    })
}
const conversationId = ref(null)
const sendMessage = (message) => {
  if (!message.trim()) return
  process({
    message: message,
    type: 'text'
  }, `conversations/${conversationSelectedId.value}/messages`)
    .then((r) => {
      console.log('sendMessage', r)
      
      socket.emit('chat:send', {
        conversationId: r.conversation_id,
        receiver_id: r.receiver_id,
        message,
        is_me: false,
        full_name: fullName.value,
        clinic_name: clinicName.value
      })
      messages.value.push({
        full_name: fullName.value,
        clinic_name: clinicName.value,
        is_me: true,
        message,
        created_at: new Date()
      })
      textMessage.value = ''
      setTimeout(() => {
        scrollToBottom()
      }, 100)
      // return conversation(conversationSelectedId.value)
    })
}

const chatContainer = ref(null)

const onLoad = async (index, done) => {
  if (index > totalPage.value) {
    done(); // Must call done to end loading, but stop further attempts
    return;
  }
  hasMoreConversation(index)
    .then(() => {
      setTimeout(() => {
        done()
      }, 2000)
    })

  // console.log('isFinished', isFinished)

  // if (isFinished) {
  //   done(true);
  //   return;
  // }

  // console.log('response', response)

  // if (!response) {
  //   done(); // Signal done = finished loading
  // }

  // if (response.length === 0) {
  //   // No more data
  //   done(); // Signal done = finished loading
  // }
  // setTimeout(() => {
  //   done()
  // }, 2000)
}

const otherConversation = ref([
  { label: 'General', conversation_id: 1, color: 'purple', full_name: 'General' },
  { label: 'Announcement', conversation_id: 2, color: 'green', full_name: 'Announcement' }
])

const scrollToBottom = () => {
  const container = chatContainer.value
  if (container) {
    container.scrollTop = container.scrollHeight
  }
}

const debounceSearch = debounce(() => {
  searchContact(filter.value)
}, 200)

const openChat = () => {
  dialog.value = true
  modeType.value = 'list'
}
const userDetails = ref({
  full_name: '',
  is_online: false
})

const selectMode = (mode, data) => {
  console.log('select mode', mode, data)
  profile.value = data
  modeType.value = mode
  if (mode === 'select') {
    if (data.conversation_id) {
      conversationId.value = data.conversation_id
      conversation(data.conversation_id)
    } else {
      if (data.user_id) {
        fetchOrCreate(data.user_id)
      }
    }
    userDetails.value = {
      full_name: data.user ? data.user.full_name : data.full_name,
      is_online: data.is_online
    }
  }
}

defineExpose({
  openChat
})

import { useChatStore } from 'stores/chat'

const chatStore = useChatStore()

const onlineUsers = computed(() => {
  return chatStore.onlineUsers
})

import { useAuthStore } from 'src/stores/auth'

const authStore = useAuthStore()

const userId = computed(() => {
  return authStore.user.id
})

const fullName = computed(() => {
  return authStore.user.full_name
})

const clinicName = computed(() => {
  return authStore.user.clinic ? authStore.user.clinic.name : 'Owner'
})

const usersWithOnlineStatus = computed(() => {
  if (!contacts.value || !Array.isArray(contacts.value)) return []

  const online = Array.isArray(onlineUsers.value) ? onlineUsers.value : []

  return contacts.value.map(user => ({
    ...user,
    is_online: online.includes(user.user_id)
  }))
})

onMounted(() => {
  // const isOnline = (userId) => onlineUsers.value.includes(userId)
  console.log('onlineUsers', useChatStore().onlineUsers)
  // useChatStore().onlineUsers = ['hellow', 'world']

  searchContact(filter.value)
  // socket.emit('join', { conversationSelectedId })

  socket.on('chat:message', (params) => {
    console.log('chat:message', params)
    if (conversationId.value === params.conversationId) {
      if (userId.value === params.receiver_id) {
        messages.value.push(params)
        setTimeout(() => {
          scrollToBottom()
        }, 100)
      }
    }
    if ([1, 2].includes(params.conversationId)) {
      messages.value.push(params)
      setTimeout(() => {
        scrollToBottom()
      }, 100)
    }
  })
})

onUnmounted(() => {
  socket.emit('leave', { conversationSelectedId })
  socket.off('message.new')
})
</script>
