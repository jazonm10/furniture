import { ref, computed } from 'vue'

import _ from 'lodash'

import Helper from 'src/helper/index'

import { useAuthStore } from 'src/stores/auth'
const authStore = useAuthStore()

import { useCRUD } from 'src/composables/crud'

export function useVariable(SERVICES) {
  
  const { get, saved } = useCRUD(SERVICES)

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

  const clearError = (index = '') => {
    if (index) {
      delete error.value[index]
    } else {
      error.value = {}
    }
  }

  const tableDataFormat = (data, properties) => {
    var tempParent = []
    _.each(data, (value) => {
      var button = []
      var tempChild = {}
      tempChild = value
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
    console.log('tableDataFormat', tempParent)
    return tempParent
  }

  const actionTable = (params) => {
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

  const clear = () => {
    // console.log('clear', form)
    // _.each(form.value, (value) => {
    //   console.log('clear', value)
    //   form.value[value] = ''
    // })
    form.value = model.value
  }

  const validateAndSave = () => {
    saved(form.value)
      .then((res) => {
        console.log(res)
        paginateTable({
          pagination: pagination.value,
          filter: filter.value
        })
        clear()
        dialog.value = false
      })
  }

  const paginateTable = async (params) => {
    var page = params.pagination
    return get({
      page: page.page,
      per_row: page.rowsPerPage,
      filter: params.filter
    })
      .then((res) => {
        console.log('res', res)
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

  const darkTheme = computed(() => {
    return authStore.settings.is_dark
  })
  
  const headerTheme = computed(() => {
    return authStore.settings.theme_header
  })
  
  const buttonTheme = computed(() => {
    return authStore.settings.theme_button
  })
  
  const darkMode = computed(() => {
    return Helper.darkMode()
  })

  return {
    model,
    form,
    dialog,
    maximizedToggle,
    mode,
    pagination,
    actionTable,
    validateAndSave,
    paginateTable,
    tableData,
    tableButton,
    tableDataFormat,
    filter,
    loading,
    error,
    clearError,
    darkTheme,
    headerTheme,
    buttonTheme,
    darkMode
  }
}