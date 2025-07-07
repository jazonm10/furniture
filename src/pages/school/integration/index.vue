<template>
  <div>
    <div class="row q-pa-sm">
      <div class="col-3 q-ma-sm text-white" v-for="(value, index) in list" :key="index" v-show="value.has" @click="action(value.action, [])">
        <div style="min-height: 150px; border-radius: 10px;" class="q-pa-md q-ma-sm shadow-5 cursor-pointer" :class="'bg-' + value.color">
          <div style="font-size: 30px;" class="text-bold">{{ value.label }}</div>
          <div style="font-size: 30px;" class="text-bold text-center q-ma-md">
            <q-icon :name="value.icon" size="70px" />
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-show="false">
    <SMS ref="smsRef" />
    <Turnstile ref="turnstileRef" />
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'

import { useApi } from 'src/composables/useAPI'
const {
  $q
} = useApi()

const list = ref([
  {
    label: 'SMS',
    icon: 'message',
    color: 'positive',
    action: 'sms',
    has: $q.has_permission('menu sms')
  },
  {
    label: 'Turnstile',
    icon: 'mediation',
    color: 'purple',
    action: 'turnstile',
    has: $q.has_permission('menu turnstile')
  }
])

import SMS from 'src/pages/school/integration/sms.vue'
import Turnstile from 'src/pages/school/integration/turnstile.vue'

const smsRef = ref(null)
const turnstileRef = ref(null)

const action = (a) => {
  if (a === 'sms') {
    smsRef.value.view()
  } else if (a === 'turnstile') {
    turnstileRef.value.view()
  }
}

defineOptions({
  inheritAttrs: false
})

onMounted(() => {
})


</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
</style>
