import axios from 'axios'
import { ref, computed } from 'vue'
import { useQuasar, Dark } from 'quasar'
import _ from 'lodash'
import moment from 'moment'
import { useConfig } from 'src/composables/config'
export function useApi() {

  const { api } = useConfig()
  const $q = useQuasar()

  const saved = async (data, url, header = {}) => {
    console.log('saved', data)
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

  const savedForm = async (data, url, header = {}) => {
    console.log('saved', data);
    const formData = new FormData();
    _.each(data, (value, index) => {
      formData.append(index, value);
    });
    
    if (data.id) {
      formData.append('_method', 'PUT'); // Laravel method spoof
    }

    $q.loading.show({
      message: 'Please wait, saving ....'
    });
    
    return axios.request({
      url: api + url + (data.id ? '/' + data.id : ''),
      method: 'POST',
      header,
      data: formData
    })

    // if (data.id) {
    //   // Update
    //   return axios.request({
    //     url: api + url + '/' + data.id,
    //     method: 'PUT',
    //     header,
    //     data: formData
    //   })
    // } else {
    //   // Create
    //   return axios.request({
    //     url: api + url,
    //     method: 'POST',
    //     header,
    //     data: formData
    //   })
    // }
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
      message: 'Please wait, processing ....'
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

  const custom = async (params = {}, url, method = 'GET') => {
    return axios.request({
      url,
      method,
      params
    })
  }

  return {
    saved,
    savedForm,
    fetch,
    process,
    deleted,
    $q,
    _,
    moment,
    custom
  }
}

export function useVariables() {
  const $q = useQuasar()
  const dialog = ref(false)
  const maximizedToggle = ref(false)
  const loading = ref(false)
  const error = ref({})

  const clearError = (index = '') => {
    if (index) {
      delete error.value[index]
    } else {
      error.value = {}
    }
  }

   const handleError = (err) => {
    $q.loading.hide()
    console.log('err', err.response)
    if (err.response.status === 422) {
      error.value = err.response.data.errors
      loading.value = false
      $q.notify({
        type: 'negative',
        message: err.response.data.message,
        position: 'bottom-left'
      })
    }
  }

  const handleSuccess = () => {
    $q.loading.hide()
    $q.notify({
      type: 'positive',
      message: 'Successfully saved!',
      position: 'bottom-left'
    })
    dialog.value = false
  }

  const formFormat = (params) => {
    const formData = new FormData()
    _.each(params, (value, index) => {
      formData.append(index, value)
    })
    return formData
  }

  const isDark = computed(() => Dark.isActive)

  return {
    dialog,
    maximizedToggle,
    loading,
    error,
    clearError,
    handleError,
    handleSuccess,
    isDark,
    formFormat,
    moment,
    $q
  }
}
import xlsx from 'xlsx'
export function useHelper() {

  const { asset } = useConfig()
  const readFile = (file) => {
    return new Promise((resolve, reject) => {
      var reader = new FileReader()
      reader.addEventListener('loadend', (e) => resolve(e.target.result))
      reader.addEventListener('error', reject)
      reader.readAsArrayBuffer(file)
    })
  }

  const getAsByteArray = async (file) => {
    return new Uint8Array(await readFile(file))
  }

  const exportExcel = (data, model) => {
    var workBook = xlsx.utils.book_new()
    var workSheet = xlsx.utils.json_to_sheet(data)
    xlsx.utils.book_append_sheet(workBook, workSheet)
    xlsx.writeFile(workBook, model + '-' + moment().format('MM-DD-YYYY-HHmmss') + '.xlsx')
  }

  const importExcel = async (file, header) => {
    const byteFile = await getAsByteArray(file)
    const workbook = xlsx.read(byteFile)
    const worksheet = workbook.Sheets[workbook.SheetNames[0]]
    const data = xlsx.utils.sheet_to_json(worksheet, { header: 1 })
    console.log('header', header)
    console.log('import_excel', data)
    var row = []
    data.map((v, i) => {
      if (i !== 0) {
        var r = {}
        header.map((hv, hi) => {
          r[hv] = v[hi]
        })
        row.push(r)
      }
    })
    console.log('row', row)
    return row
  }

  const imageFormatter = (v, module) => {
    const url = asset + '/' + module + '/'
    let img = {
      url: '',
      id: 0,
      file_id: 0,
      data: {}
    }
    if (!_.isEmpty(v.media)) {
      const m = v.media[0]
      img = {
        url: url + m.id + '/' + m.file_name,
        id: v.id,
        file_id: m.id,
        data: m
      }
    }
    return img
  }

  const monthTagalog = (props) => {
    var result = ''
    switch (props) {
      case 'January':
        result = 'Enero'
        break
      case 'February':
        result = 'Pebrero'
        break
      case 'March':
        result = 'Marso'
        break
      case 'April':
        result = 'Abril'
        break
      case 'May':
        result = 'Mayo'
        break
      case 'June':
        result = 'Hunyo'
        break
      case 'July':
        result = 'Hulyo'
        break
      case 'August':
        result = 'Agosto'
        break
      case 'September':
        result = 'Setyembre'
        break
      case 'October':
        result = 'Oktubre'
        break
      case 'November':
        result = 'Nobyembre'
        break
      case 'December':
        result = 'Disyembre'
        break
      default:
        break
    }
    return result
  }
  
  return {
    moment,
    exportExcel,
    importExcel,
    imageFormatter,
    monthTagalog
  }
}