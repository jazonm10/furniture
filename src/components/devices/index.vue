<template>
  <div class="q-pa-xs">
    <q-dialog
      v-model="dialog"
      persistent
      transition-show="slide-left"
      transition-hide="slide-right"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 500px;"
      :dark="dark"
      >
        <q-toolbar class="header-theme">
          <q-toolbar-title class="text-bold text-h5 text-center">
            ENTER ACTIVATION KEY
          </q-toolbar-title>
        </q-toolbar>
          <div class="row" style="padding: 30px;">
            <div class="col-12 text-center" style="font-size: 16px;">
              This allows you to activate your product. You can find your activation key in the bottom of the invoice.
            </div>
            <!-- <div class="col-12" style="font-size: 16px; padding-top: 50px;">
              Enter your activation key:
            </div> -->
            <div class="col-12" style="padding-top: 20px; ">
              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="serialNumber" label="ENTER ACTIVATION KEY" mask="XXXX-XXXX-XXXX-XXXX" placeholder="XXXX-XXXX-XXXX-XXXX" />
            </div>
            <div class="col-12 text-center" style="padding-top: 20px; ">
              <q-btn @click="checkLicense()" label="Enter"  class="button-theme" style="min-width: 400px;" />
            </div>
          </div>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
const secret = 'super-secure-key'

import { useTheme } from 'src/composables/themes'
const {
  dark
} = useTheme()

import { ref, onMounted } from 'vue'

import { useCreateUpdate } from 'src/composables/create-update'

const {
  integrateAPI,
  $q,
  _,
  moment,
  router,
} = useCreateUpdate()
const dialog = ref(false)

const serialNumber = ref('')

const open = () => {
  if ($q.platform.is.electron) {
    validLicense()
  }
}

const uuid = ref('')

const getUUID = async () => {
  uuid.value = await window.device.getUUID()
}

const validateLicense = async () => {
  if ($q.platform.is.electron) {
    if (window.device?.getUUID) {
      uuid.value = await window.device.getUUID()
      integrateAPI.fetch({}, 'setting')
        .then((res) => {
          // console.log('setting', res.data)
          if (res.status === 200) {
            if (!_.isEmpty(res.data)) {
              var setting = res.data[0]
              var result = decrypt(setting.license_key)
              if (result) {
                if (uuid.value === result.uuid) {
                  return integrateAPI.process({
                    device_uuid: uuid.value,
                    serial_key: result.license_key
                  }, 'license/activate-license')
                } else {
                  dialog.value = true
                  $q.dialog({
                    title: 'Error',
                    message: 'Clone Detected!'
                  })
                }
              }
            }
          }
          
          $q.loading.hide()
        })
          .then(() => {
            // if (res.status === 200) {}
            $q.loading.hide()
          })
      // console.log('window.device?.getUUID', uuid.value)
    } else {
      $q.dialog({
        title: 'Error',
        message: 'UUID not available - not running in Electron?'
      })
    }
  }
}

const validLicense = async () => {
  integrateAPI.fetch({}, 'setting')
    .then((res) => {
      var { data: ____data, status } = res
      if (status === 200) {
        if (!_.isEmpty(____data)) {
          if (!_.isEmpty(____data[0].license_key)) {
            try {
              var setting = JSON.parse(decrypt(____data[0].license_key))
              // console.log('setting', setting)
              // console.log('uuid 1', setting.uuid)
              // console.log('uuid 2', uuid.value)
              if (uuid.value === setting.uuid) {
                var daysLeft = moment(setting.expires_at, 'YYYY-MM-DD').diff(moment(), 'days')
                // console.log('daysLeft', daysLeft)
                if (daysLeft < 0) {
                  $q.notify({
                    type: 'negative',
                    message: 'License Expired'
                  })
                  dialog.value = true
                } else if (daysLeft <= 30) {
                  $q.notify({
                    type: 'warning',
                    message: 'License will expire in ' + daysLeft + ' days'
                  })
                }
              } else {
                $q.notify({
                  type: 'negative',
                  message: 'Unregistered Device, Please Contact Support!'
                })
                router.push('/blocked')
                dialog.value = true
              }
            } catch (err) {
              console.log(err)
              $q.notify({
                type: 'negative',
                message: 'Unregistered Device, Please Contact Support!'
              })
              router.push('/blocked')
              dialog.value = true
            }
          } else {
            $q.notify({
              type: 'negative',
              message: 'Unregistered Device, Please Contact Support!',
              position: 'bottom-left'
            })
            router.push('/blocked')
            dialog.value = true
          }
        }
      }
      $q.loading.hide()
    })
}

