<template>
  <div class="">
    <video autoplay muted loop playsinline class="video-bg">
      <source :src="[
        'short_wh0.mp4'
      ][Math.floor(Math.random() * 1)]" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
    <!-- <video autoplay muted loop playsinline class="video-fit">
      <source src="video-login.mp4" type="video/mp4" />
      Your browser does not support HTML5 video.
    </video> -->
    <div class="row overlay-content" style="">
      <!-- <div class="col-md-8">
        <div class="row flex flex-center">
          <div class="col-4 text-h5">
          </div>
        </div>
      </div> -->
      <div v-if="false" class="col-md-8 col-sm-12 col-xs-12 text-center" style="padding: 10px;">
        <video v-if="false" autoplay muted loop playsinline class="video-bg">
          <source src="video-login.mp4" type="video/mp4" />
          Your browser does not support HTML5 video.
        </video>
        <div class="embed-container" v-if="false">
          <iframe :src="`https://www.youtube.com/embed?listType=playlist&list=${playlistId}&autoplay=1&loop=1&mute=1`"
            frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
        </div>
      </div>
      <div class="col-md-8 col-sm-12 col-xs-12 flex flex-center" v-if="false" style="height: 95vh;">
        <div class="video-wrapper"  >
          <video autoplay muted loop playsinline class="absolute-full" style="object-fit: cover;">
            <source src="school.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
      <div class="col-md-8 col-sm-12 col-xs-12"></div>
      <div class="col-md-4 col-sm-12 col-xs-12 text-center flex flex-center"
        style="padding: 10px; background-color: rgba(255, 255, 255, 0); height: 95vh;">
        <div>
          <div class="row shadow-5"
            style="padding: 30px; margin: 10px; background-color: rgba(255, 255, 255, 0.95); border-radius: 30px; color: #002855;">
            <div class="col-12 text-h5 text-bold">
              <q-img v-if="false"
                src="/safe.png"
                alt="Logo"
                style="width: 250px; height: auto;"
                spinner-color="primary"
              />
              <q-img
                src="/home-removebg-preview.png"
                alt="Logo"
                style="width: 250px; height: auto;"
                spinner-color="primary"
              />
              <!-- <div>WAREHOUSE MANAGEMENT SYSTEM</div> -->
            </div>
            <div class="col-12" style="padding-top: 30px;">
              <q-input color="indigo-10" outlined v-model="login.email" label="Email Address"
                :class="error.email ? 'error-border' : ''" @update:model-value="clearError('email')">
                <template v-slot:prepend>
                  <q-icon color="indigo-10" name="email" />
                </template>

                <template v-slot:hint>
                  Field hint
                </template>
              </q-input>
            </div>
            <div class="col-12" style="padding-top: 10px;">
              <q-input type="password" color="indigo-10" outlined v-model="login.password" label="Password"
                :class="error.password ? 'error-border' : ''" @update:model-value="clearError('password')">
                <template v-slot:prepend>
                  <q-icon color="indigo-10" name="vpn_key" />
                </template>
                <template v-slot:append>
                  <q-icon color="indigo-10" name="close" @click="text = ''" class="cursor-pointer" />
                </template>

                <template v-slot:hint>
                  Field hint
                </template>
              </q-input>
            </div>
            <div class="col-12" style="padding-top: 20px;">
              <div class="row">
                <div class="col-12">
                  <q-btn class="full-width" style="background-color: #002855; color: #ffffff;" label="Login"
                    @click="authentication()" />
                </div>
                <div class="col-12" style="padding-top: 10px; color: #002855;" v-if="false">
                  <div class="cursor-pointer text-h6" @click="register" style="text-decoration: underline;">
                    Don't have an account? Sign up
                  </div>
                </div>
                <!-- <div class="col-12">
                  <q-btn class="full-width shadow-5" style="border-radius: 20px;" size="lg" color="primary" label="GET_SETTING" @click="get_setting()" />
                </div> -->
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from 'src/stores/auth'
import { useCreateUpdate } from 'src/composables/create-update'
import { ref, getCurrentInstance, onMounted } from 'vue'
const { appContext } = getCurrentInstance()

