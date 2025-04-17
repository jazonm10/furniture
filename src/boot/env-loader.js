import { defineBoot } from '#q-app/wrappers'

// "async" is optional;
// more info on params: https://v2.quasar.dev/quasar-cli-webpack/boot-files
export default defineBoot(async ({ app }) => {
  // something to do
  const res = await fetch('/env.json');
  const env = await res.json();

  console.log('env', env)

  // Attach to global properties so it's accessible app-wide
  app.config.globalProperties.$env = env;
  window.__RUNTIME_CONFIG__ = env;
})
