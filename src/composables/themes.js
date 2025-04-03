import Helper from 'src/helper/index'

import { computed } from 'vue'

import { useAuthStore } from 'src/stores/auth'
const authStore = useAuthStore()

export function useTheme() {

  const darkTheme = computed(() => {
    return authStore.settings.is_dark
  })
  
  const themeHeader = computed(() => {
    return authStore.settings.theme_header
  })

  const themeMenu = computed(() => {
    return authStore.settings.theme_menu
  })
  
  const themeButton = computed(() => {
    return authStore.settings.theme_button
  })

  const themeInput = computed(() => {
    return authStore.settings.theme_input
  })

  const themeBackground = computed(() => {
    return authStore.settings.theme_background
  })
  
  const darkMode = computed(() => {
    return Helper.darkMode()
  })

  const dark = computed(() => {
    return authStore.settings.is_dark
  })

  const themes = computed(() => {
    return {
      dark: authStore.settings.is_dark,
      header: authStore.settings.theme_header,
      button: authStore.settings.theme_button,
      menu: authStore.settings.theme_menu,
      input: authStore.settings.theme_input,
      background: authStore.settings.theme_background
    }
  })

  const setDarkThemeColor = () => {
    document.documentElement.style.setProperty('--button-theme', 'rgba(255, 255, 255, 0.2)')
    document.documentElement.style.setProperty('--header-theme', '#242526')
    document.documentElement.style.setProperty('--input-theme', '#242526')
    document.documentElement.style.setProperty('--menu-theme', '#242526')
    document.documentElement.style.setProperty('--background-theme', '#242526')
    document.documentElement.style.setProperty('--color-theme', '#ffffff')
  }

  const defaultThemeColor = () => {
    var theme = authStore.settings
    if (theme.is_dark) {
      setDarkThemeColor()
    } else {
      document.documentElement.style.setProperty('--button-theme', theme.theme_button ? theme.theme_button : '#002855')
      document.documentElement.style.setProperty('--header-theme', theme.theme_header ? theme.theme_header : '#002855')
      document.documentElement.style.setProperty('--input-theme', theme.theme_input ? theme.theme_input : '#002855')
      document.documentElement.style.setProperty('--menu-theme', theme.theme_menu ? theme.theme_menu : '#002855')
      document.documentElement.style.setProperty('--background-theme', theme.theme_background ? theme.theme_background : '#ffffff')
      document.documentElement.style.setProperty('--color-theme', theme.theme_color ? theme.theme_color : '#002855')
    }
  }

  const setThemeColor = (params, model) => {
    // console.log('setThemeColor', params)
    if (params) {
      setDarkThemeColor()
    } else {
      console.log('setThemeColor', model)
      document.documentElement.style.setProperty('--button-theme', model.theme_button)
      document.documentElement.style.setProperty('--header-theme', model.theme_header)
      document.documentElement.style.setProperty('--input-theme', model.theme_input)
      document.documentElement.style.setProperty('--menu-theme', model.theme_menu)
      document.documentElement.style.setProperty('--background-theme', model.theme_background)
      document.documentElement.style.setProperty('--color-theme', model.theme_color)
    }
  }

  return {
    dark,
    darkTheme,
    themeButton,
    themeHeader,
    themeInput,
    themeMenu,
    themeBackground,
    darkMode,
    themes,
    setThemeColor,
    defaultThemeColor
  }
}