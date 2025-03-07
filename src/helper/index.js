
import { Notify } from 'quasar'
import { useAuthStore } from 'src/stores/auth'
import DrawerMenu from 'src/helper/drawer-menu'
import _ from 'lodash'
export default {
  checkAuth () {
    const authStore = useAuthStore()
    return authStore.token
  },
  errrMessage (message) {
    Notify.create({
      type: 'negative',
      message,
      position: 'bottom-left'
    })
  },
  has_permission (params) {
    var list = useAuthStore.permission
    var temp = []
    _.each(params, (v) => {
      var f = _.filter(list, { name: v.name })
      if (!_.isEmpty(f)) {
        temp.push(f)
      }
    })
    if (_.isEmpty(temp)) {
      return false
    } else {
      return true
    }
  },
  drawer_menu (link) {
    var data = DrawerMenu.drawer_menu()
    var result = []
    var check = false
    _.each(data, (v) => {
      if (v.props.link === link.path) {
        check = true
      } else {
        result = _.filter(v.item, { link: link.path })
        if (result.length > 0) {
          if (result[0].can) {
            check = true
          }
        }
      }
    })
    return check
  }
}
