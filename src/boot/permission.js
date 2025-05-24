import { defineBoot } from '#q-app/wrappers'
import { useAuthStore } from 'src/stores/auth'
// "async" is optional;
// more info on params: https://v2.quasar.dev/quasar-cli-webpack/boot-files
export default defineBoot(async ({ app  }) => {
  // something to do
  const auth = useAuthStore()
  const has_permission = (perm) => {
    // return auth.permissionName.includes(permName)

    const allPermNames = auth.permissionName

    if (typeof perm === 'string') {
      return allPermNames.includes(perm)
    }

    if (Array.isArray(perm)) {
      return perm.some(p => allPermNames.includes(p))
    }

    return false
  }

  if (!app.config.globalProperties.$q.has_permission) {
    app.config.globalProperties.$q.has_permission = has_permission
  }
})
