import axios from 'axios'
import { useQuasar } from 'quasar'
import _ from 'lodash'
import moment from 'moment'
import { useConfig } from 'src/composables/config'
import { useRouter } from 'vue-router'

import { useVariable } from 'src/composables/variable'
export function useCreateUpdate(params = {}) {
  const { moduleName, formatTable } = params
  const { api, asset, domain } = useConfig()
  const {
    pagination,
    filter,
    loading,
    tableData
  } = useVariable()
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

  const fetch = async (params, url, id, header = {}) => {
    $q.loading.show({
      message: 'Please wait, saving ....'
    })
    if (id) {
      return axios.request({
        url: api + url + '/' + id,
        method: 'GET',
        header,
        params
      })
    }
    return axios.request({
      url: api + url,
      method: 'GET',
      header,
      params
    })
  }

  const paginate = async ({
    pagination: _pagination,
    filter: _filter
  }) => {
    console.log('filter', filter)
    loading.value = true
    var page = _pagination
    return fetch({
      page: page.page,
      per_row: page.rowsPerPage,
      filter: _filter
    }, moduleName)
      .then((res) => {
        console.log('____res', res)
        const { data: _data, current_page, per_page, total } = res.data
        pagination.value = {
          page: current_page,
          rowsPerPage: per_page,
          rowsNumber: total,
          descending: false,
          sortBy: null
        }
        console.log('pagination', pagination.value, _data)
        filter.value = _filter
        loading.value = false
        if (typeof formatTable === 'function') {
          formatTable(_data) // like emit('submit')
        }
        $q.loading.hide()
        return _data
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
    fetch,
    $q,
    _,
    moment,
    auth,
    router,
    message,
    url: {
      asset,
      domain
    },
    paginate,
    pagination,
    filter,
    loading,
    tableData
  }
}
