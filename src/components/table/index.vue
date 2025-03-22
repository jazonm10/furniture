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
    >
      <template v-slot:top>
        <div class="row full-width">
          <div class="col-md-3 col-sm-12 col-xs-12" style="padding: 3px;" >
            <q-btn icon="add" class="full-width button-theme" :label="title" @click="action('create', [])" />
          </div>
          <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;" >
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
                    <q-list separator :dark="dark" flat style="width: 250px;" >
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
    </q-table>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, ref, computed } from 'vue'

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
  pagination
} = defineProps(['title', 'data', 'loading', 'pagination'])

const serverPagination = computed({
  get: () => pagination,
  set: (value) => {
    console.log('serverPagination', value)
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
