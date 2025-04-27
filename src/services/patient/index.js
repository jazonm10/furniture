import axios from 'axios'
import { useConfig } from 'src/composables/config.js'
export default {
  get () {
    return axios.request({
      url: useConfig().api + 'branch',
      method: 'GET'
    })
  },
  create (data) {
    return axios.request({
      url: useConfig().api + 'branch',
      method: 'POST',
      data: data
    })
  },
  update (data, id) {
    return axios.request({
      url: useConfig().api + 'branch/' + id,
      method: 'PUT',
      data: data
    })
  }
}
