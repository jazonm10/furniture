<template>
  <div style="height: 350px; margin: 10px;" class="">
    <q-dialog
      v-model="dialog"
      persistent
      :maximized="maximizedToggle"
      transition-show="slide-up"
      transition-hide="slide-down"
    >
      <q-card style="margin: 0px; border-radius: 0px;"
      :dark="darkTheme"
      >
        <q-toolbar :style="headerTheme" :class="darkTheme ? 'text-grey-4' : 'text-white'" class="text-white">
          <q-toolbar-title class="text-bold text-h5">
            Capture
          </q-toolbar-title>
          <q-btn dense flat icon="minimize" @click="maximizedToggle = false" :disable="!maximizedToggle">
            <q-tooltip v-if="maximizedToggle" content-class="bg-white text-primary">Minimize</q-tooltip>
          </q-btn>
          <q-btn dense flat icon="crop_square" @click="maximizedToggle = true" :disable="maximizedToggle">
            <q-tooltip v-if="!maximizedToggle" content-class="bg-white text-primary">Maximize</q-tooltip>
          </q-btn>
          <q-btn dense flat icon="close" v-close-popup>
            <q-tooltip content-class="bg-white text-primary">Close</q-tooltip>
          </q-btn>
        </q-toolbar>
        <q-separator :dark="darkTheme"/>
        <div class="camera-container">
          <video ref="video" autoplay></video>
          <canvas ref="canvas" style="display: none;"></canvas>

          <div class="buttons">
            <q-btn-group class="text-white">
              <!-- <q-btn
              :style="buttonTheme" color="positive" label="Start Camera"
              @click="startCamera"/> -->
              <q-btn
              :style="buttonTheme" color="positive" label="Capture"
              @click="captureImage"/>
              <q-btn
              :style="buttonTheme" color="negative" label="Stop Camera"
              @click="stopCamera"/>
            </q-btn-group>
          </div>
        </div>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
// import Helper from 'src/helper/index'

import { useAuthStore } from 'src/stores/auth'
const authStore = useAuthStore()
export default {
  name: 'webCamera',
  components: {
  },
  data () {
    return {
      dialog: false,
      maximizedToggle: false,
      stream: null,
      capturedImage: null
    }
  },
  mounted () {
  },
  methods: {
    async startCamera() {
      this.dialog = true
      try {
        this.stream = await navigator.mediaDevices.getUserMedia({ video: true })
        this.$refs.video.srcObject = this.stream
      } catch (error) {
        console.error('Error accessing camera:', error)
      }
    },
    captureImage() {
      const video = this.$refs.video
      const canvas = this.$refs.canvas
      const context = canvas.getContext('2d')

      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      context.drawImage(video, 0, 0, canvas.width, canvas.height)

      // this.capturedImage = canvas.toDataURL('image/png') // Convert to base64
      this.$emit('capture', canvas.toDataURL('image/png'))
      this.stopCamera()
      this.dialog = false
    },
    stopCamera() {
      if (this.stream) {
        this.stream.getTracks().forEach(track => track.stop())
        this.stream = null
      }
      this.dialog = false
    }
  },
  beforeUnmount() {
    this.stopCamera()
  },
  computed: {
    darkTheme () {
      return authStore.settings.is_dark
    },
    headerTheme () {
      return authStore.settings.theme_header
    },
    menuTheme () {
      return authStore.settings.theme_menu
    },
    buttonTheme () {
      return authStore.settings.theme_button
    }
  },
  watch: {
  },
  props: ['property']
}
</script>

<style scoped>
.camera-container {
  text-align: center;
}
video {
  width: 100%;
  max-width: 500px;
  padding: 10px;
}
.buttons {
  margin: 10px;
}
img {
  margin-top: 10px;
  max-width: 100%;
}
</style>
