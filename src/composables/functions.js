import _ from 'lodash'

import Helper from 'src/helper/index'

import { useCRUD } from 'src/composables/crud'

import { ref } from 'vue'

import moment from 'moment'

export function useFunction(SERVICES) {
  
  const { get, saved, getCustom } = useCRUD(SERVICES)

  const model = ref({})
  
  const form = ref({})

  const dialog = ref(false)
  const maximizedToggle = ref(false)
  
  const mode = ref('create')
  
  const pagination = ref({
    page: 1,
    rowsPerPage: 7,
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

  const createNew = () => {
    clear()
    dialog.value = true
  }

  const clear = () => {
    form.value = model.value
  }

  const clearError = (index = '') => {
    if (index) {
      delete error.value[index]
    } else {
      error.value = {}
    }
  }

  const tableDataCustom = ref({})

  const tableDataCustomFormat = (params) => {
    const formatName = (indexes, params) => {
      var temp = ''
      _.each(indexes, (value, index) => {
        if (index === indexes.length - 1) {
          temp += params[value]
        } else {
          temp += params[value] + ' '
        }
      })
      return temp
    }
    _.each(tableDataCustom.value, (value, index) => {
      if (index === 'format_name') {
        if (value.is) {
          params[value.name] = formatName(value.index, params)
        }
      }
      if (index === 'format_date') {
        if (value.is) {
          params[value.name] = moment(params[value.index]).format('LL')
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

  const save = () => {
    saved(form.value)
      .then((res) => {
        console.log(res)
        tablePaginate({
          pagination: pagination.value,
          filter: filter.value
        })
        clear()
        dialog.value = false
      })
  }

  const saveWithFile = async (header, isDialog = true) => {
    const formData = new FormData()
    _.each(form.value, (value, index) => {
      formData.append(index, value)
    })
    return saved(formData, header)
      .then((res) => {
        console.log(res)
        tablePaginate({
          pagination: pagination.value,
          filter: filter.value
        })
        clear()
        if (isDialog) {
          dialog.value = false
        }
      })
      .catch((err) => {
        return err
      })
  }

  const saveNoDialog = async () => {
    return saved(form.value)
      .then((res) => {
        console.log(res)
      })
  }

  const tablePaginate = async (params) => {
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

  return {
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
    createNew
  }
}
