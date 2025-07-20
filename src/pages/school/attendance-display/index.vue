<template>
  <div class="flex flex-center">
    <video autoplay muted loop playsinline class="video-bg">
      <source src="/8500485-hd_1920_1080_30fps.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
    <div class="q-pa-md flex flex-center column q-gutter-md" style="height: 100vh;">
      <div class="q-gutter-md items-center">
        <q-btn size="50px" label="Time In" icon="login" :color="selected === 'in' ? 'positive' : 'grey-6'"
          :outline="selected !== 'in'" @click="select('in', $event)" @mousedown="e => e.target.blur()" unelevated class="q-px-xl" />
        <q-btn size="50px" label="Time Out" icon="logout" :color="selected === 'out' ? 'negative' : 'grey-6'"
          :outline="selected !== 'out'" @click="select('out', $event)" @mousedown="e => e.target.blur()" unelevated class="q-px-xl" />
      </div>
    </div>

    <q-dialog v-model="dialog">
      <q-card class="id-card column items-center justify-center">
        <div class="id-header row items-center justify-between q-pa-sm" style="padding: 20px;">
          <!-- <img src="http://localhost:9002/icons/favicon-128x128.png" class="logo" /> -->
          <div class="text-center school-info">
            <div class="text-white text-bold" style="font-size: 30px;">{{ schoolDetails.name }}</div>
            <div class="text-white text-h6">{{ schoolDetails.address }}</div>
          </div>
        </div>

        <div class="row q-pa-sm id-body" style="margin-top: 15px; margin-bottom: 15px;">
          <q-img :src="student.photo" width="180px" height="180px" class="photo" />
          <div class="q-ml-md text-white text-center">
            <img :src="schoolDetails.url ? schoolDetails.url : 'http://localhost:9002/school/deped_seal.png'"
              class="logo" />
          </div>
        </div>

        <div class="id-footer text-white bg-white full-width" style="margin-top: 10px;">
          <div class="text-bold text-h5" style="margin-top: 20px; color: #0d2c5d;">SCHOOL YEAR {{ student.sy }}</div>
          <div class="bg-white" style="padding: 10px; margin-bottom: 15px; margin-top: 0px;">
            <div class="text-h3 text-bold text-white"
              style="padding: 10px; background-color: #0d2c5d; margin: 10px; border-radius: 10px;">{{
                student.student_number }}</div>
            <div class="text-h4 text-bold text-white"
              style="padding: 10px; background-color: #0d2c5d; margin: 10px; border-radius: 10px;">{{ student.name }}
            </div>
          </div>
        </div>

        <div class="text-bold text-h4" style="margin-bottom: 0px; margin-top: 10px; color: #ffffff;">STUDENT</div>

        <div class="column items-center" style="margin-bottom: 10px;">This dialog will auto-close in {{ countdown }}
          second{{ countdown === 1
            ? '' : 's' }}.</div>
      </q-card>
    </q-dialog>
    <div v-show="false">
      <Turnstile ref="turnstileRef" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { onMounted } from 'vue'
import { useApi, useHelper } from 'src/composables/useAPI'

const {
  fetch,
  $q
} = useApi()

const {
  imageFormatter
} = useHelper()

const schoolDetails = ref({
  name: '',
  address: '',
  url: 'http://localhost:9002/icons/favicon-128x128.png',
  school_id: '',
  contact_number: '',
  email: '',
  school_year: ''
})
const school = async () => {
  return fetch({}, 'school').then((res) => {
    const s = res.data
    schoolDetails.value = {
      name: s.name,
      address: s.address,
      url: imageFormatter(s, 'school').url,
      school_id: s.school_id,
      contact_number: s.contact_number,
      email: s.email,
      school_year: s.school_year
    }
  })
}

const integrationDetails = ref({
  device_name: '',
  ip_address: '',
  port: '',
  user_name: '',
  password: ''
})

const integration = async () => {
  return fetch({}, 'integration').then((res) => {
    const s = res.data
    integrationDetails.value = {
      device_name: s.device_name,
      ip_address: s.ip_address,
      port: s.port,
      user_name: s.user_name,
      password: s.password
    }
  })
}

const selected = ref('in')

function select(type, event) {
  selected.value = type

  if (type === 'in') {
    console.log('Time In selected')
    // Do your Time In logic here
  } else {
    console.log('Time Out selected')
    // Do your Time Out logic here
  }
  setTimeout(() => {
    event.target.blur();
  }, 100);
}

let dialog = ref(false); // for v-model from parent
const student = ref({
  photo: 'http://localhost:9002/gender/male.png',
  sy: 'SY 2020-2021',
  student_number: 'GR9-02199',
  name: 'JUAN DELA CRUZ',
  grade_section: 'Grade 9 - Section'
});

const countdown = ref(5)
let timeoutHandle = null
let intervalHandle = null

function startCountdown() {
  clearTimers()
  countdown.value = 5

  intervalHandle = setInterval(() => {
    if (countdown.value > 0) {
      countdown.value--
    }
  }, 1000)

  timeoutHandle = setTimeout(() => {
    dialog.value = false
  }, 5000)
}

function clearTimers() {
  clearTimeout(timeoutHandle)
  clearInterval(intervalHandle)
}

function formatFullName({ first_name, middle_name, last_name }) {
  const first = first_name.toUpperCase()
  const middleInitial = middle_name ? middle_name.charAt(0).toUpperCase() + '.' : ''
  const last = last_name.toUpperCase()

  return `${first} ${middleInitial} ${last}`.trim()
}

const rfid = ref('')
const scan = async () => {
  console.log('scan', rfid.value)
  fetch({
    rfid_no: rfid.value,
    type: selected.value
  }, 'student/scan')
    .then((res) => {
      console.log('res', res)
      // rfid.value = ''
      const s = res.data.student
      console.log('s', s)
      const u = s.user
      console.log('u', u)
      const p = u.profile
      student.value = {
        photo: imageFormatter(p, 'student').url,
        sy: 'SY 2020-2021',
        student_number: s.student_id,
        name: formatFullName(p),
        grade_section: ''
      }
      dialog.value = true
      startCountdown()
    })
    .catch((err) => {
      console.log('err', err.response.data)
      $q.notify({
        type: 'negative',
        message: err.response.data[0]
      })
    })
}

let timer = null

import Turnstile from 'src/pages/school/attendance-display/turnstile.vue'

const turnstileRef = ref(null)

onMounted(() => {
  window.addEventListener('keydown', function (ev) {
    if (ev.ctrlKey === true && ev.keyCode === 66) {
      // console.log('ctrl + b')
      // dialog.value = !dialog.value // ctrl + b
      // startCountdown()
      turnstileRef.value.view()
    }
    if (ev.key === 'Enter') {
      console.log('scan', rfid.value)
      scan(rfid.value)
      clearTimeout(timer)
      rfid.value = ''
    } else {
      rfid.value = rfid.value + ev.key
      timer = setTimeout(() => {
        // console.log('rfid input cleared after 3s')
        rfid.value = ''
      }, 1000)
    }
  })
  school()
  integration()
})
</script>

<style scoped>
.id-card {
  width: 450px;
  background-color: #0d2c5d;
  color: white;
  border-radius: 8px;
  overflow: hidden;
}

.id-header {
  /* background-color: #1c3f73; */
}

.logo {
  height: 180px;
}

.photo {
  border: 2px solid white;
}

.id-body {
  background-color: #0d2c5d;
}

.id-footer {
  /* background-color: #1c3f73; */
  text-align: center;
}

.video-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  object-fit: cover;
  z-index: -1;
  pointer-events: none;
}

.overlay-content {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
