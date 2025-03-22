<template>
  <div>
    <q-dialog
      v-model="dialogTheme"
      persistent
      :maximized="maximizedToggle"
      transition-show="slide-left"
      transition-hide="slide-right"
      :backdrop-filter="backdropFilter"
      :position="position"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 30vw;" :dark="dark"
      >
        <q-toolbar class="header-theme">
          <q-toolbar-title class="text-bold text-h5">
            Appearance
          </q-toolbar-title>
          <q-btn dense flat icon="minimize" @click="maximizedToggle = false" :disable="!maximizedToggle">
            <q-tooltip v-if="maximizedToggle" content-class="bg-white text-primary">Minimize</q-tooltip>
          </q-btn>
          <q-btn dense flat icon="crop_square" @click="maximizedToggle = true" :disable="maximizedToggle">
            <q-tooltip v-if="!maximizedToggle" content-class="bg-white text-primary">Maximize</q-tooltip>
          </q-btn>
          <q-btn dense flat icon="close" v-close-popup>
            <q-tooltip content-class="bg-white text-primary">Close</q-tooltip>
          </q-btn>
        </q-toolbar>
        <q-separator :dark="darkTheme"/>
        <q-card-section>
          <div class="row">
            <div class="col-12" style="padding: 3px;" >
              <q-select :readonly="select.is_dark"
                :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme"
                use-input
                hide-selected
                fill-input
                input-debounce="0"
                v-model="select.theme_header"
                :options="themeList"
                @filter="themeFilter"
                @update:model-value="selectTheme('theme_header', select.theme_header), clearError('theme_header')"
                label="Header"
                outlined
              >
                <template v-slot:no-option>
                  <q-item>
                    <q-item-section class="text-grey">
                      No results
                    </q-item-section>
                  </q-item>
                </template>
                <template v-slot:option="scope">
                  <q-item
                    v-bind="scope.itemProps"
                  >
                    <q-item-section avatar>
                      <q-avatar :style="'background: ' + scope.opt.properties" />
                    </q-item-section>
                    <q-item-section>
                      <q-item-label style="">{{ scope.opt.label }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-12" style="padding: 3px;" >
              <q-select :readonly="select.is_dark"
                :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme"
                use-input
                hide-selected
                fill-input
                input-debounce="0"
                v-model="select.theme_background"
                :options="themeList"
                @filter="themeFilter"
                @update:model-value="selectTheme('theme_background', select.theme_background), clearError('theme_background')"
                label="Background"
                outlined
              >
                <template v-slot:no-option>
                  <q-item>
                    <q-item-section class="text-grey">
                      No results
                    </q-item-section>
                  </q-item>
                </template>
                <template v-slot:option="scope">
                  <q-item
                    v-bind="scope.itemProps"
                  >
                    <q-item-section avatar>
                      <q-avatar :style="'background: ' + scope.opt.properties" />
                    </q-item-section>
                    <q-item-section>
                      <q-item-label style="">{{ scope.opt.label }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-12" style="padding: 3px;" >
              <q-select :readonly="select.is_dark"
                :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme"
                use-input
                hide-selected
                fill-input
                input-debounce="0"
                v-model="select.theme_button"
                :options="themeList"
                @filter="themeFilter"
                @update:model-value="selectTheme('theme_button', select.theme_button), clearError('theme_button')"
                label="Button"
                outlined
              >
                <template v-slot:no-option>
                  <q-item>
                    <q-item-section class="text-grey">
                      No results
                    </q-item-section>
                  </q-item>
                </template>
                <template v-slot:option="scope">
                  <q-item
                    v-bind="scope.itemProps"
                  >
                    <q-item-section avatar>
                      <q-avatar :style="'background: ' + scope.opt.properties" />
                    </q-item-section>
                    <q-item-section>
                      <q-item-label style="">{{ scope.opt.label }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-12" style="padding: 3px;" >
              <q-select :readonly="select.is_dark"
                :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme"
                use-input
                hide-selected
                fill-input
                input-debounce="0"
                v-model="select.theme_menu"
                :options="themeList"
                @filter="themeFilter"
                @update:model-value="selectTheme('theme_menu', select.theme_menu), clearError('theme_menu')"
                label="Menu"
                outlined
              >
                <template v-slot:no-option>
                  <q-item>
                    <q-item-section class="text-grey">
                      No results
                    </q-item-section>
                  </q-item>
                </template>
                <template v-slot:option="scope">
                  <q-item
                    v-bind="scope.itemProps"
                  >
                    <q-item-section avatar>
                      <q-avatar :style="'background: ' + scope.opt.properties" />
                    </q-item-section>
                    <q-item-section>
                      <q-item-label style="">{{ scope.opt.label }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-12" style="padding: 3px;" >
              <q-select :readonly="select.is_dark"
                :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme"
                use-input
                hide-selected
                fill-input
                input-debounce="0"
                v-model="select.theme_input"
                :options="themeColorList"
                @filter="themeColorFilter"
                @update:model-value="selectTheme('theme_input', select.theme_input), clearError('theme_input')"
                label="Input"
                outlined
              >
                <template v-slot:no-option>
                  <q-item>
                    <q-item-section class="text-grey">
                      No results
                    </q-item-section>
                  </q-item>
                </template>
                <template v-slot:option="scope">
                  <q-item
                    v-bind="scope.itemProps"
                  >
                    <q-item-section avatar>
                      <q-avatar :style="'background: ' + scope.opt.properties" />
                    </q-item-section>
                    <q-item-section>
                      <q-item-label style="">{{ scope.opt.label }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-12" style="padding: 3px;" >
              <q-select :readonly="select.is_dark"
                :color="darkTheme ? 'grey-4' : 'primary'" :dark="darkTheme"
                use-input
                hide-selected
                fill-input
                input-debounce="0"
                v-model="select.theme_color"
                :options="themeColorList"
                @filter="themeColorFilter"
                @update:model-value="selectTheme('theme_color', select.theme_color), clearError('theme_color')"
                label="Color"
                outlined
              >
                <template v-slot:no-option>
                  <q-item>
                    <q-item-section class="text-grey">
                      No results
                    </q-item-section>
                  </q-item>
                </template>
                <template v-slot:option="scope">
                  <q-item
                    v-bind="scope.itemProps"
                  >
                    <q-item-section avatar>
                      <q-avatar :style="'background: ' + scope.opt.properties" />
                    </q-item-section>
                    <q-item-section>
                      <q-item-label style="">{{ scope.opt.label }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-12" style="padding: 3px;">
              <q-toggle :color="darkTheme ? 'white' : 'primary'" :dark="darkTheme"
              v-model="select.is_dark"
              @update:model-value="selectDarkMode(select.is_dark), clearError('is_dark')"
              label="Dark Mode"
              />
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-4 col-sm-4">
              <q-btn class="full-width text-white button-theme"
              :loading="loading"
              label="Update" @click="saveNoDialog()">
                <template v-slot:loading>
                  <q-spinner-hourglass class="on-left"/>
                  Loading...
                </template>
              </q-btn>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
import API from 'src/components/setting/data'
import Helper from 'src/helper/index'

import { useAuthStore } from 'src/stores/auth'
const authStore = useAuthStore()
import { useTheme } from 'src/composables/themes'

import { useFunction } from 'src/composables/functions'
import { ref } from 'vue'
export default {
  name: 'userPage',
  setup () {
    const {
      setThemeColor,
      dark
    } = useTheme()

    const {
      model,
      saveNoDialog
    } = useFunction('user-setting')

    const dialogTheme = ref(false)

    const select = ref({
      theme_background: authStore.settings.theme_background,
      theme_header: authStore.settings.theme_header,
      theme_button: authStore.settings.theme_button,
      theme_menu: authStore.settings.theme_menu,
      theme_input: authStore.settings.theme_input,
      theme_color: authStore.settings.theme_color,
      is_dark: authStore.settings.is_dark
    })

    model.value = {
      id: authStore.settings.id,
      theme_background: authStore.settings.theme_background,
      theme_header: authStore.settings.theme_header,
      theme_button: authStore.settings.theme_button,
      theme_menu: authStore.settings.theme_menu,
      theme_input: authStore.settings.theme_input,
      theme_color: authStore.settings.theme_color,
      is_dark: authStore.settings.is_dark
    }

    const show = () => {
      dialogTheme.value = !dialogTheme.value
    }

    const selectDarkMode = (params) => {
      model.value.is_dark = params
      authStore.settings.is_dark = params
      setThemeColor(params, model.value)
    }

    const selectTheme = (index, params) => {
      model.value[index] = params.properties
      authStore.settings[index] = params.properties
      setThemeColor(false, model.value)
    }

    return {
      dialogTheme,
      select,
      dark,
      model,
      selectDarkMode,
      selectTheme,
      saveNoDialog,
      show
    }
  },
  created () {
  },
  data () {
    return {
      loading: false,
      maximizedToggle: false,
      form: {
        id: null,
        is_dark: '',
        theme_header: '',
        theme_button: '',
        theme_menu: '',
        theme_input: '',
        theme_background: ''
      },
      error: {},
      backdropFilter: 'blur(4px) saturate(150%)',
      position: 'right',
      theme: '',
      themeList: [],
      themeColorList: []
    }
  },
  methods: {
    async themeFilter (val, update) {
      if (!val) {
        API.search_theme('')
          .then((temp) => {
            console.log('temp', temp)
            this.themeList = temp
          })
      }
      setTimeout(() => {
        update(() => {
          API.search_theme(val)
            .then((temp) => {
              console.log('temp', temp)
              this.themeList = temp
            })
        })
      }, 1000)
    },
    async themeColorFilter (val, update) {
      if (!val) {
        API.search_color('')
          .then((temp) => {
            console.log('temp', temp)
            this.themeColorList = temp
          })
      }
      setTimeout(() => {
        update(() => {
          API.search_color(val)
            .then((temp) => {
              console.log('temp', temp)
              this.themeColorList = temp
            })
        })
      }, 1000)
    },
    themeSelect (params) {
      console.log('themeSelect', params)
      if (params) {
        this.b.theme_id = params.value
        this.b.theme_name = params.label
      }
    },
    selectHeader (params) {
      authStore.settings.theme_header = params.properties
      this.form.theme_header = params.properties
    },
    selectButton (params) {
      console.log('selectButton', params)
      authStore.settings.theme_button = params.properties
      this.form.theme_button = params.properties
    },
    selectDrawerMenu (params) {
      authStore.settings.theme_menu = params.properties
      this.form.theme_menu = params.properties
    },
    selectInput (params) {
      authStore.settings.theme_input = params.color
      Helper.setInputThemeColor(params.color)
      this.form.theme_input = params.properties
    },
    selectBackground (params) {
      authStore.settings.theme_background = params.properties
      this.form.theme_background = params.properties
    },
    async update () {
      this.loading = true
      var d = this.form
      API.updateTheme(d, this.themeId)
        .then(() => {
          setTimeout(() => {
            this.loading = false
            Helper.successMessage('Password Successfully Updated!')
          }, 2000)
        })
        .catch((err) => {
          console.log('err', err)
          // if (err.response.status === 422) {
          //   this.error = err.response.data.errors
          //   this.loading = false
          //   Helper.errMessage('Some field is required.')
          // }
        })
    },
    clearError (index = '') {
      if (index) {
        delete this.error[index]
      } else {
        this.error = {}
      }
    }
  },
  components: {
  },
  computed: {
    themeId () {
      return authStore.settings.id
    },
    darkTheme () {
      return authStore.settings.is_dark
    },
    headerTheme () {
      return authStore.settings.theme_header
    },
    menuTheme () {
      return authStore.settings.theme_menu
    },
    buttonTheme () {
      return authStore.settings.theme_button
    },
    darkMode () {
      return Helper.darkMode()
    }
  }
}
</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
</style>
