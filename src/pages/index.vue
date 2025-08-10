<template>
  <q-page class="q-pa-sm">
    <div class="row">
      <div class="col-12">
        <summary-box />
      </div>
      <div class="col-12">
        <div class="row">
          <div class="col-md-12 col-sm-12 col-xs-12">
            <div class="row" v-if="false">
              <div class="col-md-8 col-sm-12 col-xs-12" v-show="$q.has_permission('menu patient fee')" >
                <bar-chart ref="barChartRef" />
              </div>
              <div class="col-md-4 col-sm-12 col-xs-12" v-show="$q.has_permission('menu patient fee')">
                <top-chart ref="topChartRef" />
              </div>
            </div>
            <div class="row">
              <div class="col-md-12 col-sm-12 col-xs-12">
                <mixed-chart ref="mixChartRef" />
              </div>
              <!-- <div class="col-md-4 col-sm-12 col-xs-12">
                <top-chart ref="topChartRef" />
              </div> -->
            </div>
          </div>
          <div class="col-md-12 col-sm-12 col-xs-12" v-show="$q.has_permission('menu patient fee')">
            <area-chart ref="areaChartRef" />
          </div>
        </div>
      </div>
      <!-- <div class="col-12">
        <spark-line />
      </div> -->
    </div>
  </q-page>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useApi } from 'src/composables/api'
const {
  fetch
} = useApi()
// const barChartRef = ref(null)
const areaChartRef = ref(null)
// const topChartRef = ref(null)
const dashboard = async () => {
  fetch({}, 'sales').then((res) => {
    // console.log('dashboard', res)
    const data = res.data
    // barChartRef.value.load({
    //   title: 'Total Sales',
    //   data: data.total_sales
    // })
    areaChartRef.value.load({
      title: 'Clinic Sales',
      data: data.clinic_monthly_sales
    })
    // topChartRef.value.load({
    //   title: 'Service',
    //   data: data.top_services_monthly
    // })
  })
}
defineOptions({
  inheritAttrs: false
})
onMounted(() => {
  dashboard()
})
</script>
