<template>
  <div>
    <q-dialog
      v-model="dialog"
      persistent
      :maximized="maximizedToggle"
      transition-show="slide-left"
      transition-hide="slide-right"
      :backdrop-filter="'blur(4px) saturate(150%)'"
      :position="'right'"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 30vw;" :dark="dark"
      >
        <q-toolbar class="component-header-theme">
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
        <q-separator :dark="dark"/>
        <q-card-section>
          <div class="row">
            <div class="col-12" style="padding: 3px;" >
              <q-select :readonly="select.is_dark"
                :color="dark ? 'grey-4' : 'primary'" :dark="dark"
                use-input
                hide-selected
                fill-input
                input-debounce="0"
                v-model="select.theme_header"
                :options="themeList"
                @filter="searchTheme"
                @update:model-value="selectTheme('theme_header', select.theme_header)"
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
                      <q-item-label style="">{{ scope.opt.name }}</q-item-label>
                      <q-item-label style="">{{ scope.opt.properties }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-12" style="padding: 3px;" >
              <q-select :readonly="select.is_dark"
                :color="dark ? 'grey-4' : 'primary'" :dark="dark"
                use-input
                hide-selected
                fill-input
                input-debounce="0"
                v-model="select.theme_header_text"
                :options="themeList"
                @filter="searchTheme"
                @update:model-value="selectTheme('theme_header_text', select.theme_header_text)"
                label="Header Text Color"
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
                      <q-item-label style="">{{ scope.opt.name }}</q-item-label>
                      <q-item-label style="">{{ scope.opt.properties }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-12" style="padding: 3px;" >
              <q-select :readonly="select.is_dark"
                :color="dark ? 'grey-4' : 'primary'" :dark="dark"
                use-input
                hide-selected
                fill-input
                input-debounce="0"
                v-model="select.theme_background"
                :options="themeList"
                @filter="searchTheme"
                @update:model-value="selectTheme('theme_background', select.theme_background)"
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
                      <q-item-label style="">{{ scope.opt.name }}</q-item-label>
                      <q-item-label style="">{{ scope.opt.properties }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-12" style="padding: 3px;" >
              <q-select :readonly="select.is_dark"
                :color="dark ? 'grey-4' : 'primary'" :dark="dark"
                use-input
                hide-selected
                fill-input
                input-debounce="0"
                v-model="select.theme_button"
                :options="themeList"
                @filter="searchTheme"
                @update:model-value="selectTheme('theme_button', select.theme_button)"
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
                      <q-item-label style="">{{ scope.opt.name }}</q-item-label>
                      <q-item-label style="">{{ scope.opt.properties }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-12" style="padding: 3px;" >
              <q-select :readonly="select.is_dark"
                :color="dark ? 'grey-4' : 'primary'" :dark="dark"
                use-input
                hide-selected
                fill-input
                input-debounce="0"
                v-model="select.theme_button_text"
                :options="themeList"
                @filter="searchTheme"
                @update:model-value="selectTheme('theme_button_text', select.theme_button_text)"
                label="Button Text Color"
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
                      <q-item-label style="">{{ scope.opt.name }}</q-item-label>
                      <q-item-label style="">{{ scope.opt.properties }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-12" style="padding: 3px;" >
              <q-select :readonly="select.is_dark"
                :color="dark ? 'grey-4' : 'primary'" :dark="dark"
                use-input
                hide-selected
                fill-input
                input-debounce="0"
                v-model="select.theme_menu"
                :options="themeList"
                @filter="searchTheme"
                @update:model-value="selectTheme('theme_menu', select.theme_menu)"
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
                      <q-item-label style="">{{ scope.opt.name }}</q-item-label>
                      <q-item-label style="">{{ scope.opt.properties }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-12" style="padding: 3px;" >
              <q-select :readonly="select.is_dark"
                :color="dark ? 'grey-4' : 'primary'" :dark="dark"
                use-input
                hide-selected
                fill-input
                input-debounce="0"
                v-model="select.theme_menu_text"
                :options="themeList"
                @filter="searchTheme"
                @update:model-value="selectTheme('theme_menu_text', select.theme_menu_text)"
                label="Menu Text Color"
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
                      <q-item-label style="">{{ scope.opt.name }}</q-item-label>
                      <q-item-label style="">{{ scope.opt.properties }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-12" style="padding: 3px;" >
              <q-select :readonly="select.is_dark"
                :color="dark ? 'grey-4' : 'primary'" :dark="dark"
                use-input
                hide-selected
                fill-input
                input-debounce="0"
                v-model="select.theme_input"
                :options="themeList"
                @filter="searchTheme"
                @update:model-value="selectTheme('theme_input', select.theme_input)"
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
                      <q-item-label style="">{{ scope.opt.name }}</q-item-label>
                      <q-item-label style="">{{ scope.opt.properties }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-12" style="padding: 3px;" >
              <q-select :readonly="select.is_dark"
                :color="dark ? 'grey-4' : 'primary'" :dark="dark"
                use-input
                hide-selected
                fill-input
                input-debounce="0"
                v-model="select.theme_color"
                :options="themeList"
                @filter="searchTheme"
                @update:model-value="selectTheme('theme_color', select.theme_color)"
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
                      <q-item-label style="">{{ scope.opt.name }}</q-item-label>
                      <q-item-label style="">{{ scope.opt.properties }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-12" style="padding: 3px;" >
              <q-select :readonly="select.is_dark"
                :color="dark ? 'grey-4' : 'primary'" :dark="dark"
                use-input
                hide-selected
                fill-input
                input-debounce="0"
                v-model="select.theme_background_color"
                :options="themeList"
                @filter="searchTheme"
                @update:model-value="selectTheme('theme_background_color', select.theme_background_color)"
                label="Background Color"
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
                      <q-item-label style="">{{ scope.opt.name }}</q-item-label>
                      <q-item-label style="">{{ scope.opt.properties }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-12" style="padding: 3px;" >
              <q-select :readonly="select.is_dark"
                :color="dark ? 'grey-4' : 'primary'" :dark="dark"
                use-input
                hide-selected
                fill-input
                input-debounce="0"
                v-model="select.theme_component_header"
                :options="themeList"
                @filter="searchTheme"
                @update:model-value="selectTheme('theme_component_header', select.theme_component_header)"
                label="Component Header"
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
                      <q-item-label style="">{{ scope.opt.name }}</q-item-label>
                      <q-item-label style="">{{ scope.opt.properties }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-12" style="padding: 3px;" >
              <q-select :readonly="select.is_dark"
                :color="dark ? 'grey-4' : 'primary'" :dark="dark"
                use-input
                hide-selected
                fill-input
                input-debounce="0"
                v-model="select.theme_component_header_text"
                :options="themeList"
                @filter="searchTheme"
                @update:model-value="selectTheme('theme_component_header_text', select.theme_component_header_text)"
                label="Component Header Text"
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
                      <q-item-label style="">{{ scope.opt.name }}</q-item-label>
                      <q-item-label style="">{{ scope.opt.properties }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            </div>
            <div class="col-12" style="padding: 3px;">
              <q-toggle :color="dark ? 'white' : 'primary'" :dark="dark"
              v-model="select.is_dark"
              @update:model-value="selectDarkMode(select.is_dark)"
              label="Dark Mode"
              />
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-4 col-sm-4">
              <q-btn class="full-width button-theme"
              label="Update" @click="save()">
              </q-btn>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
import { useAuthStore } from 'src/stores/auth'
const authStore = useAuthStore()
import { useTheme } from 'src/composables/themes'

import { useFunction } from 'src/composables/functions'
import { ref, onMounted } from 'vue'

import Helper from 'src/helper/index'

const {
  setThemeColor,
  dark
} = useTheme()

const {
  model,
  form,
  dialog,
  maximizedToggle,
  save,
  search
} = useFunction('user-setting')

const select = ref({
  theme_background: authStore.settings.theme_background,
  theme_header: authStore.settings.theme_header,
  theme_header_text: authStore.settings.theme_header_text,
  theme_button: authStore.settings.theme_button,
  theme_button_text: authStore.settings.theme_button_text,
  theme_menu: authStore.settings.theme_menu,
  theme_menu_text: authStore.settings.theme_menu_text,
  theme_input: authStore.settings.theme_input,
  theme_color: authStore.settings.theme_color,
  theme_background_color: authStore.settings.theme_background_color,
  theme_component_header: authStore.settings.theme_component_header,
  theme_component_header_text: authStore.settings.theme_component_header_text,
  is_dark: authStore.settings.is_dark
})

model.value = {
  id: authStore.settings.id,
  theme_background: authStore.settings.theme_background,
  theme_header: authStore.settings.theme_header,
  theme_header_text: authStore.settings.theme_header_text,
  theme_button: authStore.settings.theme_button,
  theme_button_text: authStore.settings.theme_button_text,
  theme_menu: authStore.settings.theme_menu,
  theme_menu_text: authStore.settings.theme_menu_text,
  theme_input: authStore.settings.theme_input,
  theme_color: authStore.settings.theme_color,
  theme_background_color: authStore.settings.theme_background_color,
  theme_component_header: authStore.settings.theme_component_header,
  theme_component_header_text: authStore.settings.theme_component_header_text,
  is_dark: authStore.settings.is_dark
}

form.value = {
  id: authStore.settings.id,
  theme_background: authStore.settings.theme_background,
  theme_header: authStore.settings.theme_header,
  theme_header_text: authStore.settings.theme_header_text,
  theme_button: authStore.settings.theme_button,
  theme_button_text: authStore.settings.theme_button_text,
  theme_menu: authStore.settings.theme_menu,
  theme_menu_text: authStore.settings.theme_menu_text,
  theme_input: authStore.settings.theme_input,
  theme_color: authStore.settings.theme_color,
  theme_background_color: authStore.settings.theme_background_color,
  theme_component_header: authStore.settings.theme_component_header,
  theme_component_header_text: authStore.settings.theme_component_header_text,
  is_dark: authStore.settings.is_dark
}

const showSetting = () => {
  dialog.value = !dialog.value
}

const selectDarkMode = (params) => {
  form.value.is_dark = params
  authStore.settings.is_dark = params
  setThemeColor(params, model.value)
}

const selectTheme = (index, params) => {
  console.log('selectTheme', index, params)
  form.value[index] = params.properties
  model.value[index] = params.properties
  authStore.settings[index] = params.properties
  if (index === 'theme_input') {
    Helper.setInputThemeColor(params.properties)
  }
  setThemeColor(false, model.value)
}

const themeList = ref([])

const searchTheme = (val, update) => {
  console.log('theme', val)
  if (!val) {
    search(val, 'theme')
      .then((res) => {
        themeList.value = res
      })
  }
  setTimeout(() => {
    update(() => {
      search(val, 'theme')
        .then((res) => {
          themeList.value = res
        })
    })
  }, 1000)
}

defineOptions({
  inheritAttrs: false
})

onMounted(() => {
  window.addEventListener('keydown', function (ev) {
    if (ev.ctrlKey === true && ev.keyCode === 66) {
      showSetting() // ctrl + b
    }
  })
})
</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
</style>
