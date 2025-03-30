<template>
  <div>
    <div class="row">
      <div class="col-12  flex flex-center" style="border-radius: 10px; padding-top: 20px;">
        <div id="canvas" style="width: 200px;" ref="qrContainer"></div>
      </div>
      <div class="col-12  flex flex-center" style="padding-top: 20px;">
        <q-btn-group push class="text-white button-theme">
          <q-btn push label="Download" icon="download" @click="download()"/>
          <q-btn push label="Send Email" icon="email" />
        </q-btn-group>
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref } from 'vue'
import QRCodeStyling from 'qr-code-styling'
import config from 'src/services/config'

import { useAuthStore } from 'src/stores/auth'

const qrContainer = ref(null)
const qrCode = ref(null)

const generate = (params) => {
  const {
    settings
  } = useAuthStore()

  console.log('theme_input', settings.theme_input)

  if (!qrCode.value) {
    var data = {
      transaction_type: 'patient',
      ref_number: params.patient_reference_number
    }
    qrCode.value = new QRCodeStyling({
      width: 200,
      height: 200,
      type: 'png',
      data: JSON.stringify(data),
      image: config.main_url + '/logo.png',
      qrOptions: {
        typeNumber: 5,
        errorCorrectionLevel: 'Q',
        mode: 'Byte'
      },
      dotsOptions: {
        color: settings.theme_input,
        type: 'extra-rounded'
      },
      cornersSquareOptions: {
        color: settings.theme_input,
        type: 'extra-rounded'
      },
      cornersDotOptionsHelper: {
        color: settings.theme_input,
        type: 'extra-rounded'
      },
      backgroundOptions: {
        // color: '#e8ddbb'
      },
      imageOptions: {
        // crossOrigin: 'anonymous',
        margin: 5
      }
    })

    qrCode.value.append(document.getElementById('canvas'))
  }
}

const download = () => {
  qrCode.value.download({ name: 'qr', extension: 'png' })
}

const set = (props) => {
  generate(props)
}

defineExpose({
  set
})
</script>
