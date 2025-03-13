import axios from 'axios'
import config from 'src/services/config'
export default {
  get (data) {
    return axios.request({
      url: config.api + 'theme',
      method: 'GET',
      data
    })
  }
}