// import { useSettingStore } from 'src/stores/settings'
// const { getSetting } = useSettingStore()

import { useTheme } from 'src/composables/themes'

const {
  defaultThemeColor
} = useTheme()

// const videoId = '6coKrcREW-I?si=nfkjBxfKAwlwFFHo'
const playlistId = 'PLFvdLj-YsQQDPq5AZsPHsNoRL8-DdgJvi'

const {
  auth,
  router,
  message: _____message,
  _,
  url: ____url,
  $q
} = useCreateUpdate()

const login = ref({
  email: '',
  password: ''
})

let error = ref({})

const {
  setToken,
  setUser,
  setClinic,
  setClinicDetails
} = useAuthStore()

const socket = appContext.config.globalProperties.$socket
socket.connect()

function onLoginSuccess(user) {
  console.log('socket', socket)
  if (!socket.connected) {
    socket.connect();
  } else {
    socket.emit('authenticate', {
      id: user.id,
      full_name: user.full_name
    }); // Already connected
  }
}

import { useApi } from 'src/composables/useAPI'
import { useSchoolStore } from 'src/stores/school'

const {
  fetch
} = useApi()

const {
  setSchool,
  clearSchool
} = useSchoolStore()

const school = async () => {
  fetch({}, 'school')
    .then((res) => {
      console.log('res', res)
      setSchool(res.data)
    })
    .catch((err) => {
      clearSchool()
      $q.loading.hide()
      console.log('err', err)
    })
}

const authentication = () => {
  auth(login.value, 'login')
    .then((res) => {
      setToken(res.data.token)
      setUser(formatUser(res.data.user))
      setClinic(res.data.user)
      setClinicDetails(res.data.user)
      onLoginSuccess(res.data.user)
      school()
      console.log('res', res.data.user)
      const s = true
      if (s) {
        router.replace('/dashboard')
        _____message('success')
        $q.loading.hide()
        defaultThemeColor()
      }
    })
    .catch((err) => {
      console.log('err', err)
      if (err.response.status === 422) {
        error.value = err.response.data.message
        _____message('err')
      }
      $q.loading.hide()
    })
}

const register = () => {
  router.replace('/register')
}

const formatUser = (params) => {

  // var url = ____url.asset + '/drive/profile/' 
  var profile = params.profile
  params.full_name = profile.first_name + ' ' + profile.last_name
  params.format_url = {
    url: ____url.domain + '/logo.png',
    id: 0,
    file_id: 0,
    data: {}
  }
  if (!_.isEmpty(profile.media)) {
    const type = params.user_type ? params.user_type : 'profile'
    const url = ____url.domain + `/${type}/`
    var m = profile.media[0]
    params.format_url = {
      url: url + m.id + '/' + m.file_name,
      id: profile.id,
      file_id: m.id,
      data: m
    }
  }
  return params
}

const clearError = (index = '') => {
  if (index) {
    delete error.value[index]
  } else {
    error.value = {}
  }
}

onMounted(() => {
  console.log('authenticate', socket)
  // socket.emit('authenticate', 'Hello World')
})
</script>

<style scoped>
.embed-container {
  margin-top: 50px;
  position: relative;
  padding-bottom: 56.25%;
  height: 0;
  overflow: hidden;
  border-radius: 10px;
}

.embed-container iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.video-fit {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -3;
}

.video-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -2;
}

.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(255, 0, 0, 0.5);
  /* Semi-transparent red */
  z-index: -1;
}

.bg {
  /* The image used */
  background-image: url('app/public/image-login.png');

  /* Full height */
  height: 99vh;

  /* Center and scale the image nicely */
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  opacity: 0.8;
}

.video-wrapper {
  position: relative;
  width: 95%;
  /* Optional: Adjust to control video width */
  padding-top: 45%;
  /* 16:9 ratio = 9/16 = 0.5625 => 56.25% padding-top, this is tighter */
  border-radius: 20px;
  background-color: #6ab04c;
  /* fallback for green area */
}

.absolute-full {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  border-radius: 20px;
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
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
