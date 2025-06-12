import _ from 'lodash'

import moment from 'moment'

import Helper from 'src/helper/index'

import { useCRUD } from 'src/composables/crud'
import { useFormatter } from 'src/composables/formatter'

import { ref, reactive } from 'vue'

import { useQuasar } from 'quasar'

import config from 'src/services/config'
var url = config.domain + '/drive/patient/'

export function useFunction(SERVICES) {

  const $q = useQuasar()
  
  const { get, saved, savedWithFile, getCustom } = useCRUD(SERVICES)
  const { patientAge, patientBirthdate, patientGender } = useFormatter()

  const model = reactive({})
  
  const form = ref({})

  const dialog = ref(false)
  const maximizedToggle = ref(false)
  
  const mode = ref('create')
  
  const pagination = ref({
    page: 1,
    rowsPerPage: 12,
    rowsNumber: 100,
    descending: false,
    sortBy: null
  })
  
  const tableData = ref({
    rows: [],
    columns: []
  })

  const tableButton = ref({})
  
  const filter = ref('')
  const loading = ref(false)
  const error = ref({})


  const clear = () => {
    console.log('model.value', model.value)
    form.value = _.clone(model.value)
  }

  const clearError = (index = '') => {
    if (index) {
      delete error.value[index]
    } else {
      error.value = {}
    }
  }
  
  const createNew = () => {
    clear()
    dialog.value = true
  }

  const tableDataCustom = ref({})

  const tableDataCustomFormat = (params) => {
    const formatName = (data, index) => {

      const [lastKey, firstKey, middleKey] = index

      const lastName = data[lastKey]?.trim?.()
      const firstName = data[firstKey]?.trim?.()
      const middleName = data[middleKey]?.trim?.()

      const nameParts = []

      if (lastName) nameParts.push(lastName)

      if (firstName || middleName) {
        const firstMiddle = [firstName, middleName].filter(Boolean).join(' ')
        nameParts.push(firstMiddle)
      }

      return nameParts.join(', ')
    }
    // const formatName = (indexes, params) => {
    //   var temp = ''
    //   _.each(indexes, (value, index) => {
    //     if (index === indexes.length - 1) {
    //       temp += params[value]
    //     } else {
    //       if (index === 0) {
    //         temp += params[value] + ', '
    //       } else {
    //         if (params[value] && params[value] !== '') {
    //           temp += params[value] + ' '
    //         }
    //       }
    //     }
    //   })
    //   return temp
    // }
    _.each(tableDataCustom.value, (value, index) => {
      if (index === 'format_name') {
        if (value.is) {
          params[value.name] = formatName(params, value.index)
        }
      }
      if (index === 'format_date') {
        if (value.is) {
          params[value.name] = patientBirthdate(params).format_date_of_birth
        }
      }
      if (index === 'format_link') {
        params.format_url = {
          url: '',
          id: 0,
          file_id: 0,
          data: {}
        }
        if (value.is) {
          if (!_.isEmpty(params.media)) {
            var m = params.media[0]
            params.format_url = {
              url: url + m.id + '/' + m.file_name,
              id: params.id,
              file_id: m.id,
              data: m
            }
          }
        }
      }
      if (index === 'format_age') {
        if (value.is) {
          params[value.name] = patientAge(params).format_age
        }
      }
      if (index === 'format_avatar') {
        if (value.is) {
          params[value.name] = patientGender(params).avatar
        }
      }
    })
    return params
  }

  const tableDataFormat = (params, properties) => {
    var tempParent = []
    _.each(params, (value) => {
      var button = []
      var tempChild = {}
      tempChild = tableDataCustomFormat(value)
      _.each(properties, (prop) => {
        tempChild.button_mode = 2
        if (prop.has_permission) {
          if (Helper.has_permission([{ name: prop.permission }])) {
            button.push({
              label: prop.label,
              action: prop.action,
              icon: prop.icon,
              color: prop.color
            })
          } else {
            button.push({
              label: prop.label,
              action: prop.action,
              icon: prop.icon,
              color: prop.color
            })
          }
        }
      })
      tempChild.button = button
      tempParent.push(tempChild)
    })
    return tempParent
  }

  const tableAction = (params) => {
    console.log('branch action', params)
    mode.value = params.action
    if (params.action === 'create') {
      clear()
      dialog.value = true
    } else if (params.action === 'edit') {
      clear()
      form.value = params.data
      dialog.value = true
    }
  }

  const save = async (isTableRefresh = true) => {
    $q.loading.show({
      message: 'Please wait, saving ....'
    })
    return saved(form.value)
      .then((res) => {
        console.log(res)
        if (isTableRefresh) {
          tablePaginate({
            pagination: pagination.value,
            filter: filter.value
          })
        }
        clear()
        dialog.value = false
        $q.loading.hide()
        $q.notify({
          type: 'positive',
          message: 'Successfully saved',
          position: 'bottom-left'
        })
        return res
      })
      .catch((err) => {
        $q.loading.hide()
        if (err.response.status === 422) {
          error.value = err.response.data.errors
          loading.value = false
          $q.notify({
            type: 'negative',
            message: err.response.data.message,
            icon: 'warning',
            timeout: 3000,
            position: 'bottom-left'
          })
          return err.response.status
        }
        return err
      })
  }

  const saveWithFile = async (isDialog = true, isRefresh = true) => {
    const formData = new FormData()
    _.each(form.value, (value, index) => {
      if (index === 'files') {
        _.each(value, (files) => {
          formData.append('files[]', files)
        })
      } else {
        formData.append(index, value)
      }
    })
    $q.loading.show({
      message: 'Please wait, saving ....'
    })
    return savedWithFile(formData, form.value.id)
      .then((res) => {
        console.log(res)
        if (isRefresh) {
          tablePaginate({
            pagination: pagination.value,
            filter: filter.value
          })
        }
        clear()
        if (isDialog) {
          dialog.value = false
        }
        $q.notify({
          type: 'positive',
          message: 'Successfully saved',
          position: 'bottom-left'
        })
        $q.loading.hide()
        return res
      })
      .catch((err) => {
        $q.loading.hide()
        if (err.response.status === 422) {
          error.value = err.response.data.errors
          loading.value = false
          $q.notify({
            type: 'negative',
            message: err.response.data.message,
            icon: 'warning',
            timeout: 3000,
            position: 'bottom-left'
          })
          return err.response.status
        }
        return err
      })
  }

  const saveNoDialog = async () => {
    return saved(form.value)
      .then((res) => {
        console.log(res)
      })
  }

  const refresh = () => {
    tablePaginate({
      pagination: pagination.value,
      filter: filter.value
    })
  }

  const totalData = ref(0)

  const tablePaginate = async (params) => {
    console.log('tablePaginate', params)
    var page = params.pagination
    return get({
      page: page.page,
      per_row: page.rowsPerPage,
      filter: params.filter
    })
      .then((res) => {
        tableData.value.rows = tableDataFormat(res.data, tableButton.value)
        filter.value = params.filter
        loading.value = false
        pagination.value = {
          page: res.current_page,
          rowsPerPage: res.per_page,
          rowsNumber: res.total,
          descending: false,
          sortBy: null
        }
        totalData.value = res.total
      })
  }

  const refreshList = async (params) => {
    return get(params)
      .then((res) => {
        return res
      })
  }

  const search = async (filter, custom) => {
    return getCustom({
      page: 1,
      per_row: 7,
      filter
    }, custom)
      .then((r) => {
        var temp = []
        _.each(r, (v) => {
          v.label = v.properties
          v.value = v.id
          temp.push(v)
        })
        return temp
      })
  }

  const tableGridView = ref(false)
  const tableGridViewList = ref([])

  return {
    $q,
    model,
    form,
    dialog,
    maximizedToggle,
    mode,
    pagination,
    tableData,
    tableDataCustom,
    tableButton,
    filter,
    loading,
    error,
    save,
    saveWithFile,
    saveNoDialog,
    search,
    tableAction,
    tablePaginate,
    tableDataFormat,
    clearError,
    clear,
    createNew,
    refresh,
    refreshList,
    totalData,
    tableGridView,
    tableGridViewList,
    moment,
    patientGender
  }
}
