import { defineStore, acceptHMRUpdate } from 'pinia'

export const useSettingStore = defineStore('setting', {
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
  getters: {
    getSetting () {
      return this.settings
    }
  },
  actions: {
    setSetting (state, data) {
      state.settings = data
    }
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useSettingStore, import.meta.hot))
}
