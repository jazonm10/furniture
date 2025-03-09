import axios from 'axios'
import config from 'src/services/config'
export default {
  auth (data) {
    console.log('data', data)
    return axios.request({
      url: config.api + 'login',
      method: 'POST',
      data
    })
  },
  register (data) {
    console.log('data', data)
    return axios.request({
      url: config.api + 'register',
      method: 'POST',
      data
    })
  },
  get (params) {
    console.log('data dsadsa', params)
    return axios.request({
      url: config.api + 'user',
      method: 'GET',
      params
    })
  }
}
