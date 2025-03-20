import { defineBoot } from '#q-app/wrappers'
import { useCRUD } from 'src/composables/crud'

export default defineBoot(async ({ app }) => {
  app.config.globalProperties.$crud = useCRUD()
})
