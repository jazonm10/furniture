<template>
  <div>
    <div class="row">
      <q-scroll-area style="height: 230px; max-width: 300px;">
        <div class="row no-wrap">
          <div v-for="n in 10" :key="n" style="width: 150px" class="q-pa-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto fuga quae veritatis blanditiis sequi id expedita amet esse aspernatur! Iure, doloribus!
          </div>
        </div>
      </q-scroll-area>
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
