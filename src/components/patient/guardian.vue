<template>
  <div>
    <div class="row">
      <div class="col-12">
      </div>
      <div class="col-12" style="margin-bottom: 10px;">
        <q-btn class="button-theme"
        label="Guadian" icon="add" @click="createGuardian({
          mode: 'create',
          api: false
        })" />
      </div>
      <div class="col-12">
        <q-markup-table>
          <thead>
            <tr>
              <th class="text-left">Name</th>
              <th class="text-right">Gender</th>
              <th class="text-right">Relation</th>
              <!-- <th class="text-right">Place of Birth</th> -->
              <th class="text-right">Date of Birth</th>
              <th class="text-right">Contact</th>
              <th class="text-right">Address</th>
              <th class="text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(value, index) in guardians" :key="index">
              <td class="text-left">{{ value.first_name + ' ' + value.last_name }}</td>
              <td class="text-right">{{ value.gender }}</td>
              <td class="text-right">{{ value.relation }}</td>
              <!-- <td class="text-right">{{ value.place_of_birth }}</td> -->
              <td class="text-right">{{ value.date_of_birth }}</td>
              <td class="text-right">{{ value.contact_number }}</td>
              <td class="text-right">{{ value.address }}</td>
              <td class="text-right">
                <q-btn class="full-width button-theme"
              icon="delete" @click="removeGuardian(index)" />
              </td>
            </tr>
          </tbody>
        </q-markup-table>
      </div>
    </div>
    <q-dialog
      v-model="dialog"
      persistent
      :maximized="maximizedToggle"
      transition-show="slide-up"
      transition-hide="slide-down"
    >
      <q-card style="margin: 0px; border-radius: 0px; min-width: 50vw;"
      :dark="dark"
      >
        <q-toolbar class="component-header-theme">
          <q-toolbar-title class="text-bold text-h5">
            Guardian
          </q-toolbar-title>
          <q-btn dense flat icon="minimize" @click="maximizedToggle = false" :disable="!maximizedToggle">
            <q-tooltip v-if="maximizedToggle" content-class="bg-white label-theme">Minimize</q-tooltip>
          </q-btn>
          <q-btn dense flat icon="crop_square" @click="maximizedToggle = true" :disable="maximizedToggle">
            <q-tooltip v-if="!maximizedToggle" content-class="bg-white label-theme">Maximize</q-tooltip>
          </q-btn>
          <q-btn dense flat icon="close" v-close-popup>
            <q-tooltip content-class="bg-white label-theme">Close</q-tooltip>
          </q-btn>
        </q-toolbar>
        <q-separator :dark="dark"/>
        <q-card-section>
          <div class="row">
            <div class="col-12">
              <div class="row">
                <div class="col-md-4 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.first_name" label="First Name" :class="error.first_name ? 'error-border' : ''" @update:model-value="clearError('first_name')" />
                </div>
                <div class="col-md-4 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.middle_name" label="Middle Name" :class="error.middle_name ? 'error-border' : ''" @update:model-value="clearError('middle_name')" />
                </div>
                <div class="col-md-4 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.last_name" label="Last Name" :class="error.last_name ? 'error-border' : ''" @update:model-value="clearError('last_name')"/>
                </div>
              </div>
            </div>
            <div class="col-12">
              <div class="row">
                <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-select outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.gender" :options="['Male', 'Female']" label="Gender" :class="error.gender ? 'error-border' : ''" @update:model-value="clearError('gender')" />
                </div>
                <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.date_of_birth" mask="date" label="Date of Birth" :class="error.date_of_birth ? 'error-border' : ''" @update:model-value="clearError('date_of_birth')">
                    <template v-slot:append>
                      <q-icon name="event" class="cursor-pointer">
                        <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                          <q-date v-model="form.date_of_birth">
                            <div class="row items-center justify-end">
                              <q-btn v-close-popup label="Select" color="primary" @click="clearError('date_of_birth')"/>
                            </div>
                          </q-date>
                        </q-popup-proxy>
                      </q-icon>
                    </template>
                  </q-input>
                </div>
              </div>
            </div>
            <div class="col-12" style="padding: 3px;">
              <q-select outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.relation" :options="relationship" label="Relationship" :class="error.relation ? 'error-border' : ''" @update:model-value="clearError('relation')" />
            </div>
            <div v-if="false" class="col-12" style="padding: 3px;">
              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.place_of_birth" label="Place of Birth" :class="error.place_of_birth ? 'error-border' : ''" @update:model-value="clearError('place_of_birth')" />
            </div>
            <div class="col-12">
              <div class="row">
                <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-select outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.contact_type" :options="contactType" label="Contact Type" :class="error.contact_type ? 'error-border' : ''" @update:model-value="clearError('contact_type')" />
                </div>
                <div class="col-md-6 col-sm-12 col-xs-12" style="padding: 3px;">
                  <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.contact_number" label="Contact Number" :class="error.contact_number ? 'error-border' : ''" @update:model-value="clearError('contact_number')" />
                </div>
              </div>
            </div>
            <div class="col-12" style="padding: 3px;">
              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.email_address" label="Email Address" :class="error.email_address ? 'error-border' : ''" @update:model-value="clearError('email_address')" />
            </div>
            <div class="col-12" style="padding: 3px;">
              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.address" label="Address" :class="error.address ? 'error-border' : ''" @update:model-value="clearError('address')" />
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-9 col-sm-12">
            </div>
            <div class="col-xs-12 col-md-3 col-sm-4">
              <q-btn v-if="api" class="full-width button-theme"
              :label="mode === 'create' ? 'Save' : 'Update'" @click="addGuardian()" />
              <q-btn v-if="!api" class="full-width button-theme"
              label="Add" @click="addGuardian()" />
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
import Helper from 'src/helper/index'

