import { defineBoot } from '#q-app/wrappers'
import { useTheme } from 'src/composables/themes'
const {
  defaultThemeColor
} = useTheme()

export default defineBoot(async () => {
  defaultThemeColor()
})
