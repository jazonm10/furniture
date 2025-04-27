import axios from 'axios'
import { useConfig } from 'src/composables/config.js'
export default {
  get (data) {
    return axios.request({
      url: useConfig().api + 'setting',
      method: 'GET',
      data
    })
  }
}
