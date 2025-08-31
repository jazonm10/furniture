<template>
  <div style="padding: 10px;">
    <q-table
      :dark="dark"
      :rows="data.rows"
      :columns="data.columns"
      :loading="loading"
      :filter="filter"
      v-model:pagination="serverPagination"
      row-key="id"
      binary-state-sort
      @request="onRequest"
      class="my-sticky-header-table"
      :grid="tableGridView"
    >
      <template v-slot:top>
        <div class="row full-width">
          <div class="col-md-3 col-sm-12 col-xs-12" style="padding: 3px;" >
            <div class="col-md-6 text-h5 text-primary">
              <i v-if="messageHeader">{{ messageHeader }}</i>
            </div>
          </div>
          <div class="col-md-3 col-sm-12 col-xs-12" style="padding: 3px;" >
          </div>
          <div class="col" style="padding: 3px;" >
            <q-input outlined dense debounce="300" :dark="dark" v-model="filter">
              <template v-slot:append>
                <q-icon name="search" />
              </template>
              <template v-slot:prepend>
              </template>
            </q-input>
          </div>
          <div v-if="create" class="col-md-3 col-sm-12 col-xs-12" style="padding: 3px;" >
            <!-- <q-btn style="padding: 7px; margin: 1px;" icon="add" class="full-width button-theme" :label="title" @click="action('create', [])" /> -->
            <q-btn-dropdown style="padding: 1px; margin: 1px;"
              icon="add"
              class="button-theme full-width"
              :label="title"
              split
              @click="action('create', [])"
            >
              <q-list>
                <q-item v-for="(value, key) in moreFunction" :key="key" clickable v-close-popup @click="action(value.action, [])">
                  <q-item-section avatar>
                    <q-avatar :icon="value.icon" :color="value.color" text-color="white" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>{{ value.label }}</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </q-btn-dropdown>
          </div>
        </div>
      </template>

      <template v-slot:header="props">
        <q-tr :props="props" class="bg-white text-black">
          <q-th
            v-for="col in props.cols"
            :key="col.name"
            :props="props"
          >
            {{ col.label }}
          </q-th>
        </q-tr>
      </template>

      <template v-slot:body="props">
        <q-tr :props="props" :key="`m_${props.row.index}`">
          <q-td
            v-for="col in props.cols.filter(col => col.name !== 'action')"
            :key="col.name"
            :props="props"
          >
            <div class="row" v-if="col.name === 'supplier_name'" style="width: 300px;">
              <div class="col-12 text-bold text-primary" style="font-size: 16px;">
                {{ props.row.supplier_name }}
              </div>
              <div class="col-12 line-clamp-2" style="font-size: 14px;">
                <b>Contact Number:</b> {{ props.row.supplier_contact }}
              </div>
              <div class="col-12 line-clamp-2" style="font-size: 14px;">
                <b>Address:</b> {{ props.row.supplier_address }}
              </div>
            </div>
            <q-chip v-else-if="col.name === 'status_name'" :style="'background-color: ' + props.row.status_color" text-color="white">
              {{ props.row.status_name }}
            </q-chip>
            <div v-else>
              {{ col.value }}
            </div>
          </q-td>
          <q-td auto-width align="center"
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
                      v-for="(data, index) in props.row.button"
                      :key="index"
                      clickable v-close-popup @click="action(data.action, props.row)">
                        <q-item-section avatar>
                          <q-avatar size="40px" rounded class="button-theme" :icon="data.icon"/>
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
      <template v-slot:item="props">
        <div
          class="q-pa-xs col-xs-12 col-sm-6 col-md-4 col-lg-3 grid-style-transition"
          :style="props.selected ? 'transform: scale(0.95);' : ''"
        >
          <q-card :class="props.selected ? 'bg-grey-2' : ''">
            <q-item>
              <q-item-section avatar>
                <q-avatar rounded>
                  <img :src="props.row.avatar">
                </q-avatar>
              </q-item-section>
              <q-item-section>
                <q-item-label>{{ props.row.full_name }}</q-item-label>
                <q-item-label caption>
                  <!-- {{ props.row.format_date_of_birth }} | <label class="text-primary">{{ props.row.format_age }}</label> -->
                </q-item-label>
              </q-item-section>
            </q-item>
            <q-separator />
            <q-list dense style="padding-top: 5px;">
              <q-item style="margin: 0px;" >
                <q-item-section>
                  <div class="full-width" v-for="col in props.cols" :key="col.name">
                    <div class="row" v-if="tableGridViewList.includes(col.name)">
                      <div class="col-3">
                        {{ col.label }}
                      </div>
                      <div class="col-9 text-right">
                        {{ col.value }}
                      </div>
                    </div>
                  </div>
                </q-item-section>
              </q-item>
              <q-item style="padding: 10px; padding-top: 5px;">
                <q-item-section>
                  <q-btn class="button-theme text-white" label="View Details" size="md" @click="action('edit', props.row)">
                  </q-btn>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card>
        </div>
      </template>
    </q-table>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const emit = defineEmits(['paginate', 'action'])

import { useTheme } from 'src/composables/themes'

const filter = ref('')

const {
  dark
} = useTheme()

const {
  title,
  data,
  loading,
  pagination,
  messageHeader,
  tableGridView,
  tableGridViewList,
  moreFunction,
  create = true
} = defineProps(['title', 'data', 'loading', 'pagination', 'messageHeader', 'tableGridView', 'tableGridViewList', 'moreFunction', 'advanceFunction', 
  'create'
])

const serverPagination = computed({
  get: () => pagination,
  set: (value) => {
    emit('paginate', {
      pagination: value
    })
  }
})

const action = (a, b) => {
  emit('action', {
    action: a,
    data: b
  })
}

const onRequest = (value) => {
  console.log('onRequest', value)
  emit('paginate', value)
}

defineOptions({
  inheritAttrs: false
})

</script>

<style>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: normal;
  word-break: break-word;
}
</style>
