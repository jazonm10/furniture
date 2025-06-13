import { boot } from 'quasar/wrappers'
import { io } from 'socket.io-client'
import { useChatStore } from 'stores/chat'

import config from 'src/services/config'

const socket = io(config.socket, {
  withCredentials: true,
  autoConnect: true,
  transports: ['websocket']
})

const {
  setUserOnline
} = useChatStore()

export default boot(({ app }) => {
  const auth = JSON.parse(localStorage.getItem('auth'));

  // socket.connect();
  
  socket.on('connect', () => {
    if (auth.user?.id) {
      socket.emit('authenticate', auth.user.id);
    }
  })

  // Listen for user presence changes
  socket.on('user:online', (user) => {
    console.log('user:online', user)
    console.log('user:online', auth)
    console.log('user:online', auth.user)
    // setUserOnline(user)
    const check = JSON.parse(localStorage.getItem('auth'));
    if (check.user) {
      app.config.globalProperties.$q.notify({
        type: 'positive',
        color: 'green-4',
        position: 'top-right',
        message: `${user.full_name || user.id} is now online`,
        timeout: 5000,
        icon: 'notifications_active'
      })
    }
  })

  socket.on('users:online', (onlineIds) => {
    // const chatStore = useChatStore()
    // chatStore.onlineUsers = onlineIds
    console.log('users:online', onlineIds)
    setUserOnline(onlineIds)
  })

  socket.on('user:offline', (params) => {
    console.log('user:offline', params)
    console.log('user:offline', auth)
    console.log('user:offline', auth.user)
    const check = JSON.parse(localStorage.getItem('auth'));
    if (check.user) {
      app.config.globalProperties.$q.notify({
        type: 'negative',
        color: 'red-4',
        position: 'top-right',
        message: `${params.user.full_name || params.user.id} is now offline`,
        timeout: 5000,
        icon: 'notifications_active'
      })
      setUserOnline(params.onlineUsers)
    }
    // setUserOffline(userId)
  })

  app.config.globalProperties.$socket = socket
})

export { socket }
