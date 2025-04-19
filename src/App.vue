<template>
  <devices ref="devicesRef"/>
  <router-view />
</template>

<script setup>
import { ref } from 'vue'
//
const devicesRef = ref(null)
setTimeout(() => {
  devicesRef.value.openChat()
}, 500)
//
</script>
