
export function useConfig() {
  // console.log('________________config', window.__RUNTIME_CONFIG__)
  const api = window.__RUNTIME_CONFIG__.API_BASE_URL
  const asset = window.__RUNTIME_CONFIG__.API_ASSET
  const domain = window.__RUNTIME_CONFIG__.DOMAIN
  const mainUrl = window.__RUNTIME_CONFIG__.API_MAIN_URL
  const socketUrl = window.__RUNTIME_CONFIG__.SOCKET_URL
  return {
    api,
    asset,
    domain,
    mainUrl,
    socketUrl
  }
}
