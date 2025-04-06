<template>
  <div id="chart" class="q-pa-sm">
    <q-card
      class="my-card text-white"
    >
      <q-card-section>
        <div class="text-h6 header-label-theme">Bar Chart</div>
        <div class="text-subtitle2 header-label-theme">This Week</div>
      </q-card-section>

      <q-card-section class="q-pt-none">
        <apexchart
          type="bar"
          height="350"
          :options="chartOptions"
          :series="series"
        />
      </q-card-section>
    </q-card>
  </div>
</template>


<script setup>
import { ref } from 'vue'
function getRandomArrayFromSet(length, allowedValues = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]) {
  return Array.from({ length }, () => {
    const randomIndex = Math.floor(Math.random() * allowedValues.length)
    return allowedValues[randomIndex]
  })
}
const series = ref([
  {
    name: 'Sales',
    data: getRandomArrayFromSet(7)
  }
])

const chartOptions = ref({
  chart: {
    type: 'bar'
  },
  plotOptions: {
    bar: {
      distributed: true
    }
  },
  xaxis: {
    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']
  },
  colors: ['#F94144', '#F3722C', '#F9C74F', '#90BE6D', '#577590']
})
</script>
