<template>
  <div id="chart" class="q-pa-sm">
    <q-card
      class="my-card  shadow-2 rounded-borders"
    >
      <q-card-section>
        <div class="text-h6 header-label-theme">{{ data.title }}</div>
        <div class="text-subtitle2 header-label-theme">This Year</div>
      </q-card-section>

      <q-card-section class="q-pt-none">
        <apexchart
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
import _ from 'lodash'
const isLoad = ref(false)

const data = ref({
  title: '',
  data: []
})

// function getRandomArrayFromSet(length, allowedValues = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]) {
//   return Array.from({ length }, () => {
//     const randomIndex = Math.floor(Math.random() * allowedValues.length)
//     return allowedValues[randomIndex]
//   })
// }

const categories = ['January', 'February', 'March', 'April', 'May', 'June',
                    'July', 'August', 'September', 'October', 'November', 'December']

// const series = ref([{
//   name: 'Chonghua Hospital Mandaue Room 643 Medical Arts Building',
//   data: getRandomArrayFromSet(7)
// }, {
//   name: 'ChongHua Hospital Cebu Room 1106 Medical Mall Building',
//   data: getRandomArrayFromSet(7)
// }, {
//   name: 'Womens Ultrasound Center & Multispecialty Clinic AWPM Building Mandaue',
//   data: getRandomArrayFromSet(7)
// }])

const series = ref([])

const chartOptions = ref({
  chart: {
    type: 'area',
    stacked: false,
    toolbar: { show: true }
  },
  dataLabels: {
    enabled: false
  },
  stroke: {
    curve: 'smooth'
  },
  xaxis: {
    categories
  },
  // yaxis: {
  //   labels: {
  //     formatter: val => '₱' + val.toLocaleString()
  //   }
  // },
  // tooltip: {
  //   y: {
  //     formatter: val => '₱' + val.toLocaleString()
  //   }
  // },
  // tooltip: {
  //   x: {
  //     format: 'dd/MM/yy HH:mm'
  //   },
  // },
})

const load = (props) => {
  isLoad.value = false
  console.log('categories', props.data)
  data.value.title = props.title
  const totalSales = props.data
  // chartOptions.value.xaxis.categories = Object.keys(totalSales);
  // series.value[0].data = Object.values(totalSales).map(v => parseFloat(v));
  _.each(totalSales, (value, index) => {
    series.value.push({
      name: index,
      data: Object.values(value).map(v => parseFloat(v))
    })
  })
  setTimeout(() => {
    isLoad.value = true
  }, 500)
}

defineExpose({
  load
})
defineOptions({
  inheritAttrs: false
})
</script>
