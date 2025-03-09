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
  get (data) {
    console.log('data', data)
    return axios.request({
      url: config.api + 'user',
      method: 'GET',
      data
    })
  }
}
