import { defineStore, acceptHMRUpdate } from 'pinia'

export const useAuthStore = defineStore('authStore', {
  state: () => ({
    token: ''
  }),
  getters: {
    getToken (state) {
      return state.token
    }
  },
  actions: {
    setToken (data) {
      console.log('token', data)
      this.token = data
    }
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useAuthStore, import.meta.hot))
}
