<template>
  <div>
    <DataTable
      :title="'User'"
      :data="data"
      @paginate="paginate"
      @action="action"
      :loading="loading"
      :pagination="pagination"
    />
  </div>
</template>

<script>
import DataTable from 'src/components/table/index.vue'
import API from 'src/pages/user/data'
export default {
  name: 'userPage',
  data () {
    return {
      data: {
        rows: [],
        columns: API.columns
      },
      form: {},
      filter: '',
      loading: false,
      mode: 'create',
      dialog: false,
      pagination: {
        page: 1,
        rowsPerPage: 7,
        rowsNumber: 100,
        descending: false,
        sortBy: null
      }
    }
  },
  methods: {
    async paginate (p) {
      console.log('tag ====> d', p)
      this.loading = true
      var page = p.pagination
      var data = await API.get(page.page, page.rowsPerPage, this.filter)
      console.log('tag ====> data', data)
      this.pagination = {
        page: data.pagination.current_page,
        rowsPerPage: data.pagination.per_page,
        rowsNumber: data.pagination.total,
        descending: false,
        sortBy: null
      }
      this.filter = p.filter
      this.data.rows = data.data
      this.loading = false
    },
    action (a) {
      console.log('branch action', a)
      this.mode = a.action
      if (a.action === 'create') {
        this.clear()
        this.dialog = true
      } else if (a.action === 'edit') {
        this.clear()
        this.form = a.data
        this.dialog = true
      }
    },
    clear () {
      this.form = {}
    }
  },
  components: {
    DataTable
  }
}
</script>
