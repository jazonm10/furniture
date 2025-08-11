import API from 'src/services/user'
import _ from 'lodash'
import Helper from 'src/helper'

// import config from 'src/services/config'
// var url = config.domain + '/drive/profile/'

import ___API from 'src/services/api'
export default {
  columns: [
    { name: 'email', label: 'Email', field: 'email', align: 'left' },
    { name: 'full_name', label: 'Name', field: 'full_name', align: 'left' },
    { name: 'address', label: 'Address', field: 'address', align: 'left' },
    { name: 'contact', label: 'Contact', field: 'contact', align: 'left' },
    { name: 'format_warehouse', label: 'Warehouse', field: 'format_warehouse', align: 'center' },
    { name: 'format_show_room', label: 'Show Room', field: 'format_show_room', align: 'center' },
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
      var profile = v.profile
      v.format_show_room = v.show_room ? v.show_room.name : 'NOT ASSIGNED'
      v.format_warehouse = v.warehouse ? v.warehouse.name : 'NOT ASSIGNED'
      if (profile) {
        v.first_name = profile.first_name
        v.middle_name = profile.middle_name
        v.last_name = profile.last_name
        v.gender = profile.gender
        v.birth_date = profile.birth_date
        v.contact_number = profile.contact_number
        v.permanent_address = profile.permanent_address
        v.present_address = profile.present_address
        v.full_name = profile.first_name + ' ' + profile.last_name
        v.format_url = {
          url: '',
          id: 0,
          file_id: 0,
          data: {}
        }
        if (!_.isEmpty(profile.media)) {
          var m = profile.media[0]
          v.format_url = {
            url: m.original_url,
            id: profile.id,
            file_id: m.id,
            data: m
          }
        }
      }
      v.button_mode = 2
      var button = []
      if (Helper.has_permission([{ name: 'view user' }])) {
        button.push({
          label: 'View',
          action: 'edit',
          icon: 'visibility',
          color: 'primary'
        })
      }
      if (Helper.has_permission([{ name: 'manage user password' }])) {
        button.push({
          label: 'Password',
          action: 'manage_password',
          icon: 'vpn_key',
          color: 'primary'
        })
      }
      if (Helper.has_permission([{ name: 'manage user permission' }])) {
        button.push({
          label: 'Permission',
          action: 'manage_permission',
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
  },
  async role (params) {
    var r = await API.role(params)
    var temp = []
    _.each(r.data, (v) => {
      temp.push({
        label: v.name,
        value: v.name,
        data: v
      })
    })
    return temp
  },
  async getClinic (filter) {
    return ___API.get({
      per_row: 999,
      filter
    }, 'clinic')
      .then((res) => {
        console.log('clinic list', res.data.data)
        const data = res.data.data
        return data.map((v) => {
          v.label = v.name
          v.value = v.id
          return v
        })
      })
  },
  async getWarehouse (filter) {
    return ___API.get({
      per_row: 999,
      filter
    }, 'warehouses')
      .then((res) => {
        const data = res.data.data
        return data.map((v) => {
          v.label = v.name
          v.value = v.id
          return v
        })
      })
  },
  async updatePermission (data, id) {
    return API.updatePermission(data, id)
      .then((respond) => {
        return respond
      })
  },
  async updatePassword (data, id) {
    return API.updatePassword(data, id)
      .then((respond) => {
        return respond
      })
  }
}
