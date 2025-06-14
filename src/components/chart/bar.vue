<template>
  <div id="chart" class="q-pa-sm" v-if="isLoad">
    <q-card
      class="my-card shadow-2 rounded-borders"
    >
      <q-card-section>
        <div class="text-h6 header-label-theme">{{ data.title }}</div>
        <div class="text-subtitle2 header-label-theme">This Year</div>
      </q-card-section>

      <q-card-section class="q-pt-none">
        <apexchart
          height="500"
          :options="chartOptions"
          :series="series"
        />
      </q-card-section>
    </q-card>
  </div>
</template>


<script setup>
import { ref } from 'vue'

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

const series = ref([
  {
    name: 'Sales',
    data: []
  }
])

const chartOptions = ref({
  chart: {
    type: 'bar'
  },
  plotOptions: {
    bar: {
      barHeight: '100%',
      distributed: true,
      horizontal: true,
      dataLabels: {
        position: 'center'
      }
    }
  },
  dataLabels: {
    enabled: true,
    style: {
      colors: ['#fff']
    },
    formatter: val => `₱ ${val.toLocaleString()}`
  },
  xaxis: {
    categories: []
  },
  // yaxis: {
  //   labels: {
  //     formatter: val => '₱' + val.toLocaleString()
  //   }
  // },
  tooltip: {
    style: {
      fontSize: '14px',
      fontFamily: undefined,
      color: '#000000', // ← this changes the text color of the tooltip
      hover: {
        style: {
          colors: '#ff0000' // ← custom hover color
        }
      }
    },
    y: {
      formatter: val => '₱' + val.toLocaleString()
    }
  }
})

// const formatCurrency = (num) => {
//   console.log('formatCurrency', num);
//   const float = parseFloat(num || 0);
//   if (isNaN(float)) return '0.00';

//   // Round to 2 decimal places and split integer/decimal
//   const [intPart, decPart] = float.toFixed(2).split('.');

//   // Add commas to integer part
//   const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

//   return `${withCommas}.${decPart}`;
// }

const load = (props) => {
  isLoad.value = false
  console.log('categories', props.data)
  data.value.title = props.title
  const totalSales = props.data
  chartOptions.value.xaxis.categories = Object.keys(totalSales);
  series.value[0].data = Object.values(totalSales).map(v => parseFloat(v));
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
