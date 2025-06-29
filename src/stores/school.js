import { defineStore, acceptHMRUpdate } from 'pinia'

export const useSchoolStore = defineStore('school', {
  state: () => ({
    school: {
      id: 1,
      name: '',
      school_id: '',
      school_division_superintendent: '',
      school_division: '',
      principal: '',
      address: '',
      contact_number: '',
      email: '',
      media: []
    }
  }),
  getters: {
    getSchool: (state) => state.school
  },
  actions: {
    setSchool (data) {
      console.log('setSchool', data)
      this.school = {
        id: 1,
        name: data.name,
        school_id: data.school_id,
        school_division_superintendent: data.school_division_superintendent,
        school_division: data.school_division,
        principal: data.principal,
        address: data.address,
        contact_number: data.contact_number,
        email: data.email,
        media: data.media
      }
    },
    clearSchool () {
      this.school = {
        id: 1,
        name: '',
        school_id: '',
        school_division_superintendent: '',
        school_division: '',
        principal: '',
        address: '',
        contact_number: '',
        email: '',
        media: []
      }
    }
  },
  persist: true
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useSchoolStore, import.meta.hot))
}
