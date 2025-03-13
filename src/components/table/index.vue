<template>
  <div style="padding: 10px;">
    <q-table
      :dark="darkTheme"
      :rows="data.rows"
      :columns="data.columns"
      :loading="loading"
      :filter="filter"
      v-model:pagination="serverPagination"
      row-key="id"
      binary-state-sort
      @request="onRequest"
    >
      <template v-slot:top>
        <div class="row full-width">
          <div class="col-md-3 col-sm-12 col-xs-12" style="padding: 3px;" >
            <q-btn :style="darkTheme ? darkMode.button : buttonTheme" icon="add" class="full-width text-white" :label="title" @click="action('create', [])" />
          </div>
          <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;" >
          </div>
          <div class="col-md-3 col-sm-12 col-xs-12" style="padding: 3px;" >
            <q-input outlined dense debounce="300" :dark="darkTheme" v-model="filter">
              <template v-slot:append>
                <q-icon name="search" />
              </template>
              <template v-slot:prepend>
              </template>
            </q-input>
          </div>
        </div>
      </template>
      <template v-slot:body="props">
        <q-tr :props="props" :key="`m_${props.row.index}`">
          <q-td
            v-for="col in props.cols.filter(col => col.name !== 'action')"
            :key="col.name"
            :props="props"
          >
            {{ col.value }}
          </q-td>
          <q-td auto-width
          style="text-align: center;"
          v-if="props.row.button_mode"
          >
            <q-btn
            v-if="props.row.button_mode === 2"
            style="border-radius: 7px;"
            :style="darkTheme ? darkMode.button : buttonTheme"
            class="text-white" :label="''" icon="settings" size="md">
              <q-menu :offset="[0, 5]" :style="darkTheme ? darkMode.itemList : ''">
                <div class="row">
                  <div class="" style="width: 250px;">
                    <q-list separator :dark="darkTheme" flat style="width: 250px;" >
                      <q-item
                      :class="darkTheme ? 'text-grey-4' : 'text-grey-8'"
                      v-for="(data, index) in props.row.button"
                      :key="index"
                      clickable v-close-popup @click="action(data.action, props.row)">
                        <q-item-section avatar>
                          <q-avatar size="40px" rounded
                          :color="darkTheme ? '' : data.color"
                          :style="darkTheme ? darkMode.button : ''"
                          :text-color="darkTheme ? 'grey-4' : 'white'" :icon="data.icon"/>
                        </q-item-section>
                        <q-item-section style="font-size: 15px;" class="">
                          {{ data.label }}
                        </q-item-section>
                      </q-item>
                    </q-list>
                  </div>
                </div>
              </q-menu>
            </q-btn>
          </q-td>
        </q-tr>
      </template>
    </q-table>
  </div>
</template>

<script>
import { useAuthStore } from 'src/stores/auth'
import Helper from 'src/helper/index'
const authStore = useAuthStore()
export default {
  name: 'mainTableComponent',
  data () {
    return {
      filter: ''
    }
  },
  props: ['title', 'data', 'loading', 'pagination'],
  watch: {
  },
  computed: {
    serverPagination: {
      get: function () {
        return this.pagination
      },
      set: function (value) {
        this.$emit('paginate', {
          pagination: value
        })
      }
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
  },
  methods: {
    action (a, b) {
      this.$emit('action', {
        action: a,
        data: b
      })
    },
    onRequest (p) {
      console.log('onRequest =====> ', p)
      this.$emit('paginate', p)
    }
  }
}
</script>
