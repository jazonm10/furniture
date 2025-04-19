import { Dialog } from 'quasar'
export function useDevices() {

  const isValid = async () => {
    Dialog.dialog({
        title: 'Activate Product',
        message: 'Enter your activation key:',
        prompt: {
          model: '',
          type: 'text',
          isValid: val => !!val && val.length >= 10 // example validation
        },
        persistent: true,
        ok: {
          label: 'Activate',
          flat: true
        },
        cancel: {
          label: 'Cancel',
          flat: true
        }
      }).onOk(key => {
        // Validate or send the key
        console.log('key', key)
        // onSubmit(key);
      }).onCancel(() => {
        console.log('User canceled');
      })
  };

  

  return {
    isValid
  }
}
