import axios from 'axios'
// import config from 'src/services/config'
import { useConfig } from 'src/composables/config'
export function useCRUD(module) {

  const { api } = useConfig()
  
  const url = api + module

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
        header,
        data
      })
    }
  }


  const savedWithFile = async (form, id) => {
    console.log('saved', form)
    if (id) {
      // Update
      return axios.request({
        url: url + '/' + id,
        method: 'POST',
        header: { "Content-Type": "multipart/form-data" },
        data: form
      })
    } else {
      // Create
      return axios.request({
        url: url,
        method: 'POST',
        header: { "Content-Type": "multipart/form-data" },
        data: form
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
      url: api + custom,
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
    getCustom,
    savedWithFile
  }
}
