import axios from 'axios'
import config from 'src/services/config'
export default {
  get () {
    return axios.request({
      url: config.api + 'service',
      method: 'GET'
    })
  },
  create (data) {
    return axios.request({
      url: config.api + 'service',
      method: 'POST',
      data: data
    })
  },
  update (data, id) {
    return axios.request({
      url: config.api + 'service/' + id,
      method: 'PUT',
      data: data
    })
  }
}
