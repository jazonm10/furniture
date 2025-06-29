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
          <div v-if="false" class="col-md-3 col-sm-12 col-xs-12" style="padding: 3px;" >
            <div class="col-md-6 text-h5 text-primary">
              <i v-if="messageHeader">{{ messageHeader }}</i>
            </div>
            <q-select class="primary"
              use-input dense
              hide-selected
              fill-input
              input-debounce="500"
              v-model="clinic"
              :options="clinicList"
              @filter="debounceSearchClinic"
              @update:model-value="selectClinic(clinic)"
              label="Select Clinic"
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
                  <q-item-section>
                    <q-item-label class="">{{ scope.opt.label }}</q-item-label>
                  </q-item-section>
                </q-item>
              </template>
            </q-select>
          </div>
          <div class="col-md-3 col-sm-12 col-xs-12" style="padding: 3px;" ></div>
          <div class="col-md-3 col-sm-12 col-xs-12" style="padding: 3px;" >
          <!-- filterDate {{ filterDate }} {{ filterDateLabel }} -->
            <q-input outlined dense v-model="filterDateLabel" >
              <template v-slot:append>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-date v-model="filterDate" range>
                      <div class="row items-center justify-end">
                        <q-btn v-close-popup label="Choose" color="primary" flat @click="selectDateRange(filterDate)" />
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
            <!-- <q-btn style="padding: 7px; margin: 1px;" icon="add" class="full-width button-theme" :label="title" @click="action('create', [])" /> -->
            <q-btn-dropdown style="padding: 1px; margin: 1px;"
              icon="search"
              class="button-theme full-width"
              label="Generate Report"
              split
              @click="action('generate_report', data.rows)"
            >
              <q-list>
                <q-item v-for="(value, key) in moreFunction" :key="key" clickable v-close-popup @click="action(value.action, [])">
                  <q-item-section avatar>
                    <q-avatar :icon="value.icon" rounded class="button-theme" />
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
      <template v-slot:body="props">
        <q-tr :props="props" :key="`m_${props.row.index}`">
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
    </q-table>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const emit = defineEmits(['paginate', 'action'])

import { useTheme } from 'src/composables/themes'
import moment from 'moment'

const filter = ref()

const filterDate = ref({ from: moment().format('YYYY-MM-DD'), to: moment().add(1, 'day').format('YYYY-MM-DD') })
const filterDateLabel = ref(moment().format('YYYY-MM-DD') + ' - ' + moment().add(1, 'day').format('YYYY-MM-DD'))

const selectDateRange = (params) => {
  console.log('selectDateRange', params)
  if (params.from) {
    filterDateLabel.value = moment(params.from).format('YYYY-MM-DD') + ' - ' + moment(params.to).format('YYYY-MM-DD')
    action(
      'filter_date',
      {
        from: moment(params.from).format('YYYY-MM-DD'),
        to: moment(params.to).format('YYYY-MM-DD')
      }
    )
  } else {
    filterDateLabel.value = moment(params).format('YYYY-MM-DD') + ' - ' + moment(params).format('YYYY-MM-DD')
    action(
      'filter_date',
      {
        from: moment(params).format('YYYY-MM-DD'),
        to: moment(params).format('YYYY-MM-DD')
      }
    )
  }
  
}

const {
  dark
} = useTheme()

const {
  data,
  loading,
  pagination,
  messageHeader,
  tableGridView,
  tableGridViewList,
  moreFunction
} = defineProps(['data', 'loading', 'pagination', 'messageHeader', 'tableGridView', 'tableGridViewList', 'moreFunction'])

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

import { useApi } from 'src/composables/api'

const {
  fetch,
  debounce
} = useApi()

const clinicList = ref([])
const clinic = ref('')

const debounceSearchClinic = debounce((val, update) => {
  update(() => {
    searchClinic(val)
  })
}, 500)

const searchClinic = async (filter) => {
  fetch({
    page: 1,
    per_row: 20,
    filter
  }, 'clinic')
    .then((r) => {
      console.log('searchClinic', r)
      clinicList.value = r.data.data.map((v) => {
        v.label = v.name
        v.value = v.id
        return v
      })
      clinicList.value.unshift({
        label: 'All Clinic',
        value: ''
      })
    })
}

const selectClinic = (params) => {
  console.log('selectClinic', params)
  action(
    'clinic_type',
    {
      clinic_id: params.id
    }
  )
}

</script>
