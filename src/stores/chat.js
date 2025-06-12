import { defineStore, acceptHMRUpdate } from 'pinia'

export const useChatStore = defineStore('chat', {
  state: () => ({
    onlineUsers: []
  }),
  getters: {},
  actions: {
    setUserOnline(onlineIds) {
      // console.log('onlineUsers', this.onlineUsers)
      // if (!this.onlineUsers.includes(userId)) {
      //   this.onlineUsers.push(userId)
      // }
      this.onlineUsers = onlineIds
    },
    setUserOffline(userId) {
      this.onlineUsers = this.onlineUsers.filter(id => id !== userId)
    },
    isUserOnline(userId) {
      return this.onlineUsers.includes(userId)
    }
  },
  persist: {
    storage: localStorage,
    paths: ['onlineUsers'] // Only persist `items`
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useChatStore, import.meta.hot))
}
