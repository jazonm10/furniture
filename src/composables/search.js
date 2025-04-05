import axios from 'axios'
import config from 'src/services/config'
import { debounce } from 'lodash'
export function useSearch() {
  

  const search = async (params, url) => {
    return axios.request({
      url: config.api + url,
      method: 'GET',
      params
    })
    .then((res) => {
      return res.data
    })
    .catch((err) => {
      return err
    })
  }

  const view = async (data, url) => {
    return axios.request({
      url: config.api + url,
      method: 'POST',
      data
    })
    .then((res) => {
      return res.data
    })
    .catch((err) => {
      return err
    })
  }

  return {
    search,
    view,
    debounce
  }
}
