<template>
  <div style="padding: 5px;">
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
      selection="multiple"
    >
      <template v-slot:top>
        <div class="row full-width">
          <div class="col-md-6 col-sm-12 col-xs-12" >
            <q-item clickable v-ripple >
              <q-item-section avatar>
                <q-avatar rounded>
                  <img :src="patientInfo.avatar">
                </q-avatar>
              </q-item-section>
              <q-item-section>
                <q-item-label>{{ patientInfo.full_name }}</q-item-label>
                <q-item-label caption>
                  {{ patientInfo.format_date_of_birth }} | <label class="text-primary">{{ patientInfo.format_age }}</label>
                </q-item-label>
              </q-item-section>
            </q-item >
          </div>
          <div class="col-md-3 col-sm-12 col-xs-12" style="padding: 3px;" >
            <q-input style="padding-top: 10px;" outlined dense debounce="300" :dark="dark" v-model="filter">
              <template v-slot:append>
                <q-icon name="search" />
              </template>
              <template v-slot:prepend>
              </template>
            </q-input>
          </div>
          <div class="col-md-3 col-sm-12 col-xs-12" style="padding: 3px;" >
            <q-btn-dropdown style="margin-top: 10px;"
              icon="add"
              class="button-theme full-width"
              :label="title"
              split
              @click="action('create', [])"
            >
              <q-list v-if="false">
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
            v-for="col in props.cols.filter(col => col.name !== 'action' && col.name !== 'status_name')"
            :key="col.name"
            :props="props"
          >
            {{ col.value }}
          </q-td>
          <q-td align="center" v-if="props.row.status_name" style="width: 150px;">
            <q-chip :style="'background-color: ' + props.row.status_color" text-color="white">
              {{ props.row.status_name }}
            </q-chip>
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

const emit = defineEmits(['action'])

import { useTheme } from 'src/composables/themes'

const filter = ref('')

const {
  dark
} = useTheme()

const {
  title,
  data,
  loading,
  patientInfo
} = defineProps(['title', 'data', 'loading', 'patientInfo'])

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

defineExpose({
})

</script>
