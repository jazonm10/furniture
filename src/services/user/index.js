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
  }
}
