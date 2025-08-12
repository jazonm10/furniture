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
      selection="multiple"
      v-model:selected="selected"
      :rows-per-page-options="[50, 100, 150, 200, 500, 1000]"
    >
      <template v-slot:top>
        <div class="row full-width">
          <div class="col-md-3 col-sm-12 col-xs-12" style="padding: 3px;" >
            <div class="col-md-6 text-h5 text-primary">
              <i v-if="messageHeader">{{ messageHeader }}</i>
            </div>
          </div>
          <div class="col-md-3 col-sm-12 col-xs-12" style="padding: 3px;" >
            <q-btn-dropdown v-if="selected.length > 0" push style="margin-top: 2px;"
              split
              label="GenerateBarcode"
              icon="print"
              @click="action('generate_barcode', selected)"
              class="full-width text-white button-theme"
            >
              <q-list>
                <q-item v-for="(value, key) in advanceFunction" :key="key" clickable v-close-popup @click="action(value.action, selected)">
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
          <q-th auto-width>
            <q-checkbox dense v-model="props.selected" :dark="dark" :color="dark ? 'grey-8' : 'primary'"/>
          </q-th>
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
          <q-td auto-width style="text-align: center;">
            <q-checkbox dense v-model="props.selected" :dark="dark" :color="dark ? 'grey-8' : 'primary'"/>
          </q-td>
          <q-td
            v-for="col in props.cols.filter(col => col.name !== 'action')"
            :key="col.name"
            :props="props"
          >
            <q-chip v-if="col.name === 'status_name'" :style="'background-color: ' + props.row.status_color" text-color="white">
              {{ props.row.status_name }}
            </q-chip>
            <div v-else>
              {{ col.value }}
            </div>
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
      <!-- <template v-slot:pagination="scope">
        <q-select
          v-model="scope.rowsPerPage"
          :options="[5, 20, 50, 100, 500]"
          dense
          label="Rows per page"
          emit-value
          map-options
          style="min-width: 100px"
        />
      </template> -->
    </q-table>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const emit = defineEmits(['paginate', 'action'])

import { useTheme } from 'src/composables/themes'

const filter = ref('')
const selected = ref([])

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
  advanceFunction
} = defineProps(['title', 'data', 'loading', 'pagination', 'messageHeader', 'tableGridView', 'tableGridViewList', 'moreFunction', 'advanceFunction'])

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

</script>
