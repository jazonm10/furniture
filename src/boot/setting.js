import { defineBoot } from '#q-app/wrappers'
import axios from 'axios'
import { useSettingStore } from 'src/stores/settings'

export default defineBoot(async () => {
  const { setSetting } = useSettingStore()
  const url = window.__RUNTIME_CONFIG__.API_BASE_URL
  return axios.request({
      url: url + 'setting',
      method: 'GET'
    })
    .then((res) => {
      setSetting(res.data[0])
    })
})
