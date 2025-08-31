
import _ from 'lodash'
import moment from 'moment'
import CryptoJS from 'crypto-js'
export function useHelper() {

  const secret = 'super-secure-key'

  const shortNumber = (num, fixed) => {
    if (num === null) { return null } // terminate early
    if (num === 0) { return '0' } // terminate early
    fixed = (!fixed || fixed < 0) ? 0 : fixed // number of decimal places to showp
    var b = (num).toPrecision(2).split('e'), // get power
      k = b.length === 1 ? 0 : Math.floor(Math.min(b[1].slice(1), 14) / 3), // floor at decimals, ceiling at trillions
      c = k < 1 ? num.toFixed(0 + fixed) : (num / Math.pow(10, k * 3)).toFixed(1 + fixed), // divide by power
      d = c < 0 ? c : Math.abs(c), // enforce -0 is 0
      e = d + ['', 'K', 'M', 'B', 'T'][k] // append power
    return e
  }

  const decrypt = (params) => {
    var bytes = null
    bytes = CryptoJS.AES.decrypt(params, secret)
    return bytes.toString(CryptoJS.enc.Utf8)
  }

  const encrypt = (params) => {
    var encrypted = CryptoJS.AES.encrypt(params, secret).toString()
    return encrypted
  }

  const formatMoney = (value) => {
  if (isNaN(value)) return '0.00'
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value)
  }

  return {
    shortNumber,
    _,
    moment,
    decrypt,
    encrypt,
    formatMoney
  }
}