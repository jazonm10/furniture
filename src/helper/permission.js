
import _ from 'lodash'
export default {
  permission_list () {
    var p = {}
    p.user = ['menu user', 'create user', 'edit user', 'view user', 'manage user password', 'manage user permission']
    p.appointment = ['menu appointment', 'create appointment', 'edit appointment', 'view appointment']
    p.patient = ['menu patient', 'create patient', 'edit patient', 'view patient']
    p.patient_medical_record = ['menu patient medical record', 'create patient medical record', 'edit patient medical record', 'view patient medical record']
    p.patient_notes = ['menu patient notes', 'create patient notes', 'edit patient notes', 'view patient notes']
    p.fee = ['menu fee', 'create fee', 'edit fee', 'view fee']
    p.patient_fee = ['menu patient fee', 'create patient fee', 'edit patient fee', 'view patient fee']
    p.insurance = ['menu insurance', 'create insurance', 'edit insurance', 'view insurance']
    p.medical_certificate = ['menu medical certificate', 'create medical certificate', 'edit medical certificate', 'view medical certificate']
    p.prescription = ['menu prescription', 'create prescription', 'edit prescription', 'view prescription']
    p.laboratory_request = ['menu laboratory request', 'create laboratory request', 'edit laboratory request', 'view laboratory request']
    p.payment_type = ['menu payment type', 'create payment type', 'edit payment type', 'view payment type']
    p.service = ['menu service', 'create service', 'edit service', 'view service']

    p.supplier = ['menu supplier', 'create supplier', 'edit supplier', 'view supplier']
    p.customer = ['menu customer', 'create customer', 'edit customer', 'view customer']
    p.warehouse = ['menu warehouse', 'create warehouse', 'edit warehouse', 'view warehouse']
    p.product = ['menu product', 'create product', 'edit product', 'view product']
    p.inventory = ['menu inventory', 'create inventory', 'edit inventory', 'view inventory']
    p.show_room = ['menu show room', 'create show room', 'edit show room', 'view show room']
    p.dispatch = ['menu dispatch', 'create dispatch', 'edit dispatch', 'view dispatch']
    p.receiving = ['menu receiving', 'create receiving', 'edit receiving', 'view receiving']

    p.setting = ['menu setting', 'create setting', 'edit setting', 'view setting']
    return p
  },
  format (b, permission) {
    var d = {}
    var p = this.permission_list()
    d.User = this.has_permission(p.user, permission, b)
    d.Appointment = this.has_permission(p.appointment, permission, b)
    d.Service = this.has_permission(p.service, permission, b)
    d.Patient = this.has_permission(p.patient, permission, b)
    d['Patient Medical Record'] = this.has_permission(p.patient_medical_record, permission, b)
    d['Patient Notes'] = this.has_permission(p.patient_notes, permission, b)
    d['Patient Fee'] = this.has_permission(p.patient_fee, permission, b)
    d.Insurance = this.has_permission(p.insurance, permission, b)
    d['Medical Certificate'] = this.has_permission(p.medical_certificate, permission, b)
    d.Prescription = this.has_permission(p.prescription, permission, b)
    d.Supplier = this.has_permission(p.supplier, permission, b)
    d.Customer = this.has_permission(p.customer, permission, b)
    d.Warehouse = this.has_permission(p.warehouse, permission, b)
    d['Show Room'] = this.has_permission(p.show_room, permission, b)
    d.Dispatch = this.has_permission(p.dispatch, permission, b)
    d.Receiving = this.has_permission(p.receiving, permission, b)
    d.Setting = this.has_permission(p.setting, permission, b)

    var format = {}
    _.each(d, (v, index) => {
      if (!_.isEmpty(v)) {
        // console.log('ssssssssssssss', v)
        format[index] = {
          data: v
        }
      }
    })
    return format
  },
  current_permission (permission) {
    var d = this.permission_list()
    var curr = (current, permissions) => {
      var temp = {}
      _.each(current, (value, index) => {
        var t = []
        _.each(value, (v) => {
          var result = _.filter(permissions, (p) => {
            return v === p.name
          })
          if (!_.isEmpty(result)) {
            t.push(v)
          }
        })
        temp[index] = t
      })
      return temp
    }
    var clean = (permissions) => {
      var temp = {}
      _.each(permissions, (value, index) => {
        if (!_.isEmpty(value)) {
          temp[index] = value
        }
      })
      return temp
    }

    var formatcurrent = curr(d, permission)
    return clean(formatcurrent)
  },
  populate_permission (permission) {
    var temp = []
    _.each(permission, (v) => {
      temp.push(v.name)
    })
    return temp
  },
  update_permission_give_permission (current, update) {
    var temp = {
      give: [],
      revoke: []
    }
    _.each(update, (value) => {
      var result = _.filter(current, (permission) => {
        return value === permission
      })
      if (!_.isEmpty(result)) {
        temp.give.push(result[0])
      } else {
        temp.revoke.push(value)
      }
    })
    return temp
  },
  header_permission_select (current, update) {
    var temp = {}
    _.each(current, (value, index) => {
      temp[index] = true
      _.each(value, (v) => {
        var result = _.filter(update, (permission) => {
          return v === permission.name
        })
        if (_.isEmpty(result)) {
          temp[index] = false
        }
      })
    })
    return temp
  },
  select_header_permission_select (current, update) {
    var temp = true
    _.each(current, (value) => {
      var result = _.filter(update, (permission) => {
        return value === permission
      })
      if (_.isEmpty(result)) {
        temp = false
      }
    })
    return temp
  },
  permssion_format (b) {
    var temp = []
    _.each(b, (v) => {
      temp.push(v.name)
    })
    return temp
  },
  permssion_check_box_format (b) {
    var temp = []
    _.each(b.permissions, (v) => {
      temp.push(v.id)
    })
    return temp
  },
  has_permission (params, permission, b) {
    var f = (a, b) => {
      var c = []
      _.each(a, (v) => {
        var d = _.filter(b, { name: v })
        if (!_.isEmpty(d)) {
          c.push(d[0])
        }
      })
      return c
    }
    var data = []
    _.each(f(params, permission), (v) => {
      var f = _.filter(b, { name: v.name })
      var s = {}
      if (!_.isEmpty(f)) {
        s = f[0]
        s.value = true
      } else {
        s.name = v.name
        s.value = false
      }
      data.push(s)
    })
    return data
  }
}
