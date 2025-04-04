import { defineBoot } from '#q-app/wrappers'
import axios from 'axios'
import Helper from 'src/helper/index'

axios.interceptors.request.use((config) => {
    const token = Helper.checkAuth()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config;
  }, (error) => {
    console.log('err', error)
    return Promise.reject(error)
  }
)

axios.interceptors.response.use((response) => {
  // console.log('axios response ====> ', response)
  return response
}, function (error) {
  // console.log('axios error ====> ', error.status)
  if (error.status === 401) {
    Helper.sessionExpire()
  }
  return Promise.reject(error)
})

// Be careful when using SSR for cross-request state pollution
// due to creating a Singleton instance here;
// If any client changes this (global) instance, it might be a
// good idea to move this instance creation inside of the
// "export default () => {}" function below (which runs individually
// for each client)
const api = axios.create({ baseURL: 'https://api.example.com' })

export default defineBoot(({ app }) => {
  // for use inside Vue files (Options API) through this.$axios and this.$api
  app.config.globalProperties.$axios = axios
  // ^ ^ ^ this will allow you to use this.$axios (for Vue Options API form)
  //       so you won't necessarily have to import axios in each vue file

  app.config.globalProperties.$api = api
  // ^ ^ ^ this will allow you to use this.$api (for Vue Options API form)
  //       so you can easily perform requests against your app's API
})

export { api }
