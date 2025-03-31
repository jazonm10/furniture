import axios from 'axios'
import config from 'src/services/config'
import { useQuasar } from 'quasar'
import _ from 'lodash'

export function useCreateUpdate() {
  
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

  return {
    saved,
    process,
    $q,
    _
  }
}
