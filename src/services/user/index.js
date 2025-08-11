import axios from 'axios'
// import config from 'src/services/config'
import { useConfig } from 'src/composables/config.js'
export default {
  auth (data, headers = {}) {
    return axios.request({
      url: useConfig().api + 'login',
      method: 'POST',
      data,
      headers
    })
  },
  register (data) {
    return axios.request({
      url: useConfig().api + 'register',
      method: 'POST',
      data
    })
  },
  get (params) {
    return axios.request({
      url: useConfig().api + 'user',
      method: 'GET',
      params
    })
  },
  create (data) {
    const formData = new FormData()
    formData.append('file', data.file)
    formData.append('clinic_id', data.clinic_id)
    formData.append('user_type', data.user_type)
    formData.append('name', data.name)
    formData.append('email', data.email)
    formData.append('password', data.password)
    formData.append('password_confirmation', data.password_confirmation)
    formData.append('first_name', data.first_name)
    formData.append('middle_name', data.middle_name)
    formData.append('last_name', data.last_name)
    formData.append('gender', data.gender)
    formData.append('birth_date', data.birth_date)
    formData.append('contact_number', data.contact_number)
    formData.append('permanent_address', data.permanent_address)
    formData.append('present_address', data.present_address)
    return axios.request({
      url: useConfig().api + 'user',
      method: 'POST',
      headers: { "Content-Type": "multipart/form-data" },
      data: formData
    })
  },
  update (data, id) {
    const formData = new FormData()
    formData.append('file', data.file)
    formData.append('warehouse_id', data.warehouse_id)
    formData.append('show_room_id', data.show_room_id)
    formData.append('user_type', data.user_type)
    formData.append('first_name', data.first_name)
    formData.append('middle_name', data.middle_name)
    formData.append('last_name', data.last_name)
    formData.append('gender', data.gender)
    formData.append('birth_date', data.birth_date)
    formData.append('contact_number', data.contact_number)
    formData.append('permanent_address', data.permanent_address)
    formData.append('present_address', data.present_address)
    return axios.request({
      url: useConfig().api + 'user/' + id,
      method: 'POST',
      headers: { "Content-Type": "multipart/form-data" },
      data: formData
    })
  },
  role (params) {
    return axios.request({
      url: useConfig().api + 'user-role',
      method: 'GET',
      params
    })
  },
  updatePermission (data, id) {
    return axios.request({
      url: useConfig().api + 'user-permission/' + id,
      method: 'PUT',
      data
    })
  },
  updatePassword (data, id) {
    return axios.request({
      url: useConfig().api + 'user-password/' + id,
      method: 'PUT',
      data
    })
  }
}
