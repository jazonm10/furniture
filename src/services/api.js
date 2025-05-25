import axios from 'axios'
import { useConfig } from 'src/composables/config.js'
export default {
  get (params = {}, ___url) {
    return axios.request({
      url: useConfig().api + ___url,
      method: 'GET',
      params
    })
  },
  create (data = {}, ___url) {
    return axios.request({
      url: useConfig().api + ___url,
      method: 'POST',
      data: data
    })
  },
  update (data = {}, id, ___url) {
    return axios.request({
      url: useConfig().api + ___url + '/' + id,
      method: 'PUT',
      data: data
    })
  }
}
