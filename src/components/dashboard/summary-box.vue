<template>
  <div class="">
    <q-scroll-area
      horizontal
      style="height: 110px;"
      :bar-style="{}"
      :thumb-style="{ right: '4px', borderRadius: '5px', background: '#fafafa', height: '7px', opacity: 0.7 }"
      :content-style="{}"
    >
      <div class="row no-wrap">
        <div v-for="(n, index) in box" :key="index" style="width: 350px;" class="q-pa-sm">
          <div class="row summary-box-theme text-black" v-if="n.has_permission">
            <div class="col-3 text-center">
              <q-icon class="summary-box-theme-color" style="padding: 25px 20px 20px 20px;" size="lg" :name="n.box_icon" />
            </div>
            <div class="col-9" :style="{ 'background-color': n.color }">
              <div class="row summary-box-theme-color">
                <div class="col-9">
                  <div style="padding: 10px;">
                    <q-item-label class="text-bold text-h4">
                      {{ n.value }}
                    </q-item-label>
                    <q-item-label style="font-size: 18px;">
                      {{ n.label }}
                    </q-item-label>
                  </div>
                </div>
                <div class="col-3 text-right">
                  <div v-show="n.is_create" style="padding-top: 10px; padding-right: 10px;">
                    <q-btn round class="button-theme" icon="add" @click="action({
                      action: n.action
                    })" />
                  </div>
                </div>
              </div>
              <!-- <div style="padding: 10px;">
                <q-icon style="padding: 15px 10px 10px 10px;" size="md" color="primary" name="add" />
              </div> -->
            </div>
          </div>
        </div>
      </div>
    </q-scroll-area>
    <div v-show="false">
      <create-student ref="createStudentRef" @refresh="list"/>
    </div>
  </div>
</template>


<script setup>
import { ref, onMounted } from 'vue'
import { useSearch } from 'src/composables/search'

const {
  search
} = useSearch()

import { useApi } from 'src/composables/useAPI'

const {
  $q
} = useApi()

const list = async () => {
  search({}, 'dashboard')
    .then((r) => {
      console.log('list', r)
      // box.value[0].value = r.student
      // box.value[1].value = r.attendance_in
      // box.value[2].value = r.attendance_out
    })
}

const box = ref([
  {
    label: 'Inventory',
    value: '44.5k',
    is_create: true,
    icon: 'add',
    box_icon: 'archive',
    color: '#FFCDD2',
    action: 'create_student',
    has_permission: true // $q.has_permission('menu student')
  },
  {
    label: 'Inbound',
    value: '11.2k',
    is_create: true,
    icon: 'add',
    box_icon: 'archive',
    color: '#F8BBD0',
    action: 'create_student',
    has_permission: true // $q.has_permission('menu student')
  },
  {
    label: 'Outbound',
    value: '12.6k',
    is_create: false,
    icon: 'add',
    box_icon: 'unarchive',
    color: '#E1BEE7',
    action: '',
    has_permission: true // $q.has_permission('menu student')
  },
  {
    label: 'Sales',
    value: '12.2m',
    is_create: false,
    icon: 'add',
    box_icon: 'equalizer',
    color: '#D1C4E9',
    action: '',
    has_permission: true // $q.has_permission('menu student')
  },
  {
    label: 'Slot 1',
    value: '0',
    is_create: false,
    icon: 'add',
    box_icon: 'view_cozy',
    color: '#C5CAE9',
    action: '',
    has_permission: true // $q.has_permission('menu student')
  },
  {
    label: 'Slot 2',
    value: '0',
    is_create: false,
    icon: 'add',
    box_icon: 'view_cozy',
    color: '#BBDEFB',
    action: '',
    has_permission: true // $q.has_permission('menu student')
  },
  {
    label: 'Slot 3',
    value: '0',
    is_create: false,
    icon: 'add',
    box_icon: 'view_cozy',
    color: '#FFCCBC',
    action: '',
    has_permission: true // $q.has_permission('menu student')
  },
  {
    label: 'Slot 4',
    value: '0',
    is_create: false,
    icon: 'add',
    box_icon: 'view_cozy',
    color: '#D7CCC8',
    action: '',
    has_permission: true // $q.has_permission('menu student')
  },
  {
    label: 'Attendance (OUT)',
    value: '0',
    is_create: false,
    icon: 'add',
    box_icon: 'logout',
    color: '#d6a9a4',
    action: '',
    has_permission: $q.has_permission('menu student')
  }
])

const createStudentRef = ref(null)

const action = (params) => {
  if (params.action === 'create_student') {
    if (createStudentRef.value) {
      createStudentRef.value.open()
    }
  }
}
onMounted(() => {
  list()
})

defineOptions({
  inheritAttrs: false
})
</script>

<style scoped>
</style>
