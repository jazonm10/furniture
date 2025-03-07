import { defineStore } from '#q-app/wrappers'
import { createPinia } from 'pinia'

import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

// import { useSettingStore } from 'src/stores/settings'

/*
 * If not building with SSR mode, you can
 * directly export the Store instantiation;
 *
 * The function below can be async too; either use
 * async/await or return a Promise which resolves
 * with the Store instance.
 */

export default defineStore((/* { ssrContext } */) => {
  const pinia = createPinia()
  // pinia.use(({ store }) => {
  //   store.$subscribe((mutation, state) => {
  //     console.log(`Mutation: ${mutation.type}`, state)
  //   })
  // })
  
  pinia.use(piniaPluginPersistedstate)

  // You can add Pinia plugins here
  // pinia.use(useSettingStore)

  return pinia
})
