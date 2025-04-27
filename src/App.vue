<template>
  <devices ref="devicesRef"/>
  <router-view />
</template>

<script setup>
import { ref } from 'vue'
//
const devicesRef = ref(null)
setTimeout(() => {
  devicesRef.value.open()
  // devicesRef.value.checkValidLicense()
}, 500)
//
</script>
