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
              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="serialNumber" label="ENTER ACTIVATION KEY" mask="####-####-####-####" placeholder="XXXX-XXXX-XXXX-XXXX" />
            </div>
            <div class="col-12 text-center" style="padding-top: 20px; ">
              <q-btn label="Enter"  class="button-theme" style="min-width: 400px;" />
            </div>
          </div>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>

import { useTheme } from 'src/composables/themes'
const {
  dark
} = useTheme()

import { ref, onMounted } from 'vue'

import { useQuasar } from 'quasar'

const $q = useQuasar()

const dialog = ref(false)

const serialNumber = ref('')

const openChat = () => {
  if ($q.platform.is.electron) {
    dialog.value = true
  }
}

import fs from 'fs'
import path from 'path'
import CryptoJS from 'crypto-js'

const createFile = () => {

  const secret = 'super-secure-key'
  const data = JSON.stringify({
    uuid: 'abc123-xyz789',
    license: 'my-secret-license'
  })

  const encrypted = CryptoJS.AES.encrypt(data, secret).toString()
  const outputPath = path.resolve('public/device.enc') // root-level public folder

  fs.writeFileSync(outputPath, encrypted, 'utf8')
}

defineExpose({
  openChat
})

onMounted(() => {
})
</script>
