<template>
  <div style="padding: 10px;">
    <q-table flat
      :dark="dark"
      :rows="data.rows"
      :columns="data.columns"
      :loading="loading"
      :filter="filter"
      :pagination="pagination"
      row-key="id"
      binary-state-sort
      class="static-header-table"
    >
      <template v-slot:top>
        <div class="row full-width">
          <div class="col-md-3 col-sm-12 col-xs-12" style="padding: 3px;" >
            <div v-if="false" class="col-md-6 text-h5 text-primary">
              <i v-if="messageHeader">{{ messageHeader }}</i>
            </div>
          </div>
          <div class="col-md-3 col-sm-12 col-xs-12" style="padding: 3px;" >
            <q-input outlined dense v-model="filterDateLabel">
              <template v-slot:append>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-date range v-model="filterDate">
                      <div class="row items-center justify-end">
                        <q-btn v-close-popup label="Close" color="primary" flat @click="formatDate(filterDate)" />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
          </div>
          <div class="col-md-3 col-sm-12 col-xs-12" style="padding: 3px;" >
            <q-input outlined dense debounce="300" :dark="dark" v-model="filter">
              <template v-slot:append>
                <q-icon name="search" />
              </template>
              <template v-slot:prepend>
              </template>
            </q-input>
          </div>
          <div class="col-md-3 col-sm-12 col-xs-12" style="padding: 3px;" >
            <q-btn-dropdown style="padding: 1px; margin: 1px;"
              icon="add"
              class="button-theme full-width"
              :label="title"
              split
              @click="action('create', [])"
            >
              <q-list>
                <q-item clickable v-close-popup @click="onItemClick">
                  <q-item-section avatar>
                    <q-avatar icon="folder" color="primary" text-color="white" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>Photos</q-item-label>
                    <q-item-label caption>February 22, 2016</q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-icon name="info" color="amber" />
                  </q-item-section>
                </q-item>

                <q-item clickable v-close-popup @click="onItemClick">
                  <q-item-section avatar>
                    <q-avatar icon="assignment" color="secondary" text-color="white" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>Vacation</q-item-label>
                    <q-item-label caption>February 22, 2016</q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-icon name="info" color="amber" />
                  </q-item-section>
                </q-item>
              </q-list>
            </q-btn-dropdown>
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
            class="button-theme" :label="''" icon="settings" size="md">
              <q-menu :offset="[0, 5]" class="item-list-theme">
                <div class="row">
                  <div class="" style="width: 250px;">
                    <q-list separator :dark="dark" flat style="min-width: 200px;" >
                      <q-item
                      v-for="(button, index) in props.row.button"
                      :key="index"
                      clickable v-close-popup @click="action(button.action, props.row)">
                        <q-item-section avatar>
                          <q-avatar size="40px" rounded class="button-theme" :icon="button.icon"/>
                        </q-item-section>
                        <q-item-section style="font-size: 15px;" class="">
                          {{ button.label }}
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

<script setup>
import { ref } from 'vue'
import moment from 'moment'

const emit = defineEmits(['action'])

import { useTheme } from 'src/composables/themes'

const filter = ref('')
const filterDate = ref({
  from: moment().startOf('month').format('YYYY-MM-DD'),
  to: moment().endOf('month').format('YYYY-MM-DD')
})

const formatDate = (params) => {
  if (!params.from) {
    filterDateLabel.value = 'From: ' + params + ' To: ' + params
  } else {
    filterDateLabel.value = 'From: ' + params.from + ' To: ' + params.to
  }
}

const filterDateLabel = ref('From: ' + moment().startOf('month').format('YYYY-MM-DD') + ' To: ' + moment().endOf('month').format('YYYY-MM-DD'))

const {
  dark
} = useTheme()

const {
  title,
  data,
  loading,
  messageHeader,
} = defineProps(['title', 'data', 'loading', 'messageHeader'])

const pagination = ref({
  page: 1,
  rowsPerPage: 7,
  descending: false,
  sortBy: null
})

const action = (a, b) => {
  emit('action', {
    action: a,
    data: b
  })
}

defineOptions({
  inheritAttrs: false
})

</script>