import { useFunction } from 'src/composables/functions'
import { useTheme } from 'src/composables/themes'
import { useFormatter } from 'src/composables/formatter'

import { ref } from 'vue'

const emit = defineEmits(['refresh'])

const {
  model,
  form,
  dialog,
  maximizedToggle,
  error,
  clear,
  clearError,
  createNew,
  save,
  refreshList,
} = useFunction('guardian')


const {
  dark
} = useTheme()

const {
  guardianName
} = useFormatter('patient')

const guardians = ref([])

const relationship = ref([
  'Father',
  'Mother',
  'Grandmother',
  'Grandfather',
  'Aunts',
  'Uncles',
  'Step-Parents',
  'Step-Siblings',
  'Adoptive Parents',
  'Adoptive Siblings',
  'Guardians'
])

const contactType = ref([
  'Mobile',
  'Landline'
])

model.value = {
  id: null,
  patient_id: null,
  first_name: '',
  middle_name: '',
  last_name: '',
  gender: '',
  relation: 'Mother',
  place_of_birth: '',
  date_of_birth: '',
  contact_type: 'Mobile',
  contact_number: '',
  email_address: '',
  address: ''
}

form.value = {
  id: null,
  patient_id: null,
  nickname: '',
  first_name: '',
  middle_name: '',
  last_name: '',
  gender: '',
  place_of_birth: '',
  date_of_birth: '',
  contact_number: '',
  email_address: '',
  address: '',
  guardians: []
}

const patientId = ref(null)

const api = ref(false)
const mode = ref('create')

const createGuardian = (params) => {
  console.log(params.mode, params.api)
  createNew()
  mode.value = params.mode
  api.value = params.api
  if (params.mode === 'create' && params.api) {
    form.value.patient_id = params.id
    patientId.value = params.patient_id
  }
}

const viewGuardian = (params) => {
  console.log('viewGuardian', params)
  console.log(params.mode, params.api)
  form.value = params.data
  mode.value = params.mode
  api.value = params.api
  patientId.value = params.data.patient_id
  dialog.value = true
}

const removeGuardian = (index) => {
  console.log('removeGuardian', index)
  if (guardians.value.length > 0) {
    guardians.value.splice(index, 1)
  }
}

const checkFields = () => {
  var required = ['first_name', 'last_name', 'gender', 'date_of_birth', 'contact_number']
  var err = Helper.checkFields(form.value, required)
  console.log('err', err)
  error.value = err.err
  return err.is_err
}

const addGuardian = () => {
  if (!checkFields()) {
    if (mode.value === 'create') {
      if (api.value) {
        saveGuardian()
      } else {
        guardians.value.push(form.value)
        clear()
      }
    } else if (mode.value === 'edit') {
      updateGuardian()
    }
  } else {
    Helper.errMessage('Some field is required.')
  }
}

const saveGuardian = () => {
  if (!checkFields()) {
    save()
      .then((res) => {
        console.log('res', res.status)
        if (res.status === 201) {
          console.log('res', res.data)
          var params = res.data.map(res => {
            res = guardianName(res)
            return res
          })
          emit('refresh', params)
        }
      })
  } else {
    Helper.errMessage('Some field is required.')
  }
}

const updateGuardian = async () => {
  if (!checkFields()) {
    save()
      .then((res) => {
        if (res.status === 201) {
          console.log('updateGuardian', res.data)
          return refreshGuardian()
        }
      })
  } else {
    Helper.errMessage('Some field is required.')
  }
}

const refreshGuardian = async () => {
  refreshList({
    patient_id: patientId.value
  })
    .then((res) => {
      console.log('refreshGuardian', res)
      var params = res.map(res => {
        res = guardianName(res)
        return res
      })
      emit('refresh', params)
    })
}


/**
 * Returns the list of guardians of a patient
 * 
 * @return {array} list of guardians
 */
const getGuardian = () => {
  return guardians.value
}

defineExpose({
  getGuardian,
  createGuardian,
  viewGuardian
})

defineOptions({
  inheritAttrs: false
})
</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
</style>
