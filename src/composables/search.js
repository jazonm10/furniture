import axios from 'axios'
import { debounce } from 'lodash'
import { useConfig } from 'src/composables/config'
export function useSearch() {
  const { api, asset } = useConfig()

  const search = async (params, url) => {
    return axios.request({
      url: api + url,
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

  const fetch = async (params, url) => {
    return axios.request({
      url: api + url,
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
      url: api + url,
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

  const process = async (data, url) => {
    return axios.request({
      url: api + url,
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
    debounce,
    api,
    asset,
    process,
    fetch
  }
}
