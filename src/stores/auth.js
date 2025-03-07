import { defineStore, acceptHMRUpdate } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: '',
    token: '',
    permission: [],
    settings: {
      theme_header: '',
      theme_menu: '',
      theme_button: '',
      is_dark: 0
    }
  }),
  getters: {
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
    }
  },
  actions: {
    setToken (data) {
      console.log('token', data)
      this.token = data
    },
    setUser (data) {
      console.log('user', data)
      this.user = data
      this.permission = data.permissions
      this.settings = data.settings
    },
    setIsDark (data) {
      console.log('setIsDark', data)
      this.settings.is_dark = data
    },
    setClear () {
      this.user = ''
      this.token = ''
      this.permission = []
      this.settings = {
        theme_header: null,
        theme_menu: null,
        theme_button: null,
        is_dark: 0
      }
    }
  },
  persist: true
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useAuthStore, import.meta.hot))
}
