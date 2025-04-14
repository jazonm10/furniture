<template>
  <div id="chart" class="q-pa-sm">
    <q-card
      class="my-card"
    >
      <q-card-section>
        <div class="text-h6 header-label-theme">Appointment</div>
        <div class="text-subtitle2 header-label-theme">This Week</div>
      </q-card-section>

      <q-card-section class="q-pt-none">
        <apexchart
          type="area"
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
const series = ref([{
  name: 'Chonghua Hospital Mandaue Room 643 Medical Arts Building',
  data: getRandomArrayFromSet(7)
}, {
  name: 'ChongHua Hospital Cebu Room 1106 Medical Mall Building',
  data: getRandomArrayFromSet(7)
}, {
  name: 'Womens Ultrasound Center & Multispecialty Clinic AWPM Building Mandaue',
  data: getRandomArrayFromSet(7)
}])

const chartOptions = ref({
  chart: {
    height: 350,
    type: 'area'
  },
  dataLabels: {
    enabled: false
  },
  stroke: {
    curve: 'smooth'
  },
  xaxis: {
    type: 'datetime',
    categories: ["2018-09-19T00:00:00.000Z", "2018-09-19T01:30:00.000Z", "2018-09-19T02:30:00.000Z", "2018-09-19T03:30:00.000Z", "2018-09-19T04:30:00.000Z", "2018-09-19T05:30:00.000Z", "2018-09-19T06:30:00.000Z"]
  },
  tooltip: {
    x: {
      format: 'dd/MM/yy HH:mm'
    },
  },
})
</script>
