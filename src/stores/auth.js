import { defineStore, acceptHMRUpdate } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: {},
    token: '',
    permission: [],
    settings: {
      theme_header: null,
      theme_header_text: null,
      theme_menu: null,
      theme_menu_text: null,
      theme_button: null,
      theme_button_text: null,
      theme_input: null,
      theme_color: null,
      theme_component_header: null,
      theme_component_header_text: null,
      is_dark: false
    },
    permissions: [],
    clinic: null,
    clinicDetails: {
      name: 'Marie Kristine Nuevas MD',
      address: '',
      phone: '',
      email: ''
    }
  }),
  getters: {
    permissionName: (state) => state.permissions.map(p => p.name),
    getToken (state) {
      return state.token
    },
    getUser (state) {
      return state.user
    },
    getSetting (state) {
      return state.settings
    },
    getIsDark () {
      return this.settings.is_dark
    },
    getClinic (state) {
      return state.clinic
    },
    getClinicDetails (state) {
      return state.clinicDetails
    }
  },
  actions: {
    setClinic (data) {
      this.clinic = data.clinic_id
    },
    setClinicDetails (data) {
      this.clinicDetails = data.clinic
    },
    setToken (data) {
      console.log('token', data)
      this.token = data
    },
    setUser (data) {
      console.log('user', data)
      this.user = data
      this.permission = data.permissions
      this.permissions = data.permissions
      data.settings.is_dark = data.settings.is_dark === 1
      this.settings = data.settings
    },
    setIsDark (data) {
      console.log('setIsDark', data)
      this.settings.is_dark = data === 1
    },
    setClear () {
      this.user = ''
      this.token = ''
      this.permission = []
      this.permissions = []
      this.settings = {
        theme_header: null,
        theme_header_text: null,
        theme_menu: null,
        theme_menu_text: null,
        theme_button: null,
        theme_button_text: null,
        theme_input: null,
        theme_color: null,
        theme_component_header: null,
        theme_component_header_text: null,
        is_dark: false
      }
    }
  },
  persist: true
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useAuthStore, import.meta.hot))
}
