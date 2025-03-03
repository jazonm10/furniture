import axios from 'axios'
import config from 'src/services/config'
export default {
  get (data) {
    console.log('data', data)
    return axios.request({
      url: config.api + 'setting',
      method: 'GET',
      data
    })
  }
}
