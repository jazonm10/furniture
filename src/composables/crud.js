import axios from 'axios'
import config from 'src/services/config'

export function useCRUD(module) {
  const url = config.api + module

  // Create or Update
  const saved = async (data, header = {}) => {
    console.log('saved', data)
    if (data.id) {
      // Update
      return axios.request({
        url: url + '/' + data.id,
        method: 'PUT',
        header,
        data
      })
    } else {
      // Create
      return axios.request({
        url: url,
        method: 'POST',
        data
      })
    }
  }

  const get = async (params) => {
    return axios.request({
      url,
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

  const getCustom = async (params, custom) => {
    return axios.request({
      url: config.api + custom,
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

  return {
    saved,
    get,
    getCustom
  }
}
