<template>
  <div>
    <patient-table
      :title="'Patient'"
      :data="{
        rows: tableData.rows,
        columns: tableData.columns
      }"
      @paginate="tablePaginate"
      @action="patientAction"
      :loading="loading"
      :pagination="pagination"
      :messageHeader="messageHeader"
      :tableGridView="tableGridView"
      :tableGridViewList="tableGridViewList"
    />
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
        <q-toolbar class="header-theme">
          <q-toolbar-title class="text-bold text-h5">
            Patient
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
        <q-separator :dark="dark"/>
        <q-card-section>
          <div class="row">
            <div class="col-12" style="padding: 3px;">
              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.email" label="Email" :class="error.email ? 'error-border' : ''" @update:model-value="clearError('email')" />
            </div>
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
                  <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.birth_date" mask="date" label="Birth Date" :class="error.birth_date ? 'error-border' : ''" @update:model-value="clearError('birth_date')">
                    <template v-slot:append>
                      <q-icon name="event" class="cursor-pointer">
                        <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                          <q-date v-model="form.birth_date">
                            <div class="row items-center justify-end">
                              <q-btn v-close-popup label="Select" color="primary" @click="clearError('birth_date')"/>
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
              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.contact_number" label="Contact Number" :class="error.contact_number ? 'error-border' : ''" @update:model-value="clearError('contact_number')" />
            </div>
            <div class="col-12" style="padding: 3px;">
              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.permanent_address" label="Permanent Address" :class="error.permanent_address ? 'error-border' : ''" @update:model-value="clearError('permanent_address')" />
            </div>
            <div class="col-12" style="padding: 3px;">
              <q-input outlined :color="dark ? 'grey-4' : 'primary'" :dark="dark" v-model="form.present_address" label="Present Address" :class="error.present_address ? 'error-border' : ''" @update:model-value="clearError('present_address')" />
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-none text-left">
          <div class="row">
            <div class="col-xs-12 col-md-9 col-sm-12">
            </div>
            <div class="col-xs-12 col-md-3 col-sm-4">
              <q-btn class="full-width text-white"
              :style="dark ? darkMode.button : buttonTheme"
              :loading="loading"
              label="Save" @click="save()">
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
    <div v-show="false">
      <patient-create ref="patientCreateRef" @refresh="refreshTable()" />
      <patient-view ref="patientViewRef" @refresh="refreshTable()" />
      <patient-notes ref="patientNotesRef" />
    </div>
  </div>
</template>

<script setup>
import { useFunction } from 'src/composables/functions'
import { useTheme } from 'src/composables/themes'
import { useApi } from 'src/composables/useAPI'

import { ref, onMounted, computed } from 'vue'

const {
  model,
  form,
  dialog,
  maximizedToggle,
  pagination,
  tableData,
  tableDataCustom,
  tableButton,
  loading,
  error,
  save,
  tablePaginate,
  clearError,
  refresh,
  totalData,
  tableGridView,
  tableGridViewList,
  $q
} = useFunction('patient')

const {
  deleted
} = useApi('patient')

tableGridView.value = true
tableGridViewList.value = [
  'format_age',
  'format_date_of_birth',
  'gender'
]

const {
  dark
} = useTheme()

const messageHeader = computed(() => {
  return `You have ${totalData.value} patients on your record.`
})

pagination.value = {
  page: 1,
  rowsPerPage: 12,
  rowsNumber: 100,
  descending: false,
  sortBy: null
}

model.value = {
  nickname: '',
  first_name: '',
  middle_name: '',
  last_name: '',
  gender: '',
  place_of_birth: '',
  date_of_birth: '',
  contact_number: '',
  address: '',
  guardians: []
}

form.value = {
  nickname: '',
  first_name: '',
  middle_name: '',
  last_name: '',
  gender: '',
  place_of_birth: '',
  date_of_birth: '',
  contact_number: '',
  address: '',
  guardians: []
}

tableDataCustom.value = {
  format_name: {
    is: true,
    name: 'full_name',
    index: [
      'last_name',
      'first_name',
      'middle_name'
    ]
  },
  format_date: {
    is: true,
    name: 'format_date_of_birth',
    index: 'date_of_birth'
  },
  format_link: {
    is: true,
    name: 'format_url',
    index: ''
  },
  format_age: {
    is: true,
    name: 'format_age',
    index:'date_of_birth'
  },
  format_avatar: {
    is: true,
    name: 'format_avatar',
    index:'avatar'
  }
}

tableData.value.columns = [
  { name: 'full_name', label: 'Full Name', field: 'full_name', align: 'left' },
  { name: 'avatar', label: 'Avatar', field: 'avatar', align: 'left' },
  { name: 'format_age', label: 'Age', field: 'format_age', align: 'center' },
  { name: 'format_date_of_birth', label: 'Birthday', field: 'format_date_of_birth', align: 'center' },
  { name: 'gender', label: 'Gender', field: 'gender', align: 'center' },
  { name: 'action', label: 'Action', field: 'action', align: 'center' }
]

tableData.value.rows = []
// tableDataFormatter = (params) => {
//   params.full_name = params.first_name + ' ' + params.middle_name + ' ' + params.last_name
//   params.age = params.date_of_birth
//   return params
// }

tableButton.value = [
  {
    has_permission: true,
    permission: 'view service',
    label: 'View',
    action: 'edit',
    icon: 'visibility',
    color: 'primary'
  },
  {
    has_permission: false,
    permission: 'view service',
    label: 'View',
    action: 'edit',
    icon: 'visibility',
    color: 'primary'
  }
]

const patientCreateRef = ref(null)
const patientViewRef = ref(null)
const patientNotesRef = ref(null)


const patientAction = ({ action, data }) => {
  console.log('patient_action', action)
  if (action === 'create') {
    if (patientCreateRef.value) {
      patientCreateRef.value.createPatient()
    }
  } else if (action === 'edit') {
    if (patientViewRef.value) {
      patientViewRef.value.viewPatient(data)
    }
  } else if (action === 'view_notes') {
    if (patientNotesRef.value) {
      patientNotesRef.value.list({ data, action })
    }
  } else if (action === 'delete') {
    $q.dialog({
      title: 'Are you sure?',
      message: 'This action cannot be undone. Do you really want to delete this record?',
      persistent: true,
      ok: {
        label: 'Delete',
        color: 'negative'
      },
      cancel: {
        label: 'Cancel',
        flat: true
      }
    }).onOk(() => {
      // Proceed with deletion
      deletePatient(data.id)
    }).onCancel(() => {
      // Optional: handle cancel
    })
  }
}

const deletePatient = async (id) => {
  deleted(id , 'patient')
    .then(() => {
      refreshTable()
      $q.notify({
        type: 'positive',
        message: 'Successfully deleted!',
        position: 'bottom-left'
      })
      $q.loading.hide()
    })
}

const refreshTable = () => {
  refresh()
}

onMounted(() => {
})
</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
</style>
