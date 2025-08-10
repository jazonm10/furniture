<template>
  <q-page class="q-pa-sm">
    <q-card class="q-pa-md">

      <!-- Warehouse selection -->
      <q-select
        v-model="selectedWarehouse"
        :options="warehouses.map(w => w.name)"
        label="Select Warehouse"
        outlined
        class="q-mb-md"
      />

      <!-- Showroom selection (dependent on warehouse) -->
      <q-select
        v-model="selectedShowroom"
        :options="showroomOptions"
        label="Select Showroom"
        outlined
        class="q-mb-md"
      />

      <!-- Chart -->
      <apexchart
        type="line"
        height="420"
        :options="chartOptions"
        :series="series"
      />

      <!-- Randomize data -->
      <q-btn
        label="Randomize Monthly Data"
        color="primary"
        class="q-mt-md"
        @click="randomizeData"
      />
    </q-card>
  </q-page>
</template>

<script setup>
import { useMixedChart } from 'src/components/chart/composables/useMixedChart'

const {
  warehouses,
  selectedWarehouse,
  selectedShowroom,
  showroomOptions,
  series,
  chartOptions,
  randomizeData
} = useMixedChart()
</script>