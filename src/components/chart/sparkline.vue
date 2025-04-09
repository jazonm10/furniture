<template>
  <div class="q-pa-xs">
    <div class="row">
      <div class="col-xs-12 col-sm-6 col-md-3" v-for="(card, index) in cards" :key="index" style="padding: 0px;">
        <q-card
          style="padding: 10px; margin: 5px;" class="shadow-5"
          flat
          bordered
        >
          <div class="text-subtitle2 text-grey-7">{{ card.label }}</div>
          <div class="text-h6 text-bold q-mb-sm">{{ card.value }}</div>

          <apexchart
            type="area"
            height="80"
            :options="card.options"
            :series="card.series"
          />
        </q-card>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const generateSeries = () => [
  {
    data: Array.from({ length: 10 }, () => Math.floor(Math.random() * 100))
  }
]

const createChartOptions = (color) => ({
  chart: {
    sparkline: {
      enabled: true
    }
  },
  stroke: {
    curve: 'smooth',
    width: 2
  },
  fill: {
    type: 'gradient',
    gradient: {
      shadeIntensity: 1,
      opacityFrom: 0.6,
      opacityTo: 0.1,
      stops: [0, 100],
      colorStops: [
        [
          { offset: 0, color: color, opacity: 0.8 },
          { offset: 100, color: color, opacity: 0.1 }
        ]
      ]
    }
  },
  tooltip: {
    enabled: false
  }
})

const cards = ref([
  {
    label: 'Revenue',
    value: '$12.4k',
    color: '#F94144'
  },
  {
    label: 'New Users',
    value: '1,024',
    color: '#F3722C'
  },
  {
    label: 'Bounce Rate',
    value: '42%',
    color: '#43AA8B'
  },
  {
    label: 'Sessions',
    value: '8,390',
    color: '#577590'
  }
].map(card => ({
  ...card,
  series: generateSeries(),
  options: createChartOptions(card.color)
})))
</script>
