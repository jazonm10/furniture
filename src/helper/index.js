
import { Notify } from 'quasar'
export default {
  errrMessage (message) {
    Notify.create({
      type: 'negative',
      message,
      position: 'bottom-left'
    })
  }
}
