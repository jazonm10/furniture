
import { Notify, setCssVar, Dialog } from 'quasar'
import { useAuthStore } from 'src/stores/auth'
import DrawerMenu from 'src/helper/drawer-menu'
import _ from 'lodash'
import Router from 'src/router/index'
export default {
  checkAuth () {
    const authStore = useAuthStore()
    return authStore.token
  },
  errMessage (message) {
    Notify.create({
      type: 'negative',
      message,
      position: 'bottom-left'
    })
  },
  successMessage (message) {
    Notify.create({
      type: 'positive',
      message,
      position: 'bottom-left'
    })
  },
  has_permission (params) {
    const authStore = useAuthStore()
    var list = authStore.permission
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
  },
  isDarkMode (mode) {
    if (mode) {
      return {
        darkModeHeaderStyle: 'border-bottom: solid grey 1px; background: #242526;',
        darkModeDrawerStyle: 'border-right: solid grey 1px; background: #242526;',
        darkModeRightDrawerStyle: 'border-left: solid grey 1px; background: #242526;',
        darkModeMenuButtonStyle: 'border-radius: 10px; margin: 10px; background: rgba(255, 255, 255, 0.2);',
        darkModeMenuInnerButtonStyle: 'border-radius: 10px; margin: 10px; background: rgba(255, 255, 255, 0.1);',
        darkModeMenuButtonClass: 'shadow-1 overflow-hidden',
        darkModeContainerStyle: 'background: #18191a;',
        darkModeProfileStyle: 'background: #18191a; border: grey solid 1px; border-radius: 10px;',
        darkModeButtonStyle: 'border-radius: 7px; background: rgba(225, 225, 225, 0.2);',
        darkModeTableStyle: 'border-radius: 10px; color: white; border: grey solid 1px;',
        darkModeGridTableStyle: 'border-radius: 10px; color: white;',
        darkModeGridContainerStyle: 'background: #18191a; border: grey solid 1px;',
        darkModePreferrence: 'background: #242526; border: grey solid 1px;',
        primary: 'background: #18191a;',
        secondary: 'background: #242526; border: grey solid 1px;',
        darkModeFormHeader: 'background: #242526; border-bottom: grey solid 1px;',
        darkModeFormInput: 'grey-4'
      }
    } else {
      return {
        darkModeHeaderStyle: '',
        darkModeDrawerStyle: 'background: rgba(8,64,101,1);',
        darkModeMenuButtonStyle: 'border-radius: 5px; margin: 10px; background: rgba(255, 255, 255, 0);',
        darkModeMenuInnerButtonStyle: 'border-radius: 10px; margin: 10px;',
        darkModeMenuButtonClass: 'text-white',
        darkModeContainerStyle: 'background: #fafafa;',
        darkModeProfileStyle: 'border-radius: 10px; border: #fafafa solid 3px; background: #fafafa;',
        darkModeButtonStyle: 'border-radius: 7px; background: #fafafa',
        darkModeTableStyle: 'border-radius: 10px; background: #fafafa;',
        darkModeGridTableStyle: 'border-radius: 10px; background: #fafafa;',
        darkModeGridContainerStyle: 'border-radius: 10px; background: #fafafa;',
        darkModePreferrence: '',
        primary: '',
        secondary: '',
        darkModeFormHeader: '',
        darkModeFormInput: ''
      }
    }
  },
  setInputThemeColor (params) {
    setCssVar('primary', '#1976D2')
    if (params) {
      setCssVar('primary', params)
    }
  },
  setDarkThemeColor (params) {
    setCssVar('button-theme', '#1976D2')
    if (params) {
      setCssVar('button-theme', params)
    }
  },
  data_uri_to_file (data) {
    const splitDataURI = data.split(',')
    const byteString = splitDataURI[0].indexOf('base64') >= 0 ? atob(splitDataURI[1]) : decodeURI(splitDataURI[1])
    const mimeString = splitDataURI[0].split(':')[1].split(';')[0]
    const ia = new Uint8Array(byteString.length)
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i)
    }
    var blob = new Blob([ia], { type: mimeString })
    return this.blob_to_file(blob)
  },
  dataURLtoFile (dataUrl, filename) {
    const arr = dataUrl.split(','),
      mime = arr[0].match(/:(.*?);/)[1],
      bstr = atob(arr[1]),
      n = bstr.length,
      u8arr = new Uint8Array(n)
  
    for (let i = 0; i < n; i++) {
      u8arr[i] = bstr.charCodeAt(i)
    }
  
    return new File([u8arr], filename, { type: mime })
  },
  base64ToFile (base64, filename, mimeType) {
    const arr = base64.split(',')
    const byteString = atob(arr[1]) // Decode base64
    const mime = arr[0].match(/:(.*?);/)[1] || mimeType
    const uint8Array = new Uint8Array(byteString.length)

    for (let i = 0; i < byteString.length; i++) {
        uint8Array[i] = byteString.charCodeAt(i)
    }

    return new File([uint8Array], filename, { type: mime })
  },
  sessionExpire () {
    Dialog.create({
      title: 'Session Expire!',
      message: 'Would you like to login?',
      cancel: false,
      persistent: true
    }).onOk(() => {
      const authStore = useAuthStore()
      authStore.setClear()
      setTimeout(() => {
        Router().replace('/')
        setTimeout(() => {
          window.location.reload()
        }, 100)
      }, 500)
    })
  },
  darkMode () {
    return {
      button: 'background: rgba(255, 255, 255, 0.2);',
      itemList: 'background: #242526; border: grey solid 1px;',
    }
  },
  checkFields (fields, required) {
    var err = {}
    _.each(fields, (value, index) => {
      if (required.includes(index)) {
        if (!value) {
          err[index] = 'Require Fields'
        }
      }
      console.log('index', index, 'value', value)
    })
    return {
      err,
      is_err: !_.isEmpty(err)
    }
  }
}
