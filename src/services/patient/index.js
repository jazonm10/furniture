import axios from 'axios'
import config from 'src/services/config'
export default {
  get () {
    return axios.request({
      url: config.api + 'branch',
      method: 'GET'
    })
  },
  create (data) {
    return axios.request({
      url: config.api + 'branch',
      method: 'POST',
      data: data
    })
  },
  update (data, id) {
    return axios.request({
      url: config.api + 'branch/' + id,
      method: 'PUT',
      data: data
    })
  }
}
