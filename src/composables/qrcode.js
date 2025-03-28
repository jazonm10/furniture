import { ref } from 'vue'

import QRCodeStyling from 'qr-code-styling'
import config from 'src/services/config'

export function useQRCode() {

  const qrOptions = ref({
    width: 300,
    height: 300,
    data: "https://example.com",
    image: config.main_url + '/logo.jpg',
    dotsOptions: {
      color: "#000",
      type: "rounded",
    },
    backgroundOptions: {
      color: "#fff",
    },
    imageOptions: {
      crossOrigin: "anonymous",
      margin: 10,
    }
  })

  let qrCode = new QRCodeStyling(qrOptions.value)

  return {
    qrCode
  }
}
