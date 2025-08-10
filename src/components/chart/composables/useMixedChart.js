import { ref, computed, watch } from 'vue'

export function useMixedChart() {
  const warehouses = ref([
    {
      name: 'CEBU',
      showrooms: [
        { name: 'MANDAUE SHOWROOM' },
        { name: 'MINGLANILLA SHOWROOM' },
        { name: 'CONSOLACION SHOWROOM' }
      ]
    },
    {
      name: 'MANILA',
      showrooms: [
        { name: 'PARANAQUE SHOWROOM' },
        { name: 'QUEZON CITY SHOWROOM' }
      ]
    }
  ])

  const selectedWarehouse = ref(warehouses.value[0].name)
  const selectedShowroom = ref(warehouses.value[0].showrooms[0].name)

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const transactions = ref({})

  function initRandomData() {
    transactions.value = {}
    warehouses.value.forEach(warehouse => {
      transactions.value[warehouse.name] = {}
      warehouse.showrooms.forEach(showroom => {
        transactions.value[warehouse.name][showroom.name] = {
          sales: months.map(() => Math.floor(Math.random() * 1000) + 200),
          inbound: months.map(() => Math.floor(Math.random() * 500) + 50),
          outbound: months.map(() => Math.floor(Math.random() * 400) + 30)
        }
      })
    })
  }

  initRandomData()

  // Ensure showroom is valid when warehouse changes
  watch(selectedWarehouse, (newWarehouse) => {
    const wh = warehouses.value.find(w => w.name === newWarehouse)
    if (wh && wh.showrooms.length) {
      selectedShowroom.value = wh.showrooms[0].name
    }
  })

  const series = computed(() => {
    const warehouseData = transactions.value[selectedWarehouse.value]
    if (!warehouseData) return []
    const showroomData = warehouseData[selectedShowroom.value]
    if (!showroomData) return []
    return [
      { name: 'Inbound', type: 'bar', data: showroomData.inbound },
      { name: 'Outbound', type: 'bar', data: showroomData.outbound },
      { name: 'Sales', type: 'line', data: showroomData.sales }
    ]
  })

  const chartOptions = computed(() => ({
    chart: { height: 420, type: 'area' },
    dataLabels: { enabled: true },
    stroke: { width: [0, 0, 3], curve: 'smooth' },
    title: { text: `${selectedShowroom.value} - Monthly Transactions`, align: 'left' },
    xaxis: { categories: months },
    tooltip: { shared: true, intersect: false },
    legend: { position: 'top' }
  }))

  // const chartOptions = computed(() => ({
  //   chart: { height: 420, type: 'line' },
  //   dataLabels: { enabled: true },
  //   stroke: { width: [0, 0, 3], curve: 'smooth' },
  //   title: {
  //     text: `${selectedShowroom.value} - Monthly Transactions`,
  //     align: 'left'
  //   },
  //   xaxis: {
  //     categories: months,
  //     title: { text: 'Month' }
  //   },
  //   yaxis: [
  //     {
  //       title: { text: 'Units (Inbound / Outbound)' }
  //     },
  //     {
  //       opposite: true,
  //       title: { text: 'Sales (₱)' }
  //     }
  //   ],
  //   tooltip: { shared: true, intersect: false },
  //   legend: { position: 'top' }
  // }))

  function randomizeData() {
    initRandomData()
  }

  const showroomOptions = computed(() => {
    const wh = warehouses.value.find(w => w.name === selectedWarehouse.value)
    return wh ? wh.showrooms.map(s => s.name) : []
  })

  return {
    warehouses,
    selectedWarehouse,
    selectedShowroom,
    showroomOptions,
    series,
    chartOptions,
    randomizeData
  }
}