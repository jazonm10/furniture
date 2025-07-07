import { defineStore, acceptHMRUpdate } from 'pinia'

export const useMyStore = defineStore('useIntergrationStore', {
  state: () => ({
    devices: []
  }),
  getters: {
    getIntegration: (state) => state.devices
  },
  actions: {
    setIntegration (data) {
      this.devices = data
    }
  },
  persist: true
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useMyStore, import.meta.hot))
}
