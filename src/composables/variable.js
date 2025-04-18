import { ref, reactive } from 'vue'
export function useVariable() {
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

  return {
    model,
    form,
    dialog,
    maximizedToggle,
    mode,
    pagination,
    tableData,
    tableButton,
    filter,
    loading,
    error
  }
}
