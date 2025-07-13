<template>
  <div>
    <q-dialog
      v-model="dialog"
      persistent
      :maximized="maximizedToggle"
      transition-show="slide-up"
      transition-hide="slide-down"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 30vw;"
      >
        <q-toolbar class="component-header-theme">
          <q-toolbar-title class="text-bold text-h5">
            Good Moral Setting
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
        <q-separator :dark="isDark"/>
        <q-card-section>
          <div class="row">
            <div class="col-md-12">
              <div class="row">
                <div v-for="(value, index) in fields" :key="index" :class="value.col ?? 'col-12'" style="padding: 3px;">
                  <q-input v-if="value.type === 'text'" :dark="isDark"  outlined :color="isDark ? 'grey-4' : 'primary'" v-model="form[value.field]" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field)" />

                  <q-input v-if="value.type === 'textarea'" type="textarea" :dark="isDark"  outlined :color="isDark ? 'grey-4' : 'primary'" v-model="form[value.field]" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field)" />

                  <q-editor v-if="value.type === 'editor'"
                    v-model="form[value.field]"
                    :definitions="{
                      bold: {label: 'Bold', icon: null, tip: 'My bold tooltip'}
                    }"
                  />

                  <q-input v-if="value.type === 'number'" :dark="isDark"  outlined :color="isDark ? 'grey-4' : 'primary'" v-model="form[value.field]" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field)" type="number" />

                  <q-input v-if="value.type === 'date'" :readonly="value.is_disabled"  outlined :color="isDark ? 'grey-4' : 'primary'" :dark="isDark" v-model="form[value.field]" mask="date" :label="value.label" :class="error[value.field] ? 'error-border' : ''">
                    <template v-slot:append>
                      <q-icon name="event" class="cursor-pointer">
                        <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                          <q-date v-model="form[value.field]" >
                            <div class="row items-center justify-end">
                              <q-btn v-close-popup label="Select Date" color="primary" flat @click="clearError(value.field)" />
                            </div>
                          </q-date>
                        </q-popup-proxy>
                      </q-icon>
                    </template>
                  </q-input>
                  
                  <q-select v-if="value.type === 'select'" outlined v-model="value.model" :options="value.options" @filter="value.search" :label="value.label" :class="error[value.field] ? 'error-border' : ''" @update:model-value="clearError(value.field), value.selected(value.model)" />

                  <q-file v-if="value.type === 'file'" :disable="!value.is_disabled" outlined 
                    name="poster_file"
                    v-model="value.model"
                    :label="value.label"
                    @update:model-value="value.selected"
                  />

                  <q-checkbox v-if="value.type === 'checkbox'" v-model="value.model" :label="value.label" color="teal" @update:model-value="value.selected" />
                </div>
              </div>
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-right">
          <div class="row justify-end">
            <div class="col-xs-12 col-md-12 col-sm-12">
              <q-btn class="full-width button-theme"
              :loading="loading"
              icon="print" @click="save()" label="Print">
                <template v-slot:loading>
                  <q-spinner-hourglass class="on-left"/>
                  Loading...
                </template>
              </q-btn>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useApi, useVariables } from 'src/composables/useAPI'

import { useGoodMoral } from 'src/pages/school/student/print/good-moral.js'

import { useSchoolStore } from 'src/stores/school'

const {
  fetch,
  saved,
  $q,
  _
} = useApi()

const {
  dialog,
  maximizedToggle,
  loading,
  error,
  clearError,
  isDark,
  moment
} = useVariables()

const form = ref({
  name: '',
  school_division_superintendent: '',
  principal: '',
  school_division: '',
  school_year: '',
  address: '',
  body: '',
  frame: '',
  is_frame: false
})

const student = ref([])

// const emit = defineEmits(['refresh'])

const open = () => {
  clear()
  clearError()
  dialog.value = true
}

const {
  multipleCertificate
} = useGoodMoral()

var fields = ref([
  { label: 'School', field: 'name', type: 'text' },
  { label: 'School Division Superintendent', field: 'school_division_superintendent', type: 'text' },
  { label: 'Principal', field: 'principal', type: 'text' },
  { label: 'School Division', field: 'school_division', type: 'text' },
  { label: 'Address', field: 'address', type: 'text' },
  // { label: 'LRN', field: 'lrn_number', type: 'text' },
  { label: 'Body', field: 'body', type: 'textarea' }
])

