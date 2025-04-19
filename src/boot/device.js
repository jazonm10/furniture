import { defineBoot } from '#q-app/wrappers'
// import axios from 'axios'
// import { useDevices } from 'src/composables/device'
// const { isValid } = useDevices();

import devices from 'components/devices/index.vue'

export default defineBoot(async ({ app }) => {
  app.component('devices', devices)
  console.log('__________________devices', devices)
})
