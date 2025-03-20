import API from 'src/services/service'
import _ from 'lodash'
import Helper from 'src/helper'
export default {
  columns: [
    { name: 'name', label: 'Name', field: 'name', align: 'left' },
    // { name: 'status', label: 'Status', field: 'status', align: 'center' },
    { name: 'action', label: 'Action', field: 'action', align: 'center' }
  ],
  async create (data) {
    return API.create(data)
      .then((respond) => {
        return respond
      })
  },
  async print (data) {
    return API.print(data)
      .then((respond) => {
        return respond
      })
  },
  async update (data, id) {
    return API.update(data, id)
      .then((respond) => {
        return respond
      })
  },
  async get (page, row, filter) {
    var { data: res } = await API.get({ page: page, per_row: row, filter: filter })
    var temp = []
    _.each(res.data, (v) => {
      v.button_mode = 2
      var button = []
      if (Helper.has_permission([{ name: 'view user' }])) {
        button.push({
          label: 'View',
          action: 'edit',
          icon: 'visibility',
          color: 'primary'
        })
        button.push({
          label: 'Permission',
          action: 'view',
          icon: 'settings',
          color: 'primary'
        })
      }
      v.button = button
      v.more = {
        name: 'user',
        data: []
      }
      temp.push(v)
    })
    return {
      data: temp,
      pagination: {
        current_page: res.current_page,
        per_page: res.per_page,
        total: res.total
      }
    }
  },
  formatUser (props) {
    var a = props
    var p = a.profile
    return p.first_name + ' ' + p.last_name
  },
  randomPassword (length) {
    let result = ''
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    const charactersLength = characters.length
    let counter = 0
    while (counter < length) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength))
      counter += 1
    }
    return result
}
}