const checkValidLicense = async () => {
  integrateAPI.file('/env.json')
    .then((res) => {
      console.log('res env.json', res)
    })
}

const checkLicense = async () => {
  $q.loading.show({
    message: 'Please wait, validating license ....'
  })
  return integrateAPI.process({
    device_uuid: uuid.value,
    serial_key: serialNumber.value
  }, 'license/activate-license', {}, false)
    .then((result) => {``
      var { status, data: ____data } = result
      if (status === 200) {
        var { valid, expires_at } = ____data
        if (valid) {
          return integrateAPI.saved({
            id: 1,
            license_key: encrypt({
              uuid: uuid.value,
              license: serialNumber.value,
              expires_at: expires_at
            })
          }, 'update-setting')
            .then(() => {
              $q.notify({
                type: 'positive',
                message: 'This will expire on ' + moment(expires_at).format('LL'),
                position: 'bottom-left'
              })
              router.push('/')
              return ____data
            })
        }
        return { valid: false, error: 'Invalid License' }
      }
      return { valid: false, error: 'Invalid License' }
    })
    .then((res) => {
      var { valid, error } = res
      console.log('_____valid', valid)
      $q.notify({
        type: valid ? 'positive' : 'negative',
        message: valid ? 'Successfully Activated' : error,
        position: 'bottom-left'
      })
      dialog.value = !valid
      $q.loading.hide()
    })
    .catch((err) => {
      $q.loading.hide()
      if (err.response.status === 422) {
          $q.notify({
            type: 'negative',
            message: err.response.data.message,
            icon: 'warning',
            timeout: 3000,
            position: 'bottom-left'
          })
          return err.response.status
        }
    })
}


import CryptoJS from 'crypto-js'
const decrypt = (params) => {
  var bytes = null
  bytes = CryptoJS.AES.decrypt(params, secret)
  return bytes.toString(CryptoJS.enc.Utf8)
}

const encrypt = (params) => {
  var encrypted = CryptoJS.AES.encrypt(JSON.stringify(params), secret).toString()
  return encrypted
}
const createFile = () => {

  const data = JSON.stringify({
    uuid: 'abc123-xyz789',
    license: 'my-secret-license'
  })

  var bytes = null
  var decrypted = null

  const encrypted = CryptoJS.AES.encrypt(data, secret).toString()
  console.log('encrypted', encrypted)
  bytes = CryptoJS.AES.decrypt(encrypted, secret)
  decrypted = bytes.toString(CryptoJS.enc.Utf8)
  console.log('decrypted', decrypted)
  

  var encrypte1 = 'U2FsdGVkX1/Eyb43wsk+KZ6WlajvnYUdFPNXvmMeajm+Fcll32EGVo2DmBcBnOVDXyjEZynDUhWUNr3Y2vWXIWiOlsY1uSHV3C8FR/uXLW0='
  console.log('encrypte1', encrypte1)

  bytes = CryptoJS.AES.decrypt(encrypte1, secret)
  decrypted = bytes.toString(CryptoJS.enc.Utf8)
  console.log('decrypted', decrypted)

  var encrypte2 = 'U2FsdGVkX1/NI9teF0iG79tdgeKxQeV3EZpCO13Kk8zc7/UwDqZGZdvY696OdIikQbkXIF61fM+rseJxuLhvBI91oCuwE42NO23iaJ+6JHQ='
  console.log('encrypte2', encrypte2)

  bytes = CryptoJS.AES.decrypt(encrypte2, secret)
  decrypted = bytes.toString(CryptoJS.enc.Utf8)
  console.log('decrypted', decrypted)
}

onMounted(() => {
  if ($q.platform.is.electron) {
    getUUID()
    setTimeout(() => {
      validLicense()
    }, 1000)
  }
})

defineExpose({
  open,
  createFile,
  validLicense,
  validateLicense,
  checkValidLicense
})
</script>
