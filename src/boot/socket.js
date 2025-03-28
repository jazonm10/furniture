import { boot } from 'quasar/wrappers'
import { io } from 'socket.io-client'

import config from 'src/services/config'

const socket = io(config.socket, {
  withCredentials: true,
  transports: ['websocket']
})

export default boot(({ app }) => {
  app.config.globalProperties.$socket = socket
})

export { socket }
