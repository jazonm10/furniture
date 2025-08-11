import { ref } from 'vue';
import { QrcodeStream } from 'vue-qrcode-reader';

export function useQrScanner() {
  const result = ref(null);
  const error = ref(null);

  function onDecode(content) {
    result.value = content;
  }

  function onInit(promise) {
    promise.catch(err => {
      error.value = err.name;
    });
  }

  return { result, error, onDecode, onInit, QrcodeStream };
}