const clear = () => {
  const school = useSchoolStore().getSchool
  form.value = {
    name: school.name,
    school_division_superintendent: school.school_division_superintendent,
    principal: school.principal,
    school_division: school.school_division,
    address: school.address,
    issue_date: moment().format('YYYY-MM-DD'),
    lrn_number: '',
    body: `This is certify that **{{ STUDENT_NAME }}** is officially enrolled as **GRADE 10 Senior High** School student of this school, **{{ SCHOOL_YEAR }}**.\n\nThis further certifies that he/she is of good moral character having not subjected to disciplinary action while a student in this school.\n\nIssued upon request of the interested party for whatever legal purpose it may server him/her.\n\nGiven this **{{ DAY }}** day of **{{ MONTH }}**, **{{ YEAR }}** at **{{ ADDRESS }}**.`
  }
}

const save = async () => {
  saved({
    id: 2,
    format: {
      body: form.value.body
    }
  }, 'print-format')
    .then((res) => {
      console.log(res)
      $q.notify({
        color: 'positive',
        message: 'Successfully',
        icon: 'done',
        position: 'bottom-left'
      })
      $q.loading.hide()
      print()
    })
    .catch((err) => {
      console.log(err)
      $q.loading.hide()
    })
}

const view = async (params) => {
  fetch({}, 'print-format/2')
    .then((res) => {
      
      student.value.certificate_name = params.format_name
      student.value.lrn_number = params.lrn_number || 'Not Available'
      form.value.lrn_number = params.lrn_number
      const format = JSON.parse(res.data.format)
      form.value.body = !_.isEmpty(format) ? format.body : ''
      dialog.value = true
      console.log(res)
    })
    .catch((err) => {
      console.log(err)
    })
}

const multiple = (params) => {
  console.log('params', params)
  clear()
  student.value = params.map((v) => {
    return v
  })
  view(params)
  // url.value = params.format_url.url
  // student.value.certificate_name = params.format_name
  // student.value.lrn_number = params.lrn_number || 'Not Available'
  // form.value.lrn_number = params.lrn_number
  // fields.value[8].model = false
  // fields.value[9].is_disabled = false
  // dialog.value = true
}

const print = () => {
  const syear = 'SY ' + moment().subtract(1, 'year').format('YYYY') + '-' + moment().format('YYYY')
  multipleCertificate({
    setting: form.value,
    student: student.value.map((v) => {
    v.body = form.value.body
        .replaceAll("{{ STUDENT_NAME }}", v.format_name)
        .replaceAll("{{ ADDRESS }}", form.value.address)
        .replaceAll("{{ SCHOOL }}", form.value.name)
        .replaceAll("{{ PRINCIPAL }}", form.value.principal)
        .replaceAll("{{ SCHOOL_DIVISION_SUPERINTENDENT }}", form.value.school_division_superintendent)
        .replaceAll("{{ DAY }}", moment().format('Do'))
        .replaceAll("{{ MONTH }}", moment().format('MMMM'))
        .replaceAll("{{ YEAR }}", moment().format('YYYY'))
        .replaceAll("{{ SCHOOL_YEAR }}", syear)
      return v
    })
  })
}

defineOptions({
  inheritAttrs: false
})

onMounted(() => {
})

defineExpose({
  open,
  view,
  multiple,
  print,
  save
})


</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
@media screen and (max-width: 600px) {
  /* For tablets: */
  .profile {
    height: 220px; width: 220px;
    margin: 0px;
  }

  .pick-button {
    display: none;
  }
}
@media screen and (max-width: 500px) {
  /* For tablets: */
  .profile {
    height: 220px; width: 220px;
    margin: 0px;
  }

  .pick-button {
    display: none;
  }
}
.profile {
  height: 300px; width: 300px;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.pick-button {
  padding: 10px 15px 0px 0px;
}

.file-picker {
  visibility:hidden;
  width:0;
  height:0;
}
</style>
