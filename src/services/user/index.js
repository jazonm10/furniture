import axios from 'axios'
import config from 'src/services/config'
export default {
  auth (data) {
    return axios.request({
      url: config.api + 'login',
      method: 'POST',
      data
    })
  },
  register (data) {
    return axios.request({
      url: config.api + 'register',
      method: 'POST',
      data
    })
  },
  get (params) {
    return axios.request({
      url: config.api + 'user',
      method: 'GET',
      params
    })
  },
  create (data) {
    return axios.request({
      url: config.api + 'user',
      method: 'POST',
      data
    })
  },
  update (data, id) {
    return axios.request({
      url: config.api + 'user/' + id,
      method: 'PUT',
      data
    })
  },
  role (params) {
    return axios.request({
      url: config.api + 'user-role',
      method: 'GET',
      params
    })
  },
  updatePermission (data, id) {
    return axios.request({
      url: config.api + 'user-permission/' + id,
      method: 'PUT',
      data
    })
  },
  updatePassword (data, id) {
    return axios.request({
      url: config.api + 'user-password/' + id,
      method: 'PUT',
      data
    })
  }
}
