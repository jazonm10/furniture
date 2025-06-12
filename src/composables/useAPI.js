import axios from 'axios'
import { useQuasar } from 'quasar'
import _ from 'lodash'
import moment from 'moment'
import { useConfig } from 'src/composables/config'

export function useApi() {

  const { api } = useConfig()
  
  const $q = useQuasar()

  const saved = async (data, url, header = {}) => {
    $q.loading.show({
      message: 'Please wait, saving ....'
    })
    if (data.id) {
      // Update
      return axios.request({
        url: api + url + '/' + data.id,
        method: 'PUT',
        header,
        data
      })
    } else {
      // Create
      return axios.request({
        url: api + url,
        method: 'POST',
        header,
        data
      })
    }
  }

  const fetch = async (params, url) => {
    return axios.request({
      url: api + url,
      method: 'GET',
      params
    })
  }

  const process = async (data, url, header = {}) => {
    $q.loading.show({
      message: 'Please wait, saving ....'
    })
    return axios.request({
      url: api + url,
      method: 'POST',
      header,
      data
    })
  }

  const deleted = async (id, url, header = {}) => {
    $q.loading.show({
      message: 'Please wait, record deleting ....'
    })
    return axios.request({
      url: api + url + '/' + id,
      method: 'DELETE',
      header
    })
  }

  return {
    saved,
    fetch,
    process,
    deleted,
    $q,
    _,
    moment
  }
}
