import axios from 'axios'
import config from 'src/services/config'
import { useQuasar } from 'quasar'
import _, { debounce } from 'lodash'
import moment from 'moment'

export function useApi() {
  
  const $q = useQuasar()

  const saved = async (data, url, header = {}) => {
    $q.loading.show({
      message: 'Please wait, saving ....'
    })
    if (data.id) {
      // Update
      return axios.request({
        url: config.api + url + '/' + data.id,
        method: 'PUT',
        header,
        data
      })
    } else {
      // Create
      return axios.request({
        url: config.api + url,
        method: 'POST',
        header,
        data
      })
    }
  }

  const fetch = async (params, url) => {
    return axios.request({
      url: config.api + url,
      method: 'GET',
      params
    })
  }

  const process = async (data, url, header = {}) => {
    $q.loading.show({
      message: 'Please wait, saving ....'
    })
    return axios.request({
      url: config.api + url,
      method: 'POST',
      header,
      data
    })
  }

  const generated = async (data, url, header = {}) => {
    $q.loading.show({
      message: 'Please wait, generating report ....'
    })
    return axios.request({
      url: config.api + url,
      method: 'POST',
      header,
      data
    })
  }

  const deleted = async (id, url, header = {}) => {
    $q.loading.show({
      message: 'Please wait, deleting ....'
    })
    return axios.request({
      url: config.api + url + '/' + id,
      method: 'DELETE',
      header
    })
  }

  return {
    saved,
    fetch,
    process,
    deleted,
    generated,
    $q,
    _,
    moment,
    debounce
  }
}
