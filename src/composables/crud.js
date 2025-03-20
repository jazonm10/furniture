import { useQuasar } from 'quasar'
import axios from 'axios'
import config from 'src/services/config'

import _ from 'lodash'

export function useCRUD() {
  const url = config.api
  const $q = useQuasar()

  // Create or Update
  const saved = async (data, module) => {
    if (data.id) {
      // Update
      return axios.request({
        url: url + module + '/' + data.id,
        method: 'PUT',
        data
      })
      .then((res) => {
        $q.notify({ type: 'positive', message: 'Successfully Saved!' })
        return res
      })
      .catch((err) => {
        if (err.response.status === 422) {
          var message = err.response.data.errors
          var temp = []
          _.each(message, (er) => {
            temp.push(er[0])
          })
          $q.notify({ type: 'positive', message: temp[0] })
        }
        return err
      })
    } else {
      // Create
      return axios.request({
        url: url + module,
        method: 'POST',
        data
      })
      .then((res) => {
        $q.notify({ type: 'positive', message: 'Successfully Updated!' })
        return res
      })
      .catch((err) => {
        if (err.response.status === 422) {
          var message = err.response.data.errors
          var temp = []
          _.each(message, (er) => {
            temp.push(er[0])
          })
          $q.notify({ type: 'positive', message: temp[0] })
        }
        return err
      })
    }
  }

  const get = async (params) => {
    return axios.request({
      url: config.api + 'branch',
      method: 'GET',
      params
    })
    .then((res) => {
      return res
    })
    .catch((err) => {
      return err
    })
  }

  return {
    saved,
    get
  }
}
