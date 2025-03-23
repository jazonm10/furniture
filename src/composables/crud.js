import { useQuasar } from 'quasar'
import axios from 'axios'
import config from 'src/services/config'

import _ from 'lodash'

export function useCRUD(module) {
  const url = config.api + module
  const $q = useQuasar()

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
    } else {
      // Create
      return axios.request({
        url: url,
        method: 'POST',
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
