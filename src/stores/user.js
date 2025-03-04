import { defineStore, acceptHMRUpdate } from 'pinia'

export const useMyStore = defineStore('myStore', {
  state: () => ({
    settings: {
      name: '',
      address: '',
      contact: '',
      tin_number: '',
      license_key: '',
      logo_link: ''
    }
  }),
  getters: {},
  actions: {}
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useMyStore, import.meta.hot))
}
