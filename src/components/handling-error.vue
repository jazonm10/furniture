<template>
  <div class="q-pa-xs">
    <q-dialog
      v-model="dialog"
      persistent
      transition-show="slide-left"
      transition-hide="slide-right"
      position="right"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 500px;"
      >
        <q-toolbar class="header-theme">
          <q-toolbar-title class="text-bold text-h5">
            {{ title }}
          </q-toolbar-title>
          <q-btn dense flat icon="arrow_forward" v-close-popup>
            <q-tooltip content-class="bg-white text-primary">Hide</q-tooltip>
          </q-btn>
        </q-toolbar>
        <q-separator />
          <q-card v-if="errorsList.length" class="q-my-md">
            <q-card-section>
              <q-expansion-item
                v-for="(error, index) in errorsList"
                :key="index"
                expand-icon="warning"
                :label="`Row ${error.row}`"
                header-class="bg-red-1 text-red-10"
              >
                <ul class="q-pl-md">
                  <li v-for="(msg, idx) in error.messages" :key="idx">
                    {{ msg }}
                  </li>
                </ul>
              </q-expansion-item>
            </q-card-section>
          </q-card>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>

import { ref } from 'vue'

defineProps(['title'])

const dialog = ref(false)
const errorsList = ref([])

const showError = (errors) => {
  console.log('showError', errors.errors)
  errorsList.value = errors.errors
  dialog.value = true
}

defineExpose({
  showError
})
</script>
