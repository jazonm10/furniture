<template>
  <div class="">
    <div class="row">
      <div v-for="(n, index) in box" :key="index" class="q-pa-sm col-md-3 col-sm-12 col-xs-12">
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
      box.value[0].value = r.student
      box.value[1].value = r.attendance_in
      box.value[2].value = r.attendance_out
    })
}

const box = ref([
  {
    label: 'Student',
    value: '0',
    is_create: true,
    icon: 'add',
    box_icon: 'group',
    color: '#80cac4',
    action: 'create_student',
    has_permission: $q.has_permission('menu student')
  },
  {
    label: 'Attendance (IN)',
    value: '0',
    is_create: false,
    icon: 'add',
    box_icon: 'login',
    color: '#a4d6a9',
    action: '',
    has_permission: $q.has_permission('menu student')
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
