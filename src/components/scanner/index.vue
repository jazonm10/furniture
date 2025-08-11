<template>
  <div class="q-pa-md">
    <q-btn label="Start Scan" @click="showScanner = true" />

    <q-dialog v-model="showScanner" persistent>
      <q-card class="q-pa-md" style="width: 400px; max-width: 90vw;">
        <div class="text-h6 q-mb-sm">Scan QR Code</div>

        <qrcode-stream
          :constraints="{ facingMode: 'environment' }"
          @detect="onDetect"
          @camera-on="onCameraOn"
          @camera-off="onCameraOff"
          :track="trackFunctionSelected.value"
          @error="onError"
          class="full-width"
        />

        <div v-if="result" class="q-mt-md">
          <strong>Decoded:</strong> <pre>{{ result }}</pre>
        </div>

        <div v-if="error" class="text-negative q-mt-sm">
          Camera error: {{ error }}
        </div>

        <q-btn label="Close" color="negative" flat @click="showScanner = false" class="q-mt-md" />
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { QrcodeStream } from 'vue-qrcode-reader'
import _ from 'lodash'
import { useHelper } from 'src/composables/helper'
// import 'vue-qrcode-reader/style.css'
// import 'vue-qrcode-reader/dist/vue-qrcode-reader.css'
const { encrypt, decrypt } = useHelper()

const showScanner = ref(false)
const result = ref('')
const error = ref(null)

function onDetect(content) {
  console.log('onDetect', content)
  if (!_.isEmpty(content)) {
    const enc = encrypt(content[0].rawValue)
    console.log(decrypt(enc))
    result.value = {
      result: content[0].rawValue,
      format: content[0].format,
      encrypt: enc,
      decrypt: decrypt(enc)
    }
  }
  // showScanner.value = false
}

// function onInit(promise) {
//   promise
//     .then(() => {
//       console.log('Camera initialized successfully')
//     })
//     .catch(err => {
//       console.error(err)
//       error.value = err.name
//     })
// }

/*** track functons ***/

function paintOutline(detectedCodes, ctx) {
  for (const detectedCode of detectedCodes) {
    const [firstPoint, ...otherPoints] = detectedCode.cornerPoints

    ctx.strokeStyle = 'red'

    ctx.beginPath()
    ctx.moveTo(firstPoint.x, firstPoint.y)
    for (const { x, y } of otherPoints) {
      ctx.lineTo(x, y)
    }
    ctx.lineTo(firstPoint.x, firstPoint.y)
    ctx.closePath()
    ctx.stroke()
  }
}
function paintBoundingBox(detectedCodes, ctx) {
  for (const detectedCode of detectedCodes) {
    const {
      boundingBox: { x, y, width, height }
    } = detectedCode

    ctx.lineWidth = 2
    ctx.strokeStyle = '#007bff'
    ctx.strokeRect(x, y, width, height)
  }
}
function paintCenterText(detectedCodes, ctx) {
  for (const detectedCode of detectedCodes) {
    const { boundingBox, rawValue } = detectedCode

    const centerX = boundingBox.x + boundingBox.width / 2
    const centerY = boundingBox.y + boundingBox.height / 2

    const fontSize = Math.max(12, (50 * boundingBox.width) / ctx.canvas.width)

    ctx.font = `bold ${fontSize}px sans-serif`
    ctx.textAlign = 'center'

    ctx.lineWidth = 3
    ctx.strokeStyle = '#35495e'
    ctx.strokeText(detectedCode.rawValue, centerX, centerY)

    ctx.fillStyle = '#5cb984'
    ctx.fillText(rawValue, centerX, centerY)
  }
}

const trackFunctionOptions = [
  { text: 'nothing (default)', value: undefined },
  { text: 'outline', value: paintOutline },
  { text: 'centered text', value: paintCenterText },
  { text: 'bounding box', value: paintBoundingBox }
]
const trackFunctionSelected = ref(trackFunctionOptions[1])

function onCameraOn() {
  console.log('Camera started successfully')
}

function onCameraOff(err) {
  console.error('Camera stopped', err)
  error.value = err?.message || 'Camera stopped unexpectedly'
}

function open () {
  console.log('open', showScanner.value)
  showScanner.value = true
}

function onError(err) {
  error.value = `[${err.name}]: `

  if (err.name === 'NotAllowedError') {
    error.value += 'you need to grant camera access permission'
  } else if (err.name === 'NotFoundError') {
    error.value += 'no camera on this device'
  } else if (err.name === 'NotSupportedError') {
    error.value += 'secure context required (HTTPS, localhost)'
  } else if (err.name === 'NotReadableError') {
    error.value += 'is the camera already in use?'
  } else if (err.name === 'OverconstrainedError') {
    error.value += 'installed cameras are not suitable'
  } else if (err.name === 'StreamApiNotSupportedError') {
    error.value += 'Stream API is not supported in this browser'
  } else if (err.name === 'InsecureContextError') {
    error.value +=
      'Camera access is only permitted in secure context. Use HTTPS or localhost rather than HTTP.'
  } else {
    error.value += err.message
  }
}

defineExpose({
  open
})
</script>