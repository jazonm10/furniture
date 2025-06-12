import _ from 'lodash'
import { ref, computed } from 'vue'
import { useApi } from 'src/composables/useAPI'
import { Dark } from 'quasar'
import moment from 'moment'
export function useFunction({
  url, formatTable
}) {

  const {
    saved,
    fetch,
    $q
  } = useApi()

  const dialog = ref(false)
  const maximizedToggle = ref(false)
  const loading = ref(false)

  const data = ref({
    rows: [],
    columns: []
  })

  const form = ref({})
  const defaultForm = ref({})

  const mode = ref('create')

  const pagination = ref({
    page: 1,
    rowsPerPage: 15,
    rowsNumber: 100,
    descending: false,
    sortBy: null
  })

  const filter = ref('')

  const error = ref({})

  const _default = ({
    form: _form
  }) => {
    // console.log('form sss', _form)
    // console.log('url', url)
    form.value = _form
    defaultForm.value = _.clone(_form)
  }

  const clear = () => {
    clearError()
    form.value = _.clone(defaultForm.value)
  }

  const clearError = (index = '') => {
    if (index) {
      delete error.value[index]
    } else {
      error.value = {}
    }
  }

  const refresh = () => {
    error.value = _.clone(defaultForm.value)
  }

  const action = ({ action, data }) => {
    console.log('action', action)
    mode.value = action
    if (action === 'create') {
      clear()
      form.value = data
      dialog.value = true
    } else if (action === 'edit') {
      clear()
      form.value = data
      dialog.value = true
    }
  }
  
  const save = async (params) => {
    return saved(params, url)
      .then((res) => {
        clear()
        dialog.value = false
        $q.notify({
          type: 'positive',
          message: 'Successfully added!'
        })
        return res
      })
      .catch((err) => {
        $q.loading.hide()
        console.log('err', err.response)
        if (err.response.status === 422) {
          error.value = err.response.data.errors
          loading.value = false
          $q.notify({
            type: 'negative',
            message: 'Some field is required.'
          })
          return err.response
        }
      })
  }

  const paginate = async ({
    pagination: _pagination,
    filter: _filter,
    filter_date: _filter_date
  }) => {
    // console.log('filter', filter)
    loading.value = true
    var page = _pagination
    return fetch({
      page: page.page,
      per_row: page.rowsPerPage,
      filter: _filter,
      filter_date: _filter_date
    }, url)
      .then((res) => {
        const { data: _data, current_page, per_page, total } = res.data
        pagination.value = {
          page: current_page,
          rowsPerPage: per_page,
          rowsNumber: total,
          descending: false,
          sortBy: null
        }
        // console.log('pagination', pagination.value, _data)
        filter.value = _filter
        loading.value = false
        if (typeof formatTable === 'function') {
          formatTable(_data) // like emit('submit')
        }
        return _data
      })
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

  const isDark = computed(() => Dark.isActive)

  return {
    $q,
    dialog,
    maximizedToggle,
    loading,
    error,
    mode,
    filter,
    data,
    form,
    pagination,
    _default,
    clear,
    clearError,
    refresh,
    action,
    save,
    paginate,
    fetch,
    saved,
    handleError,
    handleSuccess,
    isDark,
    moment
  }
}
