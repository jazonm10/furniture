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
    getSetting (state) {
      // state.settings.is_dark = false
      return state.settings
    }
  },
  actions: {
    setSetting (data) {
      console.log('setSetting', data)
      this.settings = {
        name: data.name,
        address: data.address,
        contact: data.contact,
        tin_number: data.tin_number,
        license_key: data.license_key,
        logo_link: data.logo_link
      }
      // state.settings = data
    }
  },
  persist: true
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useSettingStore, import.meta.hot))
}
