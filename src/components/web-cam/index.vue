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
      :dark="dark_mode"
      :style="darkMode.darkModeProfileStyle + ''"
      >
        <q-toolbar :style="dark_mode ? '' : header_scheme" :class="dark_mode ? 'text-grey-4' : 'text-white'" class="text-white">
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
        <q-separator :dark="dark_mode"/>
        <div class="row" style="padding: 5px;">
          <div class="col-12" style="padding: 5px;">
            <q-select
              :dark="dark_mode"
              stack
              outlined
              label="Choose Camera"
              :options="deviceList"
              v-model="deviceSelect"
              @input="deviceSelectInput"
            />
          </div>
          <div class="col-12" style="padding: 5px;">
            <vue-web-cam
              style="border-radius: 10px;"
              ref="webcam"
              width="100%"
              height="auto"
              :resolution="{height: 720, width: 1280}"
              :device-id="deviceId"
              @started="onStarted"
              @stopped="onStopped"
              @error="onError"
              @cameras="onCameras"
              @camera-change="onCameraChange"
            />
          </div>
          <div v-if="type === 'profile' || type === 'map' || type === 'ticket' || type === 'job order' || type === 'asset inventory'" class="col-12 text-center" style="padding: 0px 5px 10px 5px">
            <q-btn :style="dark_mode ? darkMode.darkModeButtonStyle : botton_scheme"
            label="capture" @click="capture()" class="text-white" icon="camera"/>
          </div>
          <div v-if="type === 'customer' || type === 'spouse'" class="col-12" style="padding: 0px 5px 10px 5px">
            <q-btn :color="dark_mode ? '' : 'primary'"
            :style="darkMode.darkModeButtonStyle"
            label="capture" @click="select_file()" size="lg" class="full-width" icon="camera"/>
          </div>
          <div v-show="false" class="col-12" style="padding: 5px;">
            <div class="row">
              <div class="col-6" style="padding: 0px 10px 5px 0px">
                <q-btn :color="dark_mode ? '' : 'primary'"
                :style="darkMode.darkModeButtonStyle"
                label="capture" @click="capture()" size="lg" class="full-width" icon="camera"/>
              </div>
              <div class="col-6" style="padding: 0px 0px 5px 0px">
                <q-btn :color="dark_mode ? '' : 'primary'"
                :style="darkMode.darkModeButtonStyle"
                label="download" @click="download()" size="lg" class="full-width" icon="arrow_downward"/>
              </div>
            </div>
          </div>
        </div>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
import { WebCam } from 'vue-web-cam'
import Helper from 'src/helper/index'
import _ from 'lodash'
export default {
  components: {
    'vue-web-cam': WebCam
  },
  data () {
    return {
      dialog: false,
      maximizedToggle: false,
      camera: null,
      deviceId: null,
      devices: [],
      deviceList: [],
      wayofCapturingImages: '',
      deviceSelect: null,
      index: 0,
      type: ''
    }
  },
  mounted () {
  },
  methods: {
    open (props) {
      this.dialog = true
      this.start()
      console.log('props', props)
      this.index = props.index
      this.type = props.type
    },
    download () {
      Helper.download_file(this.$refs.webcam.capture())
    },
    async select_file () {
      var file = await this.dataUriToBlob(this.$refs.webcam.capture())
      this.$emit('select_file', {
        file,
        index: this.index,
        type: this.type
      })
    },
    start () {
      console.log('start')
      this.deviceId = this.camera
      this.$nextTick(() => this.$refs.webcam.start())
    },
    stop () {
      console.log('stop')
      this.$refs.webcam.stop()
      this.$nextTick(() => { this.deviceId = null })
    },
    capture () {
      // this.$emit('capture', this.$refs.webcam.capture())
      var file = this.$refs.webcam.capture()
      this.$emit('capture', {
        file,
        type: this.type
      })
    },
    onStarted (stream) {
      console.debug('On Started Event', stream)
    },
    onStopped (stream) {
      console.debug('On Stopped Event', stream)
    },
    onError (error) {
      console.debug('On Error Event', error)
    },
    onCameras (cameras) {
      this.devices = cameras
      console.log('cameras', cameras)
      var temp = []
      if (cameras.length > 0) {
        this.deviceSelect = {
          label: cameras[0].label,
          value: cameras[0].deviceId
        }
        this.camera = cameras[0].deviceId
        this.deviceId = cameras[0].deviceId
      } else {
        this.deviceSelect = {
          label: 'No Device Detect',
          value: null
        }
      }
      _.each(cameras, (v) => {
        temp.push({
          label: v.label,
          value: v.deviceId,
          data: v
        })
      })
      this.deviceList = temp
      console.debug('On Cameras Event', cameras)
    },
    onCameraChange (deviceId) {
      this.camera = deviceId
      console.debug('On Camera Change Event', deviceId)
    },
    selectedWayofCapturingImages (v) {
      this.wayofCapturingImages = v.value
      console.log('tag', v)
    },
    deviceSelectInput (v) {
      this.camera = v.value
      this.deviceId = v.value
    },
    dataUriToBlob (data) {
      const splitDataURI = data.split(',')
      const byteString = splitDataURI[0].indexOf('base64') >= 0 ? atob(splitDataURI[1]) : decodeURI(splitDataURI[1])
      const mimeString = splitDataURI[0].split(':')[1].split(';')[0]
      const ia = new Uint8Array(byteString.length)
      for (let i = 0; i < byteString.length; i++) {
        ia[i] = byteString.charCodeAt(i)
      }
      return new Blob([ia], { type: mimeString })
    }
  },
  computed: {
    header () {
      return this.$store.state.system.system.theme.header
    },
    glossy () {
      return this.$store.state.system.system.theme.glossy
    },
    headerScheme () {
      return this.$store.state.system.system.theme.colorHeader
    },
    dark_mode () {
      return this.$store.state.system.system.theme.darkMode
    },
    darkMode () {
      return Helper.isDarkMode(this.$store.state.system.system.theme.darkMode)
    },
    header_scheme () {
      return this.$store.state.system.system.theme.colorHeader
    },
    botton_scheme () {
      return this.$store.state.system.system.theme.colorButton
    }
  },
  watch: {
  },
  props: ['property']
}
</script>

<style scoped>
.wrapper {
  position: relative;
  height: 300px;
  -moz-user-select: none;
  -webkit-user-select: none;
  -ms-user-select: none;
  user-select: none;
}

.signature-pad {
  position: absolute;
  left: 0;
  top: 0;
  border-radius: 10px;
  width: 100%;
  height: 350px;
  background-color: white;
}
</style>
