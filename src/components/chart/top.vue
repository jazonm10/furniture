<template>
  <div class="q-pa-sm">
    <q-card class="q-pa-md shadow-2 rounded-borders" style="min-height: 85vh;">
      <q-card-section>
        <div class="text-h6 text-primary">Top Services</div>
        <div class="text-subtitle2 text-grey">This Month</div>
      </q-card-section>

      <q-separator />

      <q-card-section class="q-pt-none">
        <q-list flat>
          <q-item v-for="(value, index) in data" :key="index" clickable>
            <q-item-section avatar>
              <q-avatar color="primary" text-color="white">
                {{ index + 1 }}
              </q-avatar>
            </q-item-section>

            <q-item-section>
              <q-item-label>{{ value.service_name }}</q-item-label>
              <q-item-label caption>
                ₱ {{ formatCurrency(value.amount) }}
              </q-item-label>
            </q-item-section>

            <q-item-section side>
              <!-- <q-chip :label="customer.status" :color="statusColor(customer.status)" dense /> -->
            </q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
// import { useQuasar } from 'quasar'
// Props
defineProps({
  customers: {
    type: Array,
    required: true,
    default: () => []
  }
})

const formatCurrency = (num) => {
  const float = parseFloat(num || 0);
  if (isNaN(float)) return '0.00';

  // Round to 2 decimal places and split integer/decimal
  const [intPart, decPart] = float.toFixed(2).split('.');

  // Add commas to integer part
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  return `${withCommas}.${decPart}`;
}

// Utilities
const data = ref([])
const load = (props) => {
  console.log('categories', props.data)
  data.value = props.data
}
defineExpose({
  load
})
defineOptions({
  inheritAttrs: false
})
</script>

<style scoped>
.rounded-borders {
  border-radius: 12px;
}
</style>
