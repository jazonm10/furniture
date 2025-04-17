import axios from 'axios'
import { useQuasar } from 'quasar'
import _ from 'lodash'
import { useConfig } from 'src/composables/config'
import { useRouter } from 'vue-router'
export function useCreateUpdate() {
  const { api, asset, domain } = useConfig()
  const router = useRouter()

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

  const auth = async (data, url, header = {}) => {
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

  const message = (index) => {
    var m = {
      err: {
        type: 'negative',
        message: 'Login failed. Please check your email and password.'
      },
      success: {
        type: 'positive',
        message: 'Login successful. Welcome back!'
      }
    }
    $q.notify({
      type: m[index].index,
      message: m[index].index,
      position: 'bottom-left'
    })
  }

  return {
    saved,
    process,
    $q,
    _,
    auth,
    router,
    message,
    url: {
      asset,
      domain
    }
  }
}